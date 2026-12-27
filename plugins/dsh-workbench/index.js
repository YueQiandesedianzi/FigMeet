import { createHash, randomUUID } from 'node:crypto';
import { open, readdir, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clarify, createReviewer, ReviewError } from './review.js';
import { createDraft, planLayouts, runDraftEditor, runDeckTool } from './deck.js';

export const inject = ['connection', 'directoryPicker', 'subprocess', 'officeKit', 'skills', 'llm', 'agentDefaultModel'];

const route = '/api/group-meeting-materials';
const parser = fileURLToPath(new URL('./materials.py', import.meta.url));
const extensions = new Set(['docx', 'pdf', 'txt', 'md', 'png', 'jpg', 'jpeg', 'webp', 'xlsx', 'csv', 'pptx', 'svg', 'tif', 'tiff']);
const mimeTypes = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
const maxBytes = 24 * 1024 * 1024;
const headers = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

// The optional gallery belongs to the checkout, outside the installed plugin.
// No workspace selection, file path, or model request is used to fetch a sample.
const samples = new Map([
  ['gallery', ['synthetic-gallery/index.html', 'fee6f3261ad51278f8cf734cbe896bf53df903adb7cb3a63e858bb0d92bf10ed']],
  ['tensile', ['dsh-materials-report/tensile-weekly-starter.pptx', '4a80324f96c501522816945e75ae9d02e298b986d513dca90420d46aabce184a']],
  ['bridge', ['dsh-block-bridge/block-bridge-starter.pptx', '43575e308a476b0dd1d23ec4d86ac28cd575e2dc0d334278d189524d373b302f']],
]);

// Page references belong to the two verified public decks. Never resolve a
// filename from a slide, its notes or a browser request.
const sampleRecords = new Map([
  ['tensile', { file: 'dsh-materials-report/materials/02-weekly-notes.md',
    digest: 'db25a037c2dbfc203bd94e67d749891cae81b50f24103b1ad2409978b29b4b20',
    pages: [['line-4'], ['line-5', 'line-6'], ['line-7', 'line-5'], ['line-8']] }],
  ['bridge', { file: 'dsh-block-bridge/materials/02-本周实验记录.docx',
    digest: '3c2c7220a740636ef8cb64c3f35d1f63cfc20836afe64d104fcfc2c2ccaf0701',
    pages: [['p-2'], ['p-4'], ['p-5'], ['p-3']] }],
]);

async function verifiedSample(relative, digest) {
  const source = new URL('../../examples/' + relative, import.meta.url);
  const handle = await open(source, 'r').catch(() => null);
  if (!handle) throw new MaterialError('找不到示例，请从完整仓库安装工作台。', 404);
  try {
    const info = await handle.stat();
    if (!info.isFile() || info.size > 256 * 1024) throw new MaterialError('示例文件异常。', 422);
    const raw = await handle.readFile();
    const data = /\.(html|md)$/.test(relative) ? Buffer.from(raw.toString('utf8').replace(/\r\n/g, '\n')) : raw;
    if (createHash('sha256').update(data).digest('hex') !== digest) {
      throw new MaterialError('示例与当前工作台版本不一致，请检查仓库文件。', 409);
    }
    return data;
  } finally {
    await handle.close();
  }
}

async function exampleResponse(id) {
  const entry = samples.get(id);
  if (!entry) throw new MaterialError('未知示例。');
  const data = await verifiedSample(...entry);
  return id === 'gallery' ? Response.json({ html: data.toString('utf8') }, { headers }) : downloadDeck(data, path.basename(entry[0]));
}

async function exampleRecords(ctx, id, page, signal) {
  const record = sampleRecords.get(id);
  const ids = Number.isSafeInteger(page) && record?.pages[page - 1];
  if (!ids) throw new MaterialError('未找到该页的模拟记录。');
  const bytes = await verifiedSample(record.file, record.digest);
  const anchors = await extract(ctx, path.extname(record.file).slice(1), bytes, signal);
  const lines = ids.map(key => anchors.find(entry => entry.id === key)?.text);
  if (lines.some(text => !text)) throw new MaterialError('无法对应模拟记录。', 409);
  return Response.json({ lines }, { headers });
}

function downloadDeck(bytes, name) {
  return new Response(bytes, { headers: { ...headers,
    'content-type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'content-disposition': `attachment; filename="${name}"`,
  } });
}

class MaterialError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function inside(root, filename) {
  const relative = path.relative(root, filename);
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

async function inventory(root, signal) {
  const entries = new Map();
  const directories = [root];
  while (directories.length) {
    signal.throwIfAborted();
    const current = directories.pop();
    for (const entry of await readdir(current, { withFileTypes: true })) {
      if (entry.isSymbolicLink() || entry.name.startsWith('.') || entry.name.startsWith('~$')) continue;
      const filename = path.join(current, entry.name);
      if (entry.isDirectory()) {
        directories.push(filename);
      } else if (entry.isFile()) {
        const relative = path.relative(root, filename).split(path.sep).join('/');
        const extension = path.extname(entry.name).slice(1).toLowerCase();
        const id = createHash('sha256').update(relative).digest('hex');
        entries.set(id, { id, relative, extension, supported: extensions.has(extension) });
        if (entries.size >= 1000) throw new MaterialError('目录包含过多文件，请选择本周汇报的子目录。');
      }
    }
  }
  return entries;
}

async function readSource(root, entry, signal) {
  signal.throwIfAborted();
  if (entry.memory) return { bytes: entry.memory, version: digest(entry.memory) };
  const filename = await realpath(path.join(root, entry.relative)).catch(() => null);
  if (!filename) throw new MaterialError('找不到 ' + entry.relative + '，请刷新材料。', 409);
  if (!inside(root, filename)) throw new MaterialError('材料已移出所选目录。', 403);
  const handle = await open(filename, 'r');
  try {
    const before = await handle.stat();
    if (!before.isFile() || before.size > maxBytes) throw new MaterialError('材料不是普通文件，或超过 24 MB。');
    const buffer = Buffer.alloc(before.size + 1);
    let offset = 0;
    while (offset < buffer.length) {
      signal.throwIfAborted();
      const { bytesRead } = await handle.read(buffer, offset, buffer.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    const after = await handle.stat();
    if (offset !== before.size || before.mtimeMs !== after.mtimeMs || before.ctimeMs !== after.ctimeMs) {
      throw new MaterialError('读取期间材料发生变化，请重试。', 409);
    }
    const bytes = buffer.subarray(0, offset);
    return { bytes, version: createHash('sha256').update(bytes).digest('hex') };
  } finally {
    await handle.close();
  }
}

async function extract(ctx, extension, bytes, signal) {
  const timeout = AbortSignal.any([signal, AbortSignal.timeout(25000)]);
  const env = { PYTHONIOENCODING: 'utf-8', PYTHONDONTWRITEBYTECODE: '1' };
  const python = process.platform === 'win32' ? 'python' : 'python3';
  const executable = await ctx.subprocess.resolveExecutable(python, env, timeout);
  if (!executable) throw new MaterialError('找不到 Python，请安装材料读取依赖后重试。', 503);
  const child = ctx.subprocess.spawn({
    argv: [executable, parser, extension],
    cwd: path.dirname(parser),
    env,
    signal: timeout,
    graceMs: 500,
    stdio: { stdin: 'pipe', stdout: { maxBytes: 4 * 1024 * 1024 }, stderr: 'ignore' },
  });
  child.stdin.on('error', () => {});
  child.stdin.end(bytes);
  const result = await child.done;
  if (result.exitCode !== 0) throw new MaterialError('材料读取失败。请检查文件及 Python 依赖。', 422);
  const output = child.collected.stdout.readFrom(0);
  if (output.lossy) throw new MaterialError('材料提取的文字过多，请拆成较小的文件。', 422);
  const message = JSON.parse(output.text);
  if (message.error) throw new MaterialError(message.error, 422);
  return message.anchors;
}

// Uploads never create files in the source directory. File handles are scoped to a selection.
const studio = fileURLToPath(new URL('./studio.py', import.meta.url));
const digest = data => createHash('sha256').update(data).digest('hex');

async function describeGroup(selections, group, signal, selection = randomUUID()) {
  if (!selections.has(selection) && selections.size >= 16) selections.delete(selections.keys().next().value);
  const files = [];
  for (const entry of group.entries.values()) {
    signal.throwIfAborted();
    const { id, relative, extension, supported } = entry;
    let stamp = entry.memory && digest(entry.memory);
    if (!stamp) {
      const info = await stat(path.join(group.root, relative)).catch(() => null);
      stamp = info ? [info.size, info.mtimeMs, info.ctimeMs].join('-') : 'missing';
    }
    files.push({ id, relative, extension, supported, stamp });
  }
  group.snapshot = files.map(({ id, stamp }) => ({ id, stamp }));
  selections.set(selection, group);
  return Response.json({ selection, project: digest(group.root), directory: !group.virtual,
    folder: group.virtual ? '本周材料' : path.basename(group.root),
    files: files.sort((a, b) => a.relative.localeCompare(b.relative)) }, { headers });
}

async function appendFiles(selections, payload, signal) {
  let group = selections.get(payload.selection);
  if (payload.selection && !group) throw new MaterialError('材料会话已失效，请重新选择文件。', 409);
  group ??= { virtual: true, root: 'picked:' + randomUUID(), entries: new Map() };
  if (!Array.isArray(payload.files) || !payload.files.length || payload.files.length > 128)
    throw new MaterialError('每批请选择 1 至 128 份材料。');
  const entries = new Map(group.entries);
  for (const item of payload.files) {
    const relative = item.name;
    if (typeof relative !== 'string' || relative.length > 512 || /[\\:\x00-\x1f]/.test(relative) ||
        relative.split('/').some(s => !s || s.startsWith('.') || s.startsWith('~$')))
      throw new MaterialError('不支持此文件名，请改名后重试。');
    const extension = path.extname(relative).slice(1).toLowerCase();
    const id = digest('upload:' + relative);
    if ([...entries.values()].some(e => e.relative === relative && e.id !== id))
      throw new MaterialError('目录中已有同名文件。请刷新目录或另存为新版本。');
    const memory = Buffer.from(item.data, 'base64');
    if (!memory.length || memory.length > maxBytes) throw new MaterialError('单份材料须在 24 MB 以内且非空。');
    if (entries.has(id) && !payload.replace) throw new MaterialError('请确认是否替换同名材料。', 409);
    entries.set(id, { relative, id, extension, supported: extensions.has(extension), memory });
  }
  const all = [entries, ...[...selections.values()].filter(g => g !== group).map(g => g.entries)];
  if (entries.size >= 1000 || all.flatMap(m => [...m.values()]).reduce((n,e)=>n+(e.memory?.length||0),0) > 128*1024**2)
    throw new MaterialError('上传缓存过大，请使用选择材料文件夹或重新启动工作台。');
  return describeGroup(selections, { ...group, entries }, signal, payload.selection);
}

async function studioResponse(ctx, group, payload, signal) {
  const { action, pages, file, anchor } = payload;
  const input = { action, files: {} };
  if (['studio/check', 'studio/share'].includes(action)) {
    if (!payload.draft || typeof payload.draft !== 'string' || payload.draft.length > 37*1024**2)
      throw new MaterialError('请选择 26 MB 以内的演示稿。');
    input.draft = payload.draft;
  } else {
    if (!group) throw new MaterialError('请重新选择材料。', 409);
    let refs = [payload];
    if (action === 'studio/compose') {
      if (!Array.isArray(pages) || pages.length > 80) throw new MaterialError('请选择 1 至 80 页。');
      refs = pages.flatMap(p => [p.old, ...p.objects, ...Object.values(p.replacements || {}), ...(p.refs || [])].filter(Boolean));
      input.pages = pages;
    } else if (action === 'studio/preview') Object.assign(input, { file, anchor });
    else throw new MaterialError('未知的排版操作。');
    let size = 0;
    for (const ref of refs) {
      const entry = group.entries.get(ref.file);
      if (!entry?.supported) throw new MaterialError('找不到所选材料，请刷新或重新关联。', 409);
      if (!input.files[ref.file]) {
        const { bytes, version } = await readSource(group.root, entry, signal);
        size += bytes.length;
        if (size > 52*1024**2) throw new MaterialError('所选材料超过 52 MB，请分批制作。');
        input.files[ref.file] = { version, data: bytes.toString('base64'), ext: entry.extension, name: path.basename(entry.relative) };
      }
      if (input.files[ref.file].version !== ref.version) throw new MaterialError(entry.relative + ' 已更新，请重新核对受影响页。', 409);
    }
  }
  const result = await runDeckTool(ctx, studio, input, signal, '处理失败，请检查原文件及工作台 Python 依赖。');
  if (result.pptx) {
    const data = Buffer.from(result.pptx, 'base64');
    if (data.length > 26*1024**2) throw new MaterialError('成稿超过 26 MB，请分批制作。', 422);
    return downloadDeck(data, action === 'studio/share' ? 'share.pptx' : 'weekly.pptx');
  }
  if (action === 'studio/preview') {
    const mime = group.entries.get(file).extension === 'svg' ? 'image/svg+xml' : 'image/png';
    return new Response(Buffer.from(result.data, 'base64'), { headers: { ...headers,
      'content-type': mime, 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox" } });
  }
  return Response.json(result, { headers });
}


export function apply(ctx) {
  const selections = new Map();
  const predefinedFolder = process.env.GROUP_MEETING_PPT_MATERIAL_DIRECTORY;
  const review = createReviewer(ctx, readSource, (extension, bytes, signal) => extract(ctx, extension, bytes, signal));
  ctx.effect(() => ctx.connection.fetch.register({
    path: route,
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request) {
      try {
        const payload = await request.json();
        const { action, selection, file, page, version } = payload;
        if (action === 'examples/read') return await exampleResponse(payload.example);
        if (action === 'examples/records') return await exampleRecords(ctx, payload.example, page, request.signal);
        if (action === 'brief/clarify') return Response.json(await clarify(ctx, payload, request.signal), { headers });
        if (action === 'materials/default') {
          const native = ctx.directoryPicker.capability().kind === 'native';
          return Response.json({ native, available: Boolean(predefinedFolder) && native }, { headers });
        }
        if (action === 'model/status') {
          const model = ctx.get('agentDefaultModel')?.currentSelection();
          return Response.json({ model: model?.provider && model?.model
            ? { provider: model.provider, name: model.model } : null }, { headers });
        }
        if (['deck/inspect', 'deck/edit', 'deck/import-evidence', 'deck/inspect-diagram', 'deck/import-diagram', 'deck/strip-sources'].includes(action)) {
          const result = await runDraftEditor(ctx, action, payload, request.signal);
          return ['deck/inspect', 'deck/inspect-diagram'].includes(action) ? Response.json(result, { headers })
            : downloadDeck(Buffer.from(result.pptx, 'base64'), 'group-meeting-edited.pptx');
        }
        if (action === 'pick') {
          const capability = ctx.directoryPicker.capability();
          if (capability.kind !== 'native') throw new MaterialError('当前 DSH 需要以本机模式启动才能打开系统文件夹选择。', 503);
          if (payload.configured === true && !predefinedFolder) throw new MaterialError('启动时未指定资料目录。', 404);
          const chosen = payload.configured === true ? predefinedFolder : await capability.pick(request.signal);
          if (chosen === null) return Response.json({ cancelled: true }, { headers });
          const root = await realpath(chosen).catch(() => null);
          if (!root || !(await stat(root)).isDirectory()) throw new MaterialError('找不到可读取的资料文件夹。', 404);
          const entries = await inventory(root, request.signal);
          return await describeGroup(selections, { root, entries }, request.signal);
        }

        const group = selections.get(selection);
        if (action === 'materials/append') return await appendFiles(selections, payload, request.signal);
        if (action === 'materials/refresh' && group) {
          const entries = group.virtual ? new Map() : await inventory(group.root, request.signal);
          for (const entry of group.entries.values()) if (entry.memory) entries.set(entry.id, entry);
          return await describeGroup(selections, { ...group, entries }, request.signal, selection);
        }
        if (typeof action === 'string' && action.startsWith('studio/'))
          return await studioResponse(ctx, group, payload, request.signal);
        if (['review/handoff', 'deck/build'].includes(action)) {
          if (!group) throw new MaterialError('请重新选择本周材料文件夹。', 404);
          const handoff = await review({ ...payload, action: 'review/handoff' }, group, request.signal);
          const pages = planLayouts(handoff);
          if (action === 'review/handoff') return Response.json({ review: { ...handoff, pages } }, { headers });
          const pptx = await createDraft(ctx, pages, payload.layouts, group, readSource, request.signal, payload.rasters, payload.settings);
          await review({ ...payload, action: 'review/handoff' }, group, request.signal);
          return downloadDeck(pptx, 'group-meeting-draft.pptx');
        }
        if (typeof action === 'string' && action.startsWith('review/')) {
          if (!group) throw new MaterialError('请重新选择本周材料文件夹。', 404);
          return Response.json({ review: await review(payload, group, request.signal) }, { headers });
        }
        const entry = group?.entries.get(file);
        if (!entry?.supported) throw new MaterialError('请从已选目录选择可读取的材料。', 404);
        if (action === 'read') {
          const source = await readSource(group.root, entry, request.signal);
          const anchors = mimeTypes[entry.extension] ? [{ id: 'image', kind: 'image', label: '原图', text: '' }] : await extract(ctx, entry.extension, source.bytes, request.signal);
          return Response.json({ anchors, version: source.version, relative: entry.relative }, { headers });
        }
        if (action === 'preview') {
          if (typeof version !== 'string') throw new MaterialError('请先读取材料。');
          if (mimeTypes[entry.extension]) {
            const source = await readSource(group.root, entry, request.signal);
            if (source.version !== version) throw new MaterialError('材料已更新，请重新读取。', 409);
            return new Response(source.bytes, { headers: { ...headers, 'content-type': mimeTypes[entry.extension] } });
          }
          if (entry.extension !== 'pdf' || !Number.isSafeInteger(page) || page < 1) throw new MaterialError('请选择 PDF 原页。');
          const sourceStat = entry.memory ? { size: entry.memory.length } : await stat(path.join(group.root, entry.relative));
          const result = await ctx.officeKit.renderImages({
            extension: 'pdf', pages: [page], dpi: 110,
            maxImages: 1, maxPixels: 6000000, maxDimension: 3200, maxBytes: 5000000,
            source: {
              key: JSON.stringify([selection, file]), version, bytes: sourceStat.size,
              read: signal => readSource(group.root, entry, signal),
            },
          }, request.signal);
          const image = result.images[0];
          if (image?.page !== page) throw new MaterialError('无法定位 PDF 原页。', 422);
          return new Response(image.png, { headers: { ...headers, 'content-type': 'image/png' } });
        }
        throw new MaterialError('未知操作。');
      } catch (error) {
        const known = error instanceof MaterialError || error instanceof ReviewError;
        return Response.json({ error: known ? error.message : '无法读取材料，请检查原文件或重试。' },
          { status: known ? error.status : 502, headers });
      }
    },
  }), 'group-meeting: materials');
}
