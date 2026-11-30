// breakout-rooms-v2 (Nov 2026): display type kept in state, the server-owned timer, client validation, the
// participant's own room page; plus video quality tiers in the server's spelling.
// Run: node tests/breakoutRoomsV2.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');

// Fake timers shared by every loaded module.
let clock = 1_800_000_000_000;
const timers = [];
const fakeSetTimeout = (fn, ms) => { const t = { fn, at: clock + ms, done: false }; timers.push(t); return t; };
const fakeClearTimeout = (t) => { if (t) t.done = true; };
const FakeDate = { now: () => clock };
function advance(ms) {
  clock += ms;
  for (const t of timers) if (!t.done && t.at <= clock) { t.done = true; t.fn(); }
}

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
    exports, console, setTimeout: fakeSetTimeout, clearTimeout: fakeClearTimeout, Date: FakeDate, Promise, Map, Set,
    Object, Error, Math, Number, String, Array, JSON, Infinity,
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

const spy = (impl) => {
  const f = (...args) => { f.calls.push(args); return impl ? impl(...args) : undefined; };
  f.calls = [];
  return f;
};

const timer = load('src/methods/breakoutRooms/breakoutTimer.ts');
const { breakoutRoomUpdated } = load('src/methods/breakoutRooms/breakoutRoomUpdated.ts');
const { handleStartBreakout } = load('src/methods/breakoutRooms/handleStartBreakout.ts');

function makeParams(overrides = {}) {
  const state = {
    breakOutRoomStarted: false, breakOutRoomEnded: false, breakoutRooms: [], hostNewRoom: -1, islevel: '1',
    participantsAll: [], participants: [], meetingDisplayType: 'video', prevMeetingDisplayType: 'video',
    member: 'ann', mainRoomsLength: 1, currentUserPage: 0, paginatedStreams: [[]], ...overrides,
  };
  const params = {
    ...state,
    updateBreakoutRooms: spy((v) => { state.breakoutRooms = v; }),
    updateBreakOutRoomStarted: spy((v) => { state.breakOutRoomStarted = v; }),
    updateBreakOutRoomEnded: spy((v) => { state.breakOutRoomEnded = v; }),
    updateHostNewRoom: spy((v) => { state.hostNewRoom = v; }),
    updateMeetingDisplayType: spy((v) => { state.meetingDisplayType = v; }),
    updatePrevMeetingDisplayType: spy((v) => { state.prevMeetingDisplayType = v; }),
    updateCurrentUserPage: spy((v) => { state.currentUserPage = v; }),
    updateParticipantsAll: spy(), updateParticipants: spy(), updateUpdateMainWindow: spy(),
    onScreenChanges: spy(async () => {}), rePort: spy(async () => {}), showAlert: spy(),
  };
  params.getUpdatedAllParams = () => ({ ...params, ...state });
  return { params, state, next: () => ({ ...params, ...state }) };
}
const reset = () => { timer.clearBreakoutTimer(); timers.length = 0; };
const messages = (alert) => alert.calls.map((c) => c[0].message);
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('start keeps the display type in state; the end restores it', async () => {
  const { params, state, next } = makeParams({ meetingDisplayType: 'video' });
  await breakoutRoomUpdated({ data: { status: 'started', breakoutRooms: [[{ name: 'ann', breakRoom: 0 }]] }, parameters: params });
  assert.deepEqual(params.updatePrevMeetingDisplayType.calls[0], ['video']);
  assert.equal(state.meetingDisplayType, 'all');
  await breakoutRoomUpdated({ data: { status: 'ended', breakoutRooms: [] }, parameters: next() });
  assert.equal(state.meetingDisplayType, 'video');
});

test('timer: endsAt moves onto the client clock with serverNow; a timer-only update touches nothing else', async () => {
  reset();
  const { params } = makeParams({ breakOutRoomStarted: true });
  await breakoutRoomUpdated({
    data: { status: 'started', endsAt: clock - 5000 + 600000, serverNow: clock - 5000, timerSeconds: 600, timerOnly: true },
    parameters: params,
  });
  assert.equal(timer.breakoutRemainingMs(), 600000);
  assert.equal(timer.getBreakoutTimer().timerSeconds, 600);
  assert.equal(params.onScreenChanges.calls.length, 0);
  assert.equal(params.updateBreakoutRooms.calls.length, 0);
});

test('timer: the 60 s warning fires once; the end by timer says so and clears the countdown', async () => {
  reset();
  const { params, next } = makeParams();
  await breakoutRoomUpdated({ data: { status: 'started', breakoutRooms: [[{ name: 'ann', breakRoom: 0 }]], endsAt: clock + 90000, serverNow: clock, timerSeconds: 90 }, parameters: params });
  advance(29000);
  assert.ok(!messages(params.showAlert).some((m) => /60 seconds/.test(m)));
  advance(2000);
  assert.ok(messages(params.showAlert).includes('Returning to the main room in 60 seconds'));
  const later = next();
  await breakoutRoomUpdated({ data: { status: 'ended', breakoutRooms: [], endReason: 'timer' }, parameters: later });
  assert.ok(messages(later.showAlert).some((m) => /time is up/.test(m)));
  assert.equal(timer.breakoutRemainingMs(), null);
});

test('a participant opens their own room page on start and goes back to page 0 at the end', async () => {
  reset();
  const { params, state, next } = makeParams({ paginatedStreams: [[], [], []], mainRoomsLength: 1 });
  await breakoutRoomUpdated({ data: { status: 'started', breakoutRooms: [[{ name: 'cat', breakRoom: 0 }], [{ name: 'ann', breakRoom: 1 }]] }, parameters: params });
  // generatePageContent ran for page mainRoomsLength + 1 = 2 (it updates the page through the parameters).
  assert.ok(params.updateCurrentUserPage.calls.some((c) => c[0] === 2), 'page 2 opened');
  state.currentUserPage = 2;
  await breakoutRoomUpdated({ data: { status: 'ended', breakoutRooms: [] }, parameters: next() });
  assert.equal(state.currentUserPage, 0);
});

test('the host gets its room back from the server (hostBreakoutRoom) and from forHost', async () => {
  const { params, state, next } = makeParams({ islevel: '2', breakOutRoomStarted: true });
  await breakoutRoomUpdated({ data: { status: 'started', breakoutRooms: [[{ name: 'ann', breakRoom: 0 }], [{ name: 'cat', breakRoom: 1 }]], hostBreakoutRoom: 1 }, parameters: params });
  assert.equal(state.hostNewRoom, 1);
  await breakoutRoomUpdated({ data: { forHost: true, newRoom: 0 }, parameters: next() });
  assert.equal(state.hostNewRoom, 0);
});

test('formatBreakoutRemaining', () => {
  assert.equal(timer.formatBreakoutRemaining(null), '');
  assert.equal(timer.formatBreakoutRemaining(0), '0:00');
  assert.equal(timer.formatBreakoutRemaining(61000), '1:01');
  assert.equal(timer.formatBreakoutRemaining(3723000), '1:02:03');
});

test('validateBreakoutRooms: the server\'s rules and reasons', () => {
  const r = (...names) => names.map((name) => ({ name }));
  const v = (o) => JSON.parse(JSON.stringify(timer.validateBreakoutRooms(o)));
  assert.deepEqual(v({ rooms: [] }), { ok: false, reason: 'Add at least one breakout room' });
  assert.deepEqual(v({ rooms: [r('ann'), []] }), { ok: false, reason: 'Room 2 is empty' });
  assert.deepEqual(v({ rooms: [r('ann'), []], allowEmptyRooms: true }), { ok: true });
  assert.deepEqual(v({ rooms: [r('ann', 'ben'), r('cat', 'ann')] }), { ok: false, reason: 'ann is in both Room 1 and Room 2' });
  assert.deepEqual(v({ rooms: [r('ann', 'ann')] }), { ok: false, reason: 'ann is listed twice in Room 1' });
  assert.deepEqual(v({ rooms: [r('ann', 'ben', 'cat')], itemPageLimit: 2 }), { ok: false, reason: 'Room 1 has more than 2 participants' });
  assert.deepEqual(v({ rooms: [r('ann'), r('ben')], itemPageLimit: 2 }), { ok: true });
});

test('handleStartBreakout sends durationSeconds, keeps the display type and sets the timer from the answer', () => {
  reset();
  const emitted = [];
  const socket = { emit: (event, payload, ack) => { emitted.push([event, payload]); ack({ success: true, endsAt: clock + 300000, serverNow: clock }); } };
  const prev = spy();
  handleStartBreakout({
    socket, breakoutRooms: [[{ name: 'ann', breakRoom: 0 }]], newParticipantAction: 'manual', roomName: 's1',
    breakOutRoomStarted: false, breakOutRoomEnded: false, showAlert: spy(), updateBreakOutRoomStarted: spy(),
    updateBreakOutRoomEnded: spy(), onBreakoutRoomsClose: spy(), meetingDisplayType: 'media', updateMeetingDisplayType: spy(),
    updatePrevMeetingDisplayType: prev, durationSeconds: 300, itemPageLimit: 4,
  });
  assert.equal(emitted[0][0], 'startBreakout');
  assert.equal(emitted[0][1].durationSeconds, 300);
  assert.deepEqual(prev.calls[0], ['media']);
  assert.equal(timer.breakoutRemainingMs(), 300000);
});

test('handleStartBreakout refuses an invalid plan with the reason, sending nothing', () => {
  const emitted = [];
  const alert = spy();
  handleStartBreakout({
    socket: { emit: (...a) => emitted.push(a) }, breakoutRooms: [[{ name: 'ann' }], [{ name: 'ann' }]], newParticipantAction: 'manual',
    roomName: 's1', breakOutRoomStarted: false, breakOutRoomEnded: false, showAlert: alert, updateBreakOutRoomStarted: spy(),
    updateBreakOutRoomEnded: spy(), onBreakoutRoomsClose: spy(), meetingDisplayType: 'all', updateMeetingDisplayType: spy(), itemPageLimit: 4,
  });
  assert.equal(emitted.length, 0);
  assert.equal(alert.calls[0][0].message, 'ann is in both Room 1 and Room 2');
});

test('extendBreakoutTimer emits updateBreakoutTimer and applies the new deadline', () => {
  reset();
  timer.setBreakoutTimer({ endsAt: clock + 60000, serverNow: clock, timerSeconds: 600 });
  const emitted = [];
  timer.extendBreakoutTimer({ socket: { emit: (e, p, ack) => { emitted.push([e, p]); ack({ success: true, endsAt: clock + 360000, serverNow: clock }); } }, roomName: 's1', addSeconds: 300 });
  assert.deepEqual(JSON.parse(JSON.stringify(emitted[0])), ['updateBreakoutTimer', { roomName: 's1', addSeconds: 300 }]);
  assert.equal(timer.breakoutRemainingMs(), 360000);
});

test('video quality: any case maps to the server spelling', () => {
  const q = load('src/methods/utils/producer/videoQuality.ts');
  assert.equal(q.normalizeVideoQuality('qnhd'), 'QnHD');
  assert.equal(q.normalizeVideoQuality('HD'), 'hd');
  assert.equal(q.normalizeVideoQuality('4k'), undefined);
  const params = { targetResolution: 'qnhd', targetResolutionHost: 'HD' };
  assert.deepEqual(JSON.parse(JSON.stringify(q.withServerVideoQualities(params))), { targetResolution: 'QnHD', targetResolutionHost: 'hd' });
  assert.equal(params.targetResolution, 'qnhd');
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok -', name); } catch (e) { failed++; console.error('FAIL -', name, '\n', e); }
  }
  if (failed) { console.error(`${failed} failed`); process.exit(1); }
  console.log(`breakoutRoomsV2: ${tests.length}/${tests.length} passed`);
})();
