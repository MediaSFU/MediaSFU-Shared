// The microphone or camera a person chose is the one that opens. Browsers take the usual one when another is only named.
const assert = require('node:assert/strict');
const { clickAudio, clickVideo } = require('../dist/index.cjs');

const press = async (click, kind, gone, native = false) => {
  Object.defineProperty(globalThis, 'navigator', { value: { product: native ? 'ReactNative' : 'Gecko', userAgent: '' }, configurable: true });
  const asked = [];
  const opened = [];
  const mediaDevices = { getUserMedia: async (wanted) => {
    const id = wanted[kind].deviceId;
    asked.push(id);
    if (gone && id?.exact) throw Object.assign(new Error('gone'), { name: 'OverconstrainedError' });
    return { id };
  } };
  const given = {
    mediaDevices, islevel: '2', roomName: 's0room12345', member: 'ava', socket: { id: 'me', emit: () => {} }, participants: [], localStream: null,
    userDefaultAudioInputDevice: 'chosen', userDefaultVideoInputDevice: 'chosen', vidCons: { width: { ideal: 640 }, height: { ideal: 480 } }, frameRate: 10,
    currentFacingMode: 'user', hasAudioPermission: true, hasCameraPermission: true, checkMediaPermission: false, audioAlreadyOn: false, videoAlreadyOn: false,
    audioPaused: false, audioOnlyRoom: false, streamSuccessAudio: async ({ stream }) => opened.push(stream.id), streamSuccessVideo: async ({ stream }) => opened.push(stream.id),
  };
  const parameters = new Proxy(given, { get: (all, key) => (key in all ? all[key] : key === 'getUpdatedAllParams' ? () => parameters : String(key).startsWith('update') ? () => {} : undefined) });
  await click({ parameters });
  return { asked, opened };
};

(async () => {
  for (const [click, kind] of [[clickAudio, 'audio'], [clickVideo, 'video']]) {
    assert.deepEqual(await press(click, kind, false), { asked: [{ exact: 'chosen' }], opened: [{ exact: 'chosen' }] }, kind);
    assert.deepEqual(await press(click, kind, true), { asked: [{ exact: 'chosen' }, 'chosen'], opened: ['chosen'] }, `${kind}, gone`);
    assert.deepEqual(await press(click, kind, false, true), { asked: ['chosen'], opened: ['chosen'] }, `${kind}, React Native as before`);
  }
  console.log('ok: the chosen microphone and camera open, or the usual ones when they are gone');
})().catch((error) => { console.error(error); process.exit(1); });
