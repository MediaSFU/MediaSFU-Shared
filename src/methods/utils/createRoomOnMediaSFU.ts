import { hintCredentials } from './developerHints';
import type {
  CreateRoomOnMediaSFUOptions,
  CreateRoomOnMediaSFUType,
  PendingRequestStorage,
} from '../../types/types';
import type { CreateJoinRoomError, CreateJoinRoomResponse } from './joinRoomOnMediaSFU';
import { resolveMediaSFURoomApi } from './resolveMediaSFURoomApi';
import { buildMediaSFURequestBody, readMediaSFURefusal, readMediaSFUReply } from './mediaSFURequest';
import { rememberRejoinCredential } from './rejoinCredentialStore';
import { isDefiniteRoomAnswer, isMediaSFUCloudUrl, takeRoomRequestKey } from './roomRequestKey';
import type { RoomRequestKey } from './roomRequestKey';

/** A refused create: the server's message and, when it sent one, its code (for example SIGN_CREDITS_REQUIRED). */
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

const createBrowserPendingRequestStorage = (): PendingRequestStorage | undefined => {
  // Node 25 and later have a `localStorage` that can't store anything, and a page may forbid it. A create goes on without.
  try {
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') return undefined;
    localStorage.getItem('mediasfu_probe');
  } catch {
    return undefined;
  }

  return {
    getItem: async (key: string) => localStorage.getItem(key),
    setItem: async (key: string, value: string) => {
      localStorage.setItem(key, value);
    },
    removeItem: async (key: string) => {
      localStorage.removeItem(key);
    },
  };
};

/**
 * Calls the MediaSFU create-room API and guards against duplicate in-flight room requests.
 *
 * A short-lived `localStorage` marker is used to prevent accidental duplicate
 * submissions while a room create request is still pending.
 *
 * @param options API request options including credentials and create payload.
 * @returns A result object containing either parsed response data or an error payload.
 *
 * @example
 * ```typescript
 * const created = await createRoomOnMediaSFU({
 *   payload: {
 *     action: 'create',
 *     userName: 'Ada',
 *     duration: 60,
 *     capacity: 10,
 *   } as CreateMediaSFURoomOptions,
 *   apiUserName: 'sampleuser',
 *   apiKey: 'your-64-character-api-key',
 * });
 *
 * console.log(created.success);
 *
 * // With the sign-language assistant (MediaSFU Cloud, billed from sign credit):
 * const signed = await createRoomOnMediaSFU({
 *   payload: { action: 'create', userName: 'Ada', duration: 60, capacity: 10, signAssist: { avatar: true, required: false } },
 *   apiUserName: 'sampleuser',
 *   apiKey: 'your-64-character-api-key',
 * });
 * if (!signed.success && signed.data && 'code' in signed.data) console.log(signed.data.code); // e.g. SIGN_CREDITS_REQUIRED
 * else if (signed.data && 'signAssist' in signed.data) console.log(signed.data.signAssist?.state);
 * ```
 */
export const createRoomOnMediaSFU: CreateRoomOnMediaSFUType = async ({
  payload,
  apiUserName,
  apiKey,
  localLink = '',
  pendingRequestStorage,
  idempotencyKey,
}: CreateRoomOnMediaSFUOptions): Promise<{
  data: CreateJoinRoomResponse | CreateJoinRoomError | null;
  success: boolean;
  raw?: Record<string, unknown>;
}> => {
  const storage = pendingRequestStorage ?? createBrowserPendingRequestStorage();
  const roomIdentifier = `create_${payload.userName}_${payload.duration}_${payload.capacity}`;

  const pendingKey = `mediasfu_pending_${roomIdentifier}`;
  const pendingTimeout = 30 * 1000;
  let requestKey: RoomRequestKey | undefined;

  try {
    const pendingRequest = storage ? await storage.getItem(pendingKey) : null;
    if (storage && pendingRequest) {
      const pendingData = JSON.parse(pendingRequest) as { timestamp: number };
      const timeSincePending = Date.now() - pendingData.timestamp;

      if (timeSincePending < pendingTimeout) {
        return {
          data: { error: 'Room creation already in progress' },
          success: false,
        };
      }

      await storage.removeItem(pendingKey);
    }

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

    const finalLink = resolveMediaSFURoomApi(localLink, 'createRoom');

    if (storage) {
      await storage.setItem(pendingKey, JSON.stringify({
        timestamp: Date.now(),
        payload: {
          action: payload.action,
          userName: payload.userName,
          meetingID: 'create',
        },
      }));

      setTimeout(() => {
        storage.removeItem(pendingKey).catch(() => {
        });
      }, pendingTimeout);
    }

    // Typed fields as given, plus `extra` fields the typed ones do not set.
    const body = buildMediaSFURequestBody(payload);
    // Your own key as given; else one per new room, kept when the same request is repeated after a lost connection.
    if (!idempotencyKey && isMediaSFUCloudUrl(finalLink)) {
      requestKey = await takeRoomRequestKey({ url: finalLink, apiUserName, body, storage });
    }
    const sentKey = idempotencyKey || requestKey?.key;

    const response = await fetch(finalLink, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiUserName}:${apiKey}`,
        ...(sentKey ? { 'Idempotency-Key': sentKey } : {}),
      },
      body: JSON.stringify(body),
    });

    const reply = await readMediaSFUReply(response);
    if (!response.ok) {
      if (isDefiniteRoomAnswer(response.status)) await requestKey?.settle();
      // The server's own message and code (for example 402 SIGN_CREDITS_REQUIRED), not just the status.
      const refusal = readMediaSFURefusal(reply, response.status);
      throw new RoomRequestRefused(refusal.message, refusal.code, response.status, reply.raw);
    }
    if (!reply.body || typeof reply.body !== 'object') {
      throw new Error('Room service returned an invalid response.');
    }

    const data = reply.body as CreateJoinRoomResponse;
    await requestKey?.settle();
    if (storage) {
      await storage.removeItem(pendingKey);
    }
    // The host's own credential, so a reload or restart rejoins as the same host.
    if (data?.secret && data?.roomName) {
      rememberRejoinCredential({
        roomName: data.roomName,
        userName: (data as { userName?: string }).userName || (payload as { userName?: string }).userName || '',
        secret: data.secret,
        link: data.link,
        publicURL: data.publicURL,
      });
    }
    return reply.raw ? { data, success: true, raw: reply.raw } : { data, success: true };
  } catch (error) {
    if (storage) {
      try {
        await storage.removeItem(pendingKey);
      } catch {
      }
    }

    const errorMessage = (error as Error).message || 'unknown error';
    const refused: CreateJoinRoomError = { error: `Unable to create room, ${errorMessage}` };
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