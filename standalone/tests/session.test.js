import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const client = await readFile(new URL('../../plugins/dsh-workbench/client.js', import.meta.url), 'utf8');
function mount(withSessions) {
  const registered = new Map();
  const slots = { register: (slot, component) => registered.set(slot.name, { slot, component }) };
  if (withSessions) slots.inject = (_, register) => register();
  const load = module => module.factory(name => {
    assert.equal(name, 'react');
    return React;
  }).apply({ slots, effect: fn => fn() });
  runInNewContext(client, { window: { __ModuleLoader__: { load } } });
  return registered;
}

const render = (component, props) => renderToStaticMarkup(React.createElement(component, props));

test('standalone shows the shared workbench without requiring any DSH chat service', () => {
  const slots = mount(false);
  const page = render(slots.get('main').component, { renderSlot: () => assert.fail('unexpected host call') });
  assert.match(page, /选择材料文件夹/);
  assert.match(page, /打开 PPT 初稿/);
  assert.doesNotMatch(page, /aria-label="当前对话"/);
  assert.equal(slots.has('gm.current-session'), false);
});

test('chat uses the selected native session and stays hidden when no session is selected', () => {
  const slots = mount(true);
  assert.equal(slots.get('main').slot.children['gm.current-session'].scope, 'session-maybe');
  const chat = slots.get('gm.current-session').component;
  const current = {
    useSessions: select => select({ byId: { a: { displayTitle: '模拟讨论' } } }),
    renderFactorySlot(name, config, options) {
      assert.equal(name, 'conversation.content');
      assert.equal(config.variant, 'embedded');
      return options.slots.views({ renderSlot(slot, props) {
        assert.equal(slot, 'conversation.session');
        assert.equal(props.view, 'chat');
        return 'native conversation';
      } });
    },
  };
  assert.equal(render(chat, { ...current, part: 'toggle' }), '');
  const selected = { ...current, sessionId: 'a' };
  assert.match(render(chat, { ...selected, part: 'toggle', open: false }), /aria-expanded="false"/);
  assert.match(render(chat, { ...selected, part: 'pane', open: true }), /模拟讨论.*native conversation/);
});

test('only an editable session with a current slide can open the opt-in attachment picker', () => {
  const session = mount(true).get('gm.current-session').component;
  const props = {
    sessionId: 'test', part: 'pane', slide: { number: 2, title: '模拟拉伸', capture: () => assert.fail('no auto-capture') },
    useSessions: select => select({ byId: {} }), useSession: select => select({ removed: false }),
    useAccess: () => true, useInput: select => select({ phase: 'plain', attachmentIds: [] }),
    inputActions: { insertQuote: () => assert.fail('no auto-insertion') }, renderFactorySlot: () => 'conversation',
  };
  const view = render(session, props);
  assert.match(view, /附加当前页/);
  assert.match(view, /第 2 页 · 模拟拉伸/);
  assert.doesNotMatch(view, /附加内容预览/);
  for (const absent of [{ slide: null }, { useAccess: () => false }, { inputActions: null },
    { useSession: select => select({ removed: true }) }]) {
    assert.doesNotMatch(render(session, { ...props, ...absent }), /附加当前页/);
  }
});

test('the explicit native interview command works without a slide and never autocompletes or sends on mount', () => {
  const chat = mount(true).get('gm.current-session').component;
  const props = {
    sessionId: 'conversation', part: 'pane', slide: null,
    useSessions: select => select({ byId: {} }), useSession: select => select({ removed: false }),
    useAccess: () => true, useInput: select => select({ phase: 'plain', attachmentIds: [], draft: '' }),
    inputActions: {
      insertQuote: () => assert.fail('unexpected quote'), insertText: () => assert.fail('unexpected insert'),
      captureInsertion: () => assert.fail('unexpected edit'), submit: () => assert.fail('unexpected submit'),
    },
    renderFactorySlot: () => 'conversation',
  };
  const page = render(chat, props);
  assert.match(page, /梳理需求/);
  assert.doesNotMatch(page, /附加当前页/);
  const change = draft => render(chat, { ...props, useInput: select => select({ draft, phase: 'plain', attachmentIds: [] }) });
  assert.match(change('/ppt-grill-me 组会'), /取消梳理/);
  assert.doesNotMatch(change('/ppt-grill-me-other'), /取消梳理/);
  assert.match(change('/another-command'), /disabled=""/);
  assert.doesNotMatch(render(chat, { ...props, useAccess: () => false }), /梳理需求/);
});
