import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { start } from '../server.js';

async function allowNote(json, selection, file) {
  const { version } = await json({ action: 'read', selection, file: file.id });
  return [{ file: file.id, version, anchors: ['line-1'] }];
}

// Never use the caller's files, provider settings or review history.
async function setup(t, provider) {
  const root = await mkdtemp(path.join(tmpdir(), 'gm-local-'));
  const folder = path.join(root, 'materials');
  await mkdir(folder);
  t.after(() => rm(root, { recursive: true, force: true }));
  const before = process.env;
  process.env = { ...before, DSH_HOME: root, GROUP_MEETING_PPT_MATERIAL_DIRECTORY: folder,
    GROUP_MEETING_PPT_TEMPLATE: fileURLToPath(new URL('../../examples/dsh-block-bridge/group-meeting.pptx', import.meta.url)) };
  t.after(() => { process.env = before; });
  for (const key of ['CHAT_URL', 'MODEL', 'API_KEY']) delete process.env['GROUP_MEETING_PPT_' + key];
  if (provider) {
    const model = createServer(provider);
    model.listen(0, '127.0.0.1');
    await once(model, 'listening');
    t.after(() => model.close());
    process.env.GROUP_MEETING_PPT_CHAT_URL = 'http://127.0.0.1:' + model.address().port + '/v1/chat/completions';
    process.env.GROUP_MEETING_PPT_MODEL = 'fixture';
  }
  const { server, url } = await start();
  t.after(() => server.close());
  const { origin, hash } = new URL(url);
  const send = (body, headers) => fetch(origin + '/api/group-meeting-materials', {
    method: 'POST', headers: { origin, authorization: 'Bearer ' + hash.slice(1),
      'content-type': 'application/json', ...headers }, body: JSON.stringify(body),
  });
  const json = async payload => {
    const result = await send(payload);
    const data = await result.json();
    assert.equal(result.status, 200, data.error);
    return data;
  };
  return { origin, send, json, folder };
}

test('serve the plugin client from loopback and reject unrelated pages and requests', async t => {
  const { origin, send } = await setup(t);
  const client = await readFile(new URL('../../plugins/dsh-workbench/client.js', import.meta.url), 'utf8');
  assert.equal(await (await fetch(origin + '/workbench.js')).text(), client);
  assert.match(await (await fetch(origin + '/')).text(), /<title>FigMeet · 科研组会工作台<\/title>/);
  assert.equal((await fetch(origin + '/server.js')).status, 404);
  for (const asset of ['/', '/mount.js', '/react.js', '/react-dom.js']) {
    assert.equal((await fetch(origin + asset)).status, 200);
  }
  const request = { action: 'materials/default' };
  assert.equal((await send(request, { authorization: '' })).status, 403);
  assert.equal((await send(request, { origin: 'https://example.invalid' })).status, 403);
  assert.equal((await send(request, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await send(request)).status, 200);
});

test('open a public sample without a model and provide standalone setup guidance', async t => {
  const { send, json, folder } = await setup(t);
  const clarify = await send({ action: 'brief/clarify', notes: '先整理想法' });
  assert.equal(clarify.status, 503);
  assert.match((await clarify.json()).error, /GROUP_MEETING_PPT_MODEL/);
  const sample = await send({ action: 'examples/read', example: 'tensile' });
  const draft = Buffer.from(await sample.arrayBuffer()).toString('base64');
  assert.equal((await json({ action: 'deck/inspect', draft })).pages.length, 4);
  await writeFile(path.join(folder, 'note.md'), '模拟数据');
  const { selection, files } = await json({ action: 'pick', configured: true });
  const review = await send({ action: 'review/start', selection, scope: await allowNote(json, selection, files[0]) });
  assert.equal(review.status, 503);
  assert.match((await review.json()).error, /GROUP_MEETING_PPT_CHAT_URL/);
});

test('read a PDF preview from the selected directory and reject outdated versions', async t => {
  const { send, json, folder } = await setup(t);
  const filename = path.join(folder, 'blank.pdf');
  execFileSync(process.platform === 'win32' ? 'python' : 'python3', ['-c',
    'import sys, pypdf; p = pypdf.PdfWriter(); p.add_blank_page(128, 96); p.write(sys.argv[1])', filename]);
  const { selection, files } = await json({ action: 'pick', configured: true });
  const key = { selection, file: files[0].id };
  const { version } = await json({ action: 'read', ...key });
  const preview = await send({ action: 'preview', ...key, version, page: 1 });
  assert.equal(preview.status, 200);
  assert.equal(Buffer.from(await preview.arrayBuffer()).subarray(1, 4).toString(), 'PNG');
  await writeFile(filename, 'new version');
  assert.equal((await send({ action: 'preview', ...key, version, page: 1 })).status, 409);
});

test('review, explicitly confirm and build a deck through the same plugin API', async t => {
  const requests = [];
  const { send, json, folder } = await setup(t, async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    requests.push(JSON.parse(text));
    const item = { branch: 'result', text: '两组均值相差 3.4 MPa', sources: ['S1'] };
    const content = JSON.stringify({ items: [item], question: null });
    res.end(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content } }] }));
  });
  const evidence = '模拟均值分别为 38.6 和 42.0 MPa。';
  await writeFile(path.join(folder, 'test.txt'), evidence);
  const { selection, files } = await json({ action: 'pick', configured: true });
  assert.equal(requests.length, 0);
  const { review } = await json({ action: 'review/start', selection, scope: await allowNote(json, selection, files[0]) });
  assert.equal(requests.length, 1);
  assert.equal(JSON.parse(requests[0].messages[1].content).evidence[0].text, evidence);
  const item = review.items[0].id;
  const result = await json({ action: 'review/confirm', selection, revision: review.revision, item, status: 'accepted' });
  const revision = result.review.revision;
  const { pages } = (await json({ action: 'review/handoff', selection, revision })).review;
  const built = await send({ action: 'deck/build', selection, revision, layouts: { [item]: pages[0].recommended } });
  assert.equal(built.status, 200);
  const draft = Buffer.from(await built.arrayBuffer()).toString('base64');
  const output = await json({ action: 'deck/inspect', draft });
  assert.ok(JSON.stringify(output.pages).includes('3.4 MPa'));
  assert.equal(requests.length, 1);
});

test('sample record lookup is restricted to sources cited on the selected public page', async t => {
  const { send, json } = await setup(t);
  const action = 'examples/records';
  const tensile = await json({ action, example: 'tensile', page: 2 });
  assert.equal(tensile.lines.length, 2);
  assert.match(tensile.lines[0], /37\.8、38\.6、39\.4/);
  assert.match(tensile.lines[1], /代表性模拟曲线/);
  assert.doesNotMatch(JSON.stringify(tensile), /下一步|weekly-notes|\.png/);
  const bridge = await json({ action, example: 'bridge', page: 4 });
  assert.equal(bridge.lines.length, 1);
  assert.match(bridge.lines[0], /310、320、330/);
  for (const [example, page] of [['../samples', 1], ['gallery', 1], ['tensile', 0], ['bridge', 5], ['bridge', '1']]) {
    assert.equal((await send({ action, example, page })).status, 400);
  }
});

function briefProvider(reply) {
  return async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    const { messages } = JSON.parse(text);
    const data = JSON.parse(messages.at(-1).content);
    const content = JSON.stringify(reply(data, messages[0].content));
    res.end(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content } }] }));
  };
}

test('clarification is opt-in and projects only notes and explicit rounds, even with a folder open', async t => {
  const requests = [];
  const question = { text: '需要决定什么？', recommendation: '决定复验范围。' };
  const { json, send, folder } = await setup(t, briefProvider((data, system) => {
    requests.push({ data, system });
    return { draft: data.discussion.at(-1)?.answer || '待核', question };
  }));
  await writeFile(path.join(folder, 'extra.txt'), 'unselected-text');
  const { selection, files } = await json({ action: 'pick', configured: true });
  const action = 'brief/clarify';
  const notes = '五分钟，保留原图';
  for (const body of [{ notes: '  ' }, { notes: 'x'.repeat(6001) }, { notes, discussion: [{}] },
    { notes, discussion: Array(25).fill({}) }]) {
    assert.equal((await send({ action, ...body })).status, 400);
  }
  assert.equal(requests.length, 0);
  assert.deepEqual((await json({ action, notes, selection, extra: 'private' })).question, question);
  assert.match(requests[0].system, /已加载 Skill：ppt-grill-me/);
  assert.deepEqual(requests[0].data, { notes, discussion: [], finish: false });
  const answer = '改成三分钟，讨论复验。';
  const discussion = [{ question: question.text, recommendation: question.recommendation, answer }];
  const result = await json({ action, notes, discussion: [{ ...discussion[0], hidden: 'not selected' }] });
  assert.deepEqual(requests[1].data, { notes, discussion, finish: false });
  assert.deepEqual(result, { draft: answer, question: null }); // no duplicate interview loop
  assert.equal((await json({ action, notes, finish: true })).question, null);
  assert.equal(requests[2].data.finish, true);
  assert.equal((await json({ action: 'review/load', selection })).review, null);
});

test('an invalid structured response can be retried without saving a draft as a fact', async t => {
  let attempt = 0;
  const { send, json } = await setup(t, briefProvider(() =>
    ++attempt === 1 ? { draft: 'x', question: { text: '缺少建议' } } : { draft: '只改标题', question: null }));
  const request = { action: 'brief/clarify', notes: '只改标题' };
  assert.equal((await send(request)).status, 502);
  assert.deepEqual(await json(request), { draft: '只改标题', question: null });
});

test('review treats the opt-in brief as guidance, never as a source or automatic approval', async t => {
  const requests = [];
  const { send, json, folder } = await setup(t, briefProvider(data => {
    requests.push(data);
    const items = [{ branch: 'progress', text: '材料记录', sources: [requests.length === 1 ? 'brief' : 'S1'] }];
    return { items, question: null };
  }));
  await writeFile(path.join(folder, 'note.txt'), '模拟拉伸记录');
  const { selection, files } = await json({ action: 'pick', configured: true });
  const brief = '用 3 分钟讨论复验，保留曲线。';
  const request = { action: 'review/start', selection, scope: await allowNote(json, selection, files[0]), brief };
  assert.equal((await send({ ...request, brief: 'x'.repeat(4001) })).status, 400);
  assert.equal((await send(request)).status, 502); // fabricated "brief" citation
  assert.equal((await json({ action: 'review/load', selection })).review, null);
  const { review } = await json(request);
  assert.equal(requests[1].brief, brief);
  assert.equal(review.brief, brief);
  assert.ok(!JSON.stringify(review.sources).includes(brief));
  assert.equal(review.items[0].status, 'pending');
  assert.equal((await send({ action: 'review/handoff', selection, revision: 0 })).status, 409);
  const resumed = await json({ ...request, brief: '新内容不应覆盖旧记录。' });
  assert.equal(resumed.review.brief, brief);
  assert.equal(requests.length, 2);
});

test('review requires explicit versioned scope and excludes earlier evidence on refresh and follow-up', async t => {
  const calls = [];
  const { send, json, folder } = await setup(t, briefProvider(data => {
    calls.push(data);
    const sources = ['S1'];
    return {
      items: [{ branch: 'result', text: data.evidence[0].text, sources }],
      question: calls.length === 2 ? { text: '继续吗？', recommendation: '核对一下。', sources } : null,
    };
  }));
  const upload = (name, text) => ({ name, data: Buffer.from(text).toString('base64') });
  const first = upload('private-folder/A.txt', 'alpha\nexcluded-line');
  const second = upload('private-folder/B.txt', 'beta');
  const { selection, files } = await json({ action: 'materials/append', files: [
    first, second, upload('secret.txt', 'not-for-export'),
  ] });
  const action = 'review/start';
  assert.equal((await send({ action, selection })).status, 400);
  const a = files.find(f => f.relative.endsWith('A.txt'));
  const b = files.find(f => f.relative.endsWith('B.txt'));
  const grantA = await allowNote(json, selection, a);
  assert.equal((await send({ action, selection, scope: [{ ...grantA[0], version: 'old' }] })).status, 409);
  assert.equal(calls.length, 0);
  const start = await json({ action, selection, scope: grantA });
  assert.match(JSON.stringify(calls[0]), /alpha/);
  assert.doesNotMatch(JSON.stringify(calls[0]), /beta|private-folder|excluded-line|secret|not-for-export/);
  const updated = await json({ action: 'review/refresh', selection, revision: start.review.revision,
    scope: await allowNote(json, selection, b) });
  assert.deepEqual(updated.review.items.map(i => i.text), ['alpha', 'beta']);
  await json({ action: 'review/answer', selection, revision: updated.review.revision, text: '继续' });
  assert.equal(calls.length, 3);
  for (const call of calls.slice(1)) {
    assert.match(JSON.stringify(call), /beta/);
    assert.doesNotMatch(JSON.stringify(call), /alpha|A\.txt|private-folder|excluded-line|secret|not-for-export/);
  }
  await assert.rejects(readFile(path.join(folder, 'A.txt')), { code: 'ENOENT' });
});

test('local comparison, replaced materials and plan revision checks work without a provider', async t => {
  const { json, send } = await setup(t);
  const action = 'materials/append';
  const entry = n => ({ name: 'group/summary.csv',
    data: Buffer.from('sample,MPa\nA,1\nB,' + n + '\n').toString('base64') });
  const { selection, files } = await json({ action, files: [entry(2)] });
  const file = files[0].id;
  const { version, anchors } = await json({ action: 'read', selection, file });
  const main = { file, version, anchor: anchors[0].id, range: [1, 3, 1, 2] };
  const pages = [{ title: '本周对照', objects: [{ ...main, mode: 'table' }, { ...main, mode: 'line' }] }];
  const request = { action: 'studio/compose', selection, pages };
  const draft = await send(request);
  assert.equal(draft.status, 200);
  const result = await json({ action: 'studio/check', draft: Buffer.from(await draft.arrayBuffer()).toString('base64') });
  assert.equal(result.embedded, 1);
  assert.equal(result.pages[0].charts, 1);
  assert.equal(result.pages[0].tables, 1);
  const save = { action: 'review/project', selection, plan: { pages, files }, previous: 0 };
  assert.equal((await json(save)).review.revision, 1);
  assert.equal((await send(save)).status, 409);
  const change = { action, selection, files: [entry(3)] };
  assert.equal((await send(change)).status, 409);
  await json({ ...change, replace: true });
  assert.equal((await send(request)).status, 409);
});
