// Separate groups and translation: whoever is in my group is heard, translated when I have the translated voice,
// in their own voice when I don't. A speaker is never silent for me while they are in my group, and never heard from another one.
const assert = require('node:assert/strict');
const { resumePauseAudioStreams, processConsumerTransportsAudio, connectRecvTransport } = require(process.env.SDK_UNDER_TEST || '../dist/index.cjs');

const people = [
  { name: 'me', audioID: 'me-own', islevel: '1' },
  { name: 'ama', audioID: 'ama-own', islevel: '1' },
  { name: 'ben', audioID: 'ben-own', islevel: '1' },
  { name: 'kofi', audioID: 'kofi-own', islevel: '1' },
  { name: 'host', audioID: 'host-own', islevel: '2' },
];

// voices: { id: 'on' | 'off' } before the change. Returns what is on after it.
const change = async ({ voices, groups, inMyGroup = 0, over = {} }) => {
  const consumerTransports = Object.entries(voices).map(([producerId, state]) => {
    const consumer = { kind: 'audio', paused: state === 'off', pause() { this.paused = true; }, resume() { this.paused = false; } };
    return { producerId, consumer, serverConsumerTransportId: `t-${producerId}`, socket_: { emit: (_name, _data, ack) => { if (ack) ack({ resumed: true }); } } };
  });
  const parameters = {
    breakoutRooms: groups, ref_participants: people, participants: people, consumerTransports,
    allAudioStreams: Object.keys(voices).filter((id) => id.endsWith('-own')).map((producerId) => ({ producerId })), audStreamNames: [],
    islevel: '1', eventType: 'conference', hostNewRoom: -1, member: 'me', limitedBreakRoom: [], hostLabel: 'host', lStreams: [], mixed_alVideoStreams: [],
    breakOutRoomStarted: true, breakOutRoomEnded: false,
    updateLimitedBreakRoom: (value) => { parameters.limitedBreakRoom = value; },
    sleep: async () => {}, processConsumerTransports: async () => {}, processConsumerTransportsAudio,
    ...over,
  };
  parameters.getUpdatedAllParams = () => parameters;
  await resumePauseAudioStreams({ inBreakRoom: true, breakRoom: inMyGroup, parameters });
  await new Promise((resolve) => setTimeout(resolve, 5));
  return consumerTransports.filter((one) => !one.consumer.paused).map((one) => one.producerId).sort();
};

const groups = [[{ name: 'me' }, { name: 'ama' }, { name: 'ben' }], [{ name: 'kofi' }]];
const translating = (name) => [`socket-${name}`, { enabled: true, speakerId: `socket-${name}`, speakerName: name, originalProducerId: `${name}-own`, outputLanguage: 'fr' }];
const inFrench = (...names) => ({
  speakerTranslationStates: new Map(names.map(translating)),
  translationProducerMap: Object.fromEntries(names.map((name) => [`${name}-own`, { fr: `${name}-fr` }])),
  activeTranslationProducerIds: new Set(names.map((name) => `${name}-fr`)),
});

// An original voice arrives. voiceAfter: when its translated voice becomes known, in ms (null = never).
const arrive = async ({ voiceAfter, wait = 60 }) => {
  const sent = [];
  const consumer = { kind: 'audio', id: 'c1', track: {}, paused: false, closed: false, pause() { this.paused = true; } };
  const { translationProducerMap, ...rest } = inFrench('ama');
  const parameters = { device: { rtpCapabilities: {} }, participants: people, consumerTransports: [], updateConsumerTransports() {}, consumerResume: async () => {}, ...rest, translationProducerMap: {} };
  parameters.getUpdatedAllParams = () => parameters;
  const known = () => { parameters.translationProducerMap = translationProducerMap; };
  if (voiceAfter === 0) known(); else if (voiceAfter) setTimeout(known, voiceAfter);
  const nsock = { emit: (name, _data, ack) => {
    sent.push(name);
    if (name === 'consume') ack({ params: { id: 'c1', producerId: 'ama-own', kind: 'audio', rtpParameters: {}, serverConsumerId: 's1' } });
    if (name === 'consumer-resume') ack({ resumed: true });
  } };
  await connectRecvTransport({ consumerTransport: { consume: async () => consumer }, remoteProducerId: 'ama-own', serverConsumerTransportId: 't1', nsock, parameters });
  await new Promise((resolve) => setTimeout(resolve, wait));
  return [consumer.paused ? 'off' : 'on', sent.filter((name) => name === 'consumer-pause').length];
};

const cases = {
  'no translation: my group is heard, the other one is not': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'ben-own': 'off', 'kofi-own': 'on' } }), ['ama-own', 'ben-own']),
  'groups start: the translated voice of somebody in my group goes on': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'off', 'ama-fr': 'on', 'ben-own': 'on' }, over: inFrench('ama') }), ['ama-fr', 'ben-own']),
  'groups change: a translated voice that was off comes back when its speaker is in my group': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'off', 'ama-fr': 'off', 'ben-own': 'on' }, over: inFrench('ama') }), ['ama-fr', 'ben-own']),
  'a translated voice from another group is off, and so is the original': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'kofi-own': 'off', 'kofi-fr': 'on' }, over: inFrench('kofi') }), ['ama-own']),
  'the speaker is translated but I have no translated voice (captions only): I hear their own voice': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'ben-own': 'on' }, over: { ...inFrench('ama'), translationProducerMap: {}, activeTranslationProducerIds: new Set() } }), ['ama-own', 'ben-own']),
  'an original that arrives beside its translated voice is off at once': async () => assert.deepEqual(await arrive({ voiceAfter: 0 }), ['off', 1]),
  'both still connecting (joining a translated room): the original goes off when the voice is there': async () => assert.deepEqual(await arrive({ voiceAfter: 200, wait: 700 }), ['off', 1]),
  'captions only: the original that arrives stays on': async () => assert.deepEqual(await arrive({ voiceAfter: null, wait: 700 }), ['on', 0]),
};

(async () => {
  let failed = 0;
  for (const [name, run] of Object.entries(cases)) {
    try { await run(); console.log(`ok    ${name}`); } catch (error) {
      failed += 1;
      console.log(`FAIL  ${name}\n      on: ${JSON.stringify(error.actual ?? error.message)}, wanted: ${JSON.stringify(error.expected)}`);
    }
  }
  if (failed) process.exitCode = 1;
  console.log(failed ? `${failed} failed` : 'translation in groups: ok');
})();
