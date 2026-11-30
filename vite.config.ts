import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import ts from 'typescript';
import { defineConfig, normalizePath } from 'vite';
import dts from 'vite-plugin-dts';

function useExplicitDeclarationExtensions(
  filePath: string,
  content: string,
  emittedFiles: ReadonlyMap<string, string>,
) {
  const source = ts.createSourceFile(filePath, content, ts.ScriptTarget.Latest, true);
  const edits: { start: number; end: number; text: string }[] = [];

  function visit(node: ts.Node) {
    if (ts.isStringLiteral(node) && /^\.\.?($|\/)/.test(node.text)) {
      const parent = node.parent;
      const isModuleSpecifier =
        ((ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent)) && parent.moduleSpecifier === node) ||
        (ts.isExternalModuleReference(parent) && parent.expression === node) ||
        (ts.isModuleDeclaration(parent) && parent.name === node) ||
        (ts.isLiteralTypeNode(parent) && ts.isImportTypeNode(parent.parent));

      if (isModuleSpecifier) {
        const target = normalizePath(resolve(dirname(filePath), node.text));
        let specifier: string | undefined;
        if (emittedFiles.has(`${target}.d.ts`)) {
          specifier = `${node.text}.js`;
        } else if (emittedFiles.has(`${target}/index.d.ts`)) {
          specifier = `${node.text.replace(/\/$/, '')}/index.js`;
        }

        if (specifier) {
          edits.push({ start: node.getStart(source) + 1, end: node.getEnd() - 1, text: specifier });
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  ts.forEachChild(source, visit);
  for (const { start, end, text } of edits.reverse()) {
    content = content.slice(0, start) + text + content.slice(end);
  }
  return content;
}

/**
 * Two entries, not one.
 *
 * `src/index.native.ts` existed for a long time but was never built, so React
 * Native and Expo — which import bare 'mediasfu-shared' — silently received the
 * web build. It is now a real entry, routed to by the "react-native" field and
 * export condition in package.json.
 *
 * The difference that matters today: the web entry exports `virtualBackground`,
 * whose pipeline needs an offscreen canvas and `captureStream()`. The native
 * entry omits it.
 */
export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true,
      // rollupTypes bundles every declaration into one file, which cannot
      // represent two entries with different surfaces.
      rollupTypes: false,
      // Node's ESM resolution requires explicit extensions and directory indexes.
      async afterBuild(emittedFiles) {
        await Promise.all(Array.from(emittedFiles, async ([filePath, content]) => {
          if (!filePath.endsWith('.d.ts')) return;
          const updated = useExplicitDeclarationExtensions(filePath, content, emittedFiles);
          if (updated !== content) await writeFile(filePath, updated);
        }));
      },
    }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        'index.native': resolve(__dirname, 'src/index.native.ts'),
        'consumers/index': resolve(__dirname, 'src/consumers/index.ts'),
        'methods/index': resolve(__dirname, 'src/methods/index.ts'),
        'types/index': resolve(__dirname, 'src/types/index.ts'),
      },
      name: 'MediaSFUShared',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => {
        const ext = format === 'es' ? 'js' : 'cjs';
        return `${entryName}.${ext}`;
      },
    },
    rollupOptions: {
      external: ['socket.io-client', 'mediasoup-client'],
      output: {
        globals: {
          'socket.io-client': 'io',
          'mediasoup-client': 'mediasoupClient',
        },
      },
    },
    sourcemap: true,
    minify: false,
  },
});
