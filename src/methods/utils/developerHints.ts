/**
 * Messages for the developer who is wiring up a room. They never change what the SDK does.
 */

/** Why a room could not be created or joined, given to `onPreJoinError`. */
export interface PreJoinError {
  /** What was being done: creating a room, joining one, or reading the start options. */
  action: 'create' | 'join' | 'start';
  /** A sentence you can show or log. */
  message: string;
  /** The server's refusal code, when it sent one. */
  code?: string;
  /** The HTTP status of a refused request, when there was one. */
  status?: number;
}

/** Called when a room could not be created or joined. */
export type OnPreJoinErrorType = (error: PreJoinError) => void;

const shown = new Set<string>();

/** Writes a hint to the console, once per app for each `id`. */
export const hintOnce = (id: string, message: string): void => {
  if (shown.has(id)) return;
  shown.add(id);
  console.warn(`[MediaSFU] ${message}`);
};

/** For tests: forget which hints were shown. */
export const resetDeveloperHints = (): void => shown.clear();

/** Said when a request to MediaSFU Cloud is not even sent, because the two values can't be right. */
export const hintCredentials = (): void =>
  hintOnce(
    'credentials',
    'The room request was not sent: `credentials` is missing or is still a placeholder. `apiUserName` has 6 or more '
      + 'characters and `apiKey` has exactly 64. Copy both from https://mediasfu.com/api-keys. In an app that other '
      + 'people can open, keep the key on your server and pass `createMediaSFURoom` and `joinMediaSFURoom` instead: '
      + 'https://mediasfu.com/docs/usage/secure-backend-proxy/',
  );

/** Said when `returnUI` is false and nothing says which room to start: the SDK waits, and the page stays empty. */
export const hintHeadlessStart = (): void =>
  hintOnce(
    'headless-start',
    'With `returnUI` off, the room needs `noUIPreJoinOptions`, or no room starts. To create one: { action: "create", userName, '
      + 'duration, capacity, eventType }. To join one: { action: "join", meetingID, userName }.',
  );

/** With no join form on the screen, a failed create or join is told to the app, or else written to the console. */
export const reportPreJoinError = (
  error: PreJoinError,
  { returnUI, onPreJoinError }: { returnUI: boolean; onPreJoinError?: OnPreJoinErrorType },
): void => {
  if (onPreJoinError) {
    onPreJoinError(error);
  } else if (!returnUI) {
    console.error(`[MediaSFU] ${error.message} Pass \`onPreJoinError\` to show this in your own screen.`);
  }
};
