import { Participant, Stream, ProcessConsumerTransportsAudioParameters, Transport, EventType } from '../types/types';
import { translatedVoiceOf } from './translationConsumerSwitch';
import { ownersOfSounds } from '../methods/breakoutRooms/soundOwner';

interface BreakoutParticipantLike {
  name: string;
  breakRoom?: number | null;
}

interface ParticipantLike {
  name: string;
  islevel?: string | null;
  audioID?: string | null;
  producerId?: string | null;
  breakRoom?: number | null;
}

interface MediaEntryLike {
  producerId?: string | null;
  audioID?: string | null;
}

interface AudioTransportLike {
  producerId?: string | null;
  consumer?: {
    paused?: boolean;
    kind?: string;
    pause: () => unknown;
    resume: () => unknown;
  };
  socket_: {
    emit: (
      event: string,
      payload: { serverConsumerId: string },
      callback?: ((payload?: { resumed: boolean }) => void | Promise<unknown>)
    ) => void;
  };
  serverConsumerTransportId: string;
}

export interface ResumePauseAudioStreamsParameters<
  TTransport extends AudioTransportLike = Transport,
  TMediaEntry extends MediaEntryLike | ParticipantLike = Stream | Participant,
> extends ProcessConsumerTransportsAudioParameters {
  breakoutRooms: BreakoutParticipantLike[][];
  ref_participants: ParticipantLike[];
  allAudioStreams: TMediaEntry[];
  participants: ParticipantLike[];
  islevel: string;
  eventType: EventType;
  consumerTransports: TTransport[];
  limitedBreakRoom: BreakoutParticipantLike[];
  hostNewRoom: number;
  member: string;
  updateLimitedBreakRoom: (limitedBreakRoom: BreakoutParticipantLike[]) => void;

  // mediasfu functions
  processConsumerTransportsAudio: (options: {
    consumerTransports: TTransport[];
    lStreams: TMediaEntry[];
    parameters: ProcessConsumerTransportsAudioParameters;
  }) => Promise<void>;
  getUpdatedAllParams: () => ResumePauseAudioStreamsParameters<TTransport, TMediaEntry>;
  [key: string]: any;
}

export interface ResumePauseAudioStreamsOptions<
  TTransport extends AudioTransportLike = Transport,
  TMediaEntry extends MediaEntryLike | ParticipantLike = Stream | Participant,
> {
  breakRoom?: number;
  inBreakRoom?: boolean;
  parameters: ResumePauseAudioStreamsParameters<TTransport, TMediaEntry>;
}

// Export the type definition for the function
export type ResumePauseAudioStreamsType = (
  options: ResumePauseAudioStreamsOptions
) => Promise<void>;

/**
 * Resumes or pauses audio streams based on the provided options.
 *
 * @param {ResumePauseAudioStreamsOptions} options - The options for resuming or pausing audio streams.
 * @param {number} [options.breakRoom=-1] - The ID of the break room.
 * @param {boolean} [options.inBreakRoom=false] - Indicates if the participant is in a break room.
 * @param {ResumePauseAudioStreamsParameters} options.parameters - The parameters required for processing audio streams.
 *
 * @returns {Promise<void>} A promise that resolves when the audio streams have been processed.
 *
 * @throws Will log an error message if there is an issue processing the audio streams.
 *
 * @example
 * ```typescript
 * await resumePauseAudioStreams({
 *   breakRoom: 1,
 *   inBreakRoom: true,
 *   parameters: {
 *     // ...parameters here
 *   },
 * });
 * ```
 */

export const resumePauseAudioStreams = async <
  TTransport extends AudioTransportLike = Transport,
  TMediaEntry extends MediaEntryLike | ParticipantLike = Stream | Participant,
>({
  breakRoom = -1,
  inBreakRoom = false,
  parameters,
}: ResumePauseAudioStreamsOptions<TTransport, TMediaEntry>): Promise<void> => {
  const { getUpdatedAllParams } = parameters;
  parameters = getUpdatedAllParams();

  const {
    breakoutRooms,
    ref_participants,
    allAudioStreams,
    participants,
    islevel,
    eventType,
    consumerTransports,
    hostNewRoom,
    member,
    updateLimitedBreakRoom,
    processConsumerTransportsAudio,
  } = parameters;

  let room: BreakoutParticipantLike[] = [];
  let currentStreams: TMediaEntry[] = [];
  // Determine the room based on breakout status
  if (inBreakRoom && breakRoom !== -1) {
    room = breakoutRooms[breakRoom];
  } else {
    // Whoever came in since the page was laid out is in the main room as well.
    const listed = new Set(ref_participants.map((participant) => participant.name));
    room = [...ref_participants, ...participants.filter((participant) => !listed.has(participant.name))]
    .filter((participant) =>
      !breakoutRooms
        .flat()
        .map((obj) => obj.name)
        .includes(participant!.name)
    )
    .map(({ name, breakRoom }) => ({ name, breakRoom }));
  
  }

  updateLimitedBreakRoom(room);

  try {
    let addHostAudio = false;

    if (islevel !== "2" && eventType === "conference") {
      const roomMember = breakoutRooms.find((r) =>
        r.find((p) => p.name === member)
      );
      let memberBreakRoom = -1;
      if (roomMember) {
        memberBreakRoom = breakoutRooms.indexOf(roomMember);
      }

      if (
        (inBreakRoom && breakRoom !== hostNewRoom) ||
        (!inBreakRoom && hostNewRoom !== -1 && hostNewRoom !== memberBreakRoom)
      ) {
        const host = participants.find((obj) => obj.islevel === "2");
        // Remove the host from the room
        room = room.filter((participant) => participant.name !== host?.name);
      } else {
        if (
          (inBreakRoom && breakRoom === hostNewRoom) ||
          (!inBreakRoom && hostNewRoom === -1) ||
          (!inBreakRoom &&
            hostNewRoom === memberBreakRoom &&
            memberBreakRoom !== -1)
        ) {
          addHostAudio = true;
        }
      }
    }

    // Muted people carry no sound id: they are found by the name kept with their sound. ref_participants is renewed only
    // when the page is laid out, so participants come first.
    const people = [...participants, ...ref_participants] as any[];
    const owners = ownersOfSounds(parameters, people);
    const ownerName = (stream: TMediaEntry) => {
      const id = stream.producerId || (stream as { audioID?: string | null }).audioID;
      return id ? (owners.get(id) ?? people.find((obj) => obj.audioID === id))?.name : undefined;
    };
    const inRoom = new Set(room.map((participant) => participant.name));
    currentStreams.push(...allAudioStreams.filter((stream) => inRoom.has(ownerName(stream) ?? "")));

    // If webinar, add the host audio stream if it is not in the currentStreams
    if (islevel !== "2" && (eventType === "webinar" || addHostAudio)) {
      const host = participants.find((obj) => obj.islevel === "2");
      const hostStream = allAudioStreams.find(
        (obj) => !!obj.producerId && !!host && ownerName(obj) === host.name
      );
      if (hostStream && !currentStreams.includes(hostStream)) {
        currentStreams.push(hostStream);
        if (!room.map((obj) => obj.name).includes(host?.name ?? "")) {
          room.push({ name: host?.name || "", breakRoom: -1 });
        }
        updateLimitedBreakRoom(room);
      }
    }

    // A translated voice goes where its speaker goes. It has an id of its own, so no participant carries it.
    const { speakerTranslationStates } = parameters;
    if (parameters.activeTranslationProducerIds?.size) {
      const idsOf = new Map<string, string[]>();
      const known = (name: string | undefined, id: string) => { if (name) idsOf.set(name, [...(idsOf.get(name) ?? []), id]); };
      owners.forEach((owner, id) => known(owner.name, id));
      people.forEach((person) => { if (person.audioID && !owners.has(person.audioID)) known(person.name, person.audioID); });
      for (const { name } of room) {
        const originals = new Set<string | undefined>(idsOf.get(name));
        speakerTranslationStates?.forEach((state: { speakerId?: string; speakerName?: string; originalProducerId?: string }) => {
          if (state?.speakerName === name || state?.speakerId === name) originals.add(state.originalProducerId);
        });
        originals.forEach((original) => {
          const producerId = translatedVoiceOf(original, parameters);
          if (producerId) currentStreams.push({ producerId } as TMediaEntry);
        });
      }
    }

    await processConsumerTransportsAudio({
      consumerTransports,
      lStreams: currentStreams,
      parameters,
    });
  } catch (error) {
    console.log('Error in resumePauseAudioStreams:', error);
  }
};
