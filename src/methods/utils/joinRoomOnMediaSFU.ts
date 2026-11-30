import type { CreateMediaSFURoomOptions, JoinMediaSFURoomOptions } from '../../types/types';
import { resolveMediaSFURoomApi } from './resolveMediaSFURoomApi';
import { waitForRoomAdmission, WAITING_ROOM_DECLINED_MESSAGE } from './waitForRoomAdmission';
import { readRejoinCredentialAsync, rememberRejoinCredential } from './rejoinCredentialStore';

export type CreateJoinRoomType = (options: {
  payload: CreateMediaSFURoomOptions | JoinMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  localLink?: string;
}) => Promise<{
  data: CreateJoinRoomResponse | CreateJoinRoomError | null;
  success: boolean;
}>;

export interface CreateJoinRoomResponse {
  message: string;
  roomName: string;
  secureCode?: string;
  publicURL: string;
  link: string;
  secret: string;
  success: boolean;
}

export interface CreateJoinRoomError {
  error: string;
  success?: boolean;
}

export type JoinRoomOnMediaSFUType = (options: {
  payload: JoinMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  localLink?: string;
}) => Promise<{
  data: CreateJoinRoomResponse | CreateJoinRoomError | null;
  success: boolean;
}>;

const readResponseError = async (response: Response, responseText?: string): Promise<string> => {
  const fallbackMessage = `HTTP error! Status: ${response.status}`;

  try {
    if (responseText === undefined) {
      responseText = await response.text();
    }

    if (!responseText) {
      return fallbackMessage;
    }

    const parsedResponse = JSON.parse(responseText) as { error?: string; message?: string };
    return parsedResponse.error || parsedResponse.message || responseText;
  } catch {
    return fallbackMessage;
  }
};

/**
 * Calls the MediaSFU join-room API and returns a normalized success/error result.
 *
 * This helper supports both cloud and self-hosted deployments through the
 * optional `localLink` override.
 *
 * @param options API request options including credentials and join payload.
 * @returns A result object containing either parsed response data or an error payload.
 *
 * @example
 * ```typescript
 * const result = await joinRoomOnMediaSFU({
 *   payload: { action: 'join', meetingID: 'room123', userName: 'Ada' },
 *   apiUserName: 'sampleuser',
 *   apiKey: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
 * });
 *
 * if (result.success) {
 *   console.log(result.data?.roomName);
 * }
 * ```
 */
export const joinRoomOnMediaSFU: CreateJoinRoomType = async ({
  payload,
  apiUserName,
  apiKey,
  localLink = '',
}) => {
  try {
    if (
      !apiUserName ||
      !apiKey ||
      apiUserName === 'yourAPIUSERNAME' ||
      apiKey === 'yourAPIKEY' ||
      apiKey.length !== 64 ||
      apiUserName.length < 6
    ) {
      return { data: { error: 'Invalid credentials' }, success: false };
    }

    const finalLink = resolveMediaSFURoomApi(localLink, 'joinRoom');

    // participant-rejoin-v1: after a reload or restart, prove this client is the same participant with the credential
    // it last received for this room and name. Older servers ignore the extra field.
    const join = payload as JoinMediaSFURoomOptions & { rejoinSecret?: string };
    const isJoin = join?.action === 'join';
    const stored = isJoin ? await readRejoinCredentialAsync(join.meetingID, join.userName) : null;
    const body = stored && !join.rejoinSecret ? { ...join, rejoinSecret: stored.secret } : payload;

    const response = await fetch(finalLink, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiUserName}:${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const refusalText = await response.text().catch(() => '');
      // The server still refuses the name (an older server, or the proof was not accepted): the stored credential
      // stays valid for the same participant, so reuse it. A revoked one (kick, ban) is refused when connecting.
      if (stored && /already taken/i.test(refusalText)) {
        return {
          data: {
            message: 'Room joined successfully',
            roomName: stored.roomName,
            publicURL: stored.publicURL || stored.link || '',
            link: stored.link || '',
            secret: stored.secret,
            success: true,
          },
          success: true,
        };
      }
      throw new Error(await readResponseError(response, refusalText));
    }

    let data = await response.json();
    // wait-room-api-v1: the room has a waiting room; wait here until the host decides, then continue the normal join.
    if (isJoin && data?.waiting === true && data?.secret) {
      const admission = await waitForRoomAdmission({
        roomName: data.roomName || join.meetingID,
        userName: data.userName || join.userName,
        secret: data.secret,
        apiUserName,
        apiKey,
        endpoint: finalLink,
      });
      if (admission.status !== 'admitted' || !admission.data) {
        return { data: { error: admission.error || WAITING_ROOM_DECLINED_MESSAGE }, success: false };
      }
      data = { ...data, ...admission.data, waiting: false, message: 'Room joined successfully', success: true };
    }
    if (data?.secret && (isJoin || data?.roomName)) {
      rememberRejoinCredential({
        roomName: data.roomName || join.meetingID,
        userName: data.userName || join.userName || '',
        secret: data.secret,
        link: data.link,
        publicURL: data.publicURL,
      });
    }
    return { data, success: true };
  } catch (error) {
    const errorMessage = (
      error as { reason?: string; message?: string }
    ).reason || (
      error as { reason?: string; message?: string }
    ).message || 'unknown error';
    return {
      data: { error: `Unable to join room, ${errorMessage}` },
      success: false,
    };
  }
};