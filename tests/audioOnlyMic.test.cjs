// Audio-only rooms (meetingRoomParams.mediaType 'audio' -> audioOnlyRoom true) must still let people unmute.
// clickAudio used to return early on audioOnlyRoom with the camera message, so nobody could ever speak.
// Also: participant labels use displayName (participantLabel, personJoined).
// Run: node tests/audioOnlyMic.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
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
    exports, console, setTimeout, clearTimeout, Date, Promise, Map, Set, Object, Error,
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

const { clickAudio } = load('src/methods/stream/clickAudio.ts');

function parameters(overrides = {}) {
  const calls = { alerts: [], getUserMedia: [], streamSuccess: 0 };
  const params = {
    checkMediaPermission: false,
    hasAudioPermission: true,
    audioPaused: false,
    audioAlreadyOn: false,
    audioOnlyRoom: true,
    recordStarted: false, recordResumed: false, recordPaused: false, recordStopped: false,
    recordingMediaOptions: 'video',
    islevel: '2',
    youAreCoHost: false,
    adminRestrictSetting: false,
    audioRequestState: null, audioRequestTime: 0,
    member: 'Asha748',
    socket: { id: 's1', emit() {} },
    localSocket: null,
    roomName: 'pmroom01',
    userDefaultAudioInputDevice: '',
    micAction: false,
    localStream: null,
    audioSetting: 'allow', videoSetting: 'allow', screenshareSetting: 'allow', chatSetting: 'allow',
    updateRequestIntervalSeconds: 240,
    participants: [],
    mediaDevices: { getUserMedia: async (c) => { calls.getUserMedia.push(c); return { getAudioTracks: () => [{}] }; } },
    showAlert: (a) => calls.alerts.push(a.message),
    transportCreated: false, transportCreatedAudio: false,
    updateAudioAlreadyOn() {}, updateAudioRequestState() {}, updateAudioPaused() {}, updateLocalStream() {},
    updateParticipants() {}, updateTransportCreated() {}, updateTransportCreatedAudio() {}, updateMicAction() {},
    checkPermission: async () => 0,
    streamSuccessAudio: async () => { calls.streamSuccess += 1; },
    requestPermissionAudio: async () => 'granted',
    resumeSendTransportAudio: async () => {},
    disconnectSendTransportAudio: async () => {},
    ...overrides,
  };
  return { params, calls };
}

(async () => {
  // Host unmutes in an audio-only room: the microphone is requested and published.
  {
    const { params, calls } = parameters();
    await clickAudio({ parameters: params });
    assert.equal(calls.alerts.filter((m) => /camera/i.test(m)).length, 0, 'no camera message for a microphone click');
    assert.equal(calls.getUserMedia.length, 1, 'getUserMedia is called');
    assert.equal(calls.getUserMedia[0].video, false, 'audio only, never the camera');
    assert.equal(calls.streamSuccess, 1, 'the audio stream is published');
  }

  // A participant whose audio is allowed unmutes in an audio-only room too.
  {
    const { params, calls } = parameters({ islevel: '1' });
    await clickAudio({ parameters: params });
    assert.equal(calls.getUserMedia.length, 1);
    assert.equal(calls.streamSuccess, 1);
  }

  // The host restriction still applies.
  {
    const { params, calls } = parameters({ islevel: '1', adminRestrictSetting: true });
    await clickAudio({ parameters: params });
    assert.equal(calls.getUserMedia.length, 0);
    assert.ok(calls.alerts.some((m) => /Access denied by host/.test(m)));
  }

  // Labels: displayName when present, otherwise the member name; identity stays name.
  {
    const { participantLabel } = load('src/methods/utils/participantLabel.ts');
    const roster = [{ name: 'Asha748', displayName: 'Asha Test' }, { name: 'Ravi512' }];
    assert.equal(participantLabel(roster[0]), 'Asha Test');
    assert.equal(participantLabel('Asha748', roster), 'Asha Test');
    assert.equal(participantLabel('Ravi512', roster), 'Ravi512');
    assert.equal(participantLabel({ name: 'Meena1', displayName: '   ' }), 'Meena1');
    assert.equal(participantLabel('Nobody', roster), 'Nobody');
    assert.equal(participantLabel(null), '');
    const { personJoined } = load('src/methods/socketReceive/personJoined.ts');
    const seen = [];
    await personJoined({ name: 'Asha748', displayName: 'Asha Test', showAlert: (a) => seen.push(a.message) });
    await personJoined({ name: 'Ravi512', showAlert: (a) => seen.push(a.message) });
    assert.deepEqual(seen, ['Asha Test joined the event.', 'Ravi512 joined the event.']);
  }

  console.log('audioOnlyMic: all checks passed');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
