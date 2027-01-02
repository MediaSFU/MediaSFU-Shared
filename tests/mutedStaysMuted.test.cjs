// Somebody who is muted chooses another microphone: they stay muted, whether they did it themselves or the host did.
// Run: node tests/mutedStaysMuted.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const load = (at) => {
  const made = {};
  const js = ts.transpileModule(fs.readFileSync(at, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
  new Function('exports', 'require', js)(made, (name) => {
    if (!name.startsWith('.')) return require(name);
    const to = path.resolve(path.dirname(at), name);
    return load([`${to}.ts`, path.join(to, 'index.ts')].find((one) => fs.existsSync(one)));
  });
  return made;
};
const consumer = (name) => load(path.join(__dirname, '../src/consumers', name));
const { streamSuccessAudioSwitch } = consumer('streamSuccessAudioSwitch.ts');
const { resumeSendTransportAudio } = consumer('resumeSendTransportAudio.ts');

const aTrack = (deviceId) => ({ deviceId, kind: 'audio', enabled: true, readyState: 'live', getSettings: () => ({ deviceId }) });
// As mediasoup's: paused from the start when its track is switched off. `heard` keeps whether it could be heard, at every moment.
class Producer {
  constructor(track) { this.track = track; this.closed = false; this.paused = !track.enabled; this.heard = []; this.note(); }
  note() { this.heard.push(!this.closed && !this.paused && this.track.enabled); }
  pause() { this.paused = true; this.track.enabled = false; this.note(); }
  resume() { this.paused = false; this.track.enabled = true; this.note(); }
  close() { this.closed = true; this.note(); }
}
class Stream {
  constructor(tracks) { this.tracks = [...tracks]; }
  getAudioTracks() { return this.tracks; }
  addTrack(t) { this.tracks.push(t); }
  removeTrack(t) { this.tracks = this.tracks.filter((x) => x !== t); }
}
const aRoom = ({ muted, byHost = false }) => {
  const first = aTrack('headset'); first.enabled = !muted;
  const told = [];
  const kept = {
    audioProducer: new Producer(first), localStream: new Stream([first]), defAudioID: 'headset', audioPaused: muted && !byHost, audioAlreadyOn: !muted, transportCreated: true, roomName: 'room42', islevel: '1', videoAlreadyOn: false,
  };
  const meanwhile = { press: () => {} };
  const fixed = {
    socket: { id: 'me', emit: (event, body) => told.push([event, body]) }, sleep: async () => meanwhile.press(), prepopulateUserMedia: async () => {}, createSendTransport: async () => {},
    connectSendTransportAudio: async ({ audioParams }) => { kept.audioProducer = new Producer(audioParams.track); },
  };
  for (const name of ['AudioProducer', 'LocalStream', 'AudioParams', 'DefAudioID', 'UserDefaultAudioInputDevice', 'UpdateMainWindow', 'AudioPaused']) fixed[`update${name}`] = (value) => { kept[name[0].toLowerCase() + name.slice(1)] = value; };
  const now = () => ({ ...fixed, ...kept, getUpdatedAllParams: now });
  return { kept, told, meanwhile, now, change: (id) => streamSuccessAudioSwitch({ stream: new Stream([aTrack(id)]), parameters: now() }) };
};
const lastTold = (room) => room.told[room.told.length - 1];
const PAUSED = ['pauseProducerMedia', { mediaTag: 'audio', roomName: 'room42' }];

(async () => {
  for (const byHost of [false, true]) {
    const room = aRoom({ muted: true, byHost }), old = room.kept.audioProducer, who = byHost ? 'muted by the host' : 'muted by themselves';
    await room.change('laptop');
    const next = room.kept.audioProducer;
    assert.equal(old.closed, true);
    assert.notEqual(next, old, who);
    assert.equal(next.track.deviceId, 'laptop');
    assert.equal(next.heard.includes(true), false, `${who}: never heard, not even for a moment`);
    assert.deepEqual(lastTold(room), PAUSED, `${who}: the server knows`);
    await room.change('earbuds');
    assert.equal(room.kept.audioProducer.track.deviceId, 'earbuds');
    assert.equal(room.kept.audioProducer.heard.includes(true), false, `${who}: a second change right after`);
    assert.equal(room.kept.audioPaused, true);
    await resumeSendTransportAudio({ parameters: room.now() });
    assert.equal(room.kept.audioProducer.heard.pop(), true, `${who}: the next press turns the new one on`);
  }
  let room = aRoom({ muted: false });
  await room.change('laptop');
  assert.deepEqual([room.kept.audioProducer.track.deviceId, room.kept.audioProducer.heard.pop()], ['laptop', true], 'not muted: the new one is heard');
  assert.equal(room.kept.audioPaused, false);

  room = aRoom({ muted: false });
  room.meanwhile.press = () => { room.kept.localStream.getAudioTracks()[0].enabled = false; Object.assign(room.kept, { audioAlreadyOn: false, audioPaused: true }); };
  await room.change('laptop');
  assert.deepEqual([room.kept.audioProducer.heard.includes(true), lastTold(room)], [false, PAUSED], 'muted while the change is under way');
  console.log('mutedStaysMuted: all passed');
})().catch((error) => { console.error(error); process.exit(1); });
