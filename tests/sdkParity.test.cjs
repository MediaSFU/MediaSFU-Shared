// SDK parity (Oct 2026): media socket rejection/diagnostics, consumer backup preference, screen audio runtime.
// Run: node tests/sdkParity.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const mocks = new Map();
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
    exports, console, setTimeout, clearTimeout, Date, Promise, Map, Set, WeakMap, Object, Error,
    require: (name) => {
      if (mocks.has(name)) return mocks.get(name);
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

// socket.io-client mock: each io() call returns a new fake socket.
const sockets = [];
function fakeSocket() {
  const handlers = new Map();
  const s = {
    id: undefined, connected: false, emitted: [], disconnected: 0,
    on(event, fn) { handlers.set(event, fn); return s; },
    off(event, fn) { if (handlers.get(event) === fn) handlers.delete(event); return s; },
    emit(event, ...args) { s.emitted.push([event, ...args]); },
    disconnect() { s.disconnected += 1; },
    removeAllListeners() {},
    trigger(event, ...args) { const fn = handlers.get(event); if (fn) fn(...args); },
  };
  return s;
}
const io = (url, opts) => { const s = fakeSocket(); s.url = url; s.opts = opts; sockets.push(s); return s; };
mocks.set('socket.io-client', Object.assign(io, { default: io, io, Socket: function Socket() {} }));

const errors = load('src/sockets/mediaSocketErrors.ts');
const { connectSocket } = load('src/sockets/SocketManager.ts');
const backups = load('src/consumers/consumerBackupPreference.ts');
const screenAudio = load('src/consumers/screenAudio.ts');
const { connectSendTransportScreenAudio, disconnectSendTransportScreenAudio, toggleScreenAudio } =
  load('src/consumers/connectSendTransportScreenAudio.ts');
const { connectIps } = load('src/consumers/connectIps.ts');

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));
const token = 'a'.repeat(64);
const link = 'https://c00001.mediasfu.com';
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('connection-rejected becomes a final, explained error', async () => {
  const pending = connectSocket({ apiUserName: 'acct', apiToken: token, link });
  await tick();
  const s = sockets[sockets.length - 1];
  s.trigger('connect');
  s.trigger('connection-rejected', { reason: 'invalid-credentials', stage: 'api-check-rejected' });
  const error = await pending.catch((e) => e);
  assert.equal(error.name, 'MediaSocketConnectError');
  assert.equal(error.phase, 'rejected');
  assert.equal(error.reason, 'invalid-credentials');
  assert.equal(error.stage, 'api-check-rejected');
  assert.equal(error.retryable, false);
  assert.match(error.message, /^Media server rejected the connection: invalid-credentials \(phase: rejected, after \d+ ms/);
  assert.match(errors.describeMediaSocketError(error), /did not accept these credentials/);
  assert.equal(s.disconnected, 1);
});

test('transport failure reports phase before-open with elapsed time', async () => {
  const pending = connectSocket({ apiUserName: 'acct', apiToken: token, link });
  await tick();
  sockets[sockets.length - 1].trigger('connect_error', new Error('websocket error'));
  const error = await pending.catch((e) => e);
  assert.equal(error.phase, 'before-open');
  assert.equal(error.transportError, 'websocket error');
  assert.equal(error.retryable, true);
  assert.match(error.message, /^Error connecting to media socket: websocket error \(phase: before-open/);
});

test('server close without a reason reports after-open; unknown reasons normalise', async () => {
  let pending = connectSocket({ apiUserName: 'acct', apiToken: token, link });
  await tick();
  sockets[sockets.length - 1].trigger('connect');
  sockets[sockets.length - 1].trigger('disconnect', 'io server disconnect');
  let error = await pending.catch((e) => e);
  assert.equal(error.phase, 'after-open');
  assert.equal(error.transportError, 'io server disconnect');
  pending = connectSocket({ apiUserName: 'acct', apiToken: token, link });
  await tick();
  sockets[sockets.length - 1].trigger('connection-rejected', { reason: 'new-thing' });
  error = await pending.catch((e) => e);
  assert.equal(error.reason, 'rejected-before-connection-success');
  assert.equal(error.retryable, true);
  const offline = new errors.MediaSocketConnectError({ phase: 'before-open', elapsedMs: 1, online: false });
  assert.match(errors.describeMediaSocketError(offline), /offline/);
  assert.match(offline.message, /online: false/);
});

test('consumer backup preference waits only for a connected backup', () => {
  backups.forgetConsumerBackups();
  backups.rememberConsumerBackups({ c1: 'c2', c3: 'c3' });
  assert.equal(backups.CONSUMER_BACKUP_PREFER_DELAY_MS, 1500);
  assert.equal(backups.consumerBackupPreferDelay('c1', [{ c2: { connected: true } }]), 1500);
  assert.equal(backups.consumerBackupPreferDelay('c1', [{ c2: { connected: false } }]), 0);
  assert.equal(backups.consumerBackupPreferDelay('c1', []), 0);
  assert.equal(backups.consumerBackupPreferDelay('c2', [{ c2: { connected: true } }]), 0);
  assert.equal(backups.consumerBackupPreferDelay('c3', [{ c3: { connected: true } }]), 0);
});

test('screen audio identification and capture rules', () => {
  screenAudio.markScreenAudioProducer('p1', 'screen-audio');
  screenAudio.markScreenAudioProducer('p2', undefined);
  assert.equal(screenAudio.isScreenAudioProducer({ producerId: 'p1' }), true);
  assert.equal(screenAudio.isScreenAudioProducer({ producerId: 'p2' }), false);
  assert.equal(screenAudio.isScreenAudioProducer({
    producerId: 'p3', participants: [{ name: 'a', audioID: '', videoID: '', ScreenAudioID: 'p3' }],
  }), true);
  assert.equal(screenAudio.isScreenAudioProducer({ producerId: 'p4', appData: { mediaTag: 'screen-audio' } }), true);
  screenAudio.forgetScreenAudioProducer('p1');
  assert.equal(screenAudio.isScreenAudioProducer({ producerId: 'p1' }), false);
  assert.equal(screenAudio.shouldShareScreenAudio({ supportsScreenAudio: true }), true);
  assert.equal(screenAudio.shouldShareScreenAudio({ supportsScreenAudio: false }), false);
  assert.equal(screenAudio.shouldShareScreenAudio({ supportsScreenAudio: true, screenAudioMode: 'never' }), false);
  assert.equal(screenAudio.shouldShareScreenAudio({ supportsScreenAudio: true, screenAudioEnabled: false }), false);
  assert.equal(screenAudio.canCaptureDisplayAudio({ userAgent: 'Mozilla/5.0 (Windows NT 10.0) Chrome/130.0 Safari/537.36' }), true);
  assert.equal(screenAudio.canCaptureDisplayAudio({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; rv:131.0) Gecko/20100101 Firefox/131.0' }), false);
  assert.equal(screenAudio.canCaptureDisplayAudio({ userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/130.0 Mobile' }), false);
  assert.equal(screenAudio.canCaptureDisplayAudio({ product: 'ReactNative' }), false);
  const opts = screenAudio.buildDisplayMediaOptions({ targetWidth: 1280, targetHeight: 720, withAudio: true });
  assert.equal(opts.systemAudio, 'include');
  assert.equal(opts.suppressLocalAudioPlayback, false);
  assert.equal(opts.audio.echoCancellation, false);
  assert.equal(screenAudio.buildDisplayMediaOptions({ targetWidth: 1, targetHeight: 1, withAudio: false }).audio, false);
});

function fakeProducer(id) {
  const listeners = {};
  return {
    id, closed: false, paused: false,
    close() { this.closed = true; },
    pause() { this.paused = true; },
    resume() { this.paused = false; },
    observer: {
      on: (event, fn) => { (listeners[event] = listeners[event] || []).push(fn); },
      fire: (event) => (listeners[event] || []).forEach((fn) => fn()),
    },
  };
}

test('screen audio publishes tagged, follows the screen producer and closes alone on track end', async () => {
  const produced = [];
  const transport = { closed: false, produce: async (options) => { produced.push(options); return fakeProducer('sa-1'); } };
  const trackListeners = {};
  const track = { readyState: 'live', addEventListener: (event, fn) => { trackListeners[event] = fn; } };
  const socket = fakeSocket();
  const screenProducer = fakeProducer('screen-1');
  let state = null;
  const parameters = {
    socket, producerTransport: transport, screenProducer, supportsScreenAudio: true,
    updateScreenAudioProducer: (producer) => { state = producer; },
  };
  parameters.getUpdatedAllParams = () => parameters;
  const producer = await connectSendTransportScreenAudio({ stream: { getAudioTracks: () => [track] }, parameters });
  assert.equal(producer.id, 'sa-1');
  assert.equal(state, producer);
  assert.equal(produced[0].appData.mediaTag, 'screen-audio');
  assert.equal(produced[0].stopTracks, false);
  assert.equal(produced[0].codecOptions.opusStereo, true);
  assert.equal(produced[0].codecOptions.opusDtx, false);
  assert.equal(produced[0].codecOptions.opusMaxAverageBitrate, 128000);
  screenProducer.observer.fire('pause');
  assert.equal(producer.paused, true);
  screenProducer.observer.fire('resume');
  assert.equal(producer.paused, false);
  assert.equal(toggleScreenAudio({ parameters }), true);
  assert.equal(screenProducer.paused, false, 'muting screen audio leaves the screen video alone');
  trackListeners.ended();
  await tick();
  assert.equal(producer.closed, true);
  assert.equal(state, null);
  assert.equal(socket.emitted[socket.emitted.length - 1][0], 'closeScreenAudioProducer');
});

test('no capability or no audio track publishes nothing; a rejected produce retries once', async () => {
  let calls = 0;
  const transport = { closed: false, produce: async () => { calls += 1; return fakeProducer(undefined); } };
  const track = { readyState: 'live', addEventListener() {} };
  const base = { socket: fakeSocket(), producerTransport: transport, screenProducer: fakeProducer('s') };
  const old = { ...base, supportsScreenAudio: false };
  old.getUpdatedAllParams = () => old;
  assert.equal(await connectSendTransportScreenAudio({ stream: { getAudioTracks: () => [track] }, parameters: old }), null);
  const current = { ...base, supportsScreenAudio: true };
  current.getUpdatedAllParams = () => current;
  assert.equal(await connectSendTransportScreenAudio({ stream: { getAudioTracks: () => [] }, parameters: current }), null);
  assert.equal(calls, 0);
  const quiet = console.log;
  console.log = () => {};
  try {
    assert.equal(await connectSendTransportScreenAudio({
      stream: { getAudioTracks: () => [track] }, parameters: current, retryDelayMs: 1,
    }), null);
  } finally { console.log = quiet; }
  assert.equal(calls, 2);
  await disconnectSendTransportScreenAudio({ parameters: current });
});

test('connectIps skips an endpoint that refused the credentials, retries transient failures', async () => {
  const parameters = { roomRecvIPs: [], updateRoomRecvIPs() {}, updateConsume_sockets() {} };
  parameters.getUpdatedAllParams = () => parameters;
  const options = {
    consume_sockets: [], remIP: ['sc00001'], apiUserName: 'acct', apiToken: token, parameters,
    joinConsumeRoomMethod: async () => ({ rtpCapabilities: {} }),
  };
  const fail = async (reason) => {
    const run = connectIps(options);
    await tick(); await tick();
    const s = sockets[sockets.length - 1];
    if (reason) s.trigger('connection-rejected', { reason });
    else s.trigger('connect_error', new Error('websocket error'));
    await run;
  };
  const log = console.log;
  const warn = console.warn;
  console.log = () => {};
  console.warn = () => {};
  try {
    const before = sockets.length;
    await fail(undefined);
    await fail(undefined);
    assert.equal(sockets.length - before, 2, 'transient failures are retried');
    await fail('invalid-credentials');
    const afterRejection = sockets.length;
    await connectIps(options);
    assert.equal(sockets.length, afterRejection, 'a refused endpoint is not retried');
  } finally {
    console.log = log;
    console.warn = warn;
  }
});

test('closeAndResize removes the closed producer audio-only player (React, Vue and Angular shapes)', async () => {
  const { closeAndResize } = load('src/consumers/closeAndResize.ts');
  let audioOnly = [
    { key: 'p-react', props: { remoteProducerId: 'p-react' } },
    { component: {}, props: { remoteProducerId: 'p-vue' }, key: 'screen-audio-p-vue' },
    { component: {}, inputs: { remoteProducerId: 'p-ng' } },
    { component: {}, inputs: { remoteProducerId: 'keep' } },
  ];
  let allAudio = [{ producerId: 'p-react' }, { producerId: 'p-vue' }, { producerId: 'p-ng' }, { producerId: 'keep' }];
  const params = {
    allAudioStreams: allAudio, audioOnlyStreams: audioOnly, participants: [], activeNames: [], streamNames: [],
    recordingDisplayType: 'video', recordingVideoOptimized: true, meetingDisplayType: 'media', shareScreenStarted: false,
    shared: false, deferScreenReceived: false, updateMainWindow: false, mainScreenFilled: false, adminVidID: '',
    updateAllAudioStreams: (v) => { allAudio = v; params.allAudioStreams = v; },
    updateAudioOnlyStreams: (v) => { audioOnly = v; params.audioOnlyStreams = v; },
    updateActiveNames() {}, updateUpdateMainWindow() {}, updateAllVideoStreams() {}, updateShareScreenStarted() {},
    updateDeferScreenReceived() {}, updateMainScreenFilled() {}, updateNewLimitedStreams() {}, updateOldAllStreams() {},
    updateDefer_receive() {}, updateMainHeightWidth() {}, updateShowMiniView() {}, updateStreamNames() {},
    reorderStreams: async () => {}, prepopulateUserMedia: async () => {}, getVideos: async () => {}, rePort: async () => {},
    getUpdatedAllParams: () => params,
  };
  for (const id of ['p-react', 'p-vue', 'p-ng']) await closeAndResize({ producerId: id, kind: 'audio', parameters: params });
  assert.deepEqual(audioOnly.map((e) => e.inputs?.remoteProducerId ?? e.props?.remoteProducerId), ['keep']);
  assert.deepEqual(allAudio.map((e) => e.producerId), ['keep']);
});

test('network-only join failures do not count toward the attempt limit', () => {
  const { MediaSocketConnectError, isNetworkOnlyMediaSocketError } = errors;
  assert.equal(isNetworkOnlyMediaSocketError(new MediaSocketConnectError({ phase: 'before-open', elapsedMs: 5 })), true);
  assert.equal(isNetworkOnlyMediaSocketError(new MediaSocketConnectError({ phase: 'after-open', elapsedMs: 5, online: false })), true);
  assert.equal(isNetworkOnlyMediaSocketError(new MediaSocketConnectError({ phase: 'after-open', elapsedMs: 5, online: true })), false);
  assert.equal(isNetworkOnlyMediaSocketError(new MediaSocketConnectError({ phase: 'rejected', reason: 'invalid-credentials', elapsedMs: 5, online: false })), false);
  assert.equal(isNetworkOnlyMediaSocketError(new Error('Request timed out')), false);
});

// Send transport: a fake device/socket pair that answers createWebRtcTransport after a delay.
const sendRig = ({ ackDelay = 20 } = {}) => {
  const emits = [];
  const produced = [];
  const connects = [];
  const state = { transportCreated: false, producerTransport: null, audioProducer: null, videoProducer: null, screenProducer: null };
  const socket = {
    id: 'sock-' + Math.random(),
    emit(event, data, ack) {
      emits.push(event);
      if (event === 'createWebRtcTransport') setTimeout(() => ack({ params: { id: 't' + emits.length } }), ackDelay);
    },
  };
  const device = {
    createSendTransport: async (params) => ({
      id: params.id, closed: false, handlers: {},
      on(event, fn) { this.handlers[event] = fn; },
      async produce(options) { await tick(); const p = { id: 'p' + produced.length, kind: options.kind, closed: false }; produced.push([params.id, options.kind]); return p; },
    }),
  };
  const params = {
    islevel: '1', member: 'm', socket, device, ...state,
    updateProducerTransport: (t) => { params.producerTransport = t; },
    updateTransportCreated: (v) => { params.transportCreated = v; },
    connectSendTransport: async ({ option, targetOption, parameters }) => {
      connects.push([option, targetOption, parameters.producerTransport && parameters.producerTransport.id]);
      await tick();
      if (option === 'audio') params.audioProducer = { closed: false };
      if (option === 'video') params.videoProducer = { closed: false };
    },
  };
  params.getUpdatedAllParams = () => params;
  return { params, emits, connects, produced };
};

test('concurrent send-transport requests share one transport (one createWebRtcTransport per socket)', async () => {
  const { createSendTransport } = load('src/consumers/createSendTransport.ts');
  const rig = sendRig();
  // Microphone and camera started together, both seeing transportCreated === false.
  await Promise.all([
    createSendTransport({ option: 'audio', parameters: rig.params }),
    createSendTransport({ option: 'video', parameters: { ...rig.params } }),
  ]);
  assert.equal(rig.emits.filter((e) => e === 'createWebRtcTransport').length, 1);
  assert.equal(rig.params.transportCreated, true);
  const transportId = rig.params.producerTransport.id;
  assert.deepEqual(rig.connects.map(([o, , t]) => o + '@' + t).sort(), ['audio@' + transportId, 'video@' + transportId]);

  // A caller with a stale transportCreated=false snapshot reuses the live transport too.
  await createSendTransport({ option: 'screen', parameters: { ...rig.params, transportCreated: false } });
  assert.equal(rig.emits.filter((e) => e === 'createWebRtcTransport').length, 1);
  assert.deepEqual(rig.connects[rig.connects.length - 1], ['screen', 'all', transportId]);

  // The same media requested twice at once is produced once.
  const twin = sendRig();
  await Promise.all([
    createSendTransport({ option: 'audio', parameters: twin.params }),
    createSendTransport({ option: 'audio', parameters: twin.params }),
  ]);
  assert.equal(twin.emits.filter((e) => e === 'createWebRtcTransport').length, 1);
  assert.equal(twin.connects.length, 1);

  // A closed transport is replaced (one new creation).
  rig.params.producerTransport.closed = true;
  rig.params.transportCreated = false;
  await createSendTransport({ option: 'audio', parameters: rig.params });
  assert.equal(rig.emits.filter((e) => e === 'createWebRtcTransport').length, 2);
});

test('concurrent produces of the same kind on one transport create one producer', async () => {
  const { connectSendTransportAudio } = load('src/consumers/connectSendTransportAudio.ts');
  const { connectSendTransportVideo } = load('src/consumers/connectSendTransportVideo.ts');
  let produces = 0;
  const transport = { closed: false, async produce(o) { produces += 1; await tick(); return { id: 'p' + produces, kind: o.kind, rtpSender: null }; } };
  const updates = [];
  const parameters = {
    producerTransport: transport, audioProducer: null, videoProducer: null, islevel: '1', updateMainWindow: false,
    updateAudioProducer: (p) => updates.push(p && p.id), updateVideoProducer: (p) => updates.push(p && p.id),
    updateProducerTransport() {}, updateUpdateMainWindow() {}, updateAudioLevel() {},
    getUpdatedAllParams: () => parameters,
  };
  await Promise.all([
    connectSendTransportAudio({ parameters, audioParams: { kind: 'audio' }, targetOption: 'remote' }),
    connectSendTransportAudio({ parameters, audioParams: { kind: 'audio' }, targetOption: 'remote' }),
  ]);
  assert.equal(produces, 1);
  assert.deepEqual(updates, ['p1', 'p1']);
  await Promise.all([
    connectSendTransportVideo({ parameters, videoParams: { kind: 'video' }, targetOption: 'remote' }),
    connectSendTransportAudio({ parameters, audioParams: { kind: 'audio' }, targetOption: 'remote' }),
  ]);
  assert.equal(produces, 3, 'different kinds are not merged; a later audio after the first settled is a new produce');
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
