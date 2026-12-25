// From one language for everyone to single speakers: everyone goes off first, and only the server's yes counts.
const assert = require('node:assert/strict');
const { saveSingleListenChoices } = require('../dist/index.cjs');

const run = async (everyone, before, wanted, answer = { success: true }) => {
  const sent = [];
  const socket = { emit: (event, data, ack) => {
    sent.push(`${event.replace('translation:', '')} ${data.speakerId ?? 'everyone'} ${data.language}`);
    if (ack && answer) setTimeout(() => { sent.push('answer'); ack(answer); }, 5);
  } };
  const error = await saveSingleListenChoices({ socket, roomName: 'r', everyone, before: new Map(before), wanted: new Map(wanted), timeoutMs: 40 }).then(() => null, (e) => e.message);
  return { sent, error };
};
const off = 'setDefaultListenLanguage everyone null';

(async () => {
  assert.deepEqual(await run('es', [], [['bob', 'fr']]), { sent: [off, 'answer', 'subscribe bob fr'], error: null });
  assert.deepEqual(await run('es', [], []), { sent: [off, 'answer'], error: null });
  assert.deepEqual(await run('es', [['bob', 'es']], [['bob', 'es']]), { sent: [off, 'answer', 'subscribe bob es'], error: null });
  assert.deepEqual(await run('es', [['bob', 'es'], ['cem', 'es']], [['bob', 'fr']]),
    { sent: [off, 'answer', 'unsubscribe bob es', 'subscribe bob fr', 'unsubscribe cem es'], error: null });
  assert.deepEqual(await run('es', [], [['bob', 'fr']], { success: false, remainingSeconds: 12 }),
    { sent: [off, 'answer'], error: 'Please wait 12 seconds before changing listen language' });
  assert.deepEqual(await run('es', [], [['bob', 'fr']], null), { sent: [off], error: 'No answer from the server. Please try again.' });
  assert.deepEqual(await run(null, [['bob', 'es'], ['cem', 'es'], ['dan', 'de']], [['bob', 'fr'], ['cem', 'es']]),
    { sent: ['unsubscribe bob es', 'subscribe bob fr', 'unsubscribe dan de'], error: null });
  console.log('ok: single choices go out only after everyone is off');
})().catch((error) => { console.error(error); process.exit(1); });
