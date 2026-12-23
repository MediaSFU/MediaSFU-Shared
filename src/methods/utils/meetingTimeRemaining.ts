import type { EventType, ShowAlert } from '../../types/types';

/**
 * Why the server is ending the room early, sent beside `timeRemaining` on `meetingTimeRemaining`.
 * - `"mediless-occupied"`: people are in the room but nobody has shared audio or video for 15 minutes. The server sends
 *   it to every member, in every event type (chat included), and ends the room when the time runs out unless someone
 *   turns on a microphone, camera or screen share.
 * Older servers send no reason, and the booked-duration countdown shows as before.
 */
export type MeetingTimeRemainingReason = 'mediless-occupied' | (string & {});

export interface MeetingTimeRemainingOptions {
  timeRemaining: number;
  showAlert?: ShowAlert;
  eventType: EventType;
  reason?: MeetingTimeRemainingReason;
}

export type MeetingTimeRemainingType = (options: MeetingTimeRemainingOptions) => Promise<void>;

/** A time in milliseconds as `m:ss`. */
export const formatMeetingTimeRemaining = (timeRemaining: number): string => {
  const ms = Math.max(0, Number(timeRemaining) || 0);
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

/** The sentence shown when the room ends because nobody shares audio or video. */
export const medialessWarningMessage = (timeRemaining: number): string =>
  `This room ends in ${formatMeetingTimeRemaining(timeRemaining)} unless someone shares audio or video.`;

/**
 * Shows the server's time-left warning.
 * - `reason: "mediless-occupied"`: "This room ends in 5:00 unless someone shares audio or video." in every event type.
 * - No reason: the booked-duration countdown, for non-chat event types.
 *
 * @param options Function options including the remaining time in milliseconds.
 * @returns A promise that resolves after the alert has been evaluated and dispatched.
 */
export const meetingTimeRemaining = async ({
  timeRemaining,
  showAlert,
  eventType,
  reason,
}: MeetingTimeRemainingOptions): Promise<void> => {
  if (reason === 'mediless-occupied') {
    showAlert?.({
      message: medialessWarningMessage(timeRemaining),
      type: 'danger',
      duration: 10000,
    });
    return;
  }

  const timeRemainingString = formatMeetingTimeRemaining(timeRemaining);

  if (eventType !== 'chat') {
    showAlert?.({
      message: `The event will end in ${timeRemainingString} minutes.`,
      type: 'success',
      duration: 3000,
    });
  }
};
