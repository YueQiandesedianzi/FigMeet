import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const skillName = 'group-meeting-material-review';
const branches = new Set(['progress', 'result', 'blocker', 'next']);
const briefName = 'ppt-grill-me';
const sha = value => createHash('sha256').update(value).digest('hex');

export class ReviewError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function requiredText(value, max) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new ReviewError('文字为空或过长。');
  return value.trim();
}

export function createReviewer(ctx, readSource, extract) {
  const directory = path.join(process.env.DSH_HOME || path.join(homedir(), '.dsh'), 'group-meeting-reviews');
  const readSkill = name => readFileSync(new URL(`./skills/${name}/SKILL.md`, import.meta.url), 'utf8')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
  ctx.skills.register({ name: skillName, description: '先查原始材料，再逐个追问影响汇报结论的缺口。',
    content: readSkill(skillName), source: 'runtime' });
  ctx.skills.register({ name: briefName, description: '把零散想法整理成组会制稿或改页指令。',
    content: readSkill(briefName), source: 'runtime', invocation: { userInvocable: true, modelInvocable: false } });
  const jobs = new Map();

  return async (payload, group, signal) => {
    const filename = path.join(directory, `${sha(group.root)}.json`);
    const prior = jobs.get(filename) ?? Promise.resolve();
    const current = prior.catch(() => {}).then(async () => {
      signal.throwIfAborted();
      if (payload.action === 'review/project') {
        const file = filename + '.pages';
        const current = await load(file);
        if (!payload.plan) return current;
        if (payload.previous !== (current?.revision ?? 0)) throw new ReviewError('另一窗口已保存，请先重新打开材料。', 409);
        if (!Array.isArray(payload.plan.pages) || !payload.plan.pages.length || payload.plan.pages.length > 80 ||
            Buffer.byteLength(JSON.stringify(payload.plan)) > 2_000_000) throw new ReviewError('页面记录过大，请分批保存。');
        const plan = { ...payload.plan, revision: payload.previous + 1 };
        if (current) await save(file + '.previous', current);
        await save(file, plan);
        return plan;
      }
      const state = await load(filename);
      if (payload.action === 'review/load') return state;
      if (payload.action === 'review/start' || payload.action === 'review/refresh') {
        const refresh = payload.action === 'review/refresh';
        if (state && !refresh) return state;
        if (refresh && (!state || state.revision !== payload.revision)) throw new ReviewError('记录已更新，请重新打开。', 409);
        const brief = payload.brief === undefined ? '' : requiredText(payload.brief, 4000);
        const sources = await collect(group, payload.scope, payload.transcriptions, readSource, extract, signal);
        const draft = { revision: 0, skill: skillName, items: [], sources, question: null, discussion: [] };
        // A brief guides selection. It never acquires a source ID or goes to the deck renderer.
        if (brief) draft.brief = brief;
        // Isolate each request from previously reviewed and subsequently excluded material.
        await suggest(ctx, draft, signal);
        draft.snapshot = group.snapshot;
        draft.authorizationId = randomUUID();
        draft.authorized = draft.sources.map(s => s.id);
        if (refresh) {
          draft.revision = state.revision + 1;
          if (!payload.restart) mergeReviewed(state, draft);
          await save(filename + (payload.restart ? '.' + randomUUID() : '') + '.previous', state);
        }
        await save(filename, draft);
        group.approved = draft.authorizationId;
        return draft;
      }

      if (!state) throw new ReviewError('请先梳理本周材料。', 409);
      if (payload.revision !== state.revision) throw new ReviewError('汇报要点已更新，请刷新后重试。', 409);
      if (payload.action === 'review/handoff') {
        const confirmed = state.items.filter(item => item.status === 'accepted');
        if (!confirmed.length) throw new ReviewError('请先确认至少一条要汇报的要点。', 409);
        await validateSources(confirmed, state, group, readSource, signal);
        return { items: confirmed, sources: state.sources.filter(source => confirmed.some(item => item.sources.includes(source.id))) };
      }

      if (payload.action === 'review/split') {
        const item = state.items.find(i => i.id === payload.item);
        if (!item) throw new ReviewError('找不到要拆分的要点。');
        const ids = new Set(state.sources.filter(s => s.kind === 'image').map(s => s.id));
        const pictures = item.sources.filter(id => ids.has(id));
        if (pictures.length < 2) throw new ReviewError('该页没有多张图片。');
        const refs = item.sources.filter(id => !ids.has(id));
        state.items.splice(state.items.indexOf(item), 1, ...pictures.map(id => ({
          ...item, id: randomUUID(), sources: [...refs, id], status: 'pending' })));
      } else if (payload.action === 'review/answer') {
        if (!state.authorized || !group.approved || state.authorizationId !== group.approved)
          throw new ReviewError('这次的发送范围尚未确认，请返回本周材料，重新选取后再梳理。', 409);
        await validateSources([{ sources: state.authorized }], state, group, readSource, signal);
        if (!state.question) throw new ReviewError('当前没有待回答的问题。', 409);
        const reply = requiredText(payload.text, 4000);
        const source = { id: `A${state.discussion.length + 1}`, label: '用户补充', text: reply, kind: 'answer' };
        state.discussion.push({ question: state.question.text, answer: reply, source: source.id });
        state.sources.push(source);
        const allowed = new Set(state.authorized);
        const current = { ...state, sources: state.sources.filter(s => allowed.has(s.id) || s.kind === 'answer'),
          items: state.items.filter(i => !i.edited && i.sources.every(id => allowed.has(id) || id.startsWith('A'))) };
        const count = current.items.length;
        await suggest(ctx, current, signal);
        state.items.push(...current.items.slice(count));
        state.question = current.question;
      } else {
        const item = state.items.find(candidate => candidate.id === payload.item);
        if (!item) throw new ReviewError('该要点已不存在。', 404);
        if (payload.action === 'review/edit') {
          const text = requiredText(payload.text, 1000);
          if (text !== item.text) {
            item.text = text;
            item.edited = true;
            item.status = 'pending';
          }
        } else if (payload.action === 'review/confirm') {
          if (!['accepted', 'excluded'].includes(payload.status)) throw new ReviewError('无效的确认状态。');
          if (payload.status === 'accepted') await validateSources([item], state, group, readSource, signal);
          item.status = payload.status;
        } else if (payload.action === 'review/move') {
          const target = state.items.findIndex(candidate => candidate.id === payload.target);
          if (target < 0) throw new ReviewError('排序目标已不存在。', 404);
          state.items.splice(state.items.indexOf(item), 1);
          state.items.splice(target, 0, item);
        } else {
          throw new ReviewError('未知的梳理操作。');
        }
      }
      state.revision += 1;
      await save(filename, state);
      return state;
    });
    jobs.set(filename, current);
    try {
      return await current;
    } finally {
      if (jobs.get(filename) === current) jobs.delete(filename);
    }
  };
}

async function load(filename) {
  try {
    return JSON.parse(await readFile(filename, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

async function save(filename, data) {
  await mkdir(path.dirname(filename), { recursive: true });
  const temporary = `${filename}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(data, null, 2), { flag: 'wx', mode: 0o600 });
    await rename(temporary, filename);
  } finally {
    await unlink(temporary).catch(() => {});
  }
}

function mergeReviewed(old, draft) {
  // Never put earlier evidence into a new request. Only merge after the model returns.
  const selected = new Set(draft.sources.map(s => s.file));
  const previous = new Map(old.sources.map(s => [s.id, s]));
  const previousIds = new Map();
  function keep(id) {
    if (!previousIds.has(id)) {
      const key = randomUUID();
      const source = previous.get(id);
      previousIds.set(id, key);
      draft.sources.push({ ...source, id: key, kind: source.kind === 'answer' ? 'priorAnswer' : source.kind });
    }
    return previousIds.get(id);
  }
  const recent = new Map(draft.sources.map(s => [s.id, s]));
  const pending = [...draft.items];
  const ordered = [];
  for (const item of old.items) {
    const files = item.sources.map(id => previous.get(id)?.file).filter(id => selected.has(id));
    if (!files.length) {
      ordered.push({ ...item, sources: item.sources.map(keep) });
      continue;
    }
    // Match a changed finding by branch and source, never by an old S1/S2 number.
    const index = pending.findIndex(v => v.branch === item.branch &&
      v.sources.some(id => files.includes(recent.get(id)?.file)));
    if (index >= 0) {
      const [replacement] = pending.splice(index, 1);
      ordered.push({ ...replacement, id: item.id, status: 'pending',
        ...(item.edited && { text: item.text, edited: true, suggestion: replacement.text }) });
    }
  }
  draft.items = [...ordered, ...pending];
}

async function collect(group, scope, transcriptions, readSource, extract, signal) {
  const result = [];
  if (!Array.isArray(scope) || !scope.length) throw new ReviewError('请明确选择允许 AI 读取的材料。');
  const grants = new Map(scope.map(grant => [grant.file, grant]));
  const entries = [...grants.keys()].map(id => group.entries.get(id));
  if (entries.some(e => !e?.supported)) throw new ReviewError('授权清单中有无法读取的文件。', 409);
  entries.sort((a, b) => a.relative.localeCompare(b.relative));
  for (const entry of entries) {
    signal.throwIfAborted();
    const file = await readSource(group.root, entry, signal);
    const grant = grants.get(entry.id);
    if (grant.version !== file.version || !Array.isArray(grant.anchors) || !grant.anchors.length)
      throw new ReviewError('授权清单或文件版本已更新，请重新核对。', 409);
    const image = ['png', 'jpg', 'jpeg', 'webp'].includes(entry.extension);
    const anchors = image ? [{ id: 'image', kind: 'image', label: '原图', text: '' }]
      : await extract(entry.extension, file.bytes, signal);
    for (const raw of anchors) {
      if (!grant.anchors.includes(raw.id)) continue;
      const { id, kind, text, label, page, status } = raw;
      const anchor = { id, kind, text, label, ...(page && { page }), ...(status && { status }) };
      if (raw.rows && grant.ranges?.[id]) {
        const [r1, r2, c1, c2] = grant.ranges[id];
        if (![r1, r2, c1, c2].every(Number.isSafeInteger) ||
            !(r1 >= 1 && c1 >= 1 && r1 <= r2 && c1 <= c2 && r2 <= raw.rows.length &&
              c2 <= Math.max(...raw.rows.map(row => row.length))))
          throw new ReviewError('无效的数据选区。');
        anchor.text = raw.rows.slice(r1-1, r2).map(row => row.slice(c1-1, c2).join('\t')).join('\n');
        anchor.label += ' · 第 ' + r1 + '–' + r2 + ' 行，第 ' + c1 + '–' + c2 + ' 列';
      }
      const key = `${entry.id}:${file.version}:${anchor.id}`;
      const supplied = anchor.status === 'needs-transcription' && Object.hasOwn(transcriptions ?? {}, key)
        ? transcriptions[key] : undefined;
      const supplemented = typeof supplied === 'string' && supplied.trim();
      result.push({ ...anchor,
        ...(supplemented ? { text: requiredText(supplied, 4000), status: 'transcribed', label: `${anchor.label} · 手工补录` } : {}),
        anchor: anchor.id, id: `S${result.length + 1}`, file: entry.id,
        relative: entry.relative, version: file.version });
    }
  }
  if (!result.some(source => source.text)) throw new ReviewError('只有图片时可直接本地排版。AI 梳理还需要一段获准使用的文字。');
  return result;
}

async function validateSources(items, state, group, readSource, signal) {
  const ids = new Set(items.flatMap(item => item.sources));
  const checked = new Map();
  for (const source of state.sources) {
    if (!ids.has(source.id) || !source.file) continue;
    const entry = group.entries.get(source.file);
    if (!entry) throw new ReviewError('原材料已移出目录，需重新核对该条要点。', 409);
    if (!checked.has(entry.id)) checked.set(entry.id, (await readSource(group.root, entry, signal)).version);
    if (checked.get(entry.id) !== source.version) throw new ReviewError('原材料已更新，需重新核对该条要点。', 409);
  }
}

async function runModel(ctx, name, input, signal, format = '') {
  const deadline = AbortSignal.any([signal, AbortSignal.timeout(120000)]);
  const skill = await ctx.skills.get(name, { signal: deadline });
  if (!skill?.content || skill.provider !== 'runtime') throw new ReviewError('未能加载组会梳理规则，请检查安装。', 503);
  const model = ctx.get('agentDefaultModel')?.currentSelection();
  if (!model?.provider || !model.model) throw new ReviewError('请先在 DSH 模型设置中选择可用的模型。', 503);

  if (Buffer.byteLength(input, 'utf8') > 180000) throw new ReviewError('内容超过单次梳理容量，请精简后重试。');
  const response = ctx.llm.stream({ ...model, maxTokens: name === briefName ? 2200 : 6200, signal: deadline,
    system: `已加载 Skill：${name}\n\n${skill.content}${format}`,
    messages: [{ role: 'user', content: [{ type: 'text', text: input }] }],
  });
  let output = '';
  let finish;
  for await (const chunk of response) {
    if (chunk.type === 'text-delta') output += chunk.text;
    if (chunk.type === 'finish') finish = chunk.reason;
  }
  if (finish?.kind !== 'stop') {
    const code = finish?.failure?.code;
    if (['MISSING_CREDENTIAL', 'INVALID_CREDENTIAL', 'AUTH', 'NO_ADAPTER'].includes(code)) {
      throw new ReviewError('当前 DSH 模型不可用。请登录或在模型设置中配置凭据后重试。', 503);
    }
    const status = [finish?.kind, code].filter(value => typeof value === 'string' && /^[\w-]{1,40}$/.test(value)).join(' / ');
    throw new ReviewError(`DSH 模型本次未完成梳理${status ? `（${status}）` : ''}，可重试。`, 502);
  }
  let parsed;
  try {
    parsed = JSON.parse(output.trim().replace(/^```(?:json)?\s*([\s\S]+?)\s*```$/, '$1'));
  } catch {
    throw new ReviewError('模型返回的结构不符合梳理 Skill，请重试。', 502);
  }
  return { parsed, model };
}

// Standalone sends only explicit notes/answers. DSH chat uses native slash
// invocation of the same skill instead. Neither path reads a material folder.
export async function clarify(ctx, payload, signal) {
  const notes = requiredText(payload.notes, 6000);
  const discussion = payload.discussion ?? [];
  if (!Array.isArray(discussion) || discussion.length > 24) throw new ReviewError('请精简问答，或把已确认的要求合并到原始想法中。');
  const turns = discussion.map(item => ({
    question: requiredText(item?.question, 500),
    recommendation: requiredText(item?.recommendation, 500),
    answer: requiredText(item?.answer, 2000),
  }));
  const finish = payload.finish === true || turns.length === 24;
  const input = JSON.stringify({ notes, discussion: turns, finish });
  const format = `\n\n工作台接口使用下列格式替代普通聊天格式。只返回 JSON 对象。
每轮都在 draft 给出可直接编辑的纯文本指令，未决定的事项写成待核。建议在用户采纳前不可写成结论。
如有关键分歧，question 只放一个提问和一条建议。若已明确、请直接出指令或 finish 为 true，question 必须为 null。
{"draft":"制稿指令（不超过 4000 字）","question":{"text":"问题","recommendation":"建议及理由"}}`;
  const { parsed } = await runModel(ctx, briefName, input, signal, format);
  function outputText(value, max) {
    if (typeof value !== 'string' || !value.trim() || value.length > max) {
      throw new ReviewError('返回的指令或问题格式有误，请重试。', 502);
    }
    return value.trim();
  }
  const draft = outputText(parsed?.draft, 4000);
  if (finish || parsed.question === null) return { draft, question: null };
  const text = outputText(parsed.question?.text, 500);
  const recommendation = outputText(parsed.question?.recommendation, 500);
  const normalize = q => q.replace(/[\s?？。]/gu, '');
  const repeat = turns.some(turn => normalize(turn.question) === normalize(text));
  return { draft, question: repeat ? null : { text, recommendation } };
}

async function suggest(ctx, state, signal) {
  const input = JSON.stringify({
    evidence: state.sources.map(({ id, relative, kind, label, status, text }) => ({ id, relative: relative?.split('/').at(-1), kind, label, status, text })),
    existingItems: state.items.map(({ text, status }) => ({ text, status })),
    discussion: state.discussion,
    ...(state.brief && { brief: state.brief }),
  });
  const { parsed, model } = await runModel(ctx, skillName, input, signal);
  if (!Array.isArray(parsed?.items) || parsed.items.length > 30 || !('question' in parsed)) {
    throw new ReviewError('模型返回的条目或追问格式不正确。', 502);
  }
  const sourceIds = new Set(state.sources.map(source => source.id));
  function references(ids) {
    if (!Array.isArray(ids) || ids.length === 0 || !ids.every(id => sourceIds.has(id))) {
      throw new ReviewError('模型引用了未读取的来源，请重试。', 502);
    }
    return [...new Set(ids)];
  }
  for (const candidate of parsed.items) {
    if (!branches.has(candidate?.branch)) throw new ReviewError('模型返回了无效的汇报分类。', 502);
    const text = requiredText(candidate.text, 1000);
    const sources = references(candidate.sources);
    if (!state.items.some(item => item.branch === candidate.branch && item.text === text)) {
      state.items.push({ id: randomUUID(), branch: candidate.branch, text, sources, status: 'pending' });
    }
  }
  const question = parsed.question;
  if (question === null) {
    state.question = null;
  } else {
    const text = requiredText(question?.text, 700);
    const recommendation = requiredText(question.recommendation, 700);
    const sources = references(question.sources);
    state.question = { text, recommendation, sources };
    if (state.discussion.some(round => round.question === text)) state.question = null;
  }
  state.model = { provider: model.provider, name: model.model };
}
