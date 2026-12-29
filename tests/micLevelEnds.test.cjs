// The level of a microphone is measured no longer than that microphone is sent. Run after the build: node tests/micLevelEnds.test.cjs
const assert = require('node:assert/strict');
const { updateMicLevel } = require(process.env.SDK_UNDER_TEST || '../dist/index.cjs');
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
(async () => {
  let asked = 0; const levels = [];
  const microphone = { closed: false, rtpSender: { getStats: async () => { asked += 1; return new Map([['a', { type: 'media-source', kind: 'audio', audioLevel: 1 }]]); } } };
  await updateMicLevel(microphone, (level) => levels.push(level));
  await wait(2300); assert.equal(asked, 2, 'measured once a second'); assert.deepEqual(levels, [255, 255]);
  microphone.closed = true; await wait(2300); assert.equal(asked, 2, 'closed: asked no more');
  console.log('ok   the level ends with its microphone'); process.exit(0);
})().catch((error) => { console.log('FAIL', error.message); process.exit(1); });
