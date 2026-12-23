import { hintCredentials } from './developerHints';
import type { CreateMediaSFURoomOptions, JoinMediaSFURoomOptions } from '../../types/types';
import type { SignAssistCreateResult } from '../../types/shared-base-types';
import { resolveMediaSFURoomApi } from './resolveMediaSFURoomApi';
import { buildMediaSFURequestBody, readMediaSFURefusal, readMediaSFUReply } from './mediaSFURequest';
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
  /** The server's whole JSON reply, as received, on success and on refusal. */
  raw?: Record<string, unknown>;
}>;

export interface CreateJoinRoomResponse {
  message: string;
  roomName: string;
  secureCode?: string;
  publicURL: string;
  link: string;
  secret: string;
  success: boolean;
  /** The sign-language assistant's state, when the create asked for `signAssist`. */
  signAssist?: SignAssistCreateResult;
}

export interface CreateJoinRoomError {
  error: string;
  success?: boolean;
  /** The server's refusal code, when it sent one (for example `SIGN_CREDITS_REQUIRED`). */
  code?: string;
  /** The HTTP status of a refused request. */
  status?: number;
}

export type JoinRoomOnMediaSFUType = (options: {
  payload: JoinMediaSFURoomOptions;
  apiUserName: string;
  apiKey: string;
  localLink?: string;
}) => Promise<{
  data: CreateJoinRoomResponse | CreateJoinRoomError | null;
  success: boolean;
  /** The server's whole JSON reply, as received, on success and on refusal. */
  raw?: Record<string, unknown>;
}>;

/** A refused join: the server's message and, when it sent them, its code and whole reply. */
class RoomRequestRefused extends Error {
  constructor(
    message: string,
    readonly code: string | undefined,
    readonly status: number,
    readonly raw: Record<string, unknown> | undefined,
  ) {
    super(message);
  }
}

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
      hintCredentials();
      return { data: { error: 'Invalid credentials' }, success: false };
    }

    const finalLink = resolveMediaSFURoomApi(localLink, 'joinRoom');

    // participant-rejoin-v1: after a reload or restart, prove this client is the same participant with the credential
    // it last received for this room and name. Older servers ignore the extra field.
    const join = payload as JoinMediaSFURoomOptions & { rejoinSecret?: string };
    const isJoin = join?.action === 'join';
    const stored = isJoin ? await readRejoinCredentialAsync(join.meetingID, join.userName) : null;
    // Typed fields as given, plus `extra` fields the typed ones do not set.
    const sent = buildMediaSFURequestBody(payload);
    const body = stored && !join.rejoinSecret ? { ...sent, rejoinSecret: stored.secret } : sent;

    const response = await fetch(finalLink, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiUserName}:${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    const reply = await readMediaSFUReply(response);
    if (!response.ok) {
      const refusalText = reply.text;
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
          ...(reply.raw ? { raw: reply.raw } : {}),
        };
      }
      const refusal = readMediaSFURefusal(reply, response.status);
      throw new RoomRequestRefused(refusal.message, refusal.code, response.status, reply.raw);
    }
    if (!reply.body || typeof reply.body !== 'object') {
      throw new Error('Room service returned an invalid response.');
    }

    let data = reply.body as Record<string, any>;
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
        return {
          data: { error: admission.error || WAITING_ROOM_DECLINED_MESSAGE },
          success: false,
          ...(reply.raw ? { raw: reply.raw } : {}),
        };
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
    return reply.raw
      ? { data: data as CreateJoinRoomResponse, success: true, raw: reply.raw }
      : { data: data as CreateJoinRoomResponse, success: true };
  } catch (error) {
    const errorMessage = (
      error as { reason?: string; message?: string }
    ).reason || (
      error as { reason?: string; message?: string }
    ).message || 'unknown error';
    const refused: CreateJoinRoomError = { error: `Unable to join room, ${errorMessage}` };
    if (error instanceof RoomRequestRefused) {
      refused.status = error.status;
      if (error.code) refused.code = error.code;
      if (error.raw) return { data: refused, success: false, raw: error.raw };
    }
    return {
      data: refused,
      success: false,
    };
  }
};