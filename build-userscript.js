// Builds the Tampermonkey version (userscript/magic-garden-shop-alarm.user.js) from the same files as the other versions:
//   extension/ (from build-extension.js)  -> the item list, the page hook, the core and the panel
//   userscript-src/bridge.js, ui.js       -> what's different in Tampermonkey (messages, settings, the bell and drawer)
// Nothing is minified, so anyone can read what it does.
// Run:  node build-userscript.js      (raise VERSION when something changes, so Tampermonkey sees an update)
const fs = require('fs');
const path = require('path');
require('./build-extension.js');

const VERSION = '1.0.0';
const here = __dirname;
const read = f => fs.readFileSync(path.join(here, f), 'utf8').trim();
const swap = (text, from, to) => { if (!text.includes(from)) throw new Error(`couldn't find: ${from}`); return text.replaceAll(from, () => to); };
const icon = 'data:image/png;base64,' + fs.readFileSync(path.join(here, 'extension-src/icons/icon48.png')).toString('base64');

// the panel's page without its scripts, and its script as a function
let html = read('extension/panel.html').replace(/<script src="[^"]+"><\/script>\n?/g, '');
html = swap(html, 'src="icons/icon128.png"', 'src="__ICON__"');
html = swap(html, '</style>', '  body.ext #play { display: none; } /* the game is right here */\n</style>');
html = swap(html, 'Alert rings a few times and flashes the taskbar.', 'Alert rings a few times.');
let main = read('extension/theme-init.js') + '\n' + read('extension/panel-main.js');
main = swap(main, 'Rings 3 times, flashes the taskbar', 'Rings 3 times');
// the panel shares browser storage with the game, so its names get a prefix to keep them apart
main = swap(main, "localStorage.getItem('theme')", "localStorage.getItem('mga-theme')");
main = swap(main, 'localStorage.getItem(k)', "localStorage.getItem('mga-' + k)");
main = swap(main, 'localStorage.setItem(k, v)', "localStorage.setItem('mga-' + k, v)");

const out = `// ==UserScript==
// @name         Magic Garden Shop Alarm
// @namespace    https://github.com/raidar23/shop-alarm
// @version      ${VERSION}
// @description  Rings when the shop items you pick are in stock. Shows restock timers, weather and a crop calculator beside the game.
// @homepageURL  https://github.com/raidar23/shop-alarm
// @downloadURL  https://raidar23.github.io/shop-alarm/magic-garden-shop-alarm.user.js
// @updateURL    https://raidar23.github.io/shop-alarm/magic-garden-shop-alarm.user.js
// @match        https://magicgarden.gg/*
// @icon         ${icon}
// @run-at       document-start
// @noframes
// @sandbox      raw
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_notification
// @grant        GM_registerMenuCommand
// ==/UserScript==

// It reads what the game already receives, and never plays for you: nothing is bought unless you press Buy,
// and each press buys one item, the same way the game's own Buy button does.
// Built by build-userscript.js. Source: https://github.com/raidar23/shop-alarm

(() => {
const ICON = '${icon}';
const shared = {}; // holds the item list, for the parts below

// =============== the item list ===============
(globalThis => {
${read('extension/catalog.js')}
})(shared);

// =============== Tampermonkey's side ===============
${read('userscript-src/bridge.js')}

${read('userscript-src/ui.js')}

// =============== inside the game: read the shops, buy when you press Buy, read the pictures ===============
(window => {
${read('extension/page.js')}
})(unsafeWindow);

// =============== the core: works out the shops and checks your alarms ===============
((chrome, window, globalThis) => {
${read('extension/content.js')}
})(bridge, unsafeWindow, shared);

// =============== the panel ===============
const holder = {};
((chrome, window, globalThis) => {
${read('extension/mg-shim.js')}
})(bridge, holder, shared);

const PANEL_HTML = ${'`' + html.replace(/[\\`]|\$\{/g, m => '\\' + m) + '`'};

function panelMain() {
${main}
}

const start = () => ui.build(holder.mg);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
GM_registerMenuCommand('Show or hide Shop Alarm', ui.toggle);
})();
`;
fs.mkdirSync(path.join(here, 'userscript'), { recursive: true });
const file = path.join(here, 'userscript', 'magic-garden-shop-alarm.user.js');
fs.writeFileSync(file, out);
new Function(out); // stops here if the result isn't valid JavaScript
console.log('Built', file, Math.round(out.length / 1024) + ' KB');
