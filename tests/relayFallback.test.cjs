// TURN relay fallback (turn-relay-v1, Nov 2026): relay restart when ICE stays stuck, blocked-network message,
// and the relay offer read beside `params` at both transport call sites.
// Run: node tests/relayFallback.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');

// Fake clock shared by the loaded modules and the tests.
function fakeClock() {
  let now = 1_000_000;
  let seq = 0;
  const timers = new Map();
  const clock = {
    setTimeout: (fn, ms = 0) => { const id = ++seq; timers.set(id, { at: now + ms, fn, seq: id }); return id; },
    clearTimeout: (id) => { timers.delete(id); },
    Date: { now: () => now },
    advance(ms) {
      const end = now + ms;
      for (;;) {
        const due = [...timers.entries()].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at || a[1].seq - b[1].seq)[0];
        if (!due) break;
        timers.delete(due[0]);
        now = due[1].at;
        due[1].fn();
      }
      now = end;
    },
  };
  return clock;
}

function makeLoader(clock, mocks = {}) {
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
      exports, console, Promise, Map, Set, WeakMap, WeakSet, Object, Error, JSON, String, Number, Array, Math, Boolean,
      setTimeout: clock.setTimeout, clearTimeout: clock.clearTimeout, Date: clock.Date,
      require: (name) => {
        if (mocks[name]) return mocks[name];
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

const servers = [{ urls: ['turns:turn-ca.mediasfu.com:443?transport=tcp'], username: '1:x', credential: 'c' }];
const calls = () => { const fn = (...args) => { fn.calls.push(args); }; fn.calls = []; return fn; };
const asyncCalls = () => { const fn = async (...args) => { fn.calls.push(args); }; fn.calls = []; return fn; };

function fakeTransport(id = 't1') {
  const transport = new EventEmitter();
  transport.id = id;
  transport.closed = false;
  transport.connectionState = 'new';
  transport.observer = new EventEmitter();
  transport.updateIceServers = asyncCalls();
  transport.restartIce = asyncCalls();
  transport.close = () => { transport.closed = true; };
  transport.getStats = async () => new Map([
    ['T', { id: 'T', type: 'transport', selectedCandidatePairId: 'P' }],
    ['P', { id: 'P', type: 'candidate-pair', localCandidateId: 'L' }],
    ['L', { id: 'L', type: 'local-candidate', candidateType: 'relay', protocol: 'udp', relayProtocol: 'tls' }],
  ]);
  return transport;
}
function fixture() {
  const transport = fakeTransport();
  const socket = new EventEmitter();
  socket.id = 's';
  socket.connected = true;
  const reports = [];
  socket.on('transport-ice-report', (r) => reports.push(r));
  return { transport, socket, reports };
}
const flush = async (n = 20) => { for (let i = 0; i < n; i++) await Promise.resolve(); };
const setState = (t, s) => { t.connectionState = s; t.emit('connectionstatechange', s); };
const plain = (value) => (value === undefined ? value : JSON.parse(JSON.stringify(value)));
const same = (actual, expected, message) => assert.deepEqual(plain(actual), plain(expected), message);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('adds iceServers up front only in always mode', () => {
  const { transportOptionsWithRelay } = makeLoader(fakeClock())('src/consumers/relayFallback.ts');
  const p = { id: 'x' };
  same(plain(transportOptionsWithRelay(p, { iceServers: servers, iceRelayMode: 'fallback' })), { id: 'x' });
  same(plain(transportOptionsWithRelay(p, { iceServers: servers, iceRelayMode: 'always' })), { id: 'x', iceServers: servers });
  same(plain(transportOptionsWithRelay(p, {})), { id: 'x' });
  same(plain(transportOptionsWithRelay(p, { iceServers: [], iceRelayMode: 'always' })), { id: 'x' });
});

test('does nothing when ICE connects in time', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send' });
  setState(transport, 'connecting');
  clock.advance(3000);
  setState(transport, 'connected');
  clock.advance(20000);
  await flush();
  assert.equal(restart.calls.length, 0);
  same(reports, []);
});

test('restarts ICE once with the relay after 8 s stuck, then reports the relay candidate', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  const restart = calls();
  socket.on('transport-restart-ice', (req, ack) => { restart(req); ack({ iceParameters: { usernameFragment: 'n' }, iceServers: servers }); });
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 }, { direction: 'send', onBlocked });
  setState(transport, 'connecting');
  clock.advance(7999);
  await flush();
  assert.equal(restart.calls.length, 0);
  clock.advance(1);
  await flush();
  same(restart.calls, [[{ transportId: 't1', relay: true }]]);
  same(transport.updateIceServers.calls, [[{ iceServers: servers }]]);
  same(transport.restartIce.calls, [[{ iceParameters: { usernameFragment: 'n' } }]]);
  setState(transport, 'connected');
  await flush(40);
  assert.equal(reports.length, 1);
  assert.equal(reports[0].transportId, 't1');
  assert.equal(reports[0].phase, 'connected');
  assert.equal(reports[0].direction, 'send');
  assert.equal(reports[0].candidateType, 'relay');
  assert.equal(reports[0].relayProtocol, 'tls');
  assert.equal(reports[0].waitedMs, 8000);
  assert.equal(onBlocked.calls.length, 0);
  clock.advance(60000);
  await flush();
  assert.equal(restart.calls.length, 1);
});

test('tells the user the network is blocking when the relay restart does not connect', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  socket.on('transport-restart-ice', (_r, ack) => ack({ iceParameters: {}, iceServers: servers }));
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'recv', onBlocked });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  clock.advance(12000);
  await flush();
  assert.equal(onBlocked.calls.length, 1);
  same(reports.map((r) => r.phase), ['blocked']);
  assert.equal(reports[0].direction, 'recv');
});

test('retries once when the server throttles a restart the regular recovery just made', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket } = fixture();
  let n = 0;
  socket.on('transport-restart-ice', (_r, ack) => ack(++n === 1 ? { error: 'Recovery already attempted; retry later' } : { iceParameters: { usernameFragment: 'n' } }));
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send' });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  assert.equal(n, 1);
  clock.advance(2100);
  await flush();
  assert.equal(n, 2);
  // The restart answer carried no servers: the ones offered with the transport are used.
  same(transport.updateIceServers.calls, [[{ iceServers: servers }]]);
});

test('without a relay offer (older server), still says the network is blocking instead of staying silent', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  const onBlocked = calls();
  attachRelayFallback(transport, socket, {}, { direction: 'send', onBlocked });
  transport.emit('connect', {}, () => {}, () => {});
  clock.advance(8000);
  await flush();
  clock.advance(12000);
  await flush();
  assert.equal(onBlocked.calls.length, 1);
  assert.equal(restart.calls.length, 0, 'no relay restart is asked of a server that offered none');
  same(reports.map((r) => r.phase), ['unavailable', 'blocked']);
});

test('stops watching when the socket changes or disconnects', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send' });
  setState(transport, 'connecting');
  socket.connected = false;
  socket.emit('disconnect');
  clock.advance(30000);
  await flush();
  assert.equal(restart.calls.length, 0);
  same(reports, []);
});

test('react-native-webrtc (no getConfiguration): no relay restart is asked, the blocked message still shows', async () => {
  const clock = fakeClock();
  const { attachRelayFallback, canUpdateIceServers } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  transport.handler = { _pc: { setConfiguration() {} } };
  assert.equal(canUpdateIceServers(transport), false);
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'recv', onBlocked });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  clock.advance(12000);
  await flush();
  assert.equal(restart.calls.length, 0, 'the server must not restart ICE the client cannot follow');
  assert.equal(transport.updateIceServers.calls.length, 0);
  assert.equal(onBlocked.calls.length, 1);
  same(reports.map((r) => r.phase), ['unavailable', 'blocked']);
});

test('react-native-webrtc: a direct path that connects late is left alone', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket, reports } = fixture();
  transport.handler = { _pc: { setConfiguration() {} } };
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send', onBlocked });
  setState(transport, 'connecting');
  clock.advance(10000);
  await flush();
  setState(transport, 'connected');
  await flush();
  clock.advance(30000);
  await flush();
  assert.equal(onBlocked.calls.length, 0);
  same(reports, []);
});

test('browser peer connections (getConfiguration present) can take the relay', () => {
  const { canUpdateIceServers } = makeLoader(fakeClock())('src/consumers/relayFallback.ts');
  const transport = fakeTransport();
  transport.handler = { _pc: { getConfiguration() { return {}; }, setConfiguration() {} } };
  assert.equal(canUpdateIceServers(transport), true);
  assert.equal(canUpdateIceServers({}), false);
});

test('shows the blocked message once per socket', () => {
  const { showNetworkBlocked, NETWORK_BLOCKED_MESSAGE } = makeLoader(fakeClock())('src/consumers/relayFallback.ts');
  const showAlert = calls();
  const socket = {};
  showNetworkBlocked({ showAlert }, socket);
  showNetworkBlocked({ showAlert }, socket);
  assert.equal(showAlert.calls.length, 1);
  assert.equal(showAlert.calls[0][0].message, NETWORK_BLOCKED_MESSAGE);
  assert.equal(showAlert.calls[0][0].type, 'danger');
  showNetworkBlocked({ showAlert }, {});
  assert.equal(showAlert.calls.length, 2, 'a new media socket may warn again');
});

test('fallback mode: relay up front where ICE servers cannot change later (Firefox, React Native), not on Chrome', () => {
  const { transportOptionsWithRelay, relayNeedsUpFront } = makeLoader(fakeClock())('src/consumers/relayFallback.ts');
  const p = { id: 'x' };
  const fallback = { iceServers: servers, iceRelayMode: 'fallback' };
  same(plain(transportOptionsWithRelay(p, fallback, { handlerName: 'Firefox120' })), { id: 'x', iceServers: servers });
  same(plain(transportOptionsWithRelay(p, fallback, 'Firefox60')), { id: 'x', iceServers: servers });
  same(plain(transportOptionsWithRelay(p, fallback, { handlerName: 'ReactNative106' })), { id: 'x', iceServers: servers });
  same(plain(transportOptionsWithRelay(p, fallback, { handlerName: 'Chrome111' })), { id: 'x' });
  same(plain(transportOptionsWithRelay(p, fallback, { handlerName: 'Safari12' })), { id: 'x' });
  same(plain(transportOptionsWithRelay(p, fallback)), { id: 'x' }, 'unknown platform: unchanged');
  same(plain(transportOptionsWithRelay(p, { iceServers: [], iceRelayMode: 'fallback' }, 'Firefox120')), { id: 'x' });
  same(plain(transportOptionsWithRelay(p, {}, 'Firefox120')), { id: 'x' }, 'no relay offered: nothing added');
  same(plain(transportOptionsWithRelay(p, { iceServers: servers, iceRelayMode: 'always' }, 'Chrome111')), { id: 'x', iceServers: servers });
  assert.equal(relayNeedsUpFront({ handler: { name: 'Firefox120' } }), true, 'a transport carries the name on its handler');
  assert.equal(relayNeedsUpFront({ handler: { name: 'Chrome111' } }), false);
});

test('Firefox handler: canUpdateIceServers is false even though its peer connection has both methods', () => {
  const { canUpdateIceServers } = makeLoader(fakeClock())('src/consumers/relayFallback.ts');
  const transport = fakeTransport();
  transport.handler = { name: 'Firefox120', _pc: { getConfiguration() { return {}; }, setConfiguration() {} } };
  assert.equal(canUpdateIceServers(transport), false);
  transport.handler.name = 'Chrome111';
  assert.equal(canUpdateIceServers(transport), true);
});

function firefoxTransport(id = 't1') {
  const transport = fakeTransport(id);
  transport.handler = { name: 'Firefox120', _pc: { getConfiguration() { return {}; }, setConfiguration() {} } };
  // mediasoup-client's Firefox handlers: updateIceServers always throws.
  transport.updateIceServers = async (...args) => { transport.updateIceServers.calls.push(args); throw new Error('UnsupportedError: not supported'); };
  transport.updateIceServers.calls = [];
  return transport;
}

test('Firefox fallback: never asks for a relay restart or calls updateIceServers; reports the relay it connected over', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { socket, reports } = fixture();
  const transport = firefoxTransport();
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 }, { direction: 'send', onBlocked });
  setState(transport, 'connecting');
  clock.advance(3000);
  setState(transport, 'connected');
  await flush(40);
  clock.advance(60000);
  await flush();
  assert.equal(restart.calls.length, 0);
  assert.equal(transport.updateIceServers.calls.length, 0);
  assert.equal(transport.restartIce.calls.length, 0);
  assert.equal(onBlocked.calls.length, 0);
  same(reports.map((r) => [r.phase, r.candidateType, r.relayProtocol]), [['connected', 'relay', 'tls']]);
});

test('Firefox fallback: a direct connection is not reported', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { socket, reports } = fixture();
  const transport = firefoxTransport();
  transport.getStats = async () => new Map([
    ['P', { id: 'P', type: 'candidate-pair', state: 'succeeded', selected: true, localCandidateId: 'L' }],
    ['L', { id: 'L', type: 'local-candidate', candidateType: 'host', protocol: 'udp' }],
  ]);
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'recv' });
  setState(transport, 'checking');
  setState(transport, 'connected');
  await flush(40);
  same(reports, []);
});

test('Firefox fallback: stuck with the relay already allowed says blocked once, with no restart and no updateIceServers', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { socket, reports } = fixture();
  const transport = firefoxTransport();
  const restart = calls();
  socket.on('transport-restart-ice', restart);
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send', onBlocked });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  clock.advance(12000);
  await flush(40);
  assert.equal(restart.calls.length, 0);
  assert.equal(transport.updateIceServers.calls.length, 0);
  assert.equal(onBlocked.calls.length, 1);
  same(reports.map((r) => r.phase), ['blocked']);
});

test('Firefox fallback: a relay that connects during the extra wait is reported, not blocked', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { socket, reports } = fixture();
  const transport = firefoxTransport();
  const onBlocked = calls();
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'recv', onBlocked });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  clock.advance(5000);
  setState(transport, 'connected');
  await flush(40);
  clock.advance(30000);
  await flush();
  assert.equal(onBlocked.calls.length, 0);
  same(reports.map((r) => [r.phase, r.candidateType, r.direction]), [['connected', 'relay', 'recv']]);
});

test('Chrome fallback is unchanged: relay restart with updateIceServers after 8 s', async () => {
  const clock = fakeClock();
  const { attachRelayFallback } = makeLoader(clock)('src/consumers/relayFallback.ts');
  const { transport, socket } = fixture();
  transport.handler = { name: 'Chrome111', _pc: { getConfiguration() { return {}; }, setConfiguration() {} } };
  const restart = calls();
  socket.on('transport-restart-ice', (req, ack) => { restart(req); ack({ iceParameters: { usernameFragment: 'n' }, iceServers: servers }); });
  attachRelayFallback(transport, socket, { iceServers: servers, iceRelayMode: 'fallback' }, { direction: 'send' });
  setState(transport, 'connecting');
  clock.advance(8000);
  await flush();
  assert.equal(restart.calls.length, 1);
  same(transport.updateIceServers.calls, [[{ iceServers: servers }]]);
});

// Call sites: the relay offer is read beside params and never leaks into params.
function mediaSocket(answer) {
  const socket = new EventEmitter();
  socket.id = 'sock-1';
  socket.connected = true;
  const reports = [];
  socket.on('createWebRtcTransport', (_req, ack) => ack(answer));
  socket.on('transport-ice-report', (r) => reports.push(r));
  socket.reports = reports;
  return socket;
}

async function consumeWith(answer, handlerName) {
  const clock = fakeClock();
  const load = makeLoader(clock);
  const { signalNewConsumerTransport } = load('src/consumers/signalNewConsumerTransport.ts');
  const created = [];
  const transport = handlerName === 'Firefox120' ? firefoxTransport('recv-1') : fakeTransport('recv-1');
  const device = { handlerName, createRecvTransport: (options) => { created.push(options); return transport; } };
  const nsock = mediaSocket(answer);
  const alerts = [];
  const parameters = {
    device, consumingTransports: [], lock_screen: false, updateConsumingTransports() {},
    connectRecvTransport: async () => {}, reorderStreams: async () => {}, showAlert: (a) => alerts.push(a),
  };
  parameters.getUpdatedAllParams = () => parameters;
  await signalNewConsumerTransport({ remoteProducerId: 'p1', islevel: '1', nsock, parameters });
  await flush();
  return { created, transport, nsock, alerts, clock };
}

test('consumer transport: fallback mode starts direct, always mode allows the relay up front', async () => {
  const params = { id: 'recv-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
  const fallback = await consumeWith({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 });
  assert.equal(fallback.created.length, 1);
  assert.equal(fallback.created[0].iceServers, undefined);
  assert.equal(fallback.created[0].id, 'recv-1');
  const always = await consumeWith({ params, iceServers: servers, iceRelayMode: 'always' });
  same(plain(always.created[0].iceServers), servers);
  const older = await consumeWith({ params });
  same(plain(older.created[0]), plain(params), 'older servers: options are exactly params');
});

test('consumer transport: blocked network shows the message after 8 s + 12 s with no relay offered', async () => {
  const params = { id: 'recv-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
  const run = await consumeWith({ params });
  run.clock.advance(30000);
  await flush();
  assert.equal(run.alerts.length, 0, 'nothing happens before ICE starts');
  setState(run.transport, 'checking');
  run.clock.advance(8000);
  await flush();
  run.clock.advance(11999);
  await flush();
  assert.equal(run.alerts.length, 0);
  run.clock.advance(1);
  await flush(40);
  assert.equal(run.alerts.length, 1);
  assert.match(run.alerts[0].message, /network is blocking the call connection/);
  same(run.nsock.reports.map((r) => [r.phase, r.direction]), [['unavailable', 'recv'], ['blocked', 'recv']]);
});

async function sendWith(answer, handlerName) {
  const clock = fakeClock();
  const load = makeLoader(clock);
  const { createSendTransport } = load('src/consumers/createSendTransport.ts');
  const created = [];
  const transport = handlerName === 'Firefox120' ? firefoxTransport('send-1') : fakeTransport('send-1');
  const device = { loaded: true, handlerName, createSendTransport: (options) => { created.push(options); return transport; } };
  const socket = mediaSocket(answer);
  const alerts = [];
  const parameters = {
    islevel: '1', member: 'm', socket, device, transportCreated: false, producerTransport: null,
    updateProducerTransport(t) { parameters.producerTransport = t; }, updateTransportCreated(v) { parameters.transportCreated = v; },
    connectSendTransport: async () => {}, showAlert: (a) => alerts.push(a),
  };
  parameters.getCurrentParams = () => parameters;
  parameters.getUpdatedAllParams = () => parameters;
  await createSendTransport({ option: 'audio', parameters });
  await flush();
  return { created, transport, socket, alerts, clock };
}

test('send transport: relay offer read beside params; fallback restart reported as send', async () => {
  const params = { id: 'send-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
  const always = await sendWith({ params, iceServers: servers, iceRelayMode: 'always' });
  assert.equal(always.created.length, 1);
  same(plain(always.created[0].iceServers), servers);

  const older = await sendWith({ params });
  same(plain(older.created[0]), plain(params));

  const run = await sendWith({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 });
  assert.equal(run.created[0].iceServers, undefined);
  const restarts = [];
  run.socket.on('transport-restart-ice', (req, ack) => { restarts.push(req); ack({ iceParameters: { usernameFragment: 'r' }, iceServers: servers }); });
  setState(run.transport, 'connecting');
  run.clock.advance(8000);
  await flush();
  same(restarts, [{ transportId: 'send-1', relay: true }]);
  same(run.transport.restartIce.calls, [[{ iceParameters: { usernameFragment: 'r' } }]]);
  run.clock.advance(12000);
  await flush(40);
  same(run.socket.reports.map((r) => [r.phase, r.direction]), [['blocked', 'send']]);
  assert.equal(run.alerts.length, 1);
  assert.match(run.alerts[0].message, /network is blocking the call connection/);
});

test('consumer transport: Firefox device gets the relay at creation in fallback mode, Chrome does not', async () => {
  const params = { id: 'recv-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
  const firefox = await consumeWith({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 }, 'Firefox120');
  same(plain(firefox.created[0].iceServers), servers);
  const chrome = await consumeWith({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 }, 'Chrome111');
  assert.equal(chrome.created[0].iceServers, undefined);
  const restarts = [];
  firefox.nsock.on('transport-restart-ice', (req) => restarts.push(req));
  setState(firefox.transport, 'connecting');
  firefox.clock.advance(20000);
  await flush(40);
  assert.equal(restarts.length, 0);
  assert.equal(firefox.transport.updateIceServers.calls.length, 0);
});

test('send transport: Firefox device gets the relay at creation in fallback mode and never calls updateIceServers', async () => {
  const params = { id: 'send-1', iceParameters: {}, iceCandidates: [], dtlsParameters: {} };
  const run = await sendWith({ params, iceServers: servers, iceRelayMode: 'fallback', iceRelayAfterMs: 8000 }, 'Firefox120');
  same(plain(run.created[0].iceServers), servers);
  const restarts = [];
  run.socket.on('transport-restart-ice', (req) => restarts.push(req));
  setState(run.transport, 'connecting');
  run.clock.advance(8000);
  await flush();
  run.clock.advance(12000);
  await flush(40);
  assert.equal(restarts.length, 0);
  assert.equal(run.transport.updateIceServers.calls.length, 0);
  same(run.socket.reports.map((r) => [r.phase, r.direction]), [['blocked', 'send']]);
  assert.equal(run.alerts.length, 1);

  const chrome = await sendWith({ params, iceServers: servers, iceRelayMode: 'fallback' }, 'Chrome111');
  assert.equal(chrome.created[0].iceServers, undefined);
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try {
      await fn();
      console.log('ok -', name);
    } catch (error) {
      failed += 1;
      console.error('FAIL -', name, '\n', error);
    }
  }
  console.log((tests.length - failed) + '/' + tests.length + ' passed');
  process.exit(failed ? 1 : 0);
})();
