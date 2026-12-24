// A join that the media server never answers ends after 30 seconds; an answer in time is not touched.
const assert = require('node:assert/strict');
const { joinRoom, joinConRoom } = require('../dist/index.cjs');

const real = { set: global.setTimeout, clear: global.clearTimeout };
let timers = [];
const given = { roomName: 'p12345678', islevel: '1', member: 'ava', sec: 'a'.repeat(64), apiUserName: 'p12345678' };

(async () => {
  global.setTimeout = (run, ms) => { timers.push({ run, ms }); return timers.length; };
  global.clearTimeout = (id) => { if (timers[id - 1]) timers[id - 1].cleared = true; };
  try {
    for (const [name, join] of [['joinRoom', joinRoom], ['joinConRoom', joinConRoom]]) {
      timers = [];
      let answer;
      const silent = join({ socket: { emit: (_event, _data, reply) => { answer = reply; } }, ...given });
      assert.equal(timers.length, 1, `${name}: one time limit`);
      assert.equal(timers[0].ms, 30000);
      timers[0].run();
      await assert.rejects(silent, /did not respond to the join request/);
      await answer({ success: true, rtpCapabilities: {} }); // too late: nothing happens

      timers = [];
      const joined = await join({ socket: { emit: (_event, _data, reply) => reply({ success: true, rtpCapabilities: {} }) }, ...given });
      assert.equal(joined.success, true);
      assert.equal(timers[0].cleared, true, `${name}: the limit goes away with the answer`);

      timers = [];
      await assert.rejects(join({ socket: { emit() {} }, ...given, sec: 'short' }), (problem) => /secret/.test(problem.reason));
      assert.equal(timers.length, 0, `${name}: nothing waits after a wrong value`);
    }
  } finally {
    global.setTimeout = real.set; global.clearTimeout = real.clear;
  }
  console.log('join answer: ok');
})().catch((error) => { console.error(error); process.exit(1); });
