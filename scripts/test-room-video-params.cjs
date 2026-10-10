const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../src/ProducerClient/producerClientEmits/roomVideoParams.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleExports = {};
vm.runInNewContext(compiled, { exports: moduleExports, WeakMap }, { filename: 'roomVideoParams.js' });

const fallback = { encodings: [{ maxBitrate: 200000 }, { maxBitrate: 800000 }], codecOptions: { videoGoogleStartBitrate: 320 } };
const first = moduleExports.freshRoomVideoParams({ encodings: [] }, fallback);
first.encodings[0].maxBitrate *= 4;
first.codecOptions.videoGoogleStartBitrate *= 4;
const second = moduleExports.freshRoomVideoParams(first, fallback);
assert.equal(second.encodings[0].maxBitrate, 200000);
assert.equal(second.codecOptions.videoGoogleStartBitrate, 320);
assert.equal(fallback.encodings[0].maxBitrate, 200000);
assert.equal(fallback.codecOptions.videoGoogleStartBitrate, 320);
const custom = { encodings: [{ maxBitrate: 123456 }], codecOptions: { videoGoogleStartBitrate: 123 } };
const customFirst = moduleExports.freshRoomVideoParams(custom, fallback);
customFirst.encodings[0].maxBitrate *= 8;
const customSecond = moduleExports.freshRoomVideoParams(customFirst, fallback);
assert.equal(customSecond.encodings[0].maxBitrate, 123456);
assert.equal(custom.encodings[0].maxBitrate, 123456);
console.log('room video preset regression: passed');
