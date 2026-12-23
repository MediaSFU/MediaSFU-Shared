// Sign assist on room create (sign-assist-developer-v1, Dec 2026): signAssist reaches POST /v1/rooms, the answer's
// signAssist block reaches the app, a refused create keeps the server's code, and the status/stop helpers.
// Run: node tests/signAssist.test.cjs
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
      exports, console, Date, Promise, Map, Set, Object, Error, JSON, String, Math, setTimeout, clearTimeout, ...globals,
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
const created = {
  message: 'Room created successfully', roomName: 's123abc', publicURL: 'https://meeting.mediasfu.com/meet/s123abc',
  link: 'https://sp00001.mediasfu.com', secret: 'c'.repeat(64), success: true,
  signAssist: { state: 'joining', member: 'capsign', ratePerMinuteUsd: 0.22, maxMinutes: 60, avatar: true, signers: ['host01'], voice: false },
};
const status = {
  state: 'joined', room: 's123abc', minutes: 3, chargedUsd: 0.66, ratePerMinuteUsd: 0.22, maxMinutes: 60, avatar: true,
  signers: ['host01'], voice: false, stopReason: null, startedAt: '2026-12-04T10:00:00.000Z', endedAt: null,
  captions: { url: 'https://bridge.example/api/sign-bridge/sessions/x/captions', token: 'tok', expiresAt: '2026-12-04T11:00:00.000Z' },
};

(async () => {
  let passed = 0;
  // 1. signAssist is sent as given, and the answer's signAssist block reaches the app.
  {
    const { calls, fetch } = recorder(respond(201, created));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const payload = { action: 'create', duration: 60, capacity: 4, userName: 'host01', signAssist: { avatar: true, required: false } };
    const result = await createRoomOnMediaSFU({ payload, apiUserName, apiKey });
    assert.equal(result.success, true);
    assert.deepEqual(JSON.parse(calls[0].init.body).signAssist, { avatar: true, required: false });
    assert.equal(result.data.signAssist.state, 'joining');
    assert.equal(result.data.signAssist.ratePerMinuteUsd, 0.22);
    passed += 1;
  }
  // 2. A refused create keeps the server's message, code and status (402 SIGN_CREDITS_REQUIRED).
  {
    const refusal = { error: 'Not enough sign credit. Buy sign credit in the dashboard.', code: 'SIGN_CREDITS_REQUIRED' };
    const { fetch } = recorder(respond(402, refusal));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({
      payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01', signAssist: true }, apiUserName, apiKey,
    });
    assert.equal(result.success, false);
    assert.deepEqual({ ...result.data }, {
      error: `Unable to create room, ${refusal.error}`, status: 402, code: 'SIGN_CREDITS_REQUIRED',
    });
    passed += 1;
  }
  // 3. A refusal with no JSON body keeps the old message, plus the status; no code.
  {
    const { fetch } = recorder(respond(503, ''));
    const { createRoomOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({ payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
    assert.deepEqual({ ...result.data }, { error: 'Unable to create room, HTTP error! Status: 503', status: 503 });
    passed += 1;
  }
  // 4. A network failure has no status or code.
  {
    const load = makeLoader({ fetch: async () => { throw new Error('Failed to fetch'); } });
    const { createRoomOnMediaSFU } = load('src/methods/utils/createRoomOnMediaSFU.ts');
    const result = await createRoomOnMediaSFU({ payload: { action: 'create', duration: 60, capacity: 4, userName: 'host01' }, apiUserName, apiKey });
    assert.deepEqual({ ...result.data }, { error: 'Unable to create room, Failed to fetch' });
    passed += 1;
  }
  // 5. Status read: GET /v1/rooms/:room/sign-assist with the account key.
  {
    const { calls, fetch } = recorder(respond(200, { signAssist: status }));
    const { getSignAssistOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await getSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey });
    assert.equal(result.success, true);
    assert.equal(result.data.state, 'joined');
    assert.equal(result.data.captions.token, 'tok');
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/rooms/s123abc/sign-assist');
    assert.equal(calls[0].init.method, 'GET');
    assert.equal(calls[0].init.headers.Authorization, `Bearer ${apiUserName}:${apiKey}`);
    passed += 1;
  }
  // 6. Stop: POST .../sign-assist/stop on a custom MediaSFU link.
  {
    const { calls, fetch } = recorder(respond(200, { signAssist: { ...status, state: 'ended', stopReason: 'stopped_by_api' } }));
    const { stopSignAssistOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await stopSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey, localLink: 'https://mediasfu.com/' });
    assert.equal(result.success, true);
    assert.equal(result.data.state, 'ended');
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/rooms/s123abc/sign-assist/stop');
    assert.equal(calls[0].init.method, 'POST');
    passed += 1;
  }
  // 7. No assistant in the room: the server's code comes through.
  {
    const { fetch } = recorder(respond(404, { error: 'No sign assistant in this room', code: 'SIGN_ASSIST_NOT_FOUND' }));
    const { getSignAssistOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await getSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey });
    assert.equal(result.success, false);
    assert.deepEqual({ ...result.data }, {
      error: 'Unable to read sign assist, No sign assistant in this room', status: 404, code: 'SIGN_ASSIST_NOT_FOUND',
    });
    passed += 1;
  }
  // 8. Community Edition links, bad room names and placeholder keys never reach the network.
  {
    const { calls, fetch } = recorder();
    const { getSignAssistOnMediaSFU, resolveSignAssistApi } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const ce = await getSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey, localLink: 'http://localhost:3000' });
    assert.equal(ce.data.code, 'SIGN_ASSIST_UNAVAILABLE');
    assert.equal((await getSignAssistOnMediaSFU({ roomName: '../x', apiUserName, apiKey })).data.error, 'Invalid room name');
    assert.equal((await getSignAssistOnMediaSFU({ roomName: 's123abc', apiUserName, apiKey: 'yourAPIKEY' })).data.error, 'Invalid credentials');
    assert.equal(calls.length, 0);
    assert.equal(resolveSignAssistApi('https://mediasfu.com/v1/rooms', 'r_1-ab'), 'https://mediasfu.com/v1/rooms/r_1-ab/sign-assist');
    passed += 1;
  }
  // 9. Signers change: POST .../sign-assist/signers with unique names; bad names never reach the network.
  {
    const { calls, fetch } = recorder(respond(200, { signAssist: { ...status, signers: ['host01', 'guest7'] } }));
    const { updateSignAssistSignersOnMediaSFU, SIGN_ASSIST_MAX_SIGNERS } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await updateSignAssistSignersOnMediaSFU({ roomName: 's123abc', signers: ['host01', 'guest7', 'guest7'], apiUserName, apiKey });
    assert.equal(result.success, true);
    assert.deepEqual([...result.data.signers], ['host01', 'guest7']);
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/rooms/s123abc/sign-assist/signers');
    assert.equal(calls[0].init.method, 'POST');
    assert.deepEqual(JSON.parse(calls[0].init.body), { signers: ['host01', 'guest7'] });
    for (const bad of [['capsign'], ['1abc'], ['a'], ['a1', 'b2', 'c3', 'd4', 'e5']]) {
      const refused = await updateSignAssistSignersOnMediaSFU({ roomName: 's123abc', signers: bad, apiUserName, apiKey });
      assert.equal(refused.data.code, 'SIGN_ASSIST_INVALID');
    }
    assert.equal(SIGN_ASSIST_MAX_SIGNERS, 4);
    assert.equal(calls.length, 1);
    passed += 1;
  }
  // 10. Sign languages: GET /v1/sign-assist/languages; avatar-only languages keep readsSigning false; CE never calls.
  {
    const list = { signLanguages: [
      { code: 'ase', label: 'American Sign Language (ASL)', short: 'ASL', readsSigning: true, default: true },
      { code: 'bfi', label: 'British Sign Language (BSL)', short: 'BSL', readsSigning: false },
      { label: 'no code' },
    ] };
    const { calls, fetch } = recorder(respond(200, list));
    const { getSignAssistLanguagesOnMediaSFU, resolveSignAssistLanguagesApi } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await getSignAssistLanguagesOnMediaSFU({ apiUserName, apiKey });
    assert.equal(result.success, true);
    assert.deepEqual(result.data.map((l) => [l.code, l.readsSigning, !!l.default]), [['ase', true, true], ['bfi', false, false]]);
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/sign-assist/languages');
    assert.equal(calls[0].init.headers.Authorization, `Bearer ${apiUserName}:${apiKey}`);
    assert.equal(resolveSignAssistLanguagesApi('https://mediasfu.com/v1/rooms'), 'https://mediasfu.com/v1/sign-assist/languages');
    assert.equal(resolveSignAssistLanguagesApi('http://localhost:3000'), null);
    const ce = await getSignAssistLanguagesOnMediaSFU({ apiUserName, apiKey, localLink: 'http://localhost:3000' });
    assert.equal(ce.data.code, 'SIGN_ASSIST_UNAVAILABLE');
    assert.equal(calls.length, 1);
    passed += 1;
  }
  // 11. An older MediaSFU without the languages route: a refusal with the status, never a throw.
  {
    const { fetch } = recorder(respond(404, { error: 'Not found' }));
    const { getSignAssistLanguagesOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const result = await getSignAssistLanguagesOnMediaSFU({ apiUserName, apiKey });
    assert.equal(result.success, false);
    assert.equal(result.data.status, 404);
    passed += 1;
  }
  // 12. Personal sign assist: the participant's room credential is the auth; the answer is read with safe defaults.
  {
    const answer = {
      personal: { member: 'guest7', signForMe: true, captionMySigning: false, inRoom: false,
        avatarView: { url: 'https://bridge.example/view', token: 'sav1.x.y', expiresAt: 1765450000000 }, captions: null },
      signAssist: { state: 'starting', origin: 'personal', avatar: true, signers: [], personalMembers: ['guest7'] },
    };
    const { calls, fetch } = recorder(respond(200, answer), respond(200, answer));
    const load = makeLoader({ fetch });
    const { requestPersonalSignAssistOnMediaSFU, getPersonalSignAssistOnMediaSFU } = load('src/methods/utils/personalSignAssistOnMediaSFU.ts');
    const secret = 'd'.repeat(64);
    const on = await requestPersonalSignAssistOnMediaSFU({ roomName: 's123abc', secret, signForMe: true });
    assert.equal(on.ok, true);
    assert.equal(on.personal.signForMe, true);
    assert.equal(on.personal.readByHost, false);
    assert.equal(on.personal.avatarView.token, 'sav1.x.y');
    assert.equal(on.signAssist.origin, 'personal');
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/rooms/s123abc/sign-assist/personal');
    assert.equal(calls[0].init.method, 'POST');
    assert.equal(calls[0].init.headers.Authorization, `MediaSFU-Room s123abc:${secret}`);
    assert.deepEqual(JSON.parse(calls[0].init.body), { signForMe: true });
    assert.equal(JSON.stringify(on).includes('Usd'), false); // members never get prices
    const read = await getPersonalSignAssistOnMediaSFU({ roomName: 's123abc', secret, apiBase: 'https://mediasfu.com/' });
    assert.equal(read.ok, true);
    assert.equal(calls[1].init.method, 'GET');
    assert.equal(calls[1].init.body, undefined);
    passed += 1;
  }
  // 13. Personal refusals resolve { ok: false, code, message, status }; nothing to send never reaches the network.
  {
    const { calls, fetch } = recorder(respond(403, { error: "The host doesn't allow personal sign assist in this room.", code: 'SIGN_ASSIST_PERSONAL_REFUSED' }));
    const { requestPersonalSignAssistOnMediaSFU } = makeLoader({ fetch })('src/methods/utils/personalSignAssistOnMediaSFU.ts');
    const refused = await requestPersonalSignAssistOnMediaSFU({ roomName: 's123abc', secret: 's', captionMySigning: true });
    assert.deepEqual({ ...refused }, {
      ok: false, code: 'SIGN_ASSIST_PERSONAL_REFUSED', message: "The host doesn't allow personal sign assist in this room.", status: 403,
    });
    assert.equal((await requestPersonalSignAssistOnMediaSFU({ roomName: 's123abc', secret: 's' })).code, 'SIGN_ASSIST_INVALID');
    assert.equal((await requestPersonalSignAssistOnMediaSFU({ roomName: 's123abc', secret: '', signForMe: true })).code, 'SIGN_ASSIST_NOT_A_MEMBER');
    assert.equal(calls.length, 1);
    passed += 1;
  }
  // 14. The private avatar tile: multipart JPEG parts are read by content-length, whatever the chunk split.
  {
    const { createSignAvatarFrameParser } = makeLoader({ fetch: async () => { throw new Error('no network'); } })('src/methods/utils/personalSignAssistOnMediaSFU.ts');
    const part = (bytes) => Buffer.concat([
      Buffer.from(`--frame\r\ncontent-type: image/jpeg\r\ncontent-length: ${bytes.length}\r\n\r\n`, 'latin1'), Buffer.from(bytes), Buffer.from('\r\n'),
    ]);
    const stream = Buffer.concat([part([0xff, 0xd8, 1, 2, 0xff, 0xd9]), part([0xff, 0xd8, 3, 0xff, 0xd9])]);
    const frames = [];
    const parser = createSignAvatarFrameParser((bytes) => frames.push(Array.from(bytes)));
    const push = parser.push || parser;
    for (let i = 0; i < stream.length; i += 5) push(new Uint8Array(stream.subarray(i, i + 5)));
    assert.deepEqual(frames, [[0xff, 0xd8, 1, 2, 0xff, 0xd9], [0xff, 0xd8, 3, 0xff, 0xd9]]);
    passed += 1;
  }
  // 14. The output language: only outputLanguage is posted, '' (English) is kept, a refusal keeps its code, and a missing
  // language never leaves.
  {
    const { calls, fetch } = recorder(
      respond(200, { signAssist: { ...status, outputLanguage: 'fr' } }),
      respond(200, { signAssist: { ...status, outputLanguage: '' } }),
      respond(400, { error: 'That language is not supported', code: 'SIGN_ASSIST_LANGUAGE_UNSUPPORTED' }),
    );
    const { updateSignAssistOutputLanguageOnMediaSFU: change } = makeLoader({ fetch })('src/methods/utils/signAssistOnMediaSFU.ts');
    const room = { roomName: 's123abc', apiUserName, apiKey };
    const french = await change({ ...room, outputLanguage: 'fr' });
    assert.equal(calls[0].url, 'https://mediasfu.com/v1/rooms/s123abc/sign-assist/output-language');
    assert.equal(calls[0].init.method, 'POST');
    assert.deepEqual(JSON.parse(calls[0].init.body), { outputLanguage: 'fr' });
    assert.equal(french.data.outputLanguage, 'fr');
    const english = await change({ ...room, outputLanguage: '' });
    assert.deepEqual(JSON.parse(calls[1].init.body), { outputLanguage: '' });
    assert.equal(english.data.outputLanguage, '');
    const refused = await change({ ...room, outputLanguage: 'xx' });
    assert.equal(refused.success, false);
    assert.equal(refused.data.code, 'SIGN_ASSIST_LANGUAGE_UNSUPPORTED');
    assert.equal((await change(room)).data.code, 'SIGN_ASSIST_INVALID');
    assert.equal(calls.length, 3);
    passed += 1;
  }
  console.log(`signAssist.test: ${passed} scenarios passed`);
})().catch((error) => { console.error(error); process.exit(1); });
