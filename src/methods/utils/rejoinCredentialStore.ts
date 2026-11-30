/**
 * Memory of the room credential this client last received for a room and name, so a reload (web) or an app restart
 * (native) can rejoin as the same participant.
 *
 * MediaSFU keeps a participant's 3 most recent room credentials valid (servers with participant-rejoin-v1). On the next
 * REST join for the same room and name, `joinRoomOnMediaSFU` sends the stored credential as `rejoinSecret`, which lets
 * the server re-admit the same participant even while the old connection is still registered. If the server still
 * refuses the name ("Name is already taken", an older server), the stored credential itself is reused.
 *
 * Storage:
 * - Web: `sessionStorage` (this tab only, cleared when the tab closes).
 * - Native / custom: call `setRejoinCredentialStorage(store)` with any `getItem`/`setItem`/`removeItem` store, sync or
 *   async (AsyncStorage fits as is), or `createMemoryRejoinCredentialStorage()` for the app session only.
 * - Without a store (SSR, a server process) nothing is kept.
 *
 * Entries never live longer than 24 hours, and every storage failure is ignored.
 */

export interface StoredRejoinCredential {
  roomName: string;
  userName: string;
  secret: string;
  link?: string;
  publicURL?: string;
  storedAt: number;
}

/** A key/value store for rejoin credentials. Methods may be synchronous or return promises. */
export interface RejoinCredentialStorage {
  getItem: (key: string) => string | null | undefined | Promise<string | null | undefined>;
  setItem: (key: string, value: string) => void | Promise<void>;
  removeItem: (key: string) => void | Promise<void>;
}

const PREFIX = 'mediasfu:rejoin:';
export const REJOIN_CREDENTIAL_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const SECRET_PATTERN = /^[a-f0-9]{64}$/i;

let customStorage: RejoinCredentialStorage | null | undefined;
// Mirror of writes to an asynchronous store, so synchronous reads in the same app session still see them.
const asyncMirror = new Map<string, string>();

const keyFor = (roomName: string, userName: string): string =>
  `${PREFIX}${String(roomName).trim().toLowerCase()}:${String(userName).trim().toLowerCase()}`;

const isThenable = (value: unknown): value is Promise<unknown> =>
  !!value && typeof (value as { then?: unknown }).then === 'function';

const swallow = (value: unknown): void => {
  if (isThenable(value)) value.then(undefined, () => undefined);
};

const browserSessionStorage = (): RejoinCredentialStorage | null => {
  try {
    return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage : null;
  } catch {
    return null;
  }
};

const storage = (): RejoinCredentialStorage | null =>
  customStorage !== undefined ? customStorage : browserSessionStorage();

/**
 * Chooses where rejoin credentials are kept. Pass `null` to keep none, or `undefined` to restore the default
 * (`sessionStorage` on web, nothing elsewhere).
 *
 * @example
 * ```typescript
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 * setRejoinCredentialStorage(AsyncStorage);
 * ```
 */
export const setRejoinCredentialStorage = (store: RejoinCredentialStorage | null | undefined): void => {
  customStorage = store;
  asyncMirror.clear();
};

/** An in-memory store: credentials last for the app session only. */
export const createMemoryRejoinCredentialStorage = (): RejoinCredentialStorage => {
  const values = new Map<string, string>();
  return {
    getItem: (key) => (values.has(key) ? (values.get(key) as string) : null),
    setItem: (key, value) => {
      values.set(key, value);
    },
    removeItem: (key) => {
      values.delete(key);
    },
  };
};

const parseEntry = (raw: string | null | undefined): StoredRejoinCredential | null => {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as StoredRejoinCredential;
    if (!value || typeof value.secret !== 'string' || !SECRET_PATTERN.test(value.secret)) return null;
    if (Date.now() - Number(value.storedAt || 0) > REJOIN_CREDENTIAL_MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
};

const dropKey = (store: RejoinCredentialStorage | null, key: string): void => {
  asyncMirror.delete(key);
  if (!store) return;
  try {
    swallow(store.removeItem(key));
  } catch {
    // Nothing to do.
  }
};

/** Remembers the credential of a successful REST create/join. Invalid secrets are ignored. */
export const rememberRejoinCredential = (credential: Omit<StoredRejoinCredential, 'storedAt'>): void => {
  const store = storage();
  if (!store || !credential?.roomName || !credential?.userName || typeof credential.secret !== 'string') return;
  if (!SECRET_PATTERN.test(credential.secret)) return;
  const key = keyFor(credential.roomName, credential.userName);
  const value = JSON.stringify({ ...credential, storedAt: Date.now() });
  try {
    const result = store.setItem(key, value);
    if (isThenable(result)) {
      asyncMirror.set(key, value);
      swallow(result);
    }
  } catch {
    // Storage full or blocked: rejoin falls back to a fresh registration.
  }
};

/**
 * Reads the stored credential for a room and name, or `null` (none, expired or unreadable).
 * With an asynchronous store this only sees credentials remembered in the current app session; use
 * `readRejoinCredentialAsync` to read what an earlier session kept.
 */
export const readRejoinCredential = (roomName?: string, userName?: string): StoredRejoinCredential | null => {
  const store = storage();
  if (!store || !roomName || !userName) return null;
  const key = keyFor(roomName, userName);
  try {
    const raw = store.getItem(key);
    if (isThenable(raw)) {
      swallow(raw);
      const mirrored = parseEntry(asyncMirror.get(key));
      if (!mirrored && asyncMirror.has(key)) dropKey(store, key);
      return mirrored;
    }
    const value = parseEntry(raw);
    if (!value && raw) dropKey(store, key);
    return value;
  } catch {
    return null;
  }
};

/** Reads the stored credential from any store, including asynchronous ones (AsyncStorage). */
export const readRejoinCredentialAsync = async (
  roomName?: string,
  userName?: string,
): Promise<StoredRejoinCredential | null> => {
  const store = storage();
  if (!store || !roomName || !userName) return null;
  const key = keyFor(roomName, userName);
  try {
    const raw = (await store.getItem(key)) ?? asyncMirror.get(key);
    const value = parseEntry(raw);
    if (!value && raw) dropKey(store, key);
    return value;
  } catch {
    return null;
  }
};

/** Forgets the stored credential for a room and name. */
export const forgetRejoinCredential = (roomName?: string, userName?: string): void => {
  const store = storage();
  if (!store || !roomName || !userName) return;
  dropKey(store, keyFor(roomName, userName));
};
