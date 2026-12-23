// mediless-occupied-v1 (Nov 2026): a room with people but no audio or video for 15 minutes gets a server warning to
// every member, then the server ends it 5 minutes later. `meetingTimeRemaining` carries `reason: "mediless-occupied"`,
// and the alert shows in every event type, chat included. Without a reason the booked-duration countdown is unchanged.
// Run: node tests/medialessWarning.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const file = path.resolve(__dirname, '..', 'src', 'methods', 'utils', 'meetingTimeRemaining.ts');

function load(tsFile) {
  const { outputText } = ts.transpileModule(fs.readFileSync(tsFile, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const module = { exports: {} };
  vm.runInNewContext(outputText, { module, exports: module.exports, require });
  return module.exports;
}

const { meetingTimeRemaining, medialessWarningMessage, formatMeetingTimeRemaining } = load(file);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

function collect() {
  const alerts = [];
  return { alerts, showAlert: (a) => alerts.push(a) };
}

test('mediless warning shows in every event type, chat included', async () => {
  for (const eventType of ['chat', 'conference', 'webinar', 'broadcast']) {
    const { alerts, showAlert } = collect();
    await meetingTimeRemaining({ timeRemaining: 300000, showAlert, eventType, reason: 'mediless-occupied' });
    assert.equal(alerts.length, 1, eventType);
    assert.equal(alerts[0].message, 'This room ends in 5:00 unless someone shares audio or video.');
    assert.equal(alerts[0].type, 'danger');
    assert.ok(alerts[0].duration >= 10000);
  }
});

test('later ticks show the time left', async () => {
  const { alerts, showAlert } = collect();
  await meetingTimeRemaining({ timeRemaining: 185000, showAlert, eventType: 'chat', reason: 'mediless-occupied' });
  assert.equal(alerts[0].message, 'This room ends in 3:05 unless someone shares audio or video.');
});

test('no reason: the booked-duration countdown as before, none for chat', async () => {
  const a = collect();
  await meetingTimeRemaining({ timeRemaining: 450000, showAlert: a.showAlert, eventType: 'conference' });
  assert.equal(a.alerts.length, 1);
  assert.deepEqual({ ...a.alerts[0] }, { message: 'The event will end in 7:30 minutes.', type: 'success', duration: 3000 });
  const b = collect();
  await meetingTimeRemaining({ timeRemaining: 450000, showAlert: b.showAlert, eventType: 'chat' });
  assert.equal(b.alerts.length, 0);
  const c = collect();
  await meetingTimeRemaining({ timeRemaining: 450000, showAlert: c.showAlert, eventType: 'chat', reason: 'something-new' });
  assert.equal(c.alerts.length, 0, 'an unknown reason keeps the old behaviour');
});

test('no showAlert and odd times do not throw', async () => {
  await meetingTimeRemaining({ timeRemaining: 300000, eventType: 'chat', reason: 'mediless-occupied' });
  assert.equal(formatMeetingTimeRemaining(-1), '0:00');
  assert.equal(formatMeetingTimeRemaining(undefined), '0:00');
  assert.equal(medialessWarningMessage(59999), 'This room ends in 0:59 unless someone shares audio or video.');
});

test('exported from the package entry points', () => {
  for (const entry of ['index.ts', 'index.native.ts']) {
    const src = fs.readFileSync(path.resolve(__dirname, '..', 'src', entry), 'utf8');
    assert.match(src, /methods\/utils\/meetingTimeRemaining/, entry);
  }
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log(`ok - ${name}`); } catch (error) { failed++; console.error(`not ok - ${name}\n`, error); }
  }
  console.log(`${tests.length - failed}/${tests.length} passed`);
  process.exitCode = failed ? 1 : 0;
})();
