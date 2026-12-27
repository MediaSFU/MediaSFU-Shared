// Separate groups and translation: whoever is in my group is heard, translated when I have the translated voice,
// in their own voice when I don't. A speaker is never silent for me while they are in my group, and never heard from another one.
const assert = require('node:assert/strict');
const { resumePauseAudioStreams, processConsumerTransportsAudio, connectRecvTransport, isSpeakerInMyBreakoutRoom } = require(process.env.SDK_UNDER_TEST || '../dist/index.cjs');

const people = [
  { name: 'me', audioID: 'me-own', islevel: '1' },
  { name: 'ama', audioID: 'ama-own', islevel: '1' },
  { name: 'ben', audioID: 'ben-own', islevel: '1' },
  { name: 'kofi', audioID: 'kofi-own', islevel: '1' },
  { name: 'host', audioID: 'host-own', islevel: '2' },
];

// voices: { id: 'on' | 'off' } before the change. Returns what is on after it.
const change = async ({ voices, groups, inMyGroup = 0, inBreakRoom = true, over = {} }) => {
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
  await resumePauseAudioStreams({ inBreakRoom, breakRoom: inMyGroup, parameters });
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
const arrive = async ({ voiceAfter, wait = 60, over = {} }) => {
  const sent = [];
  const consumer = { kind: 'audio', id: 'c1', track: {}, paused: false, closed: false, pause() { this.paused = true; } };
  const { translationProducerMap, ...rest } = inFrench('ama');
  const parameters = { device: { rtpCapabilities: {} }, participants: people, consumerTransports: [], updateConsumerTransports() {}, consumerResume: async () => {}, ...rest, ...over, translationProducerMap: {} };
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
  'groups end: the other group\'s translated voice comes back, not the original': async () =>
    assert.deepEqual(await change({ groups: [], inBreakRoom: false, inMyGroup: -1, voices: { 'ama-own': 'on', 'kofi-own': 'off', 'kofi-fr': 'off' }, over: inFrench('kofi') }), ['ama-own', 'kofi-fr']),
  'the translated host in my group is heard': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'host-own': 'off', 'host-fr': 'on' }, over: { ...inFrench('host'), hostNewRoom: 0 } }), ['ama-own', 'host-fr']),
  'the translated host in the main room is not heard in my group': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'host-own': 'off', 'host-fr': 'on' }, over: inFrench('host') }), ['ama-own']),
  'webinar: the translated host is heard in every group': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'host-own': 'off', 'host-fr': 'on' }, over: { ...inFrench('host'), eventType: 'webinar' } }), ['ama-own', 'host-fr']),
  'a new microphone while the state still names the old one': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'off', 'ama-fr': 'off' }, over: { ...inFrench('ama'), speakerTranslationStates: new Map([['socket-ama', { enabled: true, speakerId: 'socket-ama', speakerName: 'ama', originalProducerId: 'ama-old' }]]) } }), ['ama-fr']),
  ...Object.fromEntries(Object.entries({
    'kept by id': { listenerTranslationOverrides: new Map([['socket-ama', { speakerId: 'socket-ama', wantOriginal: true }]]) },
    'kept by name': { listenerTranslationPreferences: { perSpeaker: new Map([['ama', { speakerId: 'ama', language: null, wantOriginal: true }]]) } },
  }).flatMap(([how, choice]) => [
    [`I went back to the original (${how}), its voice still open: the original after a change of groups`, async () =>
      assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'ama-fr': 'on' }, over: { ...inFrench('ama'), ...choice } }), ['ama-own'])],
    [`I went back to the original (${how}): an original that arrives stays on`, async () =>
      assert.deepEqual(await arrive({ voiceAfter: 100, wait: 600, over: choice }), ['on', 0])],
  ])),
  'only listeners asked for the translation (the speaker has no state), I went back to the original, kept by id': async () => {
    const participants = people.map((one) => ({ ...one, id: `socket-${one.name}` }));
    const over = { ...inFrench('ama'), speakerTranslationStates: new Map(), participants, ref_participants: participants, listenerTranslationOverrides: new Map([['socket-ama', { speakerId: 'socket-ama', wantOriginal: true }]]) };
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'ama-fr': 'on' }, over }), ['ama-own']);
  },
  'two languages of one person are open: only the one I chose': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'off', 'ama-fr': 'on', 'ama-es': 'on' }, over: { ...inFrench('ama'), translationProducerMap: { 'ama-own': { fr: 'ama-fr', es: 'ama-es' } }, activeTranslationProducerIds: new Set(['ama-fr', 'ama-es']), listenerTranslationPreferences: { perSpeaker: new Map([['ama', { speakerId: 'ama', language: 'es', wantOriginal: false }]]) } } }), ['ama-es']),
  'a speaker is found in my group by id and by name, and not in another one': async () => {
    const parameters = { breakOutRoomStarted: true, breakOutRoomEnded: false, participants: people.map((one) => ({ ...one, id: `socket-${one.name}` })), limitedBreakRoom: groups[0], breakoutRooms: groups, member: 'me', islevel: '1', eventType: 'conference' };
    assert.deepEqual(['ama', 'socket-ama', 'kofi', 'socket-kofi'].map((one) => isSpeakerInMyBreakoutRoom(one, parameters)), [true, true, false, false]);
  },
  'back to the translated voice again: the newer choice counts': async () =>
    assert.deepEqual(await change({ groups, voices: { 'ama-own': 'on', 'ama-fr': 'off' }, over: { ...inFrench('ama'), listenerTranslationPreferences: { perSpeaker: new Map([['ama', { speakerId: 'ama', language: 'fr', wantOriginal: false }]]) }, listenerTranslationOverrides: new Map([['ama', { speakerId: 'ama', wantOriginal: true }]]) } }), ['ama-fr']),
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
