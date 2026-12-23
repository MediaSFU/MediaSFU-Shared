// Extras in, raw out (mediasfu-request-extra-v1, Dec 2026): `extra` fields reach the request body without overriding
// typed or protected fields, and the server's whole reply comes back as `raw` on success and on refusal.
// Run: node tests/requestExtraRaw.test.cjs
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
      exports, console, Date, Promise, Map, Set, Object, Error, JSON, String, Math, Array, setTimeout, clearTimeout, ...globals,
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

const apiUserName = 'acct123';
const apiKey = 'b'.repeat(64);
const respond = (status, body) => ({
  status,
  ok: status >= 200 && status < 300,
  json: async () => (typeof body === 'string' ? JSON.parse(body) : body),
  text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
});
function recorder(...answers) {
  const calls = [];
  const fetch = async (url, init) => { calls.push({ url, init }); return answers.shift(); };
  return { calls, fetch };
}

(async () => {
  let passed = 0;
  // 1. The body builder: extra fills unset fields only; typed and protected fields win.
  {
    const { buildMediaSFURequestBody } = makeLoader({})('src/methods/utils/mediaSFURequest.ts');
    const body = buildMediaSFURequestBody({
      action: 'create', userName: 'host01', duration: 60, capacity: 4, eventType: undefined,
      extra: { futureFlag: true, duration: 999, eventType: 'webinar', action: 'join', userName: 'mallory', apiKey: 'x', meetingID: 'other' },
    });
    assert.deepEqual({ ...body }, { action: 'create', userName: 'host01', duration: 60, capacity: 4, eventType: 'webinar', futureFlag: true });
    passed += 1;
  }
  // 2. Create: an unknown extra field reaches the request body; the unknown reply fields survive in raw.
  {
    const reply = { message: 'Room created successfully', roomName: 's123abc', publicURL: 'https://meeting.mediasfu.com/meet/s123abc',
      link: 'https://sp00001.mediasfu.com', secret: 'c'.repeat(64), success: true, futureReply: { nested: [1, 2] } };
    const { calls, fetch } = recorder(respond(201, reply));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({
      payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01', extra: { futureFlag: 'on', capacity: 50 } },
      apiUserName, apiKey,
    });
    const sent = JSON.parse(calls[0].init.body);
    assert.equal(sent.futureFlag, 'on');
    assert.equal(sent.capacity, 4, 'a typed field is not overwritten');
    assert.equal('extra' in sent, false, 'the extra map itself is not sent');
    assert.equal(result.success, true);
    assert.deepEqual(result.raw.futureReply, { nested: [1, 2] });
    assert.equal(result.data.roomName, 's123abc');
    result.data.roomName = 'changed';
    assert.equal(result.raw.roomName, 's123abc', 'raw is its own copy');
    passed += 1;
  }
  // 3. A refused create keeps the code, the status and the whole reply.
  {
    const refusal = { error: 'Not enough sign credit.', code: 'SIGN_CREDITS_REQUIRED', needUsd: 1.2, futureHint: 'top-up' };
    const { fetch } = recorder(respond(402, refusal));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({ payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
    assert.equal(result.success, false);
    assert.deepEqual({ ...result.data }, { error: 'Unable to create room, Not enough sign credit.', status: 402, code: 'SIGN_CREDITS_REQUIRED' });
    assert.deepEqual({ ...result.raw }, refusal);
    passed += 1;
  }
  // 4. Join: extra reaches the body, the reply survives in raw, and a refusal keeps code, status and raw.
  {
    const reply = { message: 'Room joined successfully', roomName: 's123abc', publicURL: 'u', link: 'l', secret: 'd'.repeat(64), success: true, futureReply: 7 };
    const { calls, fetch } = recorder(respond(200, reply), respond(403, { error: 'Room is locked', code: 'ROOM_LOCKED', futureHint: 'ask the host' }));
    const { joinRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/joinRoomOnMediaSFU.ts');
    const joined = await joinRoomOnMediaSFU({
      payload: { action: 'join', meetingID: 's123abc', userName: 'guest1', extra: { futureFlag: 1, meetingID: 'other' } }, apiUserName, apiKey,
    });
    const sent = JSON.parse(calls[0].init.body);
    assert.equal(sent.futureFlag, 1);
    assert.equal(sent.meetingID, 's123abc');
    assert.equal(joined.raw.futureReply, 7);
    const refused = await joinRoomOnMediaSFU({ payload: { action: 'join', meetingID: 's123abd', userName: 'guest2' }, apiUserName, apiKey });
    assert.deepEqual({ ...refused.data }, { error: 'Unable to join room, Room is locked', status: 403, code: 'ROOM_LOCKED' });
    assert.equal(refused.raw.futureHint, 'ask the host');
    passed += 1;
  }
  // 5. Sign assist: raw on success and refusal; stop sends extra as its body, the status read sends none.
  {
    const status = { state: 'ended', room: 's123abc', minutes: 3, chargedUsd: 0.66, ratePerMinuteUsd: 0.22, maxMinutes: 60, avatar: true,
      signers: [], voice: false, stopReason: 'stopped_by_api', startedAt: null, endedAt: null };
    const { calls, fetch } = recorder(
      respond(200, { signAssist: status, futureReply: 'x' }),
      respond(404, { error: 'No sign assistant in this room', code: 'SIGN_ASSIST_NOT_FOUND', futureHint: 'y' }),
    );
    const { stopSignAssistOnMediaSFU, getSignAssistOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const stopped = await stopSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey, extra: { reasonNote: 'host left', action: 'x' } });
    assert.equal(stopped.raw.futureReply, 'x');
    assert.deepEqual(JSON.parse(calls[0].init.body), { reasonNote: 'host left' });
    const missing = await getSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey, extra: { ignored: true } });
    assert.equal(calls[1].init.body, undefined);
    assert.equal(missing.data.code, 'SIGN_ASSIST_NOT_FOUND');
    assert.equal(missing.raw.futureHint, 'y');
    passed += 1;
  }
  // 6. A reply that is not JSON keeps the old message and has no raw.
  {
    const { fetch } = recorder(respond(502, '<html>Bad gateway</html>'));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({ payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
    assert.deepEqual({ ...result.data }, { error: 'Unable to create room, HTTP error! Status: 502', status: 502 });
    assert.equal(result.raw, undefined);
    passed += 1;
  }
  console.log(`requestExtraRaw.test: ${passed} scenarios passed`);
})().catch((error) => { console.error(error); process.exit(1); });
