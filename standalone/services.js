import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ReviewError } from '../plugins/dsh-workbench/review.js';

const python = process.platform === 'win32' ? 'python' : 'python3';
const native = fileURLToPath(new URL('local_tools.py', import.meta.url));

// Keep the same piped-input, timeout and output limits as the plugin's DSH tools.
function run({ argv, env, cwd, signal, stdio }) {
  const childEnv = { ...process.env, ...env };
  delete childEnv.GROUP_MEETING_PPT_API_KEY;
  const child = spawn(argv[0], argv.slice(1), { cwd, env: childEnv, signal,
    windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
  const parts = [];
  let size = 0;
  child.stdout.on('data', chunk => {
    size += chunk.length;
    if (size <= stdio.stdout.maxBytes) parts.push(chunk);
    else child.kill();
  });
  const done = new Promise(resolve => {
    child.once('error', () => resolve({ exitCode: -1 }));
    child.once('close', exitCode => resolve({ exitCode }));
  });
  return {
    stdin: child.stdin, done,
    collected: { stdout: { readFrom: () => ({ text: Buffer.concat(parts).toString('utf8'), lossy: size > stdio.stdout.maxBytes }) } },
    bytes: () => Buffer.concat(parts),
  };
}

async function helper(args, input, maxBytes, signal, message) {
  const proc = run({ argv: [python, native, ...args], env: { PYTHONIOENCODING: 'utf-8' },
    signal, stdio: { stdout: { maxBytes } } });
  proc.stdin.on('error', () => {});
  proc.stdin.end(input);
  if ((await proc.done).exitCode !== 0) throw new ReviewError(message, 422);
  return proc.bytes();
}

async function pick(signal) {
  const output = await helper(['pick'], undefined, 65536, signal,
    '无法打开系统选框。请安装 Python Tk，或设置 GROUP_MEETING_PPT_MATERIAL_DIRECTORY 后重启。');
  return output.toString('utf8') || null;
}

async function renderImages(job, signal) {
  const { bytes, version } = await job.source.read(signal);
  if (version !== job.source.version) throw new ReviewError('材料已更新，请重新读取。', 409);
  const page = job.pages[0];
  const args = [page, job.dpi, job.maxPixels, job.maxDimension, job.maxBytes].map(String);
  const png = await helper(['pdf', ...args], bytes, job.maxBytes,
    AbortSignal.any([signal, AbortSignal.timeout(25000)]), 'PDF 预览失败，请检查页码及独立版依赖。');
  return { images: [{ page, png }] };
}

// A model is optional. Only the server operator can set the endpoint and credentials.
function modelAdapter() {
  const { GROUP_MEETING_PPT_CHAT_URL: url, GROUP_MEETING_PPT_MODEL: model, GROUP_MEETING_PPT_API_KEY: key } = process.env;
  if (!url && !model) return {
    currentSelection() {
      throw new ReviewError('如需梳理需求或材料，请先设置 GROUP_MEETING_PPT_CHAT_URL 和 GROUP_MEETING_PPT_MODEL，再重启独立版。', 503);
    },
  };
  if (!URL.canParse(url)) throw new Error('请指定有效的 GROUP_MEETING_PPT_CHAT_URL 完整接口地址。');
  const endpoint = new URL(url);
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(endpoint.hostname);
  if (!model || endpoint.username || endpoint.password ||
      !(endpoint.protocol === 'https:' || (local && endpoint.protocol === 'http:'))) {
    throw new Error('请同时指定模型名与 HTTPS 对话接口。本机模型可使用回环 HTTP 地址。');
  }
  return {
    currentSelection: () => ({ provider: endpoint.host, model }),
    async *stream({ system, messages, signal, maxTokens }) {
      const response = await fetch(endpoint, {
        method: 'POST', redirect: 'error', signal,
        headers: { 'content-type': 'application/json', ...(key && { authorization: 'Bearer ' + key }) },
        body: JSON.stringify({ model, stream: false, max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, ...messages.map(m => ({
            role: m.role, content: m.content.map(part => part.text).join('\n'),
          }))] }),
      }).catch(() => { throw new ReviewError('模型连接失败，请检查独立版的对话接口地址。', 502); });
      if (!response.ok) throw new ReviewError('模型请求失败，请检查模型和凭据。HTTP ' + response.status, 502);
      const choice = (await response.json()).choices?.[0];
      if (choice?.finish_reason !== 'stop' || typeof choice.message?.content !== 'string') {
        throw new ReviewError('模型未返回完整的梳理结果，请检查接口兼容性和输出长度。', 502);
      }
      yield { type: 'text-delta', text: choice.message.content };
      yield { type: 'finish', reason: { kind: 'stop' } };
    },
  };
}

export function services() {
  const definitions = new Map();
  const model = modelAdapter();
  return {
    get: name => name === 'agentDefaultModel' ? model : undefined,
    llm: model, officeKit: { renderImages },
    directoryPicker: { capability: () => ({ kind: 'native', pick }) },
    subprocess: { resolveExecutable: () => python, spawn: run },
    skills: {
      register: item => definitions.set(item.name, { ...item, provider: item.source }),
      get: name => definitions.get(name),
    },
  };
}
