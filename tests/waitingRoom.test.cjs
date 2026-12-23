// Waiting room for REST/SDK guests (wait-room-api-v1, Oct 2026): joinRoomOnMediaSFU waits for the host's decision.
// Run: node tests/waitingRoom.test.cjs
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
      exports, console, Date, Promise, Map, Set, Object, Error, JSON, String, Math, ...globals,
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

const secret = 'a'.repeat(64);
const apiKey = 'b'.repeat(64);
const respond = (status, body) => ({ status, ok: status < 300, json: async () => body });

(async () => {
  // 1. A waiting join polls waitStatus and resolves as a normal join once admitted.
  {
    const answers = [
      respond(200, { waiting: true, roomName: 's123abc', userName: 'guest1', secret, link: null, success: true }),
      respond(200, { status: 'waiting', waiting: true, success: true }),
      respond(200, { status: 'admitted', roomName: 's123abc', secret, link: 'https://sp00901.mediasfu.com', publicURL: 'u' }),
    ];
    const bodies = [];
    const fetch = async (_url, init) => { bodies.push(JSON.parse(init.body)); return answers.shift(); };
    const load = makeLoader({ fetch, setTimeout: (fn) => { fn(); return 0; }, clearTimeout: () => {} });
    const { joinRoomOnMediaSFU } = load('src/methods/utils/joinRoomOnMediaSFU.ts');
    const result = await joinRoomOnMediaSFU({
      payload: { action: 'join', meetingID: 's123abc', userName: 'guest1' }, apiUserName: 'acct123', apiKey,
    });
    assert.equal(result.success, true);
    assert.equal(result.data.link, 'https://sp00901.mediasfu.com');
    assert.equal(result.data.waiting, false);
    assert.deepEqual(bodies[1], { action: 'waitStatus', meetingID: 's123abc', userName: 'guest1', secret });
  }
  // 2. Declined: the join fails with the declined message.
  {
    const answers = [
      respond(200, { waiting: true, roomName: 's123abc', userName: 'guest1', secret, link: null, success: true }),
      respond(403, { status: 'declined', code: 'wait-declined' }),
    ];
    const load = makeLoader({ fetch: async () => answers.shift(), setTimeout: (fn) => { fn(); return 0; }, clearTimeout: () => {} });
    const { joinRoomOnMediaSFU } = load('src/methods/utils/joinRoomOnMediaSFU.ts');
    const { WAITING_ROOM_DECLINED_MESSAGE } = load('src/methods/utils/waitForRoomAdmission.ts');
    const result = await joinRoomOnMediaSFU({
      payload: { action: 'join', meetingID: 's123abc', userName: 'guest1' }, apiUserName: 'acct123', apiKey,
    });
    assert.equal(result.success, false);
    assert.equal(result.data.error, WAITING_ROOM_DECLINED_MESSAGE);
  }
  // 3. A normal join (no waiting room) is untouched: one request, data returned as is.
  {
    let calls = 0;
    const data = { roomName: 's123abc', secret, link: 'https://sp00901.mediasfu.com', success: true };
    const load = makeLoader({ fetch: async () => { calls += 1; return respond(200, data); }, setTimeout, clearTimeout });
    const { joinRoomOnMediaSFU } = load('src/methods/utils/joinRoomOnMediaSFU.ts');
    const result = await joinRoomOnMediaSFU({
      payload: { action: 'join', meetingID: 's123abc', userName: 'guest1' }, apiUserName: 'acct123', apiKey,
    });
    assert.equal(calls, 1);
    // The server's reply also comes back whole as raw (mediasfu-request-extra-v1).
    assert.equal(JSON.stringify(result), JSON.stringify({ data, success: true, raw: data }));
  }
  console.log('waitingRoom.test: 3 scenarios passed');
})().catch((error) => { console.error(error); process.exit(1); });
