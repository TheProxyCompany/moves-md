import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { h } from 'preact';
import render from 'preact-render-to-string';
import { createServer } from 'vite';

const schema = name => JSON.parse(readFileSync(`schemas/${name}.schema.json`, 'utf8'));
const move = schema('move');
const names = schema('block').allOf.map(rule => rule.$ref.split('/').pop());
const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null } });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  for (const pathname of ['/', '/specification', '/reference', '/envelope', '/blocks', '/examples', '/callbacks', '/changelog']) {
    globalThis.window = { location: new URL(pathname, "https://moves.md") };
    const html = render(h(App, {}));
    for (const text of [move.description, move['x-protocol-version'], `Move envelope required fields: ${move.required.join(', ')}`]) {
      assert(html.includes(text), `${pathname}: ${text}`);
    }
    if (pathname === '/blocks' || pathname === '/reference') {
      assert.deepEqual(Array.from(html.matchAll(/<dt><code>([^<]+)<\/code><\/dt>/g), match => match[1]).slice(-names.length), names);
    }
    if (pathname === '/envelope') assert(html.includes(move['x-status-model'].canonical.join(', ')));
  }
} finally {
  delete globalThis.window;
  await server.close();
}
