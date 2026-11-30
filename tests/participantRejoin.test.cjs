// Participant rejoin (participant-rejoin-v1, spec DSFU2 docs/sdk-parity/README.md §10.4).
// Run: node tests/participantRejoin.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
function makeLoader(globals) {
  const cache = new Map();
  function load(relative) {
    const file = path.resolve(root, relative);
    if (cache.has(file)) return cache.get(file);
    const exports = {};
    cache.set(file, exports);
    const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    }).outputText;
    vm.runInNewContext(compiled, {
      exports, console, Date, Promise, Map, Set, Object, Error, JSON, String, Number, RegExp, Math, setTimeout, clearTimeout,
      ...globals,
      require: (name) => {
        if (name.startsWith('.')) {
          const base = path.resolve(path.dirname(file), name);
          const target = fs.existsSync(base + '.ts') ? base + '.ts' : path.join(base, 'index.ts');
          return load(path.relative(root, target));
        }
        return require(name);
      },
    }, { filename: file });
    return exports;
  }
  return load;
}

const apiUserName = 'sampleusr';
const apiKey = 'a'.repeat(64);
const secretA = 'b'.repeat(64);
const secretB = 'c'.repeat(64);
const ok = (body) => ({ ok: true, status: 200, json: async () => body, text: async () => JSON.stringify(body) });
const refused = (error) => ({ ok: false, status: 400, json: async () => ({ error }), text: async () => JSON.stringify({ error }) });

function memoryStorage() {
  const values = new Map();
  return {
    values,
    getItem: (k) => (values.has(k) ? values.get(k) : null),
    setItem: (k, v) => values.set(k, String(v)),
    removeItem: (k) => values.delete(k),
    clear: () => values.clear(),
  };
}

function fakeDom() {
  const byId = new Map();
  const make = (tag) => {
    const el = {
      tagName: tag.toUpperCase(), children: [], style: {}, attributes: {}, listeners: {}, textContent: '', parent: null,
      set id(v) { this._id = v; byId.set(v, this); }, get id() { return this._id; },
      setAttribute(k, v) { this.attributes[k] = v; },
      appendChild(c) { c.parent = this; this.children.push(c); return c; },
      addEventListener(t, fn) { this.listeners[t] = fn; },
      click() { this.listeners.click && this.listeners.click(); },
      focus() {},
      remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); if (this._id) byId.delete(this._id); },
    };
    return el;
  };
  const body = make('body');
  const textOf = (el) => [el.textContent, ...el.children.map(textOf)].join(' ');
  const find = (el, pred) => (pred(el) ? el : el.children.map((c) => find(c, pred)).find(Boolean));
  return {
    document: { body, createElement: make, getElementById: (id) => byId.get(id) || null },
    textOf: () => textOf(body),
    findButton: (label) => find(body, (el) => el.tagName === 'BUTTON' && el.textContent === label),
  };
}

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

(async () => {
  // ---- web: sessionStorage, DOM banner, window event --------------------------------------------------------------
  {
    const sessionStorage = memoryStorage();
    const dom = fakeDom();
    const listeners = {};
    class CustomEvent {
      constructor(type, init) { this.type = type; this.detail = init.detail; this.cancelable = init.cancelable; this.defaultPrevented = false; }
      preventDefault() { this.defaultPrevented = true; }
    }
    const window = {
      sessionStorage,
      location: { reload: () => { window.reloaded = (window.reloaded || 0) + 1; } },
      addEventListener: (t, fn) => { listeners[t] = fn; },
      removeEventListener: (t) => { delete listeners[t]; },
      dispatchEvent: (ev) => { if (listeners[ev.type]) listeners[ev.type](ev); return !ev.defaultPrevented; },
    };
    const calls = [];
    let nextResponse;
    const fetch = async (url, init) => { calls.push(JSON.parse(init.body)); return nextResponse(); };
    const load = makeLoader({ window, document: dom.document, CustomEvent, fetch });
    const store = load('src/methods/utils/rejoinCredentialStore.ts');
    const { joinRoomOnMediaSFU } = load('src/methods/utils/joinRoomOnMediaSFU.ts');
    const { createRoomOnMediaSFU } = load('src/methods/utils/createRoomOnMediaSFU.ts');
    const replaced = load('src/methods/socketReceive/sessionReplaced.ts');
    const { disconnect } = load('src/methods/socketReceive/disconnect.ts');
    const { joinRoom } = load('src/producers/producerEmits/joinRoom.ts');

    await test('credentials are kept per room and name, only for valid secrets', () => {
      store.rememberRejoinCredential({ roomName: 'Room123', userName: 'Guest01', secret: secretA, link: 'https://sp1.mediasfu.com' });
      store.rememberRejoinCredential({ roomName: 'room999', userName: 'guest01', secret: 'not-a-secret' });
      assert.equal(store.readRejoinCredential('room123', 'guest01').secret, secretA);
      assert.equal(store.readRejoinCredential('room123', 'other'), null);
      assert.equal(store.readRejoinCredential('room999', 'guest01'), null);
      store.forgetRejoinCredential('room123', 'guest01');
      assert.equal(store.readRejoinCredential('room123', 'guest01'), null);
    });

    await test('credentials expire after 24 hours', () => {
      store.rememberRejoinCredential({ roomName: 'room123', userName: 'guest01', secret: secretA });
      const key = 'mediasfu:rejoin:room123:guest01';
      const stored = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.setItem(key, JSON.stringify({ ...stored, storedAt: Date.now() - 25 * 60 * 60 * 1000 }));
      assert.equal(store.readRejoinCredential('room123', 'guest01'), null);
      assert.equal(sessionStorage.getItem(key), null, 'expired entry removed');
    });

    await test('storage failures are ignored', async () => {
      const broken = {
        getItem: () => { throw new Error('blocked'); },
        setItem: () => { throw new Error('full'); },
        removeItem: () => { throw new Error('blocked'); },
      };
      store.setRejoinCredentialStorage(broken);
      store.rememberRejoinCredential({ roomName: 'room123', userName: 'guest01', secret: secretA });
      assert.equal(store.readRejoinCredential('room123', 'guest01'), null);
      assert.equal(await store.readRejoinCredentialAsync('room123', 'guest01'), null);
      store.forgetRejoinCredential('room123', 'guest01');
      store.setRejoinCredentialStorage(undefined);
      sessionStorage.clear();
    });

    await test('a join remembers the credential and the next join proves it with rejoinSecret', async () => {
      nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
      await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretB, link: 'https://sp1.mediasfu.com', success: true });
      await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      assert.equal(calls[0].rejoinSecret, undefined);
      assert.equal(calls[1].rejoinSecret, secretA);
      assert.equal(store.readRejoinCredential('room123', 'guest01').secret, secretB);
    });

    await test('"Name is already taken" falls back to the stored credential; other refusals do not', async () => {
      sessionStorage.clear();
      store.rememberRejoinCredential({ roomName: 'room123', userName: 'guest01', secret: secretA, link: 'https://sp1.mediasfu.com' });
      nextResponse = () => refused('Name is already taken.');
      const reused = await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      assert.equal(reused.success, true);
      assert.equal(reused.data.secret, secretA);
      assert.equal(reused.data.link, 'https://sp1.mediasfu.com');
      nextResponse = () => refused('You are banned from this meeting.');
      const banned = await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      assert.equal(banned.success, false);
      assert.match(banned.data.error, /banned/);
      sessionStorage.clear();
      nextResponse = () => refused('Name is already taken.');
      const fresh = await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      assert.equal(fresh.success, false, 'no stored credential: the refusal stands');
      assert.match(fresh.data.error, /already taken/);
    });

    await test('a created room remembers the host credential', async () => {
      nextResponse = () => ok({ roomName: 'room777', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
      await createRoomOnMediaSFU({ payload: { action: 'create', duration: 30, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
      assert.equal(store.readRejoinCredential('room777', 'host01').secret, secretA);
    });

    await test('session-replaced shows the message with "Use this one", and the following disconnect stays quiet', async () => {
      const alerts = [];
      const showAlert = (a) => alerts.push(a);
      let tookOver = 0;
      await replaced.sessionReplaced({ data: { reason: 'joined-elsewhere' }, showAlert, useThisOne: () => { tookOver += 1; } });
      assert.equal(replaced.wasSessionReplaced(), true);
      assert.match(dom.textOf(), /You joined from another tab or device\./);
      await replaced.sessionReplaced({ data: { reason: 'joined-elsewhere' }, showAlert });
      assert.equal(dom.document.body.children.length, 1, 'shown once');
      await disconnect({ showAlert, onWeb: true, redirectURL: 'https://example.com/left' });
      assert.equal(alerts.length, 0, 'no generic disconnect alert');
      assert.equal(window.location.href, undefined, 'no redirect');
      dom.findButton('Use this one').click();
      assert.equal(tookOver, 1);
      assert.equal(dom.document.getElementById('mediasfu-session-replaced'), null);
      assert.equal(replaced.wasSessionReplaced(), false);
      await disconnect({ showAlert, onWeb: false });
      assert.equal(alerts.length, 1, 'a later ordinary disconnect alerts again');
    });

    await test('"Use this one" defaults to a page reload; apps can replace the UI by cancelling the window event', async () => {
      await replaced.sessionReplaced({ data: { reason: 'joined-elsewhere' } });
      dom.findButton('Use this one').click();
      assert.equal(window.reloaded, 1);
      let detail;
      window.addEventListener(replaced.SESSION_REPLACED_EVENT, (ev) => { detail = ev.detail; ev.preventDefault(); });
      await replaced.sessionReplaced({ data: { reason: 'newer-session', member: 'guest01' } });
      window.removeEventListener(replaced.SESSION_REPLACED_EVENT);
      assert.equal(dom.document.getElementById('mediasfu-session-replaced'), null);
      assert.equal(detail.message, replaced.SESSION_REPLACED_MESSAGE);
      assert.equal(detail.member, 'guest01');
      detail.useThisOne();
      assert.equal(window.reloaded, 2);
      replaced.clearSessionReplaced();
    });

    await test('a join refused with sessionReplaced rejects with the same sentence; joins never send sessionSeq', async () => {
      const emitted = [];
      const socket = { emit: (event, payload, ack) => { emitted.push(payload); ack({ success: false, sessionReplaced: true, reason: 'session-replaced', rtpCapabilities: null }); } };
      await assert.rejects(
        joinRoom({ socket, roomName: 's1234567', islevel: '1', member: 'guest01', sec: secretA, apiUserName }),
        /You joined from another tab or device\./,
      );
      assert.equal('sessionSeq' in emitted[0], false);
      const okSocket = { emit: (event, payload, ack) => ack({ success: true, rtpCapabilities: {}, sessionSeq: 7, supportsSessionReplace: true }) };
      const data = await joinRoom({ socket: okSocket, roomName: 's1234567', islevel: '1', member: 'guest01', sec: secretA, apiUserName });
      assert.equal(data.sessionSeq, 7, 'ack sessionSeq is kept on the result');
    });

    await test('an older server (no event, no rejoinSecret support) behaves as before', async () => {
      sessionStorage.clear();
      const alerts = [];
      await disconnect({ showAlert: (a) => alerts.push(a), onWeb: false });
      assert.equal(alerts.length, 1, 'ordinary disconnect alert unchanged');
      nextResponse = () => ok({ roomName: 'room555', userName: 'guest02', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
      const res = await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room555', userName: 'guest02' }, apiUserName, apiKey });
      assert.equal(res.success, true);
      assert.equal(calls[calls.length - 1].rejoinSecret, undefined, 'first join sends no proof');
    });
  }

  // ---- no DOM, async store (React Native shape) -------------------------------------------------------------------
  {
    const asyncValues = new Map();
    const asyncStore = {
      getItem: async (k) => (asyncValues.has(k) ? asyncValues.get(k) : null),
      setItem: async (k, v) => { asyncValues.set(k, v); },
      removeItem: async (k) => { asyncValues.delete(k); },
    };
    const calls = [];
    let nextResponse;
    const fetch = async (url, init) => { calls.push(JSON.parse(init.body)); return nextResponse(); };
    const load = makeLoader({ window: { }, fetch });
    const store = load('src/methods/utils/rejoinCredentialStore.ts');
    const { joinRoomOnMediaSFU } = load('src/methods/utils/joinRoomOnMediaSFU.ts');
    const replaced = load('src/methods/socketReceive/sessionReplaced.ts');

    await test('without a configured store nothing is kept (no sessionStorage)', () => {
      store.rememberRejoinCredential({ roomName: 'room123', userName: 'guest01', secret: secretA });
      assert.equal(store.readRejoinCredential('room123', 'guest01'), null);
    });

    await test('an async store (AsyncStorage) keeps credentials across app restarts', async () => {
      store.setRejoinCredentialStorage(asyncStore);
      nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretA, link: 'https://sp1.mediasfu.com', success: true });
      await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      await new Promise((r) => setTimeout(r, 0));
      assert.equal(asyncValues.size, 1);
      assert.equal(store.readRejoinCredential('room123', 'guest01').secret, secretA, 'sync read sees this session');
      store.setRejoinCredentialStorage(asyncStore); // "restart": the in-session mirror is gone
      assert.equal(store.readRejoinCredential('room123', 'guest01'), null);
      assert.equal((await store.readRejoinCredentialAsync('room123', 'guest01')).secret, secretA);
      nextResponse = () => ok({ roomName: 'room123', userName: 'guest01', secret: secretB, success: true });
      await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 'room123', userName: 'guest01' }, apiUserName, apiKey });
      assert.equal(calls[1].rejoinSecret, secretA);
      store.forgetRejoinCredential('room123', 'guest01');
      await new Promise((r) => setTimeout(r, 0));
      assert.equal(asyncValues.size, 0);
    });

    await test('the memory store lasts for the app session', () => {
      store.setRejoinCredentialStorage(store.createMemoryRejoinCredentialStorage());
      store.rememberRejoinCredential({ roomName: 'room123', userName: 'guest01', secret: secretA });
      assert.equal(store.readRejoinCredential('ROOM123', 'Guest01').secret, secretA);
    });

    await test('without a DOM, session-replaced falls back to showAlert and calls the app\'s useThisOne', async () => {
      const alerts = [];
      let tookOver = 0;
      await replaced.sessionReplaced({ data: { reason: 'joined-elsewhere' }, showAlert: (a) => alerts.push(a), useThisOne: () => { tookOver += 1; } });
      assert.equal(alerts.length, 1);
      assert.equal(alerts[0].message, replaced.SESSION_REPLACED_MESSAGE);
      assert.equal(replaced.wasSessionReplaced(), true);
      assert.equal(tookOver, 0, 'never rejoins on its own');
    });
  }

  // ---- exports ----------------------------------------------------------------------------------------------------
  await test('public exports exist in the web and native entry points', () => {
    for (const entry of ['src/index.ts', 'src/index.native.ts', 'src/methods/index.ts']) {
      const text = fs.readFileSync(path.join(root, entry), 'utf8');
      assert.match(text, /socketReceive\/sessionReplaced'/, entry);
      assert.match(text, /utils\/rejoinCredentialStore'/, entry);
    }
  });

  console.log(`\n${passed} passed`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
