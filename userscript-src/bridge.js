// ---- the bridge: the few browser-extension features the shared parts use, done with Tampermonkey instead ----
// content.js and mg-shim.js were written for the Chrome extension, where they talk through "chrome.*".
// Here everything is in one page, so these pass messages straight across, keep settings with GM_setValue, and
// show notifications with GM_notification.
const bridge = (() => {
  const copy = v => (v === undefined ? undefined : structuredClone(v));
  const listeners = [];        // everyone who listens for messages (the core and the panel)
  const storageListeners = []; // everyone who listens for settings changes

  // give a message to each listener; the first one that answers wins (like chrome.runtime.sendMessage)
  function deliver(msg) {
    return new Promise(resolve => {
      let later = false;
      for (const listener of listeners) if (listener(msg, {}, resolve) === true) later = true;
      if (!later) resolve(undefined);
    });
  }

  // what the extension's background worker does
  function background(msg) {
    if (msg.type === 'gameTab') return 1; // the game is this very tab
    if (msg.type === 'focusGame') { unsafeWindow.focus(); return 1; }
    if (msg.type === 'notify') {
      GM_notification({ title: msg.title, text: msg.body || '', image: ICON, silent: false, timeout: msg.sticky ? 0 : 10000,
        onclick: () => { unsafeWindow.focus(); ui.open(true); } });
    }
    return null;
  }

  function storageChanged(changes) { for (const listener of storageListeners) listener(changes, 'local'); }
  // changes made in another Magic Garden tab
  GM_addValueChangeListener('settings', (_name, _old, value, remote) => { if (remote) storageChanged({ settings: { newValue: copy(value) } }); });

  return {
    runtime: {
      async sendMessage(msg) {
        if (msg.to === 'bg') return background(msg);
        if (msg.to === 'panel' && msg.ch === 'alarm') ui.alarm(msg.data);
        return deliver(msg);
      },
      onMessage: { addListener: listener => listeners.push(listener) },
    },
    tabs: { sendMessage: (_tab, msg) => deliver(msg) },
    storage: {
      local: {
        async get(names) { return Object.fromEntries([names].flat().map(n => [n, copy(GM_getValue(n))]).filter(([, v]) => v !== undefined)); },
        async set(values) {
          for (const [name, value] of Object.entries(values)) { GM_setValue(name, copy(value)); storageChanged({ [name]: { newValue: copy(value) } }); }
        },
      },
      onChanged: { addListener: listener => storageListeners.push(listener) },
    },
  };
})();
