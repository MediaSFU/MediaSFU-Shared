import { Stream, Transport, Participant, SleepType } from "../types/types";
import { sitsElsewhere } from "../methods/breakoutRooms/soundOwner";
import { translatedVoiceOf } from "./translationConsumerSwitch";

interface ProducerIdCarrier {
  producerId?: string | null;
}

const getProducerId = (value: unknown): string | null | undefined => {
  return (value as ProducerIdCarrier | null | undefined)?.producerId;
};

interface ConsumerLike {
  paused?: boolean;
  kind?: string;
  pause: () => unknown;
  resume: () => unknown;
}

interface SocketLike {
  emit: (
    event: string,
    payload: { serverConsumerId: string },
    callback?: ((payload?: { resumed: boolean }) => void | Promise<unknown>)
  ) => void;
}

interface TransportLike {
  producerId?: string | null;
  consumer?: ConsumerLike;
  socket_: SocketLike;
  serverConsumerTransportId: string;
}

// An original is held back only while this listener has a translated voice in its place.
const isOriginalAudioSuppressedByTranslation = (
  producerId: string | null | undefined,
  parameters: Record<string, any>,
): boolean => translatedVoiceOf(producerId, parameters) !== undefined;

export interface ProcessConsumerTransportsAudioParameters {

  // mediasfu functions
  sleep: SleepType;
  [key: string]: any;
}

export interface ProcessConsumerTransportsAudioOptions<
  TTransport extends TransportLike = Transport,
  TMediaEntry = Stream | Participant,
> {
  consumerTransports: TTransport[];
  lStreams: TMediaEntry[];
  parameters: ProcessConsumerTransportsAudioParameters;
}

// Export the type definition for the function
export type ProcessConsumerTransportsAudioType = <
  TTransport extends TransportLike = Transport,
  TMediaEntry = Stream | Participant,
>(options: ProcessConsumerTransportsAudioOptions<TTransport, TMediaEntry>) => Promise<void>;

/** What the newest look decided about a sound: play it or not. */
const wanted = new WeakMap<object, boolean>();

/**
 * Processes consumer transports for audio streams by pausing and resuming them based on their current state and the provided streams.
 *
 * @param {Object} options - The options for processing consumer transports.
 * @param {Array} options.consumerTransports - The list of consumer transports to process.
 * @param {Array} options.lStreams - The list of local streams to check against.
 * @param {Object} options.parameters - Additional parameters for processing.
 * @param {Function} options.parameters.sleep - A function to pause execution for a specified duration.
 *
 * @returns {Promise<void>} A promise that resolves when the processing is complete.
 *
 * @throws Will throw an error if there is an issue processing the consumer transports.
 *
 * @example
 * ```typescript
 * await processConsumerTransportsAudio({
 *   consumerTransports: [transport1, transport2],
 *   lStreams: [stream1, stream2],
 *   parameters: {
 *     sleep: sleepFunction,
 *   },
 * });
 * ```
 */

export const processConsumerTransportsAudio = async <
  TTransport extends TransportLike = Transport,
  TMediaEntry = Stream | Participant,
>({
  consumerTransports,
  lStreams,
  parameters,
}: ProcessConsumerTransportsAudioOptions<TTransport, TMediaEntry>): Promise<void> => {
  try {
    const { sleep } = parameters;

    // Function to check if the producerId is valid in the given stream arrays
    const isValidProducerId = (producerId: string | null | undefined, ...streamArrays: unknown[][]): boolean => {
      return (
        producerId !== null &&
        producerId !== "" &&
        streamArrays.some((streamArray) => {
          return (
            streamArray.length > 0 &&
          streamArray.some((stream) => getProducerId(stream) === producerId)
          );
        })
      );
    };

    // Get paused consumer transports that are audio
    const consumerTransportsToResume = consumerTransports.filter(
      (transport) =>
        isValidProducerId(transport.producerId, lStreams) &&
        !isOriginalAudioSuppressedByTranslation(transport.producerId, parameters) &&
        transport.consumer?.paused === true &&
        transport.consumer?.kind === "audio"
    );

    // Get unpaused consumer transports that are audio
    const consumerTransportsToPause = consumerTransports.filter(
      (transport) =>
        transport.producerId &&
        transport.producerId !== null &&
        transport.producerId !== "" &&
        (
          isOriginalAudioSuppressedByTranslation(transport.producerId, parameters) ||
          !lStreams.some(
            (stream) => getProducerId(stream) === transport.producerId
          )
        ) &&
        transport.consumer &&
        transport.consumer?.kind &&
        transport.consumer.paused !== true &&
        transport.consumer.kind === "audio"
    );

    // Each look waits a moment before it acts, and then for the server's answer. If another look begins meanwhile (groups
    // start: first the main page, then the listener's own group), the newer decision counts.
    for (const transport of consumerTransports) {
      if (transport.consumer) {
        wanted.set(
          transport.consumer as object,
          isValidProducerId(transport.producerId, lStreams) && !isOriginalAudioSuppressedByTranslation(transport.producerId, parameters)
        );
      }
    }

    await sleep({ms:100});

    // Emit consumer.pause() for each transport to pause
    for (const transport of consumerTransportsToPause.filter((one) => !wanted.get(one.consumer as object))) {
      transport.consumer?.pause();
      transport.socket_.emit(
        "consumer-pause",
        { serverConsumerId: transport.serverConsumerTransportId },
        async () => {
          // Handle the response if needed
        }
      );
    }

    // Emit consumer.resume() for each transport to resume
    for (const transport of consumerTransportsToResume.filter((one) => wanted.get(one.consumer as object))) {
      if (isOriginalAudioSuppressedByTranslation(transport.producerId, parameters)) {
        continue;
      }

      transport.socket_.emit(
        "consumer-resume",
        { serverConsumerId: transport.serverConsumerTransportId },
        async ({ resumed }: { resumed: boolean } = { resumed: false }) => {
          if (!resumed) return;
          if (sitsElsewhere(transport.producerId, parameters)) {
            transport.socket_.emit("consumer-pause", { serverConsumerId: transport.serverConsumerTransportId }, () => {});
          } else if (wanted.get(transport.consumer as object)) {
            transport.consumer?.resume();
          }
        }
      );
    }
  } catch (error) {
    console.error("Error in processConsumerTransportsAudio:", error);
  }
};

