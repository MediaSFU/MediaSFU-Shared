// A host whose camera or microphone has dropped can still pause the recording. Only resuming asks for it.
const assert = require('node:assert/strict');
const { updateRecording } = require('../dist/index.cjs');

const run = async (over) => {
  const sent = [];
  const alerts = [];
  const socket = { connected: true, emit: (action, _data, ack) => { sent.push(action); ack({ success: true, reason: '', recordState: '', pauseCount: 1 }); } };
  const given = {
    roomName: 's0room12345', userRecordingParams: {}, socket, recordingMediaOptions: 'video', videoAlreadyOn: true, audioAlreadyOn: true,
    recordStarted: true, recordPaused: false, recordResumed: false, recordStopped: false, recordChangeSeconds: 0, pauseRecordCount: 0,
    recordingVideoPausesLimit: 3, recordingAudioPausesLimit: 3, isTimerRunning: true, canPauseResume: true, confirmedToRecord: true,
    startReport: true, endReport: false, canRecord: true, recordElapsedTime: 20, showAlert: ({ message }) => alerts.push(message), rePort: async () => {}, ...over,
  };
  const parameters = new Proxy(given, { get: (all, key) => (key in all ? all[key] : key === 'getUpdatedAllParams' ? () => parameters : String(key).startsWith('update') ? () => {} : undefined) });
  await updateRecording({ parameters });
  return { sent, alerts };
};

(async () => {
  for (const off of [{ recordingMediaOptions: 'video', videoAlreadyOn: false }, { recordingMediaOptions: 'audio', audioAlreadyOn: false }]) {
    assert.deepEqual(await run(off), { sent: ['pauseRecord'], alerts: ['Recording paused'] });
    const resume = await run({ ...off, recordPaused: true });
    assert.deepEqual(resume.sent, [], 'resuming still asks for it');
    assert.match(resume.alerts[0], /You must turn on your (video|audio)/);
    const limit = await run({ ...off, pauseRecordCount: 3 });
    assert.deepEqual([limit.sent, limit.alerts.length], [[], 1], 'the limit of pauses stays');
    const early = await run({ ...off, canPauseResume: false });
    assert.deepEqual([early.sent, early.alerts.length], [[], 1], 'the 15 seconds stay');
    assert.deepEqual((await run({ ...off, recordStopped: true })).sent, []);
  }
  console.log('ok: a recording can be paused with the camera or microphone off');
})().catch((error) => { console.error(error); process.exit(1); });
