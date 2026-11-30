// Run after building the package. The optional argument is a package directory.
const assert = require('node:assert/strict');
const { resolve, sep } = require('node:path');
const ts = require('typescript');

const packageDirectory = process.argv[2] ?? resolve(__dirname, '..');
const fileName = resolve(packageDirectory, 'declaration-resolution.mts').split(sep).join('/');
const probe = `
import { createRoomOnMediaSFU, addVideosGrid, panelistsUpdated } from 'mediasfu-shared';
import { createRoomOnMediaSFU as createRoom } from 'mediasfu-shared/methods';
import { calculateRowsAndColumns } from 'mediasfu-shared/consumers';
import type { Participant } from 'mediasfu-shared/types';

type IsAny<T> = 0 extends (1 & T) ? true : false;
type AssertFalse<T extends false> = T;
export type ResolvedTypes = [
  AssertFalse<IsAny<typeof createRoomOnMediaSFU>>,
  AssertFalse<IsAny<typeof addVideosGrid>>,
  AssertFalse<IsAny<typeof panelistsUpdated>>,
  AssertFalse<IsAny<typeof createRoom>>,
  AssertFalse<IsAny<typeof calculateRowsAndColumns>>,
  AssertFalse<IsAny<Participant>>,
];
`;

for (const [label, module, moduleResolution] of [
  ['node16', ts.ModuleKind.Node16, ts.ModuleResolutionKind.Node16],
  ['nodenext', ts.ModuleKind.NodeNext, ts.ModuleResolutionKind.NodeNext],
  ['bundler', ts.ModuleKind.ESNext, ts.ModuleResolutionKind.Bundler],
]) {
  const options = { module, moduleResolution, target: ts.ScriptTarget.ES2020, strict: true, noEmit: true };
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile;
  host.readFile = (path) => path === fileName ? probe : readFile(path);

  const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram([fileName], options, host));
  assert.equal(diagnostics.length, 0, `${label}\n${ts.formatDiagnosticsWithColorAndContext(diagnostics, host)}`);
  console.log(`Declaration resolution passed under ${label}`);
}
