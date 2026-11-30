const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');

/** Load the compositor in a fresh context so canvas-filter detection is not cached across cases. */
function loadCompositor(globals = {}) {
  const file = path.resolve(root, 'src/methods/utils/virtualBackgroundCompositor.ts');
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(compiled, { exports, console, WeakMap, ...globals }, { filename: file });
  return exports;
}

/** Records every draw so tests can assert positions and the filter in force. */
function fakeContext(extra = {}) {
  const calls = [];
  const ctx = {
    filter: 'none',
    globalCompositeOperation: 'source-over',
    fillStyle: '',
    imageSmoothingEnabled: false,
    imageSmoothingQuality: 'low',
    save() {},
    restore() {},
    clearRect() {},
    createPattern: () => 'pattern',
    fillRect(...args) { calls.push({ op: 'fillRect', args, filter: ctx.filter }); },
    drawImage(image, ...args) {
      calls.push({ op: 'drawImage', image, args, filter: ctx.filter, mode: ctx.globalCompositeOperation });
    },
    ...extra,
  };
  return { ctx, calls };
}

const mask = { name: 'mask' };
const source = { name: 'source' };

// Frame size: an upright phone reports landscape settings but delivers portrait frames.
{
  const vb = loadCompositor();
  const uprightVideo = { videoWidth: 720, videoHeight: 1280, width: 1280, height: 720 };
  assert.deepEqual({ ...vb.getVirtualBackgroundFrameSize(uprightVideo) }, { width: 720, height: 1280 });
  assert.deepEqual({ ...vb.getVirtualBackgroundFrameSize({ width: 720, height: 1280 }) }, { width: 720, height: 1280 });
  assert.deepEqual({ ...vb.getVirtualBackgroundFrameSize({ videoWidth: 0, videoHeight: 0 }) }, { width: 0, height: 0 });
  assert.deepEqual({ ...vb.getVirtualBackgroundFrameSize(null) }, { width: 0, height: 0 });
}

// Canvas sync: upright 720x1280 source gives a 720x1280 canvas; a size change re-syncs.
{
  const vb = loadCompositor();
  const canvas = { width: 1280, height: 720 };
  assert.equal(vb.syncVirtualBackgroundCanvasSize(canvas, { videoWidth: 720, videoHeight: 1280 }), true);
  assert.deepEqual(canvas, { width: 720, height: 1280 });
  assert.equal(vb.syncVirtualBackgroundCanvasSize(canvas, { videoWidth: 720, videoHeight: 1280 }), false);
  assert.equal(vb.syncVirtualBackgroundCanvasSize(canvas, { width: 1280, height: 720 }), true);
  assert.deepEqual(canvas, { width: 1280, height: 720 });
  assert.equal(vb.syncVirtualBackgroundCanvasSize(canvas, { videoWidth: 0, videoHeight: 0 }), false);
  assert.deepEqual(canvas, { width: 1280, height: 720 });
}

// Model follows frame shape.
{
  const vb = loadCompositor();
  assert.equal(vb.selectSegmentationModel(1280, 720), 1);
  assert.equal(vb.selectSegmentationModel(720, 1280), 0);
  assert.equal(vb.selectSegmentationModel(640, 640), 0);

  const options = [];
  const segmentation = { setOptions: (o) => options.push({ ...o }) };
  assert.equal(vb.updateSegmentationModelForFrame(segmentation, 720, 1280), 0);
  assert.equal(vb.updateSegmentationModelForFrame(segmentation, 720, 1280), 0);
  assert.equal(vb.updateSegmentationModelForFrame(segmentation, 1280, 720), 1);
  assert.deepEqual(options, [
    { modelSelection: 0, selfieMode: false },
    { modelSelection: 1, selfieMode: false },
  ], 'setOptions only when the shape changes');
}

// A result image without a size falls back to the camera video element.
{
  const vb = loadCompositor();
  const canvas = { width: 0, height: 0 };
  assert.equal(vb.syncVirtualBackgroundCanvasSize(canvas, {}, { videoWidth: 720, videoHeight: 1280 }), true);
  assert.deepEqual(canvas, { width: 720, height: 1280 });
  assert.equal(
    vb.syncVirtualBackgroundCanvasSize(canvas, { width: 1280, height: 720 }, { videoWidth: 720, videoHeight: 1280 }),
    true,
    'the composited frame wins over the fallback',
  );
  assert.deepEqual(canvas, { width: 1280, height: 720 });
}

// Blur with canvas filter: every layer at (0,0,w,h), feathered mask, high-quality smoothing.
{
  const scratch = { width: 1, height: 1, getContext: () => ({ drawImage() {} }) };
  const vb = loadCompositor({ OffscreenCanvas: function OffscreenCanvas() { return scratch; } });
  const { ctx, calls } = fakeContext();
  vb.compositeVirtualBackgroundFrame({
    ctx, segmentationMask: mask, sourceImage: source, width: 720, height: 1280,
    blurFallbackPixels: 16, canvasFilterSupported: true,
  });
  const draws = calls.filter((c) => c.op === 'drawImage');
  assert.equal(draws.length, 4);
  for (const draw of draws) assert.deepEqual(draw.args.slice(-4), [0, 0, 720, 1280], 'no enlarged or offset copy');
  assert.equal(draws[0].image, mask);
  assert.equal(draws[0].filter, 'blur(3px)', 'mask is feathered');
  assert.equal(draws[1].mode, 'source-in');
  assert.equal(draws[1].filter, 'none');
  assert.equal(draws[2].image, source);
  assert.equal(draws[2].filter, 'blur(16px)');
  assert.equal(draws[2].mode, 'destination-over');
  assert.equal(draws[3].image, scratch, 'a downscaled blur fills the border strip, not the sharp frame');
  assert.equal(draws[3].filter, 'none');
  assert.equal(draws[3].mode, 'destination-over');
  assert.equal(ctx.imageSmoothingQuality, 'high');
  assert.equal(ctx.filter, 'none');
  assert.equal(ctx.globalCompositeOperation, 'source-over');
}

// Blur without canvas filter (iOS Safari): downscale/upscale on a scratch canvas, never ctx.filter.
{
  const scratchDraws = [];
  const scratch = {
    width: 1,
    height: 1,
    getContext: () => ({
      imageSmoothingEnabled: false,
      imageSmoothingQuality: 'low',
      drawImage: (image, ...args) => scratchDraws.push({ image, args }),
    }),
  };
  const vb = loadCompositor({ OffscreenCanvas: function OffscreenCanvas() { return scratch; } });
  const { ctx, calls } = fakeContext();
  vb.compositeVirtualBackgroundFrame({
    ctx, segmentationMask: mask, sourceImage: source, width: 720, height: 1280,
    blurFallbackPixels: 16, canvasFilterSupported: false,
  });
  const draws = calls.filter((c) => c.op === 'drawImage');
  assert.ok(draws.every((d) => d.filter === 'none'), 'ctx.filter is never relied on');
  assert.deepEqual(draws[0].args, [0, 0, 720, 1280]);
  assert.deepEqual(draws[1].args, [0, 0, 720, 1280]);
  assert.equal(draws.length, 3);
  assert.equal(draws[2].image, scratch);
  assert.equal(draws[2].mode, 'destination-over');
  assert.deepEqual(draws[2].args.slice(4), [0, 0, 720, 1280], 'blurred background lands at the frame position');
  assert.equal(scratchDraws[0].image, source);
  assert.ok(scratchDraws.length >= 2, 'downscaled more than once');
  assert.deepEqual(draws[2].args.slice(0, 4), [0, 0, 23, 40], 'upscaled from about one thirty-second size');
}

// Image background still fills the whole frame.
{
  const vb = loadCompositor();
  const { ctx, calls } = fakeContext();
  vb.compositeVirtualBackgroundFrame({
    ctx, segmentationMask: mask, sourceImage: source, backgroundImage: { name: 'bg' },
    width: 1280, height: 720, canvasFilterSupported: true,
  });
  assert.deepEqual(calls.find((c) => c.op === 'fillRect').args, [0, 0, 1280, 720]);
  assert.equal(calls.filter((c) => c.op === 'drawImage').length, 2);
}

// Detection: a context without `filter` (older iOS Safari) is reported unsupported.
{
  const vb = loadCompositor({
    document: { createElement: () => ({ getContext: () => ({ fillRect() {}, getImageData: () => ({ data: [0, 0, 0, 255] }) }) }) },
  });
  assert.equal(vb.supportsCanvasFilter(), false);
}
// Detection: a filter that is accepted but ignored is also unsupported.
{
  const vb = loadCompositor({
    document: { createElement: () => ({ getContext: () => ({ filter: 'none', fillRect() {}, getImageData: () => ({ data: [0, 0, 0, 0] }) }) }) },
  });
  assert.equal(vb.supportsCanvasFilter(), false);
}
// Detection: a working blur spreads the probe pixel.
{
  const vb = loadCompositor({
    document: { createElement: () => ({ getContext: () => ({ filter: 'none', fillRect() {}, getImageData: () => ({ data: [255, 255, 255, 40] }) }) }) },
  });
  assert.equal(vb.supportsCanvasFilter(), true);
}

console.log('virtualBackgroundCompositor tests passed');
