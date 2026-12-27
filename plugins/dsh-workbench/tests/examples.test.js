import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { apply } from '../index.js';

function mount(start) {
  let send;
  start({
    effect: register => register(),
    connection: { fetch: { register: route => { send = route.fetch; } } },
    skills: { register() {} },
    directoryPicker: { capability: () => ({ kind: 'native' }) },
  });
  return payload => send(new Request('http://localhost/api/group-meeting-materials', {
    method: 'POST', body: JSON.stringify(payload),
  }));
}

test('only the three public examples are served, without a model or selected folder', async () => {
  const request = mount(apply);
  const gallery = await request({ action: 'examples/read', example: 'gallery' });
  assert.equal(gallery.status, 200);
  const { html } = await gallery.json();
  const source = await readFile(new URL('../../../examples/synthetic-gallery/index.html', import.meta.url), 'utf8');
  assert.equal(html === source.replace(/\r\n/g, '\n'), true);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /<title>FigMeet · 组会样页库/);
  for (const example of ['tensile', 'bridge']) {
    const deck = await request({ action: 'examples/read', example });
    assert.equal(deck.status, 200);
    assert.match(deck.headers.get('content-type'), /presentationml/);
    assert.equal(Buffer.from(await deck.arrayBuffer()).subarray(0, 2).toString(), 'PK');
  }
  for (const example of ['unlisted', null, {}, ['gallery']]) {
    assert.equal((await request({ action: 'examples/read', example })).status, 400);
  }
});

test('missing samples or modified files do not block the original workbench', async t => {
  const repo = await mkdtemp(path.join(tmpdir(), 'gm-sample-'));
  t.after(() => rm(repo, { force: true, recursive: true }));
  const plugin = path.join(repo, 'plugins', 'dsh-workbench');
  for (const file of ['index.js', 'package.json', 'deck.js', 'review.js', 'skills/group-meeting-material-review/SKILL.md', 'skills/ppt-grill-me/SKILL.md']) {
    await cp(new URL('../' + file, import.meta.url), path.join(plugin, file));
  }
  const request = mount((await import(pathToFileURL(path.join(plugin, 'index.js')).href)).apply);
  const read = () => request({ action: 'examples/read', example: 'gallery' });
  assert.equal((await read()).status, 404);
  const dir = path.join(repo, 'examples', 'synthetic-gallery');
  await mkdir(dir, { recursive: true });
  const html = await readFile(new URL('../../../examples/synthetic-gallery/index.html', import.meta.url), 'utf8');
  await writeFile(path.join(dir, 'index.html'), html.replace(/\r?\n/g, '\r\n'));
  assert.equal((await read()).status, 200);
  await writeFile(path.join(dir, 'index.html'), '<p>Unreviewed example</p>');
  const modified = await read();
  assert.equal(modified.status, 409);
  assert.doesNotMatch(await modified.text(), /Unreviewed example/);
  assert.equal((await request({ action: 'materials/default' })).status, 200);
});
