// The page uses the plugin's existing module and transport contracts.
(() => {
  const root = document.getElementById('workbench');
  const key = 'gm.local.session';
  if (location.hash) {
    sessionStorage.setItem(key, location.hash.slice(1));
    history.replaceState(null, '', '/');
  }
  const token = sessionStorage.getItem(key);
  window.__DSH_TRANSPORT__ = {
    fetch(url, init) {
      if (url !== '/api/group-meeting-materials') throw new Error('未知的工作台接口。');
      return fetch(url, { ...init, headers: { ...init.headers, Authorization: 'Bearer ' + token } });
    },
  };
  window.__ModuleLoader__ = {
    load(module) {
      if (!token) {
        root.textContent = '请从启动终端打开包含授权码的完整工作台地址。';
        return;
      }
      const plugin = module.factory(name => {
        if (name === 'react') return React;
        throw new Error('未知的界面组件。');
      });
      plugin.apply({ slots: { register(slot, Component) {
        if (slot.name === 'main') ReactDOM.createRoot(root).render(React.createElement(Component));
      } } });
    },
  };
})();
