// ==UserScript==
// @name         Magic Garden Shop Alarm
// @namespace    https://github.com/raidar23/shop-alarm
// @version      1.0.0
// @description  Rings when the shop items you pick are in stock. Shows restock timers, weather and a crop calculator beside the game.
// @homepageURL  https://github.com/raidar23/shop-alarm
// @downloadURL  https://raidar23.github.io/shop-alarm/magic-garden-shop-alarm.user.js
// @updateURL    https://raidar23.github.io/shop-alarm/magic-garden-shop-alarm.user.js
// @match        https://magicgarden.gg/*
// @icon         data:image/png;base64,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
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
const ICON = 'data:image/png;base64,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';
const shared = {}; // holds the item list, for the parts below

// =============== the item list ===============
(globalThis => {
// Every item each shop can sell, each item's rarity, and which weather opens which shop.
// Generated from main.js by build-extension.js.
globalThis.MGA_CATALOG = (() => {
const STARTER = {
  seed: 'Seed:Carrot=Carrot Seed|Seed:Cabbage=Cabbage Seed|Seed:Strawberry=Strawberry Seed|Seed:Aloe=Aloe Seed|Seed:Beet=Beet Seed|Seed:Rose=Rose Seed|Seed:FavaBean=Fava Bean|Seed:Blueberry=Blueberry Seed|Seed:Apple=Apple Seed|Seed:OrangeTulip=Tulip Seed|Seed:Tomato=Tomato Seed|Seed:Daffodil=Daffodil Seed|Seed:Corn=Corn Kernel|Seed:Watermelon=Watermelon Seed|Seed:Echeveria=Echeveria Cutting|Seed:Pumpkin=Pumpkin Seed|Seed:Pear=Pear Seed|Seed:Gentian=Gentian Seed|Seed:Coconut=Coconut Seed|Seed:Banana=Banana Seed|Seed:Lily=Lily Seed|Seed:Camellia=Camellia Seed|Seed:Peach=Peach Seed|Seed:BurrosTail=Burro\'s Tail Cutting|Seed:Cactus=Cactus Seed|Seed:Bamboo=Bamboo Seed|Seed:Chrysanthemum=Chrysanthemum Seed|Seed:Date=Date Seed|Seed:Grape=Grape Seed|Seed:Pepper=Pepper Seed|Seed:Lemon=Lemon Seed|Seed:PassionFruit=Passion Fruit Seed|Seed:DragonFruit=Dragon Fruit Seed|Seed:Cacao=Cacao Bean|Seed:Lychee=Lychee Pit|Seed:Sunflower=Sunflower Seed|Seed:Starweaver=Starweaver Pod',
  egg: 'Egg:CommonEgg=Common Egg|Egg:UncommonEgg=Uncommon Egg|Egg:RareEgg=Rare Egg|Egg:LegendaryEgg=Legendary Egg|Egg:HorseEgg=Horse Egg|Egg:MythicalEgg=Mythical Egg|Egg:WinterEgg=Winter Egg',
  tool: 'Tool:WateringCan=Watering Can|Tool:PlanterPot=Planter Pot|Tool:CropCleanser=Crop Cleanser|Tool:Shovel=Garden Shovel|Tool:ReplenishPotion=Hunger Potion|Tool:XPPotion=XP Potion|Decor:FeedingTrough=Feeding Trough|Decor:DecorShed=Decor Shed|Decor:PetHutch=Pet Hutch|Decor:SeedSilo=Seed Silo|Decor:ToolShack=Tool Shack',
  decor: 'Decor:SmallRock=Small Rock|Decor:MediumRock=Medium Rock|Decor:LargeRock=Large Rock|Decor:HayBale=Hay Bale|Decor:StringLights=String Lights|Decor:PaperLantern=Paper Lantern|Decor:FanousLantern=Fanous Lantern|Decor:WoodBench=Wood Bench|Decor:WoodStoolShort=Short Wood Stool|Decor:WoodStool=Tall Wood Stool|Decor:WoodArch=Wood Arch|Decor:WoodPergola=Wood Pergola|Decor:WoodBridge=Wood Bridge|Decor:WoodLampPost=Wood Lamp Post|Decor:WoodOwl=Wood Owl|Decor:WoodBirdhouse=Wood Birdhouse|Decor:WoodWindmill=Wood Windmill|Decor:StoneBench=Stone Bench|Decor:StoneArch=Stone Arch|Decor:StoneBridge=Stone Bridge|Decor:StoneLampPost=Stone Lamp Post|Decor:StoneGnome=Stone Gnome|Decor:StoneGnomess=Stone Gnomess|Decor:StonePedestal=Stone Pedestal|Decor:MarbleBench=Marble Bench|Decor:MarbleArch=Marble Arch|Decor:MarbleBridge=Marble Bridge|Decor:MarblePedestal=Marble Pedestal|Decor:MarbleLampPost=Marble Lamp Post|Decor:MarbleBlobling=Marble Blobling|Decor:MarbleKnight=Marble Knight|Decor:MiniFairyCottage=Mini Fairy Cottage|Decor:StrawScarecrow=Straw Scarecrow|Decor:MiniFairyForge=Mini Fairy Forge|Decor:MiniFairyKeep=Mini Fairy Keep|Decor:MiniWizardTower=Mini Wizard Tower|Decor:MiniFairyCastle=Mini Fairy Castle',
  rain: 'Seed:Clover=Clover Seed|Seed:Delphinium=Delphinium Seed|Seed:Mushroom=Mushroom Spore|Seed:VioletCort=Violet Cort Spore|Tool:RainWardShard=Rain Ward|Decor:WoodFrog=Wood Frog|Decor:StoneBirdbath=Stone Birdbath|Decor:MarbleFountain=Marble Fountain',
  snow: 'Seed:Snowdrop=Snowdrop Seed|Seed:PineTree=Pinecone|Seed:Leek=Leek Seed|Seed:Squash=Squash Seed|Seed:Poinsettia=Poinsettia Seed|Egg:SnowEgg=Snow Egg|Tool:ChilledPotion=Chilled Potion|Tool:FrozenPotion=Frozen Potion|Tool:SnowWardShard=Snow Ward|Decor:ColoredStringLights=Colored String Lights|Decor:WoodCaribou=Wood Caribou|Decor:StoneCaribou=Stone Caribou|Decor:MarbleCaribou=Marble Caribou',
  thunder: 'Seed:Cattail=Cattail Seed|Seed:Cardoon=Cardoon Seed|Seed:PricklyPear=Prickly Pear Seed|Seed:Milkcap=Milkcap Spore|Seed:ThunderCelestial=Thunderspire Pod|Egg:ThunderEgg=Thunder Egg|Tool:ThunderWardShard=Thunder Ward|Decor:SmallGravestone=Small Gravestone|Decor:MediumGravestone=Medium Gravestone|Decor:LargeGravestone=Large Gravestone|Decor:Cauldron=Cauldron|Decor:WindchimeMoon=Moon Windchime|Decor:WindchimeStar=Star Windchime|Decor:WindSpinner=Wind Spinner|Decor:WindTurner=Wind Turner',
  dawn: 'Seed:Daisy=Daisy Seed|Seed:Lavender=Lavender Seed|Seed:Saffron=Saffron Seed|Seed:Eggplant=Eggplant Seed|Seed:Ube=Ube Seed|Seed:Dawnbreaker=Dawnbreaker Spore|Seed:DawnCelestial=Dawnbinder Pod|Egg:DawnEgg=Dawn Egg',
  amber: 'Seed:Persimmon=Persimmon Seed|Seed:Habanero=Habanero Seed|Seed:Marigold=Marigold Seed|Seed:Emberbloom=Emberbloom Pod|Seed:MoonCelestial=Moonbinder Pod|Egg:AmberEgg=Amber Egg|Tool:HungerShard=Hunger Shard|Tool:XPShard=XP Shard|Tool:StrengthShard=Strength Shard|Decor:StoneMoonGate=Stone Moon Gate|Decor:StoneTorch=Stone Torch|Decor:StoneFirepit=Stone Firepit',
  spooky: 'Seed:GhostPlant=Ghost Plant Cutting|Seed:Foxfire=Foxfire Spore|Seed:DeadlyNightshade=Deadly Nightshade Seed|Egg:SpookyEgg=Spooky Egg|Tool:CarvingKnife=Carving Knife|Decor:HauntLamp=Haunt Lamp|Decor:CroakwardenLamp=Croakwarden Lamp|Decor:HaySheave=Hay Sheaf|Decor:Spiderweb=Spiderweb|Decor:StoneGargoyle=Stone Gargoyle',
};
const RARITY = Object.fromEntries('Decor:SmallRock=Common|Decor:MediumRock=Common|Decor:LargeRock=Common|Decor:HayBale=Common|Decor:StringLights=Common|Decor:ColoredStringLights=Uncommon|Decor:PaperLantern=Common|Decor:FanousLantern=Common|Decor:SmallGravestone=Common|Decor:WoodCaribou=Common|Decor:WoodBench=Common|Decor:WoodStoolShort=Common|Decor:WoodStool=Common|Decor:WoodArch=Common|Decor:WoodPergola=Common|Decor:WoodBridge=Common|Decor:WoodLampPost=Common|Decor:WoodOwl=Common|Decor:WoodFrog=Common|Decor:WoodBirdhouse=Common|Decor:WoodWindmill=Common|Decor:MediumGravestone=Uncommon|Decor:StoneCaribou=Uncommon|Decor:StoneBench=Uncommon|Decor:StoneArch=Uncommon|Decor:StoneBridge=Uncommon|Decor:StoneLampPost=Uncommon|Decor:StoneGnome=Uncommon|Decor:StoneGnomess=Uncommon|Decor:StoneBirdbath=Uncommon|Decor:StonePedestal=Uncommon|Decor:LargeGravestone=Rare|Decor:MarbleCaribou=Rare|Decor:MarbleBench=Rare|Decor:MarbleArch=Rare|Decor:MarbleBridge=Rare|Decor:MarblePedestal=Rare|Decor:MarbleLampPost=Rare|Decor:MarbleBlobling=Rare|Decor:MarbleKnight=Rare|Decor:MarbleFountain=Rare|Decor:StoneMoonGate=Legendary|Decor:StoneTorch=Mythical|Decor:StoneFirepit=Divine|Decor:MiniFairyCottage=Rare|Decor:Cauldron=Legendary|Decor:HauntLamp=Uncommon|Decor:CroakwardenLamp=Mythical|Decor:HaySheave=Rare|Decor:Spiderweb=Legendary|Decor:StoneGargoyle=Mythical|Decor:WindchimeMoon=Rare|Decor:WindchimeStar=Rare|Decor:WindSpinner=Mythical|Decor:WindTurner=Divine|Decor:StrawScarecrow=Legendary|Decor:MiniFairyForge=Legendary|Decor:MiniFairyKeep=Mythical|Decor:MiniWizardTower=Mythical|Decor:MiniFairyCastle=Divine|Decor:FeedingTrough=Rare|Decor:DecorShed=Divine|Decor:PetHutch=Divine|Decor:SeedSilo=Divine|Decor:ToolShack=Divine|Egg:CommonEgg=Common|Egg:UncommonEgg=Uncommon|Egg:RareEgg=Rare|Egg:LegendaryEgg=Legendary|Egg:SnowEgg=Legendary|Egg:DawnEgg=Legendary|Egg:ThunderEgg=Legendary|Egg:AmberEgg=Mythical|Egg:HorseEgg=Legendary|Egg:MythicalEgg=Mythical|Egg:SpookyEgg=Mythical|Egg:WinterEgg=Legendary|Tool:WateringCan=Common|Tool:PlanterPot=Common|Tool:CropCleanser=Common|Tool:ChilledPotion=Legendary|Tool:Shovel=Uncommon|Tool:CarvingKnife=Common|Tool:FrozenPotion=Mythical|Tool:ReplenishPotion=Rare|Tool:XPPotion=Legendary|Tool:RainWardShard=Rare|Tool:SnowWardShard=Rare|Tool:ThunderWardShard=Rare|Tool:HungerShard=Rare|Tool:XPShard=Legendary|Tool:StrengthShard=Mythical|Seed:Carrot=Common|Seed:Cabbage=Common|Seed:Strawberry=Common|Seed:Aloe=Common|Seed:Beet=Common|Seed:Daisy=Uncommon|Seed:Clover=Uncommon|Seed:Rose=Uncommon|Seed:FavaBean=Uncommon|Seed:Delphinium=Uncommon|Seed:Snowdrop=Uncommon|Seed:Blueberry=Uncommon|Seed:Apple=Uncommon|Seed:OrangeTulip=Uncommon|Seed:Tomato=Uncommon|Seed:Daffodil=Rare|Seed:Corn=Rare|Seed:Watermelon=Rare|Seed:Echeveria=Rare|Seed:Pumpkin=Rare|Seed:Cattail=Rare|Seed:Pear=Rare|Seed:Gentian=Rare|Seed:Lavender=Rare|Seed:Coconut=Legendary|Seed:PineTree=Legendary|Seed:Banana=Legendary|Seed:Leek=Legendary|Seed:Lily=Legendary|Seed:Saffron=Legendary|Seed:Cardoon=Legendary|Seed:Camellia=Legendary|Seed:Squash=Legendary|Seed:Peach=Legendary|Seed:BurrosTail=Legendary|Seed:Persimmon=Legendary|Seed:Mushroom=Mythical|Seed:Cactus=Mythical|Seed:Bamboo=Mythical|Seed:Eggplant=Mythical|Seed:PricklyPear=Mythical|Seed:VioletCort=Mythical|Seed:Chrysanthemum=Mythical|Seed:Date=Mythical|Seed:Grape=Mythical|Seed:Poinsettia=Mythical|Seed:Habanero=Mythical|Seed:Pepper=Divine|Seed:Ube=Divine|Seed:Milkcap=Divine|Seed:Lemon=Divine|Seed:PassionFruit=Divine|Seed:DragonFruit=Divine|Seed:Cacao=Divine|Seed:Lychee=Divine|Seed:Sunflower=Divine|Seed:Marigold=Divine|Seed:Dawnbreaker=Celestial|Seed:Emberbloom=Celestial|Seed:Starweaver=Celestial|Seed:ThunderCelestial=Celestial|Seed:DawnCelestial=Celestial|Seed:MoonCelestial=Celestial|Seed:GhostPlant=Legendary|Seed:Foxfire=Mythical|Seed:DeadlyNightshade=Divine'
  .split('|').map(e => e.split('=')));
const WEATHER_SHOP = { Rain: 'rain', Frost: 'snow', Thunderstorm: 'thunder', Dawn: 'dawn', AmberMoon: 'amber' };
return { STARTER, RARITY, WEATHER_SHOP };
})();
})(shared);

// =============== Tampermonkey's side ===============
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

// ---- where the panel sits: a bell on the right edge of the game, and the panel that slides out from it ----
// The panel is in its own frame, so the game's styles and the panel's can't affect each other.
const ui = (() => {
  const MIN_W = 340, MAX_W = 640;
  const place = { open: true, width: 400, bellY: 0.5, ...GM_getValue('place') };
  const remember = () => GM_setValue('place', place);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  let root = null, frame = null, bell = null;

  const CSS = `
    #mga-root { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; }
    #mga-drawer { position: absolute; top: 0; right: 0; bottom: 0; max-width: 100vw; pointer-events: auto; visibility: hidden;
      transform: translateX(100%); transition: transform .28s cubic-bezier(.2,.9,.3,1), visibility 0s .28s; box-shadow: -6px 0 22px #0007; background: #3a2717; }
    #mga-root.open #mga-drawer { transform: none; visibility: visible; transition: transform .28s cubic-bezier(.2,.9,.3,1); }
    #mga-drawer iframe { display: block; width: 100%; height: 100%; border: 0; }
    #mga-grip { position: absolute; left: -4px; top: 0; bottom: 0; width: 8px; cursor: ew-resize; touch-action: none; }
    #mga-bell { position: absolute; right: 0; width: 46px; height: 50px; padding: 0; border: 3px solid #3a2717; border-right: 0; border-radius: 14px 0 0 14px;
      background: #c89a62; cursor: pointer; pointer-events: auto; touch-action: none; display: grid; place-items: center; box-shadow: -2px 3px 8px #0006;
      transition: right .28s cubic-bezier(.2,.9,.3,1), background .2s; }
    #mga-bell:hover { background: #dbb07a; }
    #mga-bell img { width: 32px; height: 32px; pointer-events: none; }
    #mga-root.open #mga-bell { right: var(--mga-w); }
    #mga-root.ringing #mga-bell { background: #ffd23e; }
    #mga-root.ringing #mga-bell img { animation: mga-ring .5s ease-in-out infinite alternate; }
    #mga-root.dragging iframe { pointer-events: none; }
    #mga-root.dragging #mga-drawer, #mga-root.dragging #mga-bell { transition: none; }
    html.mga-beside > body { width: calc(100vw - var(--mga-w)) !important; height: 100vh !important; transform: translateZ(0); }
    @keyframes mga-ring { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }
    @media (prefers-reduced-motion: reduce) { #mga-root * { transition: none !important; animation: none !important; } }`;

  function open(on) {
    place.open = on; remember();
    if (!root) return;
    root.classList.toggle('open', on);
    bell.title = on ? 'Hide Shop Alarm' : 'Show Shop Alarm';
    layout();
    if (!on) unsafeWindow.focus();
  }
  function layout() {
    const w = Math.min(place.width, innerWidth - 46);
    // with room for both, the game shrinks to sit beside the panel; in a narrow window the panel covers it instead
    const html = document.documentElement, beside = place.open && innerWidth - w >= 480;
    html.style.setProperty('--mga-w', w + 'px');
    html.classList.toggle('mga-beside', beside);
    root.querySelector('#mga-drawer').style.width = w + 'px';
    bell.style.top = clamp(place.bellY * innerHeight - 25, 4, innerHeight - 54) + 'px';
  }
  // follow the mouse from pressing to letting go; onEnd is told whether it moved or was just a click
  function drag(el, onMove, onEnd) {
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const x = e.clientX, y = e.clientY; let moved = false;
      const move = m => { if (!moved && Math.hypot(m.clientX - x, m.clientY - y) < 5) return; moved = true; root.classList.add('dragging'); onMove(m); layout(); };
      const end = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end);
        root.classList.remove('dragging'); if (moved) remember(); onEnd?.(moved); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    });
  }

  // an alarm went off: slide the panel out (that's where the Stop button is), unless it's only Silent items
  function alarm(hits) { if (hits.some(h => h.level !== 'silent')) open(true); }

  function build(mg) {
    const style = document.createElement('style'); style.textContent = CSS;
    root = document.createElement('div'); root.id = 'mga-root'; root.append(style);
    const drawer = document.createElement('div'); drawer.id = 'mga-drawer';
    frame = document.createElement('iframe'); frame.title = 'Shop Alarm';
    const grip = document.createElement('div'); grip.id = 'mga-grip'; grip.title = 'Drag to resize';
    bell = document.createElement('button'); bell.id = 'mga-bell'; bell.setAttribute('aria-label', 'Shop Alarm');
    const img = document.createElement('img'); img.src = ICON; img.alt = ''; bell.append(img);
    drawer.append(frame, grip); root.append(bell, drawer);
    document.documentElement.append(root); // next to the game's <body>, so the game never redraws over it

    drag(grip, m => { place.width = clamp(innerWidth - m.clientX, MIN_W, MAX_W); });
    drag(bell, m => { place.bellY = clamp(m.clientY / innerHeight, 0, 1); }, moved => { if (!moved) open(!place.open); });
    bell.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(!place.open); } });
    addEventListener('resize', layout);
    layout(); open(place.open);

    // the panel's page, then its code (panelMain, below), run inside the frame
    const win = frame.contentWindow, doc = win.document;
    doc.open(); doc.write(PANEL_HTML.replace('__ICON__', ICON)); doc.close();
    win.mg = mg;
    const code = doc.createElement('script'); code.textContent = `(${panelMain})();`; doc.body.append(code);

    // after a click in the panel, give the keyboard back to the game (unless you're typing in a box)
    doc.addEventListener('click', () => setTimeout(() => { if (!/^(INPUT|SELECT|TEXTAREA)$/.test(doc.activeElement?.tagName || '')) unsafeWindow.focus(); }, 0));
    // the bell turns gold and shakes while the alarm is showing in the panel
    const board = doc.getElementById('alarm');
    new MutationObserver(() => root.classList.toggle('ringing', board.classList.contains('show'))).observe(board, { attributes: true, attributeFilter: ['class'] });
  }

  return { build, open, alarm, toggle: () => open(!place.open) };
})();

// =============== inside the game: read the shops, buy when you press Buy, read the pictures ===============
(window => {
// Magic Garden Shop Alarm: runs inside the Magic Garden page itself (the page's own "world"), because only
// from there can it see the game's connection and use the game's own functions. It does three things:
//   1. passes on the messages the game RECEIVES from its server (to read the shops and weather). It never
//      changes them and never sends anything to the server itself.
//   2. when you press Buy in the side panel, buys that one item through the game's own command sender,
//      exactly like the game's Buy button does.
//   3. reads the item pictures, prices and textures from the game's files (icon-extractor.js).
// It talks to the extension's content script with window.postMessage, tagged "mga-page" / "mga-content".
(() => {
  if (window.__mgaHooked) return;
  window.__mgaHooked = true;
  // the browser only remembers the first 250 files a page loads; the game loads more than that, and the
  // picture reader finds the game's sprite sheets in that list, so let it remember them all
  try { performance.setResourceTimingBufferSize(20000); } catch {}

  // the shared item/texture reader (from icon-extractor.js, put in here by build-extension.js)
  const EXTRACT = 
// Runs inside the hidden game page (same site as the game, so it can read the game's files).
// Finds each shop item's picture in the game's sprite sheets and returns it as a small PNG.
// The sheets are GPU-compressed (KTX2, BC7), so they're decoded with WebGL and drawn out one sprite at a time.
// The value of this file is an expression: an async function taking the icon size, returning
// { version, icons: { "Seed:Carrot": "data:image/png;base64,...", ... }, missing: [...], prices: { "Seed:Carrot": 10, ... } }.
(async function extractIcons(SIZE = 96) {
  // The game's files. The page's list of loaded files doesn't always have the art (the game keeps it in a
  // browser cache, or loads it in the background), so also read the game's own art list, which the page's
  // HTML points at (runtime-assets/manifest.bc7.<hash>.json) and which names every sprite sheet.
  const fromManifest = [];
  try {
    const mm = document.documentElement.outerHTML.match(/\/?runtime-assets\/manifest\.bc7\.[\w]+\.json/);
    if (mm) {
      const man = await fetch(new URL('/' + mm[0].replace(/^\//, ''), location.href)).then(r => r.json());
      for (const b of man.bundles || []) for (const a of b.assets || []) for (const s of a.src || []) if (s?.src) fromManifest.push(new URL(s.src, location.href).href);
    }
  } catch {}
  const resources = () => [...performance.getEntriesByType('resource').map(e => e.name), ...fromManifest];
  const version = (location.href.match(/\/version\/(\d+)/) || resources().join(' ').match(/\/version\/(\d+)\//) || [])[1] || 'unknown';

  // ---- the item list: which sprite each shop item uses ----
  // the item lists are in the game's data modules: tools-*.js (eggs, tools, decor) and, since version 2071,
  // flora-*.js (seeds and crops). Read every such module the game has already loaded, so a future split still works.
  // The game keeps moving them between files (tools-*.js, then flora-*.js, then RoomConnection-*.js), so go by
  // what's inside: any of the game's loaded modules that mentions shop items. They're already loaded, so
  // importing them again just hands back the same module (nothing runs twice).
  const jsUrls = [...new Set(resources().filter(n => /\/assets\/[\w-]+\.js(\?|$)/.test(n)))];
  const dataUrls = [];
  await Promise.all(jsUrls.map(async u => { try { if ((await fetch(u).then(r => r.text())).includes('eligibleShops')) dataUrls.push(u); } catch {} }));
  if (!dataUrls.length) throw new Error('could not find the game\'s item list');
  const mod = {};
  for (const u of dataUrls) { try { for (const [k, v] of Object.entries(await import(u))) mod[`${u}#${k}`] = v; } catch {} }
  const TYPE_BY_FOLDER = { seed: 'Seed', pet: 'Egg', item: 'Tool', decor: 'Decor' };
  const wanted = {}; // item key -> sprite name (or an artboard name for animated decor)
  const prices = {}; // item key -> coin price in the shop
  const crops = {};  // seed key -> what the plant gives: sell price, size, slots, how long it takes to grow up
  for (const group of Object.values(mod)) {
    if (!group || typeof group !== 'object' || Array.isArray(group)) continue;
    const entries = [];
    for (const [id, v] of Object.entries(group)) {
      // every crop, including rare variants (Four-Leaf Clover...) that have no seed of their own
      if (v?.plant && v?.crop && typeof v.crop.baseSellPrice === 'number') {
        const p = v.plant;
        crops[`Seed:${id}`] = {
          sell: v.crop.baseSellPrice, maxScale: v.crop.maxSizeMultiplier || 1, harvest: p.harvestType || 'Single',
          slots: Array.isArray(p.growSlots) ? p.growSlots.length : 1, slotMin: p.slotCountMin, slotMax: p.slotCountMax,
          matureSec: p.secondsToMature || 0, needsWeather: (p.growSlots || []).find(s => s?.requiredWeather)?.requiredWeather || null,
          name: v.crop.name || v.name || id,
        };
      }
      const def = v?.eligibleShops ? v : v?.seed?.eligibleShops ? v.seed : null;
      if (!def) continue;
      const art = def.sprite ?? def.art;
      entries.push([id, typeof art === 'string' ? art : null, art?.artboardName || null, def.coinPrice]);
    }
    if (!entries.length) continue;
    // the group's type is whatever its sprites' folders say most
    const votes = {};
    for (const [, s] of entries) { const t = s && TYPE_BY_FOLDER[s.split('/')[1]]; if (t) votes[t] = (votes[t] || 0) + 1; }
    const type = Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!type) continue;
    for (const [id, sprite, artboard, price] of entries) {
      wanted[`${type}:${id}`] = sprite || (artboard ? `artboard:${artboard}` : null);
      if (typeof price === 'number') prices[`${type}:${id}`] = price;
    }
  }

  // ---- the sprite sheets ----
  // the sheets used to be at /atlases/sprites-N.bc7.json; since late 2026 they're /runtime-assets/sprites-N.bc7.<hash>.json
  let atlasUrls = resources().filter(n => /\/sprites-\d+\.bc7(\.[\w]+)?\.json/.test(n));
  // the game's weather icons, keyed "Weather:<name>"
  for (const n of ['Rain', 'Frost', 'Thunderstorm', 'Dawn', 'AmberMoon', 'Lunar', 'Sunny']) wanted[`Weather:${n}`] = `sprite/ui/${n}Icon`;
  atlasUrls = [...new Set(atlasUrls.map(u => u.split('?')[0]))];
  const atlases = await Promise.all(atlasUrls.map(async u => ({ url: u, json: await fetch(u).then(r => r.json()) })));
  const frameOf = {};
  for (const a of atlases) for (const [name, f] of Object.entries(a.json.frames)) frameOf[name] = { atlas: a, f };
  // animated decor has no still sprite name; use a sprite with the same name if there is one
  const lower = Object.fromEntries(Object.keys(frameOf).map(k => [k.toLowerCase(), k]));
  for (const [key, s] of Object.entries(wanted)) {
    if (!s?.startsWith('artboard:')) continue;
    const n = s.slice(9).toLowerCase();
    wanted[key] = lower[`sprite/decor/${n}`] || Object.keys(frameOf).find(k => k.toLowerCase().startsWith(`sprite/decor/${n}`)) || null;
  }

  // ---- WebGL decoder ----
  const cv = document.createElement('canvas');
  const gl = cv.getContext('webgl2', { premultipliedAlpha: false, preserveDrawingBuffer: true, alpha: true, antialias: false });
  if (!gl) throw new Error('no WebGL2');
  const bptc = gl.getExtension('EXT_texture_compression_bptc');
  if (!bptc) throw new Error('this GPU cannot read BC7 textures');
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
    in vec2 p; uniform vec4 r; uniform bool rot; out vec2 uv;
    void main() {
      vec2 s = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);         // 0..1 across the sprite, top-left origin
      vec2 a = rot ? vec2(1.0 - s.y, s.x) : s;                 // sprites packed sideways are turned back
      uv = r.xy + a * r.zw;
      gl_Position = vec4(p, 0.0, 1.0);
    }`));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; uniform sampler2D t; in vec2 uv; out vec4 o;
    void main() { o = texture(t, uv); }`));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('shader: ' + gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(prog, 'r'), uRot = gl.getUniformLocation(prog, 'rot');

  async function loadSheet(atlas) {
    const meta = atlas.json.meta;
    const file = meta.halfSizeImage || meta.image || meta.fullSizeImage;
    const b = new Uint8Array(await fetch(new URL(file, atlas.url)).then(r => r.arrayBuffer()));
    const dv = new DataView(b.buffer);
    const vk = dv.getUint32(12, true), w = dv.getUint32(20, true), h = dv.getUint32(24, true), sc = dv.getUint32(44, true);
    if (vk !== 145 && vk !== 146) throw new Error('sheet format ' + vk);
    if (sc !== 0) throw new Error('sheet is supercompressed');
    const off = Number(dv.getBigUint64(80, true)), len = Number(dv.getBigUint64(88, true));
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    // read it as plain (not sRGB) so the colours come out exactly as stored
    gl.compressedTexImage2D(gl.TEXTURE_2D, 0, bptc.COMPRESSED_RGBA_BPTC_UNORM_EXT, w, h, 0, b.subarray(off, off + len));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { tex, scale: w / meta.size.w, W: meta.size.w, H: meta.size.h };
  }

  const out = document.createElement('canvas');
  out.width = out.height = SIZE;
  const o2d = out.getContext('2d');
  o2d.imageSmoothingQuality = 'high';

  const icons = {}, missing = [], errors = [];
  const byAtlas = new Map();
  for (const [key, sprite] of Object.entries(wanted)) {
    const fr = sprite && frameOf[sprite];
    if (!fr) { missing.push(key); continue; }
    if (!byAtlas.has(fr.atlas)) byAtlas.set(fr.atlas, []);
    byAtlas.get(fr.atlas).push([key, fr.f]);
  }
  for (const [atlas, list] of byAtlas) {
    let sheet;
    try { sheet = await loadSheet(atlas); } catch (e) { errors.push(`${atlas.url.split('/').pop()}: ${e.message}`); for (const [k] of list) missing.push(k); continue; }
    for (const [key, f] of list) {
      const { x, y, w, h } = f.frame;
      const rot = !!f.rotated;
      const aw = rot ? h : w, ah = rot ? w : h;           // the space it takes in the sheet
      cv.width = Math.max(1, Math.round(w * sheet.scale));
      cv.height = Math.max(1, Math.round(h * sheet.scale));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, sheet.tex);
      gl.uniform4f(uR, x / sheet.W, y / sheet.H, aw / sheet.W, ah / sheet.H);
      gl.uniform1i(uRot, rot);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      // fit it into a square, centred, a little padding
      const pad = SIZE * 0.06, box = SIZE - pad * 2, k = Math.min(box / cv.width, box / cv.height);
      const dw = cv.width * k, dh = cv.height * k;
      o2d.clearRect(0, 0, SIZE, SIZE);
      o2d.drawImage(cv, (SIZE - dw) / 2, (SIZE - dh) / 2, dw, dh);
      icons[key] = out.toDataURL('image/png');
    }
    gl.deleteTexture(sheet.tex);
  }
  // ---- the game's UI textures (panels, boards, shelves, buttons, badges), at their own size, so the app can
  // dress itself like the game's shop. Nine-slice ones also report how far in their corners go.
  const UI_NAMES = ['ShopShelfPlank', 'WeatherStation9Slice', 'WeatherStationTopper', 'ToastBoardBase9Slice', 'ToastBoardAccent9Slice',
    'InventoryModal', 'StorageModal', 'BigButton9Slice', 'Coin', 'CloseButton', 'NotifierBellOn', 'NotifierBellOff',
    'SeedsRestocked', 'EggsRestocked', 'ToolsRestocked', 'DecorRestocked', 'CheckboxChecked', 'CheckboxUnchecked', 'SliderThumb', 'Thumbtack',
    'RarityCommon', 'RarityUncommon', 'RarityRare', 'RarityLegendary', 'RarityMythic', 'RarityDivine', 'RarityCelestial', 'MoneyBag',
    'ToastIllustrationSeeds', 'ToastIllustrationEggs', 'ToastIllustrationTools', 'ToastIllustrationAllShops', 'ToastIllustrationSnowShop',
    'ToastIllustrationThunderShop', 'ToastIllustrationDawnShop', 'ToastIllustrationAmberShop', 'ToastIllustrationSpookyShop'];
  const ui = {};
  try {
    const uiByAtlas = new Map();
    for (const n of UI_NAMES) { const fr = frameOf[`sprite/ui/${n}`]; if (!fr) continue; if (!uiByAtlas.has(fr.atlas)) uiByAtlas.set(fr.atlas, []); uiByAtlas.get(fr.atlas).push([n, fr.f]); }
    const raw = document.createElement('canvas');
    for (const [atlas, list] of uiByAtlas) {
      const sheet = await loadSheet(atlas);
      for (const [n, f] of list) {
        const { x, y, w, h } = f.frame, rot = !!f.rotated;
        cv.width = Math.max(1, Math.round(w * sheet.scale)); cv.height = Math.max(1, Math.round(h * sheet.scale));
        gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, sheet.tex);
        gl.uniform4f(uR, x / sheet.W, y / sheet.H, (rot ? h : w) / sheet.W, (rot ? w : h) / sheet.H);
        gl.uniform1i(uRot, rot);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raw.width = cv.width; raw.height = cv.height;
        const r2 = raw.getContext('2d'); r2.clearRect(0, 0, raw.width, raw.height); r2.drawImage(cv, 0, 0);
        // the nine-slice parts tell where the corners end
        const part = p => frameOf[`sprite/ui/${n}/nine-slice/${p}`]?.f.frame;
        const k = sheet.scale, px = v => v ? Math.round(v * k) : 0;
        const tl = part('topLeft'), br = part('bottomRight');
        const slice = (tl || part('left') || part('top')) ? {
          t: px((tl || part('top') || part('topRight'))?.h), l: px((tl || part('left') || part('bottomLeft'))?.w),
          b: px((br || part('bottom') || part('bottomLeft'))?.h), r: px((br || part('right') || part('topRight'))?.w),
        } : null;
        ui[n] = { src: raw.toDataURL('image/png'), w: raw.width, h: raw.height, slice };
      }
      gl.deleteTexture(sheet.tex);
    }
  } catch (e) { ui.error = String(e.message || e); }

  // ---- the weather animations: the game's weather sheet has a strip of frames for each weather
  // (rain, snowflakes, dawn shimmer, amber shimmer: tiles the game repeats across the screen; thunderstorm: a lightning strike)
  const weather = {};
  try {
    const wjUrl = resources().find(n => /\/weather\.bc7(\.[\w]+)?\.json/.test(n));
    if (wjUrl) {
      const wj = await fetch(wjUrl).then(r => r.json());
      const atlas = { url: wjUrl, json: { ...wj, meta: { ...wj.meta, halfSizeImage: wj.meta.halfSizeImage, image: wj.meta.halfSizeImage || wj.meta.image } } };
      const sheet = await loadSheet(atlas);
      const strip = document.createElement('canvas');
      for (const [name, f] of Object.entries(wj.frames)) {
        const m = name.match(/^weather\/(\w+)Animation$/); if (!m) continue;
        const { x, y, w, h } = f.frame;
        cv.width = Math.round(w * sheet.scale); cv.height = Math.round(h * sheet.scale);
        gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, sheet.tex);
        gl.uniform4f(uR, x / sheet.W, y / sheet.H, w / sheet.W, h / sheet.H);
        gl.uniform1i(uRot, false);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        strip.width = cv.width; strip.height = cv.height;
        const s2 = strip.getContext('2d'); s2.clearRect(0, 0, strip.width, strip.height); s2.drawImage(cv, 0, 0);
        const frames = h <= w / 3 ? Math.round(w / h) : 9; // square frames in a row; the lightning strip has 9 tall ones
        weather[m[1]] = { src: strip.toDataURL('image/png'), frames, fw: strip.width / frames, fh: strip.height };
      }
      gl.deleteTexture(sheet.tex);
    }
  } catch (e) { weather.error = String(e.message || e); }
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return { version, icons, missing, prices, crops, weather, ui, errors };
})
;

  const post = msg => window.postMessage({ source: 'mga-page', ...msg }, location.origin);

  // ---- 1. read what the game receives ----
  const NativeWS = window.WebSocket;
  window.WebSocket = new Proxy(NativeWS, {
    construct(target, args, newTarget) {
      const ws = Reflect.construct(target, args, newTarget);
      try {
        if (/\/api\/rooms\/[^/]+\/connect/.test(String(args[0]))) {
          ws.addEventListener('message', e => { if (typeof e.data === 'string' && e.data[0] === '{') post({ type: 'frame', data: e.data }); });
          ws.addEventListener('close', () => post({ type: 'closed' }));
        }
      } catch {}
      return ws;
    },
  });

  // ---- 2. buying, through the game's own command sender ----
  // found by what it does (the game's file and function names change with every update)
  async function findSender() {
    if (window.__mgaSendCommand) return window.__mgaSendCommand;
    const urls = [...new Set(performance.getEntriesByType('resource').map(e => e.name).filter(n => /\/assets\/[\w-]+\.js(\?|$)/.test(n)))];
    for (const u of urls) {
      let text; try { text = await fetch(u).then(r => r.text()); } catch { continue; }
      if (!text.includes('QuinoaCommand') && !text.includes('didSend')) continue;
      let mod; try { mod = await import(u); } catch { continue; }
      // the sender wraps a command in a "QuinoaCommand" message with a request id (before late 2026: "admission" and "didSend")
      const f = Object.values(mod).find(f => typeof f === 'function' && /requestId/.test(String(f)) &&
        ((/QuinoaCommand/.test(String(f)) && /resolution/.test(String(f))) || (/admission/.test(String(f)) && /didSend/.test(String(f)))));
      if (f) return (window.__mgaSendCommand = f);
    }
    return null;
  }
  async function buy(shop, item) {
    const send = await findSender();
    if (!send) return { ok: false, reason: 'nosender' };
    const r = send({ type: 'PurchaseShopItem', shop, viewMode: 'grid', item }, { feedback: 'purchase' });
    if (!r?.resolution || r.didSend === false || (r.admission && r.admission !== 'admitted')) return { ok: false, reason: 'notsent' };
    const res = await Promise.race([r.resolution, new Promise(ok => setTimeout(() => ok({ outcome: 'timeout' }), 10000))]);
    const outcome = !res?.outcome || res.outcome === 'unknown' ? 'timeout' : res.outcome; // "unknown": the game got no answer
    return { ok: outcome === 'accepted', reason: outcome };
  }

  // ---- requests from the content script ----
  window.addEventListener('message', async e => {
    const m = e.data;
    if (e.source !== window || m?.source !== 'mga-content') return;
    let result;
    try {
      if (m.type === 'buy') result = await buy(m.shop, m.item);
      else if (m.type === 'extract') result = EXTRACT ? await EXTRACT(96) : null;
      else if (m.type === 'version') result = (performance.getEntriesByType('resource').map(e => e.name).join(' ').match(/\/version\/(\d+)\//) || [])[1] || null;
    } catch (err) { result = { ok: false, reason: 'error', detail: String(err?.message || err) }; }
    post({ type: 'reply', id: m.id, result });
  });
})();
})(unsafeWindow);

// =============== the core: works out the shops and checks your alarms ===============
((chrome, window, globalThis) => {
// Magic Garden Shop Alarm: the extension's core, running alongside your Magic Garden tab.
// It gets the game's incoming messages from page.js, keeps the room's state up to date, works out what each
// shop has, checks your alarms (and asks the background for a Windows notification), remembers when items were
// last in the shop, and answers the side panel. Settings live in chrome.storage.local, shared with the panel.
// The same logic as the desktop app's main.js (the "hidden watcher" isn't needed: it reads your own game).
(() => {
  const { STARTER, RARITY, WEATHER_SHOP } = globalThis.MGA_CATALOG;
  const DEFAULTS = { watched: [], catalog: {}, volume: 0.7, notify: true, sound: 'chime', levels: {}, defaultLevel: 'alarm', enabled: true, seen: {} };
  let settings = { ...DEFAULTS };
  let iconCache = {};
  const levelOf = key => settings.levels[key] || settings.defaultLevel || 'alarm';

  // ---- talking to the panel, the background and the page ----
  const toPanel = (ch, data) => chrome.runtime.sendMessage({ to: 'panel', ch, data }).catch(() => {});
  const toBg = msg => chrome.runtime.sendMessage({ to: 'bg', ...msg }).catch(() => {});
  let reqId = 0;
  const waiting = new Map();
  function askPage(type, extra = {}, timeoutMs = 60000) {
    const id = ++reqId;
    return new Promise(resolve => {
      waiting.set(id, resolve);
      setTimeout(() => { if (waiting.delete(id)) resolve(null); }, timeoutMs);
      window.postMessage({ source: 'mga-content', type, id, ...extra }, location.origin);
    });
  }

  // ---- settings (shared with the panel through storage) ----
  let saveTimer = null;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => chrome.storage.local.set({ settings }), 300); }
  function seedCatalog() {
    let order = 0;
    for (const [shop, list] of Object.entries(STARTER)) for (const entry of list.split('|')) {
      const [key, name] = entry.split('='), [type, id] = key.split(':');
      settings.catalog[key] = { ...settings.catalog[key], shop, type, id, name, order: order++ };
    }
  }
  const ready = chrome.storage.local.get(['settings', 'iconCache']).then(s => {
    settings = { ...DEFAULTS, ...(s.settings || {}) };
    iconCache = s.iconCache || {};
    seedCatalog();
  });
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area !== 'local' || !ch.settings?.newValue) return;
    const before = new Set(settings.watched);
    settings = { ...DEFAULTS, ...ch.settings.newValue };
    // ticking an item that's already in the shop doesn't ring for it
    for (const k of settings.watched) if (!before.has(k)) markCurrentAlerted(k);
  });

  // ---- the room's state, from the game's messages ----
  let room = null, connected = false, lastShopsJson = '', lastGoodAt = Date.now(), offlineWarned = false;
  const alerted = new Set();
  const WARN_AFTER_MS = 5 * 60000;
  const itemId = it => it.species ?? it.toolId ?? it.eggId ?? it.decorId ?? it.petSpecies ?? it.id ?? '?';
  const itemKey = it => `${it.itemType}:${itemId(it)}`;
  const pretty = s => String(s).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2');

  function applyPatches(doc, patches) {
    for (const p of patches) {
      const parts = p.path === '' ? [] : p.path.split('/').slice(1).map(s => s.replace(/~1/g, '/').replace(/~0/g, '~'));
      if (parts.length === 0) { if (p.op === 'replace' || p.op === 'add') doc = p.value; continue; }
      const value = p.op === 'copy' || p.op === 'move' ? getAt(doc, p.from) : p.value;
      if (p.op === 'move') applyPatches(doc, [{ op: 'remove', path: p.from }]);
      if (p.op === 'test') continue;
      const last = parts.pop();
      const parent = parts.reduce((o, k) => (o == null ? o : o[k]), doc);
      if (parent == null) throw new Error('missing parent ' + p.path);
      if (p.op === 'remove') { if (Array.isArray(parent)) parent.splice(Number(last), 1); else delete parent[last]; }
      else if (p.op === 'add' || p.op === 'copy' || p.op === 'move') { if (Array.isArray(parent)) parent.splice(last === '-' ? parent.length : Number(last), 0, value); else parent[last] = value; }
      else if (p.op === 'replace') parent[last] = value;
    }
    return doc;
  }
  const getAt = (doc, ptr) => ptr.split('/').slice(1).map(s => s.replace(/~1/g, '/').replace(/~0/g, '~')).reduce((o, k) => o?.[k], doc);

  function onFrame(text) {
    let msg; try { msg = JSON.parse(text); } catch { return; }
    if (msg.type === 'Welcome' && msg.fullState) room = msg.fullState;
    else if (room && msg.state?.patches) { try { room = applyPatches(room, msg.state.patches); } catch { room = null; setConnected(false); return; } }
    else return;
    if (!room?.child?.data?.shops) { setConnected(false); return; }
    lastGoodAt = Date.now();
    setConnected(true);
    shopsMaybeChanged();
    if (msg.type === 'Welcome') setTimeout(refreshIcons, 6000);
  }

  function currentShops() {
    const shops = room?.child?.data?.shops;
    if (!shops) return null;
    const out = {};
    for (const [name, s] of Object.entries(shops)) out[name] = {
      restockId: s.restockId, startedAtMs: s.startedAtMs, deadlineMs: s.deadlineMs,
      items: (s.inventory || []).map(it => { const key = itemKey(it); return { key, name: settings.catalog[key]?.name || pretty(itemId(it)), type: it.itemType, rarity: RARITY[key] || null, stock: it.initialStock ?? 0 }; }),
    };
    return out;
  }
  function currentWeather() {
    const d = room?.child?.data;
    if (!d) return null;
    const tag = w => (w ? { weather: w, shop: WEATHER_SHOP[w] || null } : {});
    return {
      now: d.weather ? { ...tag(d.weather), startsAtMs: d.weatherWindow?.startsAtMs ?? null, endsAtMs: d.weatherWindow?.endsAtMs ?? null } : null,
      forecast: (d.weatherForecast || []).map(f => ({ ...tag(f.weatherId), group: f.groupId, startsAtMs: f.startsAtMs, endsAtMs: f.endsAtMs })),
    };
  }
  const shopsPayload = () => ({ shops: currentShops(), weather: currentWeather(), seen: settings.seen, serverNow: room?.child?.data?.currentTime ?? Date.now(), at: Date.now() });

  function shopsMaybeChanged() {
    const shops = currentShops(); if (!shops) return;
    const json = JSON.stringify([shops, currentWeather()]);
    if (json === lastShopsJson) return;
    lastShopsJson = json;
    let changed = false;
    // remember every item the game lists, and when each was last in the shop
    for (const [shop, s] of Object.entries(shops)) s.items.forEach((it, i) => {
      if (!settings.catalog[it.key]) { settings.catalog[it.key] = { shop, type: it.type, id: it.key.split(':')[1], name: it.name, order: 1000 + i }; changed = true; }
      if (it.stock > 0) { const prev = settings.seen[it.key]; if (prev?.r !== s.restockId) { settings.seen[it.key] = { at: s.startedAtMs || Date.now(), n: (prev?.n || 0) + 1, r: s.restockId }; changed = true; } }
    });
    if (changed) save();
    toPanel('shops', shopsPayload());
    checkAlarms(shops);
  }

  function checkAlarms(shops) {
    const watched = new Set(settings.watched), hits = [];
    for (const [shop, s] of Object.entries(shops)) for (const it of s.items) {
      if (it.stock <= 0 || !watched.has(it.key)) continue;
      const tag = `${s.restockId}|${it.key}`;
      if (alerted.has(tag)) continue;
      alerted.add(tag);
      hits.push({ ...it, shop, restockId: s.restockId, deadlineMs: s.deadlineMs, level: levelOf(it.key) });
    }
    if (!hits.length || settings.enabled === false) return;
    toPanel('alarm', hits);
    if (settings.notify !== false && hits.some(h => h.level !== 'silent'))
      toBg({ type: 'notify', title: 'In the shop now!', body: hits.map(h => `${h.name} ×${h.stock}`).join(', '), sticky: hits.some(h => h.level === 'alarm') });
  }
  function markCurrentAlerted(key) {
    const shops = currentShops(); if (!shops) return;
    for (const s of Object.values(shops)) for (const it of s.items) if (it.key === key && it.stock > 0) alerted.add(`${s.restockId}|${key}`);
  }

  let pausedNotified = false;
  function setConnected(on) {
    if (on) pausedNotified = false;
    if (on && offlineWarned) offlineWarned = false;
    if (connected === on) return;
    connected = on;
    toPanel('status', { connected, offlineSince: on ? null : lastGoodAt, warned: offlineWarned });
  }
  setInterval(() => {
    if (offlineWarned || Date.now() - lastGoodAt < WARN_AFTER_MS) return;
    offlineWarned = true;
    toPanel('status', { connected: false, offlineSince: lastGoodAt, warned: true });
    if (settings.enabled !== false && settings.notify !== false) toBg({ type: 'notify', title: 'Shop Alarm can’t see the shop', body: 'It hasn’t been able to read the shop for a few minutes. The game may be updating.' });
  }, 5000);

  // ---- item pictures, prices, crops, weather art, textures: read from the game, kept per game version ----
  let iconsBusy = false;
  async function refreshIcons() {
    if (iconsBusy) return;
    iconsBusy = true;
    try {
      const version = await askPage('version', {}, 5000);
      if (version && version === iconCache.version && iconCache.ui?.ShopShelfPlank && iconCache.crops) return;
      const res = await askPage('extract', {}, 120000);
      if (res && res.icons && Object.keys(res.icons).length) {
        iconCache = { version: res.version, icons: res.icons, missing: res.missing, prices: res.prices || {}, crops: res.crops || {}, weatherArt: res.weather || {}, ui: res.ui || {} };
        await chrome.storage.local.set({ iconCache });
        toPanel('icons', iconCache.icons); toPanel('prices', iconCache.prices); toPanel('crops', iconCache.crops);
        toPanel('wxart', iconCache.weatherArt); toPanel('ui', iconCache.ui);
      }
    } finally { iconsBusy = false; }
  }

  // ---- messages from page.js ----
  window.addEventListener('message', e => {
    const m = e.data;
    if (e.source !== window || m?.source !== 'mga-page') return;
    if (m.type === 'frame') ready.then(() => onFrame(m.data));
    else if (m.type === 'closed') {
      setConnected(false);
      // Magic Garden stops answering its server while its tab is in the background (on purpose), so the server
      // disconnects it and it reconnects when you come back. Say so straight away, since alarms pause meanwhile.
      if (document.hidden && settings.enabled !== false && !pausedNotified) {
        pausedNotified = true;
        toBg({ type: 'notify', title: 'Shop Alarm is paused', body: 'Magic Garden disconnects when its tab is in the background. Click to go back to it and the alarms carry on.' });
      }
    }
    else if (m.type === 'reply' && waiting.has(m.id)) { waiting.get(m.id)(m.result); waiting.delete(m.id); }
  });

  // ---- requests from the side panel ----
  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (msg?.to !== 'game') return;
    if (msg.type === 'live') { reply({ ...shopsPayload(), connected, offlineSince: connected ? null : lastGoodAt, warned: offlineWarned }); return; }
    if (msg.type === 'buy') {
      const [type, id] = String(msg.key).split(':');
      const field = { Seed: 'species', Egg: 'eggId', Tool: 'toolId', Decor: 'decorId' }[type];
      if (!field || !id) { reply({ ok: false, reason: 'baditem' }); return; }
      askPage('buy', { shop: msg.shop, item: { itemType: type, [field]: id } }, 15000).then(r => reply(r || { ok: false, reason: 'timeout' }));
      return true;
    }
    if (msg.type === 'reconnect') { location.reload(); reply(true); return; }
  });
})();
})(bridge, unsafeWindow, shared);

// =============== the panel ===============
const holder = {};
((chrome, window, globalThis) => {
// Magic Garden Shop Alarm: gives the side panel the same `mg` interface the desktop app's preload.js does,
// backed by the extension instead: settings in chrome.storage.local, live shop data from the content script
// in your Magic Garden tab, and notifications through the background worker.
(() => {
  const { STARTER, RARITY } = globalThis.MGA_CATALOG;
  const DEFAULTS = { watched: [], catalog: {}, volume: 0.7, notify: true, sound: 'chime', levels: {}, defaultLevel: 'alarm', enabled: true, seen: {} };
  const LEVELS = ['silent', 'ping', 'alert', 'alarm'];
  const pretty = s => String(s).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2');

  async function loadSettings() {
    const s = (await chrome.storage.local.get('settings')).settings || {};
    const settings = { ...DEFAULTS, ...s, catalog: { ...(s.catalog || {}) } };
    let order = 0;
    for (const [shop, list] of Object.entries(STARTER)) for (const entry of list.split('|')) {
      const [key, name] = entry.split('='), [type, id] = key.split(':');
      settings.catalog[key] = { ...settings.catalog[key], shop, type, id, name, order: order++ };
    }
    return settings;
  }
  const saveSettings = settings => chrome.storage.local.set({ settings });
  const catalogList = catalog => Object.entries(catalog)
    .map(([key, c]) => ({ key, shop: c.shop, type: c.type, name: c.name || pretty(c.id), rarity: RARITY[key] || null, order: c.order ?? 9999 }))
    .sort((a, b) => a.order - b.order);

  const bg = msg => chrome.runtime.sendMessage({ to: 'bg', ...msg }).catch(() => null);
  async function toGame(msg) {
    const tabId = await bg({ type: 'gameTab' });
    if (!tabId) return undefined;
    return chrome.tabs.sendMessage(tabId, { to: 'game', ...msg }).catch(() => undefined);
  }

  // events from the content script
  const handlers = {};
  chrome.runtime.onMessage.addListener(msg => { if (msg?.to === 'panel') (handlers[msg.ch] || []).forEach(cb => cb(msg.data)); });
  // new items the game listed show up in "All items"
  let catalogSize = 0;
  chrome.storage.onChanged.addListener(async (ch, area) => {
    if (area !== 'local' || !ch.settings) return;
    const n = Object.keys(ch.settings.newValue?.catalog || {}).length;
    if (n !== catalogSize) { catalogSize = n; const s = await loadSettings(); (handlers.catalog || []).forEach(cb => cb(catalogList(s.catalog))); }
  });

  window.mg = {
    platform: 'extension',
    async get() {
      const settings = await loadSettings();
      catalogSize = Object.keys(settings.catalog).length;
      const icons = (await chrome.storage.local.get('iconCache')).iconCache || {};
      const live = await toGame({ type: 'live' });
      return {
        settings: { volume: settings.volume, notify: settings.notify, sound: settings.sound, defaultLevel: settings.defaultLevel, enabled: settings.enabled !== false },
        levels: settings.levels, watched: settings.watched, catalog: catalogList(settings.catalog), seen: settings.seen,
        shops: live?.shops || null, weather: live?.weather || null, serverNow: live?.serverNow || Date.now(),
        connected: !!live?.connected, offlineSince: live ? live.offlineSince : Date.now(), warned: !!live?.warned,
        icons: icons.icons || {}, prices: icons.prices || {}, crops: icons.crops || {}, wxart: icons.weatherArt || {}, ui: icons.ui || {},
      };
    },
    async watch(key, on) {
      const s = await loadSettings();
      const set = new Set(s.watched);
      if (on) set.add(key); else { set.delete(key); const { [key]: _gone, ...rest } = s.levels; s.levels = rest; }
      s.watched = [...set];
      await saveSettings(s);
      return s.watched;
    },
    async set(name, value) {
      const s = await loadSettings();
      if (name === 'volume') s.volume = Math.min(1, Math.max(0, Number(value) || 0));
      if (name === 'notify') s.notify = !!value;
      if (name === 'sound' && ['chime', 'beep', 'siren'].includes(value)) s.sound = value;
      if (name === 'defaultLevel' && LEVELS.includes(value)) s.defaultLevel = value;
      if (name === 'enabled') s.enabled = !!value;
      await saveSettings(s);
    },
    async setLevel(key, level) {
      const s = await loadSettings();
      if (LEVELS.includes(level) && typeof key === 'string') { s.levels = { ...s.levels, [key]: level }; await saveSettings(s); }
      return s.levels;
    },
    async buy(key, shop) {
      const r = await toGame({ type: 'buy', key, shop });
      return r === undefined ? { ok: false, reason: 'nogame' } : r;
    },
    async reconnect() { const r = await toGame({ type: 'reconnect' }); if (r === undefined) await bg({ type: 'focusGame' }); },
    focusGame: () => bg({ type: 'focusGame' }),
    stopFlash: async () => {},
    setPlaying: async () => {},
    on(ch, cb) { (handlers[ch] ||= []).push(cb); },
  };
})();
})(bridge, holder, shared);

const PANEL_HTML = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Shop Alarm</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  :root {
    --bg: #121018; --panel: #1a1722; --raised: #221e2c; --hover: #25212f;
    --hair: #2a2535; --hair2: #393246;
    --text: #ecebf2; --dim: #9893a6; --faint: #6b6679;
    --accent: #a78bfa; --accent-ink: #1a1030; --green: #4ade80; --amber: #fbbf24;
    --r-Common: #b9b5c4; --r-Uncommon: #5fd17a; --r-Rare: #5aa9f5; --r-Legendary: #f2c94c;
    --r-Mythical: #b48cf7; --r-Divine: #f59a54; --r-Celestial: #6fe3ee;
    font-family: Inter, "Segoe UI", system-ui, sans-serif;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; overflow: hidden; color: var(--text); font-size: 13.5px; line-height: 1.4; -webkit-font-smoothing: antialiased;
    background: radial-gradient(80% 260px at 15% -60px, #2b1f52aa, transparent), radial-gradient(70% 220px at 95% -40px, #3a1f4a88, transparent), var(--bg); }
  @keyframes rise { from { opacity: 0; transform: translateY(5px); } }
  button { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; padding: 0; }
  img { -webkit-user-drag: none; user-select: none; }
  .num { font-variant-numeric: tabular-nums; }
  #app { display: flex; height: 100%; }
  #shell { display: flex; flex-direction: column; height: 100%; flex: 1; min-width: 0; }
  #gameArea { display: none; flex: 1; min-width: 0; background: #1d1430; position: relative; }
  #gameArea webview { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
  body.playing #gameArea { display: block; }
  body.playing #shell { flex: none; width: 460px; border-left: 1px solid var(--hair); box-shadow: -8px 0 24px #0006; }
  /* the settings sheet and its shade cover just the alarm panel, not the game */
  body.playing #settings, body.playing #scrim { left: auto; width: 460px; }

  /* ---------- title bar (Windows' own buttons sit on the right) ---------- */
  .titlebar { -webkit-app-region: drag; display: flex; align-items: center; gap: 9px; height: 44px; padding: 0 146px 0 16px; flex: none; }
  .titlebar button, .titlebar .status { -webkit-app-region: no-drag; }
  .logo { width: 20px; height: 20px; border-radius: 6px; }
  .titlebar h1 { margin: 0; font-size: 13.5px; font-weight: 600; white-space: nowrap; }
  .status { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dim); white-space: nowrap; margin-left: 4px; }
  .status .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--amber); }
  .status.live .dot { background: var(--green); animation: live 2.2s ease-out infinite; }
  @keyframes live { 0% { box-shadow: 0 0 0 0 #4ade8088; } 70%,100% { box-shadow: 0 0 0 6px #4ade8000; } }
  .status button { color: var(--text); text-decoration: underline; text-underline-offset: 2px; }
  /* the main alarms on/off switch */
  .play { margin-left: auto; display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px 4px 7px; border-radius: 99px; font-size: 12px; font-weight: 600;
    color: #0c2414; background: linear-gradient(135deg, #4ade80, #a3e635); flex: none; transition: filter .15s, transform .15s; }
  .play svg { width: 12px; height: 12px; }
  .play:hover { filter: brightness(1.08); transform: translateY(-1px); }
  .play.open { background: #ffffff0d; color: var(--green); box-shadow: inset 0 0 0 1px #4ade8055; }
  .titlebar h1 { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .titlebar .status, .titlebar .power, .titlebar .gear, .titlebar .logo { flex: none; }
  .power { display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px 3px 4px; border-radius: 99px;
    font-size: 12px; font-weight: 600; color: var(--text); background: linear-gradient(90deg, #8b5cf633, #ec84c433); border: 1px solid #a78bfa66; transition: background .2s, border-color .2s, color .2s; }
  .power .pk { width: 26px; height: 16px; border-radius: 99px; background: linear-gradient(90deg, #8b5cf6, #ec84c4); position: relative; transition: background .2s; }
  .power .pk::after { content: "🔔"; position: absolute; top: 1px; left: 11px; width: 14px; height: 14px; border-radius: 50%; background: #fff;
    font-size: 8px; line-height: 14px; text-align: center; transition: left .2s; }
  .power.off { background: #ffffff08; border-color: var(--hair2); color: var(--dim); }
  .power.off .pk { background: var(--hair2); }
  .power.off .pk::after { content: "🔕"; left: 1px; background: #cfcbd9; }
  .power:hover { filter: brightness(1.15); }
  #offNote { display: none; margin: 0 16px 12px; padding: 9px 12px; border-radius: 10px; flex: none; align-items: center; gap: 10px;
    background: var(--panel); border: 1px dashed var(--hair2); color: var(--dim); font-size: 12.5px; }
  #offNote.show { display: flex; }
  #offNote b { color: var(--text); font-weight: 600; }
  #offNote button { margin-left: auto; padding: 4px 10px; border-radius: 7px; background: linear-gradient(135deg, #a78bfa, #ec84c4); color: var(--accent-ink); font-weight: 600; white-space: nowrap; }
  .gear { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; color: var(--dim); }
  .gear:hover { background: var(--raised); color: var(--text); }
  .gear svg { width: 16px; height: 16px; }

  /* ---------- offline warning ---------- */
  #offline { display: none; margin: 0 16px 12px; padding: 10px 12px; border-radius: 10px; flex: none;
    background: #2a2312; border: 1px solid #4a3b14; color: #f6dc8f; font-size: 12.5px; }
  #offline.show { display: block; }
  #offline b { color: var(--amber); font-weight: 600; }

  /* ---------- restocks + weather ---------- */
  .summary { margin: 0 16px; background: color-mix(in srgb, var(--panel) 88%, transparent); border: 1px solid var(--hair); border-radius: 12px; flex: none; overflow: hidden; }
  .clocks { display: grid; grid-template-columns: repeat(4, 1fr); }
  .clock { padding: 9px 12px 11px; position: relative; min-width: 0; transition: background .2s; }
  .clock:hover { background: var(--hover); }
  .clock + .clock { border-left: 1px solid var(--hair); }
  .clock .lbl { font-size: 11.5px; color: var(--dim); display: flex; align-items: center; gap: 5px; white-space: nowrap; }
  .clock .lbl img { width: 16px; height: 16px; object-fit: contain; }
  .clock .t { font-size: 15px; font-weight: 600; margin-top: 2px; }
  .clock .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: #ffffff08; }
  .clock .bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, #8b5cf6, #ec84c4); transition: width 1s linear; border-radius: 0 3px 3px 0; }
  .clock.soon .t { color: var(--amber); }
  .clock.soon .bar i { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
  .weather { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-top: 1px solid var(--hair); font-size: 12.5px; color: var(--dim); transition: background .3s; }
  .weather b { color: var(--text); font-weight: 600; }
  .weather .when { margin-left: auto; color: var(--text); font-weight: 500; white-space: nowrap; }
  .weather.active { background: linear-gradient(90deg, #1d3a5c66, transparent); color: #b9d9f7; }
  .wic { font-size: 14px; width: 18px; text-align: center; flex: none; }

  /* ---------- tabs ---------- */
  .tabs { display: flex; gap: 20px; padding: 0 16px; margin-top: 14px; border-bottom: 1px solid var(--hair); flex: none; }
  .tabs button { padding: 8px 0 10px; color: var(--dim); font-weight: 500; position: relative; white-space: nowrap; }
  .tabs button:hover { color: var(--text); }
  .tabs button.active { color: var(--text); }
  .tabs button::after { content: ""; position: absolute; left: 50%; right: 50%; bottom: -1px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, #a78bfa, #ec84c4); transition: left .2s, right .2s; }
  .tabs button.active::after { left: 0; right: 0; }
  .tabs .n { color: var(--faint); margin-left: 4px; font-weight: 500; }

  main { flex: 1; min-height: 0; position: relative; }
  .pane { position: absolute; inset: 0; overflow-y: auto; padding: 14px 16px 24px; display: none; }
  .pane.active { display: block; animation: rise .2s ease-out; }
  .pane::-webkit-scrollbar { width: 8px; }
  .pane::-webkit-scrollbar-thumb { background: var(--hair2); border-radius: 8px; border: 2px solid var(--bg); }

  /* ---------- shared bits ---------- */
  [data-r] { --rc: var(--r-Common); }
  [data-r=Uncommon] { --rc: var(--r-Uncommon); } [data-r=Rare] { --rc: var(--r-Rare); }
  [data-r=Legendary] { --rc: var(--r-Legendary); } [data-r=Mythical] { --rc: var(--r-Mythical); }
  [data-r=Divine] { --rc: var(--r-Divine); } [data-r=Celestial] { --rc: var(--r-Celestial); }
  .rar { color: var(--rc); font-weight: 500; }
  .pic { flex: none; display: grid; place-items: center; border-radius: 10px;
    background: radial-gradient(circle at 50% 65%, color-mix(in srgb, var(--rc) 26%, transparent), color-mix(in srgb, var(--rc) 6%, transparent) 75%); }
  .pic img { width: 84%; height: 84%; object-fit: contain; filter: drop-shadow(0 2px 2px #0007); transition: transform .2s; }
  .row:hover .pic img, .tile:hover .pic img { transform: scale(1.1) rotate(-4deg); }
  .pic .emo { font-size: 55%; opacity: .8; }
  .label { font-size: 11.5px; font-weight: 600; color: var(--faint); margin: 0 0 6px 2px; letter-spacing: .02em; }
  .label + .list, .label + .tiles { margin-bottom: 18px; }
  .list { background: var(--panel); border: 1px solid var(--hair); border-radius: 12px; overflow: hidden; }
  .row { display: flex; align-items: center; gap: 12px; padding: 9px 12px; }
  .row + .row { border-top: 1px solid var(--hair); }
  .row .info { flex: 1; min-width: 0; }
  .row .nm { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row .sub { font-size: 12px; color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .empty { text-align: center; padding: 40px 20px; color: var(--dim); }
  .empty b { display: block; color: var(--text); font-size: 15px; font-weight: 600; margin-bottom: 4px; }
  .primary { margin-top: 16px; padding: 8px 16px; border-radius: 8px; background: linear-gradient(135deg, #a78bfa, #ec84c4); color: var(--accent-ink); font-weight: 600; }
  .empty .art { width: 72px; height: 72px; margin: 0 auto 12px; object-fit: contain; animation: float 2.4s ease-in-out infinite alternate; filter: drop-shadow(0 8px 10px #0008); }
  @keyframes float { from { transform: translateY(-4px) rotate(-5deg); } to { transform: translateY(4px) rotate(5deg); } }
  .list { animation: rise .25s ease-out; }
  .primary:hover { filter: brightness(1.08); }

  /* ---------- my alarms ---------- */
  .alarm .pic { width: 40px; height: 40px; }
  .alarm .state { text-align: right; white-space: nowrap; font-weight: 500; }
  .alarm .state small { display: block; font-size: 11.5px; color: var(--faint); font-weight: 400; }
  /* an alarm item that's in the shop: gold, so it stands out */
  .alarm.in { background: linear-gradient(135deg, #fde047, #fbbf24 55%, #f59e0b); color: #2a1a00; animation: goldPulse 1.6s ease-in-out infinite alternate; }
  .alarm.in .nm { color: #2a1a00; font-weight: 700; }
  .alarm.in .sub, .alarm.in .sub .rar { color: #5c3d00 !important; }
  .alarm.in .state { color: #2a1a00; font-weight: 700; }
  .alarm.in .state small { color: #6b4700; }
  .alarm.in .pic { background: #ffffff66; }
  .alarm.in .lvl { background: #2a1a0018; border-color: #2a1a0040; color: #2a1a00; }
  .alarm.in .x { color: #5c3d00; }
  @keyframes goldPulse { from { filter: brightness(1); } to { filter: brightness(1.12); } }
  .label.gold { color: var(--amber); }
  .alarm .x { width: 22px; height: 22px; border-radius: 6px; color: var(--faint); font-size: 12px; opacity: 0; flex: none; }
  .alarm:hover .x { opacity: 1; }
  .alarm .x:hover { background: var(--raised); color: var(--text); }

  /* ---------- all items ---------- */
  .tools { position: sticky; top: -14px; z-index: 3; margin: -14px -16px 8px; padding: 14px 16px 10px; background: var(--bg); }
  .search input { width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--hair); background: var(--panel); color: var(--text); font: inherit; outline: none; }
  .search input::placeholder { color: var(--faint); }
  .search input:focus { border-color: var(--hair2); }
  .filters { display: flex; gap: 2px; margin-top: 8px; }
  .filters button { padding: 4px 9px; border-radius: 6px; color: var(--dim); font-size: 12.5px; font-weight: 500; }
  .filters button:hover { color: var(--text); }
  .filters button.active { background: var(--raised); color: var(--text); }
  .shophead { display: flex; align-items: baseline; margin: 6px 2px 6px; }
  .shophead .label { margin: 0; }
  .shophead .meta { margin-left: auto; font-size: 11.5px; color: var(--faint); }
  .shophead .meta .open { color: var(--green); }
  .item { width: 100%; text-align: left; }
  .item:hover { background: var(--hover); }
  .item .pic { width: 32px; height: 32px; border-radius: 8px; }
  .item .nm { flex: 1; min-width: 0; font-weight: 500; }
  .item .nm .rar { display: block; font-size: 11.5px; }
  .item .stock { color: var(--green); font-size: 12px; font-weight: 500; }
  .switch { width: 30px; height: 18px; border-radius: 99px; background: var(--hair2); position: relative; flex: none; transition: background .15s; }
  .switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%; background: #d9d6e3; transition: transform .15s; }
  .on .switch, input:checked + .switch { background: linear-gradient(90deg, #8b5cf6, #ec84c4); }
  .on .switch::after, input:checked + .switch::after { transform: translateX(12px); background: #fff; }
  .shopblock { margin-bottom: 18px; }

  /* ---------- shop now ---------- */
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 8px; }
  .tile { position: relative; padding: 10px 6px 8px; border-radius: 10px; text-align: center; border: 1px solid var(--hair);
    background: linear-gradient(180deg, var(--panel), color-mix(in srgb, var(--rc) 9%, var(--panel))); transition: transform .15s, border-color .15s; }
  .tile:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--rc) 45%, var(--hair)); }
  .tile .pic { width: 46px; height: 46px; margin: 0 auto 6px; }
  .tile .nm { font-size: 12px; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.5em; }
  .tile .q { position: absolute; top: 6px; right: 8px; font-size: 11px; color: var(--dim); }
  .tile .rd { position: absolute; top: 9px; left: 8px; width: 6px; height: 6px; border-radius: 50%; background: var(--rc); }
  .tile { cursor: pointer; }
  .seen { color: var(--faint); font-weight: 400; }
  .tile.mine { border-color: #f59e0b; background: linear-gradient(160deg, #fde047, #fbbf24 55%, #f59e0b); animation: goldPulse 1.6s ease-in-out infinite alternate; }
  .tile.mine:hover { border-color: #b45309; }
  .tile.mine .nm { color: #2a1a00; font-weight: 700; }
  .tile.mine .q { color: #2a1a00; font-weight: 700; }
  .tile.mine .rd { background: #2a1a00; }
  .tile.mine .pic { background: #ffffff66; border-radius: 10px; }
  .more { font-size: 12px; color: var(--faint); margin: 8px 2px 0; }

  /* ---------- crop calculator ---------- */
  .calc-result { position: relative; padding: 14px; border-radius: 14px; margin-bottom: 14px; overflow: hidden;
    background: linear-gradient(135deg, color-mix(in srgb, var(--rc, #fbbf24) 18%, var(--panel)), var(--panel) 75%); border: 1px solid color-mix(in srgb, var(--rc, #fbbf24) 40%, var(--hair)); }
  .calc-top { display: flex; align-items: center; gap: 12px; }
  .calc-top .pic { width: 56px; height: 56px; border-radius: 12px; background: #ffffff0d; flex: none; }
  .calc-top .pic img, .calc-top .pic .emo { width: 100%; height: 100%; object-fit: contain; }
  .calc-top .info { flex: 1; min-width: 0; }
  .calc-top .nm { font-size: 16px; font-weight: 700; }
  .calc-top .sub { font-size: 12px; color: var(--dim); }
  .calc-price { text-align: right; }
  .calc-price b { display: block; font-size: 26px; font-weight: 800; color: var(--amber); line-height: 1.1; }
  .calc-price small { color: var(--faint); font-size: 11.5px; }
  .calc-break { display: flex; flex-wrap: wrap; gap: 4px 6px; align-items: center; margin-top: 10px; font-size: 12px; color: var(--dim); }
  .calc-break .chip { padding: 2px 7px; border-radius: 6px; background: #ffffff0d; color: var(--text); font-weight: 600; }
  .calc-break .op { color: var(--faint); }
  .calc-extra { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }
  .calc-extra div { padding: 7px 9px; border-radius: 9px; background: #00000026; font-size: 11.5px; color: var(--faint); }
  .calc-extra b { display: block; font-size: 14px; color: var(--text); }
  .calc-extra b.good { color: var(--green); }
  .calc-extra b.bad { color: #f87171; }
  .calc-sec { margin-bottom: 12px; }
  .calc-row { display: flex; align-items: center; gap: 10px; }
  .calc-row input[type=range] { flex: 1; accent-color: var(--accent); }
  .calc-row .val { min-width: 92px; text-align: right; font-size: 12.5px; color: var(--dim); }
  .calc-row .val b { color: var(--text); }
  .calc-row .qty { width: 80px; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--hair); background: var(--panel); color: var(--text); font: inherit; outline: none; }
  .presets { display: flex; gap: 4px; }
  .presets button { padding: 3px 8px; border-radius: 6px; font-size: 11.5px; color: var(--dim); border: 1px solid var(--hair); }
  .presets button:hover { color: var(--text); background: var(--raised); }
  .mutgrp { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 6px; }
  .mutgrp .gl { width: 54px; font-size: 11.5px; color: var(--faint); padding-top: 6px; flex: none; }
  .mutgrp .opts { display: flex; flex-wrap: wrap; gap: 5px; flex: 1; }
  .mut { padding: 5px 9px; border-radius: 99px; font-size: 12px; font-weight: 500; color: var(--dim); border: 1px solid var(--hair2); background: #ffffff05; }
  .mut:hover { color: var(--text); background: var(--raised); }
  .mut.on { color: #1a1030; background: linear-gradient(135deg, #fde047, #fbbf24); border-color: #f59e0b; font-weight: 700; }
  .cropgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(62px, 1fr)); gap: 6px; max-height: 236px; overflow-y: auto; padding: 2px; }
  .cg { padding: 6px 2px 5px; border-radius: 9px; border: 1px solid var(--hair); background: var(--panel); text-align: center; }
  .cg:hover { border-color: var(--hair2); background: var(--raised); }
  .cg.on { border-color: var(--amber); box-shadow: 0 0 0 1px var(--amber); background: #fbbf2414; }
  .cg .pic { width: 34px; height: 34px; margin: 0 auto 3px; }
  .cg .pic img, .cg .pic .emo { width: 100%; height: 100%; object-fit: contain; }
  .cg span { display: block; font-size: 10.5px; line-height: 1.2; color: var(--dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 2px; }
  .cg .dot { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: var(--rc); margin-right: 3px; vertical-align: middle; }
  .calc-note { font-size: 11.5px; color: var(--faint); line-height: 1.4; margin: -4px 2px 16px; }

  /* ---------- the alarm banner ---------- */
  #alarm { display: none; margin: 0 16px 12px; padding: 10px 12px 12px; border-radius: 14px; flex: none; position: relative; overflow: hidden;
    background: linear-gradient(135deg, color-mix(in srgb, var(--rc) 20%, var(--panel)), var(--panel) 70%);
    border: 1px solid color-mix(in srgb, var(--rc) 55%, transparent); animation: alarmGlow 1.2s ease-in-out infinite alternate; }
  #alarm.show { display: block; animation: drop .35s cubic-bezier(.2,1.3,.4,1), alarmGlow 1.2s ease-in-out .35s infinite alternate; }
  @keyframes drop { from { opacity: 0; transform: translateY(-12px) scale(.97); } }
  @keyframes alarmGlow { from { box-shadow: 0 0 0 0 color-mix(in srgb, var(--rc) 0%, transparent); } to { box-shadow: 0 0 22px 2px color-mix(in srgb, var(--rc) 35%, transparent); } }
  .ab-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .ab-head b { font-weight: 700; }
  .ab-bell { display: inline-block; animation: shake .9s ease-in-out infinite; transform-origin: 50% 10%; }
  @keyframes shake { 0%,100% { transform: rotate(0); } 15% { transform: rotate(18deg); } 30% { transform: rotate(-15deg); } 45% { transform: rotate(9deg); } 60% { transform: rotate(-5deg); } }
  #alarm .auto { margin-left: auto; font-size: 12px; color: var(--dim); }
  #alarmList { max-height: 150px; overflow-y: auto; }
  .hit { display: flex; align-items: center; gap: 10px; padding: 4px 0; }
  .hit .pic { width: 42px; height: 42px; background: color-mix(in srgb, var(--rc) 18%, #0000); animation: bob 1.1s ease-in-out infinite alternate; }
  @keyframes bob { from { transform: translateY(-2px); } to { transform: translateY(2px); } }
  .hit .info { flex: 1; min-width: 0; }
  .hit .nm { font-weight: 600; font-size: 14px; }
  .hit .sub { font-size: 12px; color: var(--dim); }
  .hit .q { color: var(--green); font-weight: 700; font-size: 15px; }
  /* quieter levels: no glow, no shaking bell */
  #alarm.show[data-level=silent], #alarm.show[data-level=ping] { animation: drop .35s cubic-bezier(.2,1.3,.4,1); }
  #alarm[data-level=silent] .ab-bell, #alarm[data-level=ping] .ab-bell { animation: none; }
  #alarm[data-level=silent] .hit .pic, #alarm[data-level=ping] .hit .pic { animation: none; }

  /* ---------- alert level chip + menu ---------- */
  .lvl { display: inline-flex; align-items: center; gap: 4px; padding: 3px 7px; border-radius: 99px; font-size: 11.5px; font-weight: 500;
    color: var(--dim); background: #ffffff08; border: 1px solid var(--hair2); white-space: nowrap; flex: none; transition: background .15s, color .15s; }
  .lvl:hover { background: var(--raised); color: var(--text); }
  .lvl .chev { opacity: .5; font-size: 9px; }
  .lvl[data-level=alarm] { color: #fca5a5; border-color: #7f1d1d99; background: #7f1d1d22; }
  .lvl[data-level=alert] { color: #fcd34d; border-color: #78350f99; background: #78350f22; }
  .lvl[data-level=ping] { color: #c4b5fd; border-color: #4c1d9599; background: #4c1d9522; }
  #lvlMenu { position: fixed; z-index: 45; width: 236px; padding: 5px; border-radius: 12px; background: var(--raised); border: 1px solid var(--hair2);
    box-shadow: 0 12px 32px #000a; display: none; animation: rise .14s ease-out; }
  #lvlMenu.show { display: block; }
  #lvlMenu button { width: 100%; display: flex; align-items: flex-start; gap: 10px; padding: 7px 9px; border-radius: 8px; text-align: left; }
  #lvlMenu button:hover { background: var(--hover); }
  #lvlMenu button.cur { background: #a78bfa1f; }
  #lvlMenu .li { font-size: 15px; width: 20px; text-align: center; }
  #lvlMenu b { display: block; font-weight: 600; font-size: 13px; }
  #lvlMenu small { color: var(--faint); font-size: 11.5px; }
  #stop { margin-top: 10px; width: 100%; padding: 8px; border-radius: 9px; background: var(--text); color: var(--bg); font-weight: 600; }
  #stop:hover { filter: brightness(.9); }

  /* ---------- settings ---------- */
  #scrim { position: fixed; inset: 0; background: #0008; z-index: 40; opacity: 0; pointer-events: none; transition: opacity .2s; }
  #scrim.show { opacity: 1; pointer-events: auto; }
  #settings { position: fixed; left: 0; right: 0; bottom: 0; z-index: 41; background: var(--panel); border-top: 1px solid var(--hair2);
    border-radius: 16px 16px 0 0; padding: 16px 16px 20px; transform: translateY(105%); transition: transform .25s cubic-bezier(.2,.9,.2,1); }
  #settings.show { transform: none; }
  #settings h2 { margin: 0 0 8px; font-size: 15px; font-weight: 600; display: flex; align-items: center; }
  #settings h2 button { margin-left: auto; color: var(--accent); font-weight: 600; font-size: 13px; }
  .set { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid var(--hair); }
  .set > span { width: 78px; color: var(--dim); flex: none; }
  .set input[type=range] { flex: 1; accent-color: var(--accent); }
  .set .val { width: 40px; text-align: right; color: var(--dim); }
  .seg { display: flex; flex: 1; background: var(--bg); border: 1px solid var(--hair); border-radius: 8px; padding: 2px; }
  .seg button { flex: 1; padding: 5px 6px; border-radius: 6px; color: var(--dim); font-weight: 500; }
  .seg button.active { background: var(--raised); color: var(--text); }
  .toggle { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .toggle input { display: none; }
  .btn { padding: 7px 12px; border-radius: 8px; border: 1px solid var(--hair2); font-weight: 500; }
  .btn:hover { background: var(--raised); }
  .note { font-size: 12px; color: var(--faint); padding-top: 12px; border-top: 1px solid var(--hair); }

  /* =====================================================================================
     Shop look, built from the game's own UI textures (taken from its files by icon-extractor.js and set as
     --ui-<Name> variables): a plank wall, the shop's green header, the orange restock boards, the weather
     station, a stitched-leather cabinet, wood-framed rows, real shelf planks, coins and rarity badges.
     Until the textures arrive (first run), plain colours stand in.
     ===================================================================================== */
  :root {
    --paper: #2b1d11; --paper2: #3d2b1a; --card: #4a3420; --ink: #fff7ea; --ink2: #ead6b6; --faint: #bfa27c;
    --edge: #22170d; --hover: #57402a;
    --leaf: #0a7a36; --leafdark: #075a28; --leafdeep: #054d23; --sun: #ffd23f; --tomato: #d6403a; --sky: #2a7fd4; --plum: #8a49c8;
    --bg: var(--paper); --panel: var(--card); --raised: var(--paper2);
    --hair: #00000040; --hair2: var(--edge);
    --text: var(--ink); --dim: var(--ink2); --faint: #bfa27c;
    --accent: var(--sun); --accent-ink: #2a1a00; --green: #7be08a; --amber: #ffd23f;
    --r-Common: #d9d2c5; --r-Uncommon: #a6e07a; --r-Rare: #8cc0ff; --r-Legendary: #ffd25e;
    --r-Mythical: #d7a8ff; --r-Divine: #ffad6b; --r-Celestial: #7ff0f5;
    --t-Common: #584f4d; --t-Uncommon: #5a5430; --t-Rare: #4b5264; --t-Legendary: #a5884e;
    --t-Mythical: #63427a; --t-Divine: #94582c; --t-Celestial: #2e6874;
    --pop: 0 3px 0 #0006, 0 6px 14px #0004; --pop-sm: 0 2px 0 #0006; --pop-lg: 0 4px 0 #0007, 0 10px 22px #0005;
    --display: "Lilita One", Nunito, "Segoe UI", sans-serif;
    --shadow-text: 0 2px 0 #0008, 0 0 3px #0006;
    font-family: Nunito, "Segoe UI", system-ui, sans-serif;
    color-scheme: dark;
  }
  html, body { color: var(--ink); font-weight: 700; background: #33231a; }
  /* the wall behind everything: the game's shelf planks, stacked */
  body.has-ui { background: linear-gradient(#0000006b, #00000059), var(--ui-ShopShelfPlank) 0 0 / 160px 62px repeat, #3a2717; }
  [data-r] { --tc: var(--t-Common); }
  [data-r=Uncommon] { --tc: var(--t-Uncommon); } [data-r=Rare] { --tc: var(--t-Rare); }
  [data-r=Legendary] { --tc: var(--t-Legendary); } [data-r=Mythical] { --tc: var(--t-Mythical); }
  [data-r=Divine] { --tc: var(--t-Divine); } [data-r=Celestial] { --tc: var(--t-Celestial); }
  ::selection { background: var(--sun); color: #2a1a00; }
  #shell { position: relative; }
  body.playing #shell { width: 460px; border-left: 0; box-shadow: -6px 0 18px #0008; }

  /* ---- header: the shop's green bar ---- */
  .titlebar { position: relative; z-index: 5; background: linear-gradient(#0c8a3d, var(--leaf)); box-shadow: inset 0 -4px 0 var(--leafdeep), 0 3px 8px #0006; height: 46px; gap: 8px; padding-left: 12px; }
  .titlebar::after { display: none; }
  .titlebar h1 { font-family: var(--display); font-weight: 400; font-size: 19px; color: #fff; overflow: visible; flex: none; text-shadow: 0 2px 0 var(--leafdeep); }
  .logo { width: 26px; height: 26px; border-radius: 7px; border: 2px solid #ffffffcc; }
  .status { color: #d7f0dd; font-weight: 800; }
  .status.live { font-size: 0; gap: 0; margin-left: 0; }
  .status .dot { width: 9px; height: 9px; border: 2px solid #fff; }
  .status.live .dot { background: var(--sun); animation: live 2.2s ease-out infinite; }
  @keyframes live { 0% { box-shadow: 0 0 0 0 #ffd23f99; } 70%,100% { box-shadow: 0 0 0 7px #ffd23f00; } }
  .play, .power { border: 0; border-radius: 10px; font-weight: 900; font-size: 11.5px; padding: 4px 9px; box-shadow: inset 0 -3px 0 #0003, 0 2px 0 #0005; text-shadow: none; }
  .play { background: var(--sky); color: #fff; text-transform: uppercase; letter-spacing: .03em; display: inline-flex; align-items: center; gap: 4px; }
  .play svg { width: 12px; height: 12px; }
  .play.open { background: var(--sky); }
  .power { background: var(--sun); color: #2a1a00; gap: 5px; padding-left: 5px; }
  .power .pk { width: 20px; height: 20px; background: none; border-radius: 0; }
  .power .pk::after { content: ""; position: static; display: block; width: 20px; height: 20px; background: none; border-radius: 0; font-size: 13px; line-height: 20px; }
  .power .pk::after { content: "🔔"; }
  .power.off .pk::after { content: "🔕"; }
  body.has-ui .power .pk::after { content: ""; background: var(--ui-NotifierBellOn) center / contain no-repeat; }
  body.has-ui .power.off .pk::after { background-image: var(--ui-NotifierBellOff); }
  .power.off { background: #ffffff26; color: #e2f3e7; }
  .gear { color: #fff; border-radius: 9px; }
  .gear:hover { background: #ffffff26; color: #fff; }

  #offNote { margin: 12px 12px 0; background: var(--card); border: 2px dashed var(--faint); color: var(--ink2); border-radius: 12px; }
  #offNote b { color: var(--ink); }
  #offNote button, .primary { background: var(--sun); color: #2a1a00; border: 0; box-shadow: inset 0 -3px 0 #c99a14, 0 2px 0 #0006; font-weight: 900; border-radius: 10px; }
  #offline { margin: 12px 12px 0; background: #5a2318; border: 2px solid var(--tomato); color: #ffe2d6; border-radius: 12px; box-shadow: var(--pop-sm); }
  #offline b { color: #ffb4a6; }

  /* ---- restock clocks: the game's orange restock boards, with its restock icons ---- */
  .summary { margin: 14px 10px 0; background: none; border: 0; border-radius: 0; overflow: visible; box-shadow: none; }
  .clocks { gap: 6px; }
  .clock { background: linear-gradient(#cf7426, #b45a18); border: 0; border-radius: 12px; box-shadow: var(--pop); padding: 7px 8px 12px; overflow: hidden; }
  body.has-ui .clock { background: none; border-style: solid; border-width: 10px 12px; border-image: var(--ui-ToastBoardBase9Slice) 26 30 26 30 fill / 10px 12px; padding: 0 0 8px; border-radius: 0; box-shadow: none; filter: drop-shadow(0 3px 0 #0006); }
  .clock + .clock { border-left: 0; }
  body.has-ui .clock + .clock { border-left: 12px solid; }
  .clock:hover { background: linear-gradient(#d67d2d, #bb611d); }
  body.has-ui .clock:hover { background: none; filter: drop-shadow(0 3px 0 #0006) brightness(1.08); }
  .clock .lbl { color: #ffe9c9; font-weight: 900; font-size: 11.5px; text-shadow: 0 1px 0 #0007; gap: 4px; }
  .clock .lbl img { width: 20px; height: 20px; }
  .clock .t { display: inline-block; font-family: var(--display); font-weight: 400; font-size: 19px; line-height: 1.1; margin-top: 3px; padding: 0 6px; border-radius: 7px;
    color: #fff; background: #0000003d; box-shadow: inset 0 2px 0 #0003; text-shadow: 0 1px 0 #0008; }
  .clock.soon .t { color: #2a1a00; background: var(--sun); text-shadow: none; }
  .clock .bar { left: 0; right: 0; bottom: 0; height: 4px; background: #0000004d; border-top: 0; border-radius: 3px; }
  .clock .bar i { background: var(--sun); border-radius: 3px; }
  .clock.soon .bar i { background: #fff; }
  .clock.restocked::before { color: #fff; text-shadow: 0 1px 0 #0008; }

  /* ---- weather: the game's weather station board, with its topper ---- */
  .weather.wx { margin-top: 12px; border-radius: 12px; border: 0; box-shadow: var(--pop); }
  body.has-ui .weather.wx { margin-top: 44px; overflow: visible; border-radius: 0; box-shadow: none; border-style: solid; border-width: 22px 9px 17px;
    border-image: var(--ui-WeatherStation9Slice) var(--ui-WeatherStation9Slice-slice) / 22px 9px 17px; filter: drop-shadow(0 3px 0 #0006); }
  body.has-ui .weather.wx::before { content: ""; position: absolute; left: 50%; top: -60px; width: 84px; height: 61px; transform: translateX(-50%); z-index: 2;
    background: var(--ui-WeatherStationTopper) center bottom / contain no-repeat; pointer-events: none; }
  body.has-ui .weather.wx .wscene { inset: 0; overflow: hidden; }
  body.has-ui .weather.wx .wbar { bottom: 0; }

  /* ---- tabs: the game's chunky coloured buttons; the open one gets the yellow ring ---- */
  .tabs { gap: 6px; padding: 12px 10px 2px; margin-top: 0; border-bottom: 0; }
  .tabs button { flex: 1; padding: 7px 4px 9px; border-radius: 12px; font-family: var(--display); font-weight: 400; font-size: 14px; letter-spacing: .02em; text-transform: none;
    color: #fff; background: var(--tb, #12883f); border: 0; box-shadow: inset 0 -4px 0 #0003, 0 3px 0 #0006; opacity: .9; text-shadow: 0 2px 0 #0005; }
  .tabs button:hover { opacity: 1; transform: translateY(-1px); color: #fff; box-shadow: inset 0 -4px 0 #0003, 0 4px 0 #0006; }
  .tabs button.active { opacity: 1; transform: translateY(1px); box-shadow: inset 0 -3px 0 #0003, 0 0 0 3px #f5e400, 0 2px 0 #0006; color: #fff; }
  .tabs button::after { display: none; }
  .tabs [data-tab=mine] { --tb: #d6403a; } .tabs [data-tab=pick] { --tb: #2a7fd4; }
  .tabs [data-tab=shop] { --tb: #12883f; } .tabs [data-tab=calc] { --tb: #8a49c8; }
  .tabs .n:empty { display: none; }
  .tabs .n { display: inline-grid; place-items: center; min-width: 18px; height: 18px; padding: 0 4px; margin-left: 4px; border-radius: 99px;
    background: #fff; color: #b8322d; font-family: Nunito, sans-serif; font-size: 11px; font-weight: 900; text-shadow: none; vertical-align: 1px; }

  /* ---- the content cabinet: the game's stitched leather panel ---- */
  main { margin: 10px 8px 0; background: #5a3b22; border-radius: 16px 16px 0 0; border: 0; box-shadow: 0 -2px 10px #0006; overflow: hidden; }
  body.has-ui main { background: none; border-radius: 0; border-style: solid; border-width: 22px 22px 0;
    border-image: var(--ui-InventoryModal) var(--ui-InventoryModal-slice) fill / 22px 22px 0; }
  .pane { padding: 4px 4px 22px; overflow-x: hidden; }
  body.has-ui .pane { inset: -8px -8px 0; padding: 8px 8px 22px; }
  .pane::-webkit-scrollbar { width: 8px; }
  .pane::-webkit-scrollbar-thumb { background: #c89a62; border: 2px solid #5a3b22; border-radius: 8px; }
  .label { display: inline-block; font-family: var(--display); font-weight: 400; font-size: 16px; color: #fff; letter-spacing: .02em; margin: 2px 0 8px 2px; padding: 0; background: none; text-shadow: var(--shadow-text); }
  .label.gold { color: var(--sun); background: none; }
  .label + .list, .label + .tiles { margin-bottom: 16px; }
  .empty { color: var(--ink2); } .empty b { font-family: var(--display); font-weight: 400; font-size: 20px; color: #fff; text-shadow: var(--shadow-text); }
  .empty .art { filter: drop-shadow(0 4px 0 #0006); }
  .more { color: var(--faint); font-weight: 900; font-size: 11.5px; text-transform: uppercase; letter-spacing: .04em; }

  /* rows: wood-framed boards (the game's storage frame) */
  .list { background: none; border: 0; border-radius: 0; overflow: visible; }
  .row { background: #3a2816; border: 0; border-radius: 12px; box-shadow: inset 0 0 0 3px #8a5a2e, inset 0 -4px 0 #0005, 0 2px 0 #0006; transition: transform .1s, box-shadow .1s, filter .15s; }
  body.has-ui .row { box-shadow: none; border-radius: 0; border-style: solid; border-width: 7px 8px 0; border-image: var(--ui-StorageModal) var(--ui-StorageModal-slice) fill / 7px 8px 0;
    filter: drop-shadow(0 3px 0 #0007); padding: 6px 10px 9px; position: relative; }
  body.has-ui .row::after { content: ""; position: absolute; left: -8px; right: -8px; bottom: -1px; height: 5px; border-radius: 0 0 5px 5px; background: linear-gradient(#a9682c, #7c4a1f); pointer-events: none; }
  .row + .row { border-top: 0; margin-top: 9px; }
  body.has-ui .row + .row { border-top: 7px solid; }
  .row:hover, .item:hover { background: #45301b; transform: translateY(-1px); }
  body.has-ui .row:hover, body.has-ui .item:hover { background: none; filter: drop-shadow(0 4px 0 #0007) brightness(1.08); }
  .row .nm { font-weight: 900; color: #fff; text-shadow: 0 1px 0 #0008; }
  .row .sub { color: var(--ink2); font-weight: 700; }
  .sub.seen { color: var(--faint); font-size: 11.5px; }
  .rar { color: var(--rc); font-weight: 900; }
  /* the game's rarity badge in front of a rarity name */
  body.has-ui .rar::before, body.has-ui .calc-top .sub::before { content: ""; display: inline-block; width: 12px; height: 12px; margin-right: 3px; vertical-align: -2px; background: var(--rb) center / contain no-repeat; }
  [data-r=Common] { --rb: var(--ui-RarityCommon); } [data-r=Uncommon] { --rb: var(--ui-RarityUncommon); } [data-r=Rare] { --rb: var(--ui-RarityRare); }
  [data-r=Legendary] { --rb: var(--ui-RarityLegendary); } [data-r=Mythical] { --rb: var(--ui-RarityMythic); } [data-r=Divine] { --rb: var(--ui-RarityDivine); } [data-r=Celestial] { --rb: var(--ui-RarityCelestial); }
  body.has-ui .calc-top .sub::before { display: none; }
  .rar:empty::before { display: none !important; }
  .pic { background: var(--tc); border: 0; border-radius: 10px; box-shadow: inset 0 -3px 0 #0004, inset 0 0 0 1px #ffffff1a; }
  .pic img { filter: drop-shadow(0 2px 0 #0005); }

  /* my alarms: an item in the shop turns gold */
  .alarm.in { background: linear-gradient(135deg, #ffe680, #ffc928); color: #2a1a00; }
  body.has-ui .alarm.in { background: none; border-image: none; border: 0; border-radius: 12px; box-shadow: inset 0 0 0 3px #fff6, inset 0 -4px 0 #c99a14, 0 3px 0 #0007;
    background: linear-gradient(135deg, #ffe680, #ffc928); filter: none; padding: 9px 12px; }
  body.has-ui .alarm.in::after { content: ""; position: absolute; inset: 0; left: 0; right: 0; height: auto; border-radius: 12px; }
  .alarm.in .nm, .alarm.in .state { color: #2a1a00; text-shadow: none; }
  .alarm.in .sub, .alarm.in .sub .rar { color: #5a4100 !important; }
  .alarm.in .state small { color: #6b4700; }
  .alarm.in .pic { background: #fff8; }
  .alarm .state { font-weight: 900; }
  .alarm .x { color: var(--faint); }
  .alarm.in .x { color: #6b4700; }
  .lvl, .alarm.in .lvl { border: 0; box-shadow: inset 0 -2px 0 #0003, 0 1px 0 #0006; font-weight: 900; color: #fff; background: #6b5a48; text-shadow: 0 1px 0 #0005; padding: 3px 8px; }
  .lvl:hover { background: #6b5a48; color: #fff; filter: brightness(1.1); }
  .lvl[data-level=alarm], .alarm.in .lvl[data-level=alarm] { background: var(--tomato); }
  .lvl[data-level=alert], .alarm.in .lvl[data-level=alert] { background: #e98a1f; }
  .lvl[data-level=ping], .alarm.in .lvl[data-level=ping] { background: var(--sky); }
  #lvlMenu { background: #4a3420; border: 3px solid #8a5a2e; box-shadow: var(--pop-lg); border-radius: 13px; }
  #lvlMenu button:hover { background: #5a4029; } #lvlMenu button.cur { background: #ffd23f33; } #lvlMenu small { color: var(--ink2); }

  /* the buy button: the game's yellow button with a coin */
  .buy { display: inline-flex; align-items: center; gap: 4px; flex: none; padding: 3px 9px 4px 6px; border-radius: 9px; font-weight: 900; font-size: 12px; color: #2a1a00;
    background: var(--sun); box-shadow: inset 0 -3px 0 #c99a14, 0 2px 0 #0006; transition: transform .15s var(--spring, ease), filter .15s; }
  .buy:hover { filter: brightness(1.07); transform: translateY(-1px); }
  .buy:active { transform: scale(.94); }
  .buy.busy { opacity: .7; pointer-events: none; }
  .buy.busy .coin { animation: coinSpin .6s linear infinite; }
  @keyframes coinSpin { to { transform: rotateY(360deg); } }
  .buy.done { background: #7be08a; box-shadow: inset 0 -3px 0 #3c9a4b, 0 2px 0 #0006; }
  .hit .buy { margin-left: 6px; }

  /* the purchase message at the bottom */
  #toast { position: absolute; left: 14px; right: 14px; bottom: 14px; z-index: 30; display: flex; align-items: center; gap: 10px; padding: 9px 14px; border-radius: 12px;
    background: linear-gradient(#cf7426, #b45a18); color: #fff; font-weight: 800; text-shadow: 0 1px 0 #0007; box-shadow: var(--pop-lg);
    transform: translateY(140%); opacity: 0; transition: transform .35s var(--spring, ease), opacity .25s; pointer-events: none; }
  body.has-ui #toast { background: none; border-style: solid; border-width: 10px 14px; border-image: var(--ui-ToastBoardBase9Slice) 26 30 26 30 fill / 10px 14px; border-radius: 0; padding: 2px 4px; box-shadow: none; filter: drop-shadow(0 4px 0 #0007); }
  #toast.show { transform: none; opacity: 1; }
  #toast img { width: 30px; height: 30px; object-fit: contain; }
  #toast.bad { background: linear-gradient(#d6503f, #b8322d); }
  body.has-ui #toast.bad { background: none; filter: drop-shadow(0 4px 0 #0007) hue-rotate(-25deg) saturate(1.2); }

  /* all items */
  .tools { background: transparent; }
  body.has-ui .tools { background: linear-gradient(#5b3b22 85%, #5b3b2200); }
  .search input, .calc-row .qty { background: #2c1d10; border: 2px solid #8a5a2e; border-radius: 12px; box-shadow: inset 0 2px 0 #0005; color: #fff; font-weight: 800; }
  .search input::placeholder { color: var(--faint); }
  .search input:focus { border-color: var(--sun); box-shadow: inset 0 2px 0 #0005, 0 0 0 2px #ffd23f44; }
  .filters { gap: 4px; }
  .filters button { font-weight: 900; color: var(--ink2); border: 0; border-radius: 99px; padding: 3px 10px; }
  .filters button:hover { color: #fff; background: #ffffff14; }
  .filters button.active { background: var(--leaf); color: #fff; box-shadow: inset 0 -2px 0 #0003; }
  .switch { width: 26px; height: 26px; border-radius: 6px; background: #2c1d10; border: 2px solid #c89a62; }
  .switch::after { display: none; }
  .on .switch, input:checked + .switch { background: var(--leaf) center / 80% no-repeat; border-color: #fff; }
  .on .switch::before, input:checked + .switch::before { content: "✓"; display: grid; place-items: center; height: 100%; color: #fff; font-weight: 900; font-size: 15px; }
  body.has-ui .switch { border: 0; border-radius: 0; background: var(--ui-CheckboxUnchecked) center / contain no-repeat; }
  body.has-ui .on .switch, body.has-ui input:checked + .switch { background: var(--ui-CheckboxChecked) center / contain no-repeat; }
  body.has-ui .on .switch::before, body.has-ui input:checked + .switch::before { content: none; }
  .item .stock { color: var(--green); font-weight: 900; }

  /* ---- Shop now: the game's shop, with real shelf planks ---- */
  .shopblock { margin: 0 0 16px; }
  .shophead { padding: 7px 12px; margin: 0 -2px 10px; background: linear-gradient(#0c8a3d, var(--leaf)); border-radius: 10px; box-shadow: inset 0 -3px 0 var(--leafdeep), 0 2px 0 #0006; border-bottom: 0; align-items: center; }
  .shophead .label { margin: 0; font-size: 16px; }
  .shophead .meta { color: #d7f0dd; font-weight: 900; margin: 0; }
  .shopblock.mine .shophead { background: linear-gradient(#ffe066, #ffc928); box-shadow: inset 0 -3px 0 #c99a14, 0 2px 0 #0006; }
  .shopblock.mine .shophead .label, .shophead .label.gold { color: #2a1a00; text-shadow: none; }
  .shopblock.mine .shophead .meta { color: #5c3d00; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); grid-auto-rows: auto; gap: 18px 10px; padding: 4px 4px 0; background: none; }
  .tile { all: unset; position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; padding-bottom: 2px; }
  /* the shelf the item sits on */
  .tile::before { content: ""; position: absolute; left: -7px; right: -7px; top: 68px; height: 30px; z-index: 0; pointer-events: none;
    background: linear-gradient(#a96a34, #7c4c22); border-radius: 3px; box-shadow: 0 3px 0 #0006; }
  body.has-ui .tile::before { background: var(--ui-ShopShelfPlank) center / 100% 100%; border-radius: 0; }
  .tile .box { position: relative; z-index: 1; width: 100%; max-width: 96px; height: 84px; border-radius: 12px; background: var(--tc); border: 0;
    box-shadow: inset 0 -4px 0 #0004, inset 0 0 0 1px #ffffff1c, 0 3px 0 #0006; display: grid; place-items: center; transform: none; transition: transform .18s var(--spring, ease); }
  .tile:nth-child(even) .box, .tile:nth-child(3n) .box { transform: none; }
  .tile:hover .box { transform: translateY(-4px); box-shadow: inset 0 -4px 0 #0004, inset 0 0 0 1px #ffffff1c, 0 7px 0 #0005; }
  .tile .box .pic { width: 48px; height: 48px; background: none; border: 0; box-shadow: none; margin-top: 4px; }
  .tile .price { position: absolute; top: 5px; left: 6px; display: flex; align-items: center; gap: 3px; padding: 0; border: 0; background: none; border-radius: 0;
    font-size: 11px; font-weight: 900; color: #fff; text-shadow: 0 1px 0 #000a, 0 0 2px #0008; transform: none; }
  .tile .q { position: absolute; top: auto; left: auto; bottom: 6px; right: 7px; padding: 0; border-radius: 0; background: none; color: #fff; font-size: 11px; font-weight: 900; text-shadow: 0 1px 0 #000a; }
  .tile .nm { position: relative; z-index: 1; margin-top: 7px; font-size: 12.5px; font-weight: 900; color: #fff; text-shadow: 0 1px 0 #000, 0 0 3px #000a; text-align: center; line-height: 1.15;
    max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; padding: 0 2px; min-height: 0; background: none; }
  .tile .buy { position: relative; z-index: 1; margin-top: 8px; }
  .coin { display: inline-block; width: 13px; height: 13px; border-radius: 50%; flex: none; background: radial-gradient(circle at 35% 30%, #fff3b0, #ffd23f 50%, #d89b00 80%); box-shadow: 0 0 0 1px #9a6a00; }
  body.has-ui .coin { border-radius: 0; box-shadow: none; background: var(--ui-Coin) center / contain no-repeat; }
  .tile.mine .box { background: linear-gradient(160deg, #fff27a, #ffd23f 55%, #f0b000); box-shadow: inset 0 -4px 0 #c99a14, 0 0 0 2px #fff8, 0 0 14px #ffd23f99, 0 3px 0 #0006; }
  .tile.mine .price, .tile.mine .q { color: #2a1a00; text-shadow: none; }
  .tile.mine .nm { color: #ffe680; background: none; padding: 0 2px; }

  /* ---- the alarm banner: the game's restock board, with its shop picture ---- */
  #alarm { margin: 12px 10px 0; padding: 0; border-radius: 14px; overflow: visible; background: linear-gradient(#cf7426, #b45a18); border: 0; box-shadow: var(--pop-lg); }
  body.has-ui #alarm { background: none; border-radius: 0; box-shadow: none; border-style: solid; border-width: 14px 16px; border-image: var(--ui-ToastBoardBase9Slice) 26 30 26 30 fill / 14px 16px; filter: drop-shadow(0 4px 0 #0007); }
  #alarm.show { animation: drop .35s cubic-bezier(.2,1.3,.4,1); }
  body.has-ui #alarm::before { content: ""; position: absolute; left: -10px; top: -26px; width: 64px; height: 58px; z-index: 2; background: var(--ab-pic) center / contain no-repeat; pointer-events: none; }
  .ab-head { margin: 0; padding: 2px 4px 6px 58px; background: none; box-shadow: none; color: #fff; }
  body:not(.has-ui) .ab-head { padding-left: 12px; }
  .ab-head b { font-family: var(--display); font-weight: 400; font-size: 18px; text-transform: none; letter-spacing: .02em; color: #fff; text-shadow: var(--shadow-text); }
  #alarm .auto { color: #ffe9c9; font-weight: 900; text-shadow: 0 1px 0 #0007; }
  #alarmList { padding: 0 4px; }
  .hit { background: #00000033; border-radius: 10px; padding: 5px 8px; margin-bottom: 5px; }
  .hit .pic { background: var(--tc); border: 0; box-shadow: inset 0 -3px 0 #0004; }
  .hit .nm { font-weight: 900; font-size: 15px; color: #fff; text-shadow: 0 1px 0 #0008; }
  .hit .sub { color: #ffe9c9; } .hit .sub .rar { color: #fff3dc !important; }
  .hit .q { color: var(--sun); font-family: var(--display); font-weight: 400; font-size: 20px; text-shadow: 0 2px 0 #0008; }
  #stop { margin: 4px 4px 2px; width: calc(100% - 8px); padding: 8px; border-radius: 11px; background: var(--tomato); color: #fff; border: 0; box-shadow: inset 0 -4px 0 #0003, 0 2px 0 #0006;
    font-family: var(--display); font-weight: 400; font-size: 16px; letter-spacing: .03em; text-transform: none; text-shadow: 0 2px 0 #0005; display: flex; align-items: center; justify-content: center; gap: 8px; }
  body.has-ui #stop::before { content: ""; width: 20px; height: 22px; background: var(--ui-CloseButton) center / contain no-repeat; }
  #stop:hover { filter: brightness(1.06); }
  #alarm[data-level=ping], #alarm[data-level=silent] { filter: drop-shadow(0 4px 0 #0007) hue-rotate(170deg) saturate(.7); }
  #alarm[data-level=ping] .ab-head, #alarm[data-level=silent] .ab-head { background: none; box-shadow: none; }

  /* ---- settings: a leather sheet ---- */
  #scrim { background: #0009; }
  #settings { background: #4a3420; border-top: 0; box-shadow: 0 -6px 20px #0009; padding-top: 0; border-radius: 18px 18px 0 0; }
  body.has-ui #settings { background: none; border-radius: 0; border-style: solid; border-width: 22px 22px 0; border-image: var(--ui-InventoryModal) var(--ui-InventoryModal-slice) fill / 22px 22px 0; padding: 0 0 16px; }
  #settings h2 { margin: 0 -16px 8px; padding: 10px 16px; background: linear-gradient(#0c8a3d, var(--leaf)); border-radius: 14px 14px 0 0; box-shadow: inset 0 -3px 0 var(--leafdeep); text-shadow: var(--shadow-text); font-family: var(--display); font-weight: 400; font-size: 20px; color: #fff; }
  body.has-ui #settings h2 { margin: -6px -6px 8px; border-radius: 10px; }
  #settings h2 button { padding: 3px 12px; border-radius: 10px; background: var(--sun); color: #2a1a00; border: 0; box-shadow: inset 0 -3px 0 #c99a14, 0 2px 0 #0006; font-weight: 900; text-shadow: none; font-family: Nunito, sans-serif; font-size: 13px; }
  .set { border-top: 2px solid #0003; }
  .set > span { color: var(--ink2); font-weight: 900; }
  .set input[type=range] { accent-color: var(--sun); }
  body.has-ui input[type=range] { -webkit-appearance: none; appearance: none; height: 10px; border-radius: 99px; background: #2c1d10; box-shadow: inset 0 2px 0 #0006; }
  body.has-ui input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border: 0; background: var(--ui-SliderThumb) center / contain no-repeat; cursor: pointer; }
  .seg { background: #2c1d10; border: 0; border-radius: 11px; padding: 3px; box-shadow: inset 0 2px 0 #0006; }
  .seg button { font-weight: 900; color: var(--ink2); border-radius: 8px; }
  .seg button.active { background: var(--leaf); color: #fff; box-shadow: inset 0 -2px 0 #0003; }
  .btn { background: var(--sky); color: #fff; border: 0; box-shadow: inset 0 -3px 0 #0003, 0 2px 0 #0006; border-radius: 10px; font-weight: 900; }
  .btn:hover { background: var(--sky); filter: brightness(1.08); }
  .note { border-top: 2px solid #0003; color: var(--faint); font-weight: 700; }

  /* ---- calculator ---- */
  .calc-result { background: #3a2816; border: 0; box-shadow: inset 0 0 0 3px #8a5a2e, var(--pop); border-radius: 14px; }
  body.has-ui .calc-result { box-shadow: none; border-radius: 0; border-style: solid; border-width: 9px 10px 0; border-image: var(--ui-StorageModal) var(--ui-StorageModal-slice) fill / 9px 10px 0; filter: drop-shadow(0 3px 0 #0007); }
  .calc-top .pic { background: var(--tc); border: 0; }
  .calc-top .nm { font-family: var(--display); font-weight: 400; font-size: 18px; color: #fff; text-shadow: var(--shadow-text); }
  .calc-top .sub { color: var(--ink2); }
  .calc-price b { font-family: var(--display); font-weight: 400; font-size: 30px; color: var(--sun); text-shadow: 0 2px 0 #0009; background: none; padding: 0; }
  .calc-price small { color: var(--ink2); }
  .calc-break { color: var(--ink2); }
  .calc-break .chip { background: #00000040; color: #fff; border: 0; }
  .calc-extra div { background: #00000033; border: 0; color: var(--ink2); }
  .calc-extra b { color: #fff; } .calc-extra b.good { color: var(--green); } .calc-extra b.bad { color: #ff8f7f; }
  .calc-note { color: var(--faint); }
  .calc-row .val { color: var(--ink2); } .calc-row .val b { color: #fff; }
  .calc-row input[type=range] { accent-color: var(--sun); }
  .presets button { border: 0; border-radius: 99px; color: #fff; font-weight: 900; background: #ffffff1a; box-shadow: inset 0 -2px 0 #0003; }
  .presets button:hover { background: var(--sun); color: #2a1a00; }
  .mutgrp .gl { color: var(--ink2); font-weight: 900; }
  .mut { background: #2c1d10; border: 0; color: var(--ink2); font-weight: 900; box-shadow: inset 0 -2px 0 #0005; }
  .mut:hover { background: #3d2a18; color: #fff; }
  .mut.on { background: var(--sun); color: #2a1a00; box-shadow: inset 0 -2px 0 #c99a14; transform: none; }
  .cropgrid { padding: 4px 6px 8px 2px; gap: 8px; }
  .cg { background: var(--tc); border: 0; box-shadow: inset 0 -3px 0 #0004, 0 2px 0 #0006; border-radius: 11px; }
  .cg:hover { background: var(--tc); filter: brightness(1.12); }
  .cg.on { box-shadow: inset 0 -3px 0 #0004, 0 0 0 3px #f5e400; background: var(--tc); }
  .cg .pic { background: none; border: 0; box-shadow: none; }
  .cg span { color: #fff; font-weight: 900; text-shadow: 0 1px 0 #0008; }
  .cg .dot { display: none; }

  /* ---- fixes on top of the shop look ---- */
  /* the gold row keeps its light sweep, not the wooden shelf edge other rows have */
  body.has-ui .alarm.in::after { left: 0; right: 0; top: 0; bottom: 0; height: auto; border-radius: 12px;
    background: linear-gradient(105deg, transparent 42%, #ffffff99 50%, transparent 58%) no-repeat; background-size: 300% 100%; animation: shine 3.4s ease-in-out infinite; }
  /* only the box of a gold tile is gold */
  .tile.mine { background: none !important; border: 0 !important; box-shadow: none !important; animation: none !important; }
  .shophead .meta { margin-left: auto; }
  /* the item box sits on the shelf, and its name is written on the plank */
  .tile::before { top: 72px; height: 38px; }
  .tile .nm { margin-top: 9px; }

  /* ---- restock clocks: kept as the calm journal cards (you preferred these) ---- */
  .clock, body.has-ui .clock { background: #28211a; border: 1.5px solid #4a3e2f; border-image: none; border-radius: 12px; padding: 7px 9px 12px; overflow: hidden;
    box-shadow: 0 2px 0 #00000059, 0 4px 12px #00000033; filter: none; }
  .clock + .clock, body.has-ui .clock + .clock { border-left: 1.5px solid #4a3e2f; }
  .clock:hover, body.has-ui .clock:hover { background: #31291f; filter: none; }
  .clock .lbl { color: #c3b398; font-weight: 800; font-size: 11.5px; text-shadow: none; gap: 5px; }
  .clock .lbl img { width: 16px; height: 16px; }
  .clock .t { font-family: var(--display); font-weight: 400; font-size: 21px; line-height: 1.1; margin-top: 3px; padding: 0; color: #f2e8d5; background: none; box-shadow: none; text-shadow: none; border-radius: 0; }
  .clock.soon .t { color: #e0674f; background: none; }
  .clock .bar { height: 5px; background: #2a231b; border-top: 1px solid #4a3e2f; border-radius: 0; }
  .clock .bar i { background: #2f6e45; border-radius: 0; }
  .clock.soon .bar i { background: #e0674f; }
  .clock.restocked::before { color: #7be08a; text-shadow: none; }
  [data-theme=light] .clock, [data-theme=light] body.has-ui .clock { background: #fffaf0; border-color: #b39f80; box-shadow: 0 2px 0 #b39f8066, 0 4px 10px #5a46300f; }
  [data-theme=light] .clock .lbl { color: #6b5640; }
  [data-theme=light] .clock .t { color: #2b1d0e; }
  [data-theme=light] .clock .bar { background: #ede1c4; border-top-color: #b39f80; }
  [data-theme=light] .clock .bar i { background: #3c8f58; }

  /* ---- daylight look (Settings > Look > Light): the same shop by day, in lighter wood ---- */
  :root[data-theme=light] { --card: #6b4a2b; --paper2: #5a3e24; --ink2: #fbe9cc; --faint: #e2c39a; }
  [data-theme=light] body.has-ui, html[data-theme=light] body.has-ui { background: linear-gradient(#ffffff1f, #ffffff0d), var(--ui-ShopShelfPlank) 0 0 / 160px 62px repeat, #8a5a2e; }
  [data-theme=light] main { background: #7a5232; }
  [data-theme=light] .row { background: #5a3e24; }

  /* ---------- the weather window ---------- */
  .weather.wx { display: block; position: relative; overflow: hidden; margin-top: 10px; padding: 0; min-height: 66px; border-radius: 14px;
    border: 1.5px solid var(--edge); box-shadow: var(--pop); color: #fff; font-weight: 800; isolation: isolate; transition: background .6s;
    background: linear-gradient(170deg, #5fb3e8, #a7dcf7); }
  .weather.wx[data-scene=rain]  { background: linear-gradient(170deg, #4f6f93, #2f4a68); }
  .weather.wx[data-scene=storm] { background: linear-gradient(170deg, #3b3f5e, #1f2236); }
  .weather.wx[data-scene=snow]  { background: linear-gradient(170deg, #7fa6cf, #b6d0ea); }
  .weather.wx[data-scene=dawn]  { background: linear-gradient(175deg, #8c7ad0 0%, #e99aa6 55%, #f8c88a 100%); }
  .weather.wx[data-scene=amber] { background: radial-gradient(120px 90px at 86% 30%, #ffb35c55, transparent 70%), linear-gradient(170deg, #34204a, #7a3c2c); }
  .wscene { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; }
  .wscene i { position: absolute; display: block; }
  .wbody { display: flex; align-items: center; gap: 10px; padding: 10px 12px 9px; }
  .wbadge { width: 40px; height: 40px; flex: none; display: grid; place-items: center; font-size: 21px; border-radius: 50%;
    background: #ffffff2e; border: 1.5px solid #ffffff66; backdrop-filter: blur(2px); box-shadow: 0 2px 6px #0002; }
  .wtxt { flex: 1; min-width: 0; text-shadow: 0 1px 2px #0005; }
  .wkicker { font-size: 10.5px; text-transform: uppercase; letter-spacing: .08em; opacity: .85; font-weight: 900; }
  .wname { font-family: var(--display); font-weight: 400; font-size: 19px; line-height: 1.1; letter-spacing: .01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .wsub { font-size: 12px; opacity: .92; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .wtime { text-align: right; flex: none; text-shadow: 0 1px 2px #0005; }
  .wtime b { display: block; font-family: var(--display); font-weight: 400; font-size: 21px; line-height: 1.05; }
  .wtime small { font-size: 11px; opacity: .85; }
  .wnext { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; padding: 0 12px 10px; }
  .wnl { font-size: 10.5px; text-transform: uppercase; letter-spacing: .08em; opacity: .8; font-weight: 900; text-shadow: 0 1px 2px #0005; }
  .wchip { font-size: 11.5px; font-weight: 800; padding: 1px 8px; border-radius: 99px; background: #00000026; border: 1px solid #ffffff45; white-space: nowrap; }
  .wbar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: #ffffff2a; }
  .wbar i { display: block; height: 100%; width: 0; background: #ffffffd9; border-radius: 0 3px 3px 0; transition: width 1s linear; }
  /* the game's weather animation, drawn on a canvas behind the card */
  .wscene canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .weather.wx b, .weather.wx .wtime b { color: #fff; }
  .wnext { flex-wrap: nowrap; overflow: hidden; }
  .wbadge img { width: 34px; height: 34px; object-fit: contain; filter: drop-shadow(0 2px 2px #0004); }
  .wchip img { width: 15px; height: 15px; object-fit: contain; vertical-align: -3px; }
  @media (prefers-reduced-motion: reduce) { .wscene i { animation: none !important; } }

  /* ---------- motion ---------- */
  :root { --spring: cubic-bezier(.3, 1.45, .5, 1); --ease-out: cubic-bezier(.2, .8, .2, 1); }
  /* switching tabs: the cards come in one after another */
  @keyframes cardIn { from { opacity: 0; transform: translateY(10px) scale(.98); } to { opacity: 1; transform: none; } }
  .pane.enter .row, .pane.enter .tile, .pane.enter .cg, .pane.enter .label, .pane.enter .calc-result { animation: cardIn .42s var(--ease-out) both; }
  .pane.enter .list > :nth-child(2), .pane.enter .tiles > :nth-child(2), .pane.enter .cropgrid > :nth-child(2) { animation-delay: .03s; }
  .pane.enter .list > :nth-child(3), .pane.enter .tiles > :nth-child(3), .pane.enter .cropgrid > :nth-child(3) { animation-delay: .06s; }
  .pane.enter .list > :nth-child(4), .pane.enter .tiles > :nth-child(4), .pane.enter .cropgrid > :nth-child(4) { animation-delay: .09s; }
  .pane.enter .list > :nth-child(5), .pane.enter .tiles > :nth-child(5), .pane.enter .cropgrid > :nth-child(5) { animation-delay: .12s; }
  .pane.enter .list > :nth-child(6), .pane.enter .tiles > :nth-child(6), .pane.enter .cropgrid > :nth-child(6) { animation-delay: .15s; }
  .pane.enter .list > :nth-child(7), .pane.enter .tiles > :nth-child(7), .pane.enter .cropgrid > :nth-child(7) { animation-delay: .18s; }
  .pane.enter .list > :nth-child(n+8), .pane.enter .tiles > :nth-child(n+8), .pane.enter .cropgrid > :nth-child(n+8) { animation-delay: .21s; }
  .pane.active { animation: none; }

  /* buttons and switches: springy, with a press */
  .tabs button, .play, .power, .btn, .primary, #stop, .lvl, .mut, .presets button, .seg button, .filters button, .gear { transition: transform .18s var(--spring), box-shadow .18s, background .18s, filter .18s, color .18s; }
  .tabs button:active, .play:active, .power:active, .btn:active, .primary:active, #stop:active, .lvl:active, .mut:active, .presets button:active, .gear:active { transform: scale(.95); }
  .tile:active .box { transform: scale(.95) !important; }
  .row:active { transform: scale(.99); }
  .switch::after { transition: transform .28s var(--spring), background .2s; }
  .gear svg { transition: transform .5s var(--spring); }
  .gear:hover svg { transform: rotate(60deg); }
  #settings { transition: transform .38s var(--spring); }

  /* a shop restocks: its clock pops and glows green for a moment */
  @keyframes restockPop { 0% { transform: scale(1); } 30% { transform: scale(1.07); box-shadow: 0 0 0 4px #3c8f5866, var(--pop); } 100% { transform: scale(1); } }
  @keyframes restockNum { 0% { transform: translateY(-8px); opacity: 0; } 100% { transform: none; opacity: 1; } }
  .clock.restocked { animation: restockPop .7s var(--spring); }
  .clock.restocked .t { animation: restockNum .45s var(--ease-out); }
  .clock.restocked::before { content: "Restocked!"; position: absolute; top: 6px; right: 8px; font-size: 10px; font-weight: 900; color: var(--leaf); animation: restockNum .4s var(--ease-out), fadeAway 2.6s ease-in forwards; }
  @keyframes fadeAway { 0%, 70% { opacity: 1; } 100% { opacity: 0; } }
  /* the last 30 seconds tick */
  @keyframes tickPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
  .clock.soon .t { display: inline-block; animation: tickPulse 1s ease-in-out infinite; transform-origin: left center; }

  /* your alarm items: a soft light sweeps across the gold now and then */
  .alarm.in, .tile.mine .box { position: relative; animation: none; }
  .alarm.in::after, .tile.mine .box::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background: linear-gradient(105deg, transparent 42%, #ffffff99 50%, transparent 58%) no-repeat; background-size: 300% 100%;
    animation: shine 3.4s ease-in-out infinite; }
  @keyframes shine { 0%, 55% { background-position: 120% 0; } 90%, 100% { background-position: -20% 0; } }
  .tile.mine .box .price, .tile.mine .box .q { z-index: 1; }

  /* opening the app: the header, clocks, weather and tabs come in one after another */
  @keyframes dropIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }
  body.intro .titlebar { animation: dropIn .45s var(--ease-out) both; }
  body.intro .clock { animation: cardIn .5s var(--spring) both; }
  body.intro .clock:nth-child(1) { animation-delay: .08s; } body.intro .clock:nth-child(2) { animation-delay: .14s; }
  body.intro .clock:nth-child(3) { animation-delay: .2s; } body.intro .clock:nth-child(4) { animation-delay: .26s; }
  body.intro .weather { animation: cardIn .55s var(--ease-out) .32s both; }
  body.intro .tabs button { animation: cardIn .45s var(--spring) both; }
  body.intro .tabs button:nth-child(1) { animation-delay: .38s; } body.intro .tabs button:nth-child(2) { animation-delay: .43s; }
  body.intro .tabs button:nth-child(3) { animation-delay: .48s; } body.intro .tabs button:nth-child(4) { animation-delay: .53s; }

  /* switching tabs: the new tab slides in from the side you're going to */
  @keyframes paneFromRight { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: none; } }
  @keyframes paneFromLeft { from { opacity: 0; transform: translateX(-22px); } to { opacity: 1; transform: none; } }
  .pane.enter.from-right { animation: paneFromRight .34s var(--ease-out); }
  .pane.enter.from-left { animation: paneFromLeft .34s var(--ease-out); }

  /* ticking an item, or an item arriving in your gold list: a little bounce */
  @keyframes bounceIn { 0% { transform: scale(.96); } 45% { transform: scale(1.025); } 100% { transform: scale(1); } }
  .bounce { animation: bounceIn .45s var(--spring); }
  .item.on .switch { animation: bounceIn .4s var(--spring); }

  /* level menu and settings open with a spring */
  @keyframes menuIn { from { opacity: 0; transform: translateY(-6px) scale(.96); } to { opacity: 1; transform: none; } }
  #lvlMenu.show { animation: menuIn .22s var(--spring); transform-origin: top right; }
  .set { transition: background .2s; }
  #settings.show .set { animation: cardIn .4s var(--ease-out) both; }
  #settings.show .set:nth-child(3) { animation-delay: .03s; } #settings.show .set:nth-child(4) { animation-delay: .06s; }
  #settings.show .set:nth-child(5) { animation-delay: .09s; } #settings.show .set:nth-child(6) { animation-delay: .12s; }
  #settings.show .set:nth-child(n+7) { animation-delay: .15s; }

  /* calculator: the price springs when it changes */
  @keyframes priceBump { 0% { transform: scale(.9); opacity: .4; } 60% { transform: scale(1.06); } 100% { transform: scale(1); opacity: 1; } }
  .calc-price b.bump { display: inline-block; animation: priceBump .38s var(--spring); }
  .cg, .mut { transition: transform .18s var(--spring), box-shadow .18s, background .18s; }
  .cg:active { transform: scale(.93); }

  /* the weather card: the icon floats, and a new weather fades in */
  @keyframes floaty { from { transform: translateY(-2px) rotate(-3deg); } to { transform: translateY(2px) rotate(3deg); } }
  .wbadge img { animation: floaty 2.6s ease-in-out infinite alternate; }
  @keyframes wxIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  .weather.wx-enter .wbody, .weather.wx-enter .wnext { animation: wxIn .6s var(--ease-out) both; }
  .weather.wx-enter .wnext { animation-delay: .1s; }
  .wchip { transition: background .2s, transform .2s var(--spring); }
  .wchip:hover { background: #00000040; transform: translateY(-1px); }

  /* the alarm banner: the bell swings */
  @keyframes bellSwing { 0%, 60%, 100% { transform: rotate(0); } 10% { transform: rotate(16deg); } 20% { transform: rotate(-13deg); } 30% { transform: rotate(9deg); } 40% { transform: rotate(-5deg); } 50% { transform: rotate(2deg); } }
  #alarm .ab-bell { display: inline-block; transform-origin: 50% 8%; animation: bellSwing 1.6s ease-in-out infinite; }
  #alarm[data-level=ping] .ab-bell, #alarm[data-level=silent] .ab-bell { animation: none; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  }

  /* ---- in the Chrome/Edge side panel: no window buttons to leave room for, no app-only settings ---- */
  body.ext .titlebar { padding-right: 12px; -webkit-app-region: no-drag; }
  body.ext .app-only { display: none; }
  /* the side panel is narrow: the status is just its dot (plus Retry when it isn't live) */
  body.ext .titlebar { gap: 6px; padding-left: 10px; }
  body.ext .titlebar h1 { font-size: 17px; }
  body.ext .status { font-size: 0; gap: 4px; margin-left: 0; }
  body.ext .status button { font-size: 11.5px; }
  /* ---- the public website: no game, no buying; a centred column on wide screens ---- */
  body.web .buy, body.web #play { display: none !important; }
  #side { display: none; }
  /* the website fills the browser: one column on phones and narrow windows ... */
  body.web #shell { width: 100% !important; max-width: 1500px; margin: 0 auto; box-shadow: none; }
  /* ... and on wider screens two: the clocks, weather and alarm board on the left; the tabs and the shop on the right */
  @media (min-width: 900px) {
    body.web #shell { display: grid; grid-template-columns: minmax(340px, 420px) minmax(0, 1fr); column-gap: 6px;
      grid-template-rows: auto auto auto auto auto auto minmax(0, 1fr);
      grid-template-areas: "top top" "notes tabs" "off main" "alarm main" "offline main" "summary main" "fill main"; }
    body.web .titlebar { grid-area: top; }
    body.web #enableNotes { grid-area: notes; align-self: start; }
    body.web #offNote { grid-area: off; }
    body.web #alarm { grid-area: alarm; }
    body.web #offline { grid-area: offline; }
    body.web .summary { grid-area: summary; }
    body.web .tabs { grid-area: tabs; align-self: start; }
    /* the left column's empty space: what weather is coming and the rarest recent finds */
    body.web #side { display: block; grid-area: fill; min-height: 0; overflow-y: auto; margin: 14px 0 10px 10px; padding: 4px 6px 10px 2px; }
    body.web #side::-webkit-scrollbar { width: 8px; }
    body.web #side::-webkit-scrollbar-thumb { background: #c89a62; border: 2px solid #3a2717; border-radius: 8px; }
    body.web #side .label { margin-top: 4px; }
    body.web #side .list { margin-bottom: 14px; }
    body.web .side-row { padding: 6px 10px 8px; gap: 10px; }
    body.web .side-row .pic { width: 34px; height: 34px; }
    body.web .side-ic { width: 34px; height: 34px; display: grid; place-items: center; flex: none; font-size: 20px; }
    body.web .side-ic img { width: 30px; height: 30px; object-fit: contain; }
    body.web .side-when { flex: none; font-weight: 900; color: var(--sun); font-size: 12.5px; text-shadow: 0 1px 0 #0008; }
    body.web .side-row.pickable { cursor: pointer; }
    body.web .side-row.on .nm { color: var(--sun); }
    body.web .side-bell { font-size: 11px; }
    body.web main { grid-area: main; min-height: 0; margin-bottom: 10px; }
    body.web #settings, body.web #scrim { left: auto; right: max(0px, calc((100vw - 1500px) / 2)); width: min(520px, 100vw); }
    body.web #toast { left: auto; right: 24px; width: 420px; }
  }
  /* the shop's shelves get roomier on big screens */
  @media (min-width: 1300px) { body.web .tiles { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); } }
  body.web #enableNotes { display: flex; }
  #enableNotes { display: none; align-items: center; gap: 10px; margin: 12px 10px 0; padding: 8px 12px; border-radius: 12px; background: #2a7fd4; color: #fff; font-weight: 800; box-shadow: 0 2px 0 #0006; }
  #enableNotes.hide { display: none !important; }
  #enableNotes button { margin-left: auto; padding: 4px 10px; border-radius: 9px; background: var(--sun); color: #2a1a00; font-weight: 900; box-shadow: inset 0 -3px 0 #c99a14; }
  body.ext #gameArea { display: none !important; }
  body.ext #shell { width: auto !important; box-shadow: none; }
  @media (max-width: 400px) { body.ext .clock { padding: 6px 6px 11px; } body.ext .clock .t { font-size: 18px; } body.ext .tabs button { font-size: 12.5px; } }
  body.ext #play { display: none; } /* the game is right here */
</style>
</head>
<body>
<div id="app">
<!-- the game, when you press Play: fills the left, the alarm panel stays on the right -->
<div id="gameArea"></div>
<div id="shell">
  <header class="titlebar">
    <img class="logo" src="__ICON__" alt="">
    <h1>Shop Alarm</h1>
    <span class="status" id="status"><span class="dot"></span>Connecting…</span>
    <button class="play" id="play" title="Reload the game (if it gets stuck)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>Game</button>
    <button class="power" id="power" title="Alarms are on. Click to turn them off"><span class="pk"></span><span class="pl">On</span></button>
    <button class="gear" id="openSettings" title="Settings">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
    </button>
  </header>

  <div id="enableNotes"><span>🔔 Browsers stay quiet until you click once. Turn on sound and pop-ups?</span><button id="enableNotesBtn">Turn on</button></div>
  <div id="offNote"><span>🔕</span><span><b>Alarms are off.</b> No sounds or pop-ups until you turn them back on.</span><button id="turnOn">Turn on</button></div>

  <!-- the alarm: a banner at the top while a ticked item is in the shop -->
  <div id="alarm">
    <div class="ab-head"><span class="ab-bell">🔔</span><b>In the shop now</b><span class="auto" id="autoStop"></span></div>
    <div id="alarmList"></div>
    <button id="stop">Stop alarm</button>
  </div>

  <div id="offline"><b>Not watching the shop.</b> It hasn't been able to see the shop for <span id="offlineFor">5 minutes</span>, so there won't be any alarms until it reconnects. The game may be updating; it keeps trying by itself.</div>

  <section class="summary">
    <div class="clocks" id="clocks"></div>
    <div class="weather" id="weather"><span class="wdot"></span><span>Checking the weather…</span></div>
  </section>

  <!-- website, wide screens: fills the left column under the weather -->
  <aside id="side"></aside>

  <nav class="tabs">
    <button data-tab="mine" class="active">My alarms<span class="n" id="watchCount">0</span></button>
    <button data-tab="pick">All items</button>
    <button data-tab="shop">Shop now</button>
    <button data-tab="calc">Calculator</button>
  </nav>

  <main>
    <div class="pane active" id="pane-mine"><div id="mineList"></div></div>
    <div class="pane" id="pane-pick">
      <div class="tools">
        <div class="search"><input type="search" id="search" placeholder="Search items" spellcheck="false"></div>
        <div class="filters" id="chips"></div>
      </div>
      <div id="pickList"></div>
    </div>
    <div class="pane" id="pane-shop"><div id="shopList"><div class="empty">Connecting to the game…</div></div></div>
    <div class="pane" id="pane-calc">
      <div id="calcResult"></div>
      <div class="calc-sec">
        <div class="label">Size</div>
        <div class="calc-row"><input type="range" id="calcSize" min="50" max="100" step="1" value="75"><span class="val num" id="calcSizeVal"></span></div>
        <div class="calc-row" style="margin-top:6px"><div class="presets"><button data-size="50">Smallest</button><button data-size="75">Average</button><button data-size="100">Max</button></div>
          <span style="margin-left:auto;font-size:12px;color:var(--dim)">How many</span><input class="qty num" id="calcQty" type="number" min="1" max="100000" value="1"></div>
      </div>
      <div class="calc-sec">
        <div class="label">Mutations</div>
        <div id="calcMuts"></div>
      </div>
      <div class="calc-sec">
        <div class="tools" style="position:static;margin:0 0 8px;padding:0;background:none"><div class="search"><input type="search" id="calcSearch" placeholder="Search crops" spellcheck="false"></div></div>
        <div class="cropgrid" id="calcGrid"></div>
      </div>
    </div>
  </main>
</div>
</div>


<div id="lvlMenu"></div>
<div id="scrim"></div>
<div id="settings">
  <h2>Settings <button id="closeSettings">Done</button></h2>
  <div class="set"><span>Look</span><div class="seg" id="themeOpts">
    <button data-theme-pick="light">☀️ Light</button><button data-theme-pick="dark">🌙 Dark</button><button data-theme-pick="auto">Auto</button>
  </div></div>
  <div class="set"><span>Sound</span><div class="seg" id="soundOpts">
    <button data-sound="chime">Chime</button><button data-sound="beep">Beep</button><button data-sound="siren">Siren</button>
  </div></div>
  <div class="set"><span>New alarms</span><div class="seg" id="defaultLevel"></div></div>
  <div class="set"><span>Volume</span><input type="range" id="volume" min="0" max="1" step="0.05"><span class="val num" id="volumeVal"></span></div>
  <div class="set"><span>Pop-ups</span><label class="toggle"><input type="checkbox" id="notify"><span class="switch"></span>Windows notification</label></div>
  <div class="set app-only"><span>On alarm</span><label class="toggle"><input type="checkbox" id="popup"><span class="switch"></span>Bring this window to the front</label></div>
  <div class="set app-only"><span>Closing</span><label class="toggle"><input type="checkbox" id="trayOpt"><span class="switch"></span>Keep watching from the tray</label></div>
  <div class="set app-only"><span>Startup</span><label class="toggle"><input type="checkbox" id="startup"><span class="switch"></span>Start with Windows</label></div>
  <div class="set"><span></span><button class="btn" id="test">Test the alarm</button></div>
  <div class="note">Each alarm has its own level. Silent just shows it. Ping plays one sound. Alert rings a few times. Alarm rings for as long as the item is in the shop, or until you stop it. Change an item's level with the button next to it in My alarms.</div>
</div>

</body>
</html>`;

function panelMain() {
// pick the theme before the page draws, so it doesn't flash light first
  (function () {
    let t = 'auto'; try { t = localStorage.getItem('mga-theme') || 'auto'; } catch {}
    const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  })();
// running as the Chrome/Edge extension's side panel (mg comes from mg-shim.js there) or in the desktop app
const IS_EXT = window.mg?.platform === 'extension';
if (IS_EXT) document.body.classList.add('ext');
// or as the public website (mg comes from mg-web.js there): no game and no buying, just the alarm and the shop
const IS_WEB = window.mg?.platform === 'web';
if (IS_WEB) document.body.classList.add('web', 'ext');

// opening animation: the header, clocks, weather and tabs come in one after another
document.body.classList.add('intro');
setTimeout(() => document.body.classList.remove('intro'), 1600);

// ---------- names ----------
const SHOP_NAMES = { seed: 'Seed Shop', egg: 'Egg Shop', tool: 'Tool Shop', decor: 'Decor Shop', rain: 'Rain Shop', snow: 'Snow Shop',
  thunder: 'Thunder Shop', dawn: 'Dawn Shop', amber: 'Amber Moon Shop', spooky: 'Spooky Shop', apology: 'Apology Shop' };
const shopName = s => SHOP_NAMES[s] || (s[0].toUpperCase() + s.slice(1) + ' Shop');
const TYPE_ICON = { Seed: '🌱', Egg: '🥚', Tool: '🧪', Decor: '🪴' };
const WEATHER = { Rain: 'Rain', Frost: 'Snow', Thunderstorm: 'Thunderstorm', Dawn: 'Dawn', AmberMoon: 'Amber Moon' };
const GROUPS = { Lunar: 'Dawn or Amber Moon', Hydro: 'Rain or Snow' };
const OPENS_WITH = { rain: 'Rain', snow: 'Snow', thunder: 'Thunderstorm', dawn: 'Dawn', amber: 'Amber Moon' };
const RANK = { Common: 0, Uncommon: 1, Rare: 2, Legendary: 3, Mythical: 4, Divine: 5, Celestial: 6 };
const MAIN_SHOPS = ['seed', 'egg', 'tool', 'decor'];
const CLOCK_LABELS = { seed: ['Seeds', 'Seed:Carrot'], egg: ['Eggs', 'Egg:CommonEgg'], tool: ['Tools', 'Tool:WateringCan'], decor: ['Decor', 'Decor:WoodBench'] };
const WEATHER_ICON = { Rain: '🌧️', Frost: '❄️', Thunderstorm: '⛈️', Dawn: '🌅', AmberMoon: '🌕', Lunar: '🌙', Hydro: '🌦️' };
const weatherIcon = f => WEATHER_ICON[f.weather] || WEATHER_ICON[f.group] || '🌤️';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);

let catalog = [], byKey = {}, watched = new Set(), shops = null, weather = null, clockOffset = 0, settings = {}, icons = {}, prices = {}, levels = {};
let seen = {}; // item key -> { at: when its last restock started, n: how many restocks the app has seen it in }
// "last in the shop 3h ago"
function seenText(key, short) {
  const s = seen[key];
  if (!s) return short ? '' : 'not seen yet';
  const m = Math.max(0, Math.round((now() - s.at) / 60000));
  const ago = m < 1 ? 'just now' : m < 60 ? `${m}m ago` : m < 48 * 60 ? `${Math.floor(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`;
  return `seen ${ago}${short ? '' : ` · ${s.n}×`}`;
}
// how hard an item's alert is, quietest first
const LEVELS = {
  silent: { icon: '🔕', name: 'Silent', desc: 'Just shows it, no sound' },
  ping:   { icon: '🔔', name: 'Ping', desc: 'One sound' },
  alert:  { icon: '📣', name: 'Alert', desc: 'Rings 3 times' },
  alarm:  { icon: '🚨', name: 'Alarm', desc: 'Rings until it leaves the shop' },
};
const LEVEL_ORDER = ['silent', 'ping', 'alert', 'alarm'];
const levelOf = key => levels[key] || settings.defaultLevel || 'alarm';
const strongest = list => list.reduce((m, h) => LEVEL_ORDER.indexOf(h.level) > LEVEL_ORDER.indexOf(m) ? h.level : m, 'silent');
let typeFilter = 'all';
const now = () => Date.now() + clockOffset;
const store = { get(k) { try { return localStorage.getItem('mga-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('mga-' + k, v); } catch {} } };
// an item's picture from the game, or a stand-in until the pictures have been taken
const pic = (key, type) => icons[key] ? `<img src="${icons[key]}" alt="">` : `<span class="emo">${TYPE_ICON[type] || '✨'}</span>`;

function fmtLeft(ms) {
  if (!(ms > 0)) return '';
  const s = Math.ceil(ms / 1000), m = Math.floor(s / 60);
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}
const weatherName = f => f.weather ? (WEATHER[f.weather] || f.weather) : (GROUPS[f.group] || f.group || 'Weather') + '?';

// ---------- tabs ----------
function showTab(name) {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('active', x.dataset.tab === name));
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + name));
  store.set('tab', name);
  // the opened tab's cards come in one after another (only on switching, not on every update)
  const pane = $('pane-' + name);
  const order = ['mine', 'pick', 'shop', 'calc'], dir = order.indexOf(name) >= order.indexOf(showTab.last ?? name) ? 'from-right' : 'from-left';
  showTab.last = name;
  if (pane) { pane.classList.remove('enter', 'from-right', 'from-left'); void pane.offsetWidth; pane.classList.add('enter', dir); clearTimeout(pane._enterT); pane._enterT = setTimeout(() => pane.classList.remove('enter'), 900); }
}
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
showTab(['mine', 'pick', 'shop', 'calc'].includes(store.get('tab')) ? store.get('tab') : 'mine');

// ---------- what's in stock ----------
function stockOf(key) {
  if (!shops) return 0;
  for (const s of Object.values(shops)) for (const it of s.items) if (it.key === key) return it.stock;
  return 0;
}
function shopOpens(shop) {
  if (!weather) return null;
  if (weather.now?.shop === shop) return { now: true };
  const f = weather.forecast.find(f => f.shop === shop);
  return f ? { at: f.startsAtMs } : null;
}

// ---------- restocks + weather ----------
const clockEnds = {}; // each shop's last restock deadline, to spot a restock happening
// the game's own restock pictures for each shop clock, and its toast pictures for the alarm board
const CLOCK_ART = { seed: 'SeedsRestocked', egg: 'EggsRestocked', tool: 'ToolsRestocked', decor: 'DecorRestocked' };
const TOAST_ART = { seed: 'ToastIllustrationSeeds', egg: 'ToastIllustrationEggs', tool: 'ToastIllustrationTools', snow: 'ToastIllustrationSnowShop',
  thunder: 'ToastIllustrationThunderShop', dawn: 'ToastIllustrationDawnShop', amber: 'ToastIllustrationAmberShop', spooky: 'ToastIllustrationSpookyShop' };
function renderSummary() {
  const restocked = MAIN_SHOPS.filter(k => clockEnds[k] && shops?.[k]?.deadlineMs && shops[k].deadlineMs !== clockEnds[k]);
  for (const k of MAIN_SHOPS) if (shops?.[k]?.deadlineMs) clockEnds[k] = shops[k].deadlineMs;
  requestAnimationFrame(() => restocked.forEach(k => document.querySelector(`[data-clock="${k}"]`)?.classList.add('restocked')));
  $('clocks').innerHTML = MAIN_SHOPS.map(k => {
    const s = shops?.[k], [label, iconKey] = CLOCK_LABELS[k];
    return `<div class="clock" data-clock="${k}" data-start="${s?.startedAtMs || 0}" data-end="${s?.deadlineMs || 0}">
      <div class="lbl">${icons[iconKey] ? `<img src="${icons[iconKey]}" alt="">` : ''}${label}</div><div class="t num">–:––</div><div class="bar"><i></i></div></div>`;
  }).join('');
  renderWeather();
}

// ---------- the weather window: the game's own weather icon and animation, and what's coming ----------
// The art comes from the game's files (icon-extractor.js): an icon per weather ("Weather:Rain" in icons) and,
// in wxart, a strip of frames per weather. Rain, Frost, Dawn and Amber Moon are tiles the game repeats across
// the screen; Thunderstorm is a lightning strike. They're drawn on a small canvas behind the card.
const SCENE = { Rain: 'rain', Frost: 'snow', Thunderstorm: 'storm', Dawn: 'dawn', AmberMoon: 'amber' };
let wxart = {}, lastWeatherKey = '';
const wxImg = {};
function wxImage(name) {
  const a = wxart[name]; if (!a?.src) return null;
  if (!wxImg[name] || wxImg[name].src !== a.src) { const im = new Image(); im.src = a.src; wxImg[name] = im; }
  return wxImg[name].complete && wxImg[name].naturalWidth ? wxImg[name] : null;
}
// the game's icon for a weather (or a forecast group like "Lunar"), or an emoji until the art is in
function wxIcon(f) {
  const key = f ? (f.weather ? `Weather:${f.weather}` : f.group === 'Lunar' ? 'Weather:Lunar' : null) : 'Weather:Sunny';
  return key && icons[key] ? `<img src="${icons[key]}" alt="">` : (f ? weatherIcon(f) : '☀️');
}
// Each weather is drawn as layers of the game's own animated tiles, scrolling like the game's weather pass:
// a far layer (smaller, fainter, slower) and a near one (bigger, brighter, faster) for depth. Frames play at
// their own pace while the pattern glides smoothly at full frame rate.
const WX_LAYERS = {
  Rain:         [{ tile: 'Rain', size: 76, alpha: .5, vx: -34, vy: 230, fps: 12, blend: 'screen' }, { tile: 'Rain', size: 118, alpha: .9, vx: -60, vy: 400, fps: 12, blend: 'screen' }],
  Thunderstorm: [{ tile: 'Rain', size: 76, alpha: .45, vx: -50, vy: 260, fps: 12, blend: 'screen' }, { tile: 'Rain', size: 124, alpha: .85, vx: -85, vy: 470, fps: 12, blend: 'screen' }],
  Frost:        [{ tile: 'Frost', size: 88, alpha: .6, vx: 10, vy: 16, fps: 8, blend: 'screen' }, { tile: 'Frost', size: 136, alpha: 1, vx: -14, vy: 34, fps: 8, blend: 'screen' }],
  Dawn:         [{ tile: 'Dawn', size: 160, alpha: .95, vx: 9, vy: -6, fps: 7, blend: 'lighter' }, { tile: 'Dawn', size: 104, alpha: .55, vx: -6, vy: -11, fps: 9, blend: 'lighter' }],
  AmberMoon:    [{ tile: 'AmberMoon', size: 160, alpha: 1, vx: -8, vy: -4, fps: 7, blend: 'lighter' }, { tile: 'AmberMoon', size: 106, alpha: .7, vx: 6, vy: -9, fps: 9, blend: 'lighter' }],
};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let wxName = null, wxStart = 0, wxStrike = null, wxNextStrike = 0;
function drawWeather(ts) {
  requestAnimationFrame(drawWeather);
  const card = $('weather'), cvs = card.querySelector('canvas');
  const name = weather?.now?.weather;
  if (!cvs || !name) return;
  if (name !== wxName) { wxName = name; wxStart = ts; wxStrike = null; wxNextStrike = ts + 1800; }
  const dpr = devicePixelRatio || 1, W = card.clientWidth, Hh = card.clientHeight;
  if (cvs.width !== Math.round(W * dpr) || cvs.height !== Math.round(Hh * dpr)) { cvs.width = Math.round(W * dpr); cvs.height = Math.round(Hh * dpr); }
  const c = cvs.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, Hh);
  const t = reduceMotion.matches ? 0 : (ts - wxStart) / 1000;
  const fade = reduceMotion.matches ? 1 : Math.min(1, (ts - wxStart) / 800); // eases in when the weather changes
  for (const L of WX_LAYERS[name] || []) {
    const img = wxImage(L.tile), a = wxart[L.tile]; if (!img || !a) continue;
    const f = Math.floor(t * L.fps) % a.frames, s = L.size;
    const ox = ((t * L.vx) % s + s) % s, oy = ((t * L.vy) % s + s) % s;
    c.globalAlpha = L.alpha * fade; c.globalCompositeOperation = L.blend;
    for (let y = oy - s; y < Hh; y += s) for (let x = ox - s; x < W; x += s) c.drawImage(img, f * a.fw, 0, a.fw, a.fh, x, y, s, s);
  }
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  // a thunderstorm: every few seconds the game's lightning strike, with a flash of light as it lands
  if (name === 'Thunderstorm' && !reduceMotion.matches) {
    const bolt = wxImage('Thunderstorm'), ba = wxart.Thunderstorm;
    if (bolt && ba) {
      if (!wxStrike && ts > wxNextStrike) { wxStrike = { x: W * 0.5 + Math.random() * (W * 0.5 - 110), start: ts }; wxNextStrike = ts + 3500 + Math.random() * 5000; }
      if (wxStrike) {
        const f = Math.floor((ts - wxStrike.start) / 75);
        if (f >= ba.frames) wxStrike = null;
        else {
          const flash = f === 3 ? .3 : f === 4 ? .14 : f === 5 ? .05 : 0;
          if (flash) { c.fillStyle = `rgba(255,250,225,${flash})`; c.fillRect(0, 0, W, Hh); }
          const h = Math.max(Hh * 2.4, 220), w = h * ba.fw / ba.fh;
          c.drawImage(bolt, f * ba.fw, 0, ba.fw, ba.fh, wxStrike.x, -4, w, h);
        }
      }
    }
  }
}
requestAnimationFrame(drawWeather);const sceneBits = () => '<canvas></canvas>';
function renderWeather() {
  const w = $('weather');
  const key = JSON.stringify(weather) + !!icons['Weather:Rain'];
  if (key === lastWeatherKey && w.firstChild) return; // keep the scene running smoothly between updates
  lastWeatherKey = key;
  if (!weather) { w.className = 'weather wx'; w.dataset.scene = 'clear'; w.innerHTML = `<div class="wscene">${sceneBits('clear')}</div><div class="wbody"><span class="wbadge">⛅</span><div class="wtxt"><div class="wname">Checking the sky…</div></div></div>`; return; }
  const n = weather.now, upcoming = weather.forecast.filter(f => f.startsAtMs > now()).slice(0, 3);
  const scene = n ? (SCENE[n.weather] || 'clear') : 'clear';
  let body;
  if (n) {
    body = `<span class="wbadge">${wxIcon(n)}</span>
      <div class="wtxt"><div class="wkicker">Weather now</div><div class="wname">${esc(weatherName(n))}</div>
        <div class="wsub">${n.shop ? `${esc(shopName(n.shop))} is open` : 'No shop for this one'}</div></div>
      ${n.endsAtMs ? `<div class="wtime"><b class="num" data-until="${n.endsAtMs}"></b><small>left</small></div>` : ''}`;
  } else {
    const f = upcoming[0];
    body = `<span class="wbadge">${wxIcon(null)}</span>
      <div class="wtxt"><div class="wkicker">Clear skies</div><div class="wname">${f ? `${esc(weatherName(f))} next` : 'Nothing coming'}</div>
        <div class="wsub">${f ? (OPENS_WITH[f.shop] ? `brings the ${esc(shopName(f.shop))}` : f.group && !f.weather ? 'which one is a surprise' : 'on its way') : 'No weather on the forecast'}</div></div>
      ${f ? `<div class="wtime"><b class="num" data-until="${f.startsAtMs}"></b><small>to go</small></div>` : ''}`;
  }
  const later = (n ? upcoming : upcoming.slice(1)).slice(0, 2);
  const changed = w.dataset.scene !== scene;
  w.className = 'weather wx' + (changed ? ' wx-enter' : '');
  w.dataset.scene = scene;
  w.innerHTML = `<div class="wscene">${sceneBits(scene)}</div>
    <div class="wbody">${body}</div>
    ${later.length ? `<div class="wnext"><span class="wnl">Then</span>${later.map(f => `<span class="wchip" title="${esc(weatherName(f))}">${wxIcon(f)} ${esc(f.weather ? weatherName(f) : f.group === 'Lunar' ? 'Lunar' : weatherName(f))} <span class="num" data-until="${f.startsAtMs}" data-prefix="in "></span></span>`).join('')}</div>` : ''}
    ${n?.endsAtMs && n.startsAtMs ? `<div class="wbar"><i data-wstart="${n.startsAtMs}" data-wend="${n.endsAtMs}"></i></div>` : ''}`;
}

// ---------- my alarms ----------
function alarmStatus(it) {
  const st = stockOf(it.key);
  if (st > 0) {
    const s = shops?.[it.shop];
    return { in: true, html: `In shop ×${st}<small>${s?.deadlineMs ? `<span class="num" data-until="${s.deadlineMs}" data-prefix="gone in "></span>` : ''}</small>` };
  }
  if (OPENS_WITH[it.shop]) {
    const o = shopOpens(it.shop);
    if (o?.now) return { html: `Not this time<small>next ${esc(OPENS_WITH[it.shop])}</small>` };
    if (o?.at) return { html: `<span class="num" data-until="${o.at}"></span><small>${esc(OPENS_WITH[it.shop])} starts</small>` };
    return { html: `Waiting<small>for ${esc(OPENS_WITH[it.shop])}</small>` };
  }
  const s = shops?.[it.shop];
  if (s?.deadlineMs) return { html: `<span class="num" data-until="${s.deadlineMs}"></span><small>next restock</small>` };
  return { html: 'Waiting' };
}
const alarmRow = (it, s) => `<div class="row alarm${s.in ? ' in' : ''}" data-r="${esc(it.rarity || 'Common')}">
  <div class="pic">${pic(it.key, it.type)}</div>
  <div class="info"><div class="nm">${esc(it.name)}</div><div class="sub"><span class="rar">${esc(it.rarity || '')}</span> · ${esc(shopName(it.shop))}</div>${s.in ? '' : `<div class="sub seen">${esc(seenText(it.key))}</div>`}</div>
  <button class="lvl" data-level="${levelOf(it.key)}" data-level-for="${esc(it.key)}" title="How loud this alarm is">${LEVELS[levelOf(it.key)].icon} ${LEVELS[levelOf(it.key)].name}<span class="chev">▼</span></button>
  <div class="state">${s.html}</div>${s.in ? buyBtn(it.key) : ''}
  <button class="x" title="Remove this alarm" data-unwatch="${esc(it.key)}">✕</button>
</div>`;
function renderMine() {
  $('watchCount').textContent = watched.size || '';
  const items = catalog.filter(it => watched.has(it.key));
  if (!items.length) {
    $('mineList').innerHTML = `<div class="empty">${icons['Seed:Starweaver'] ? `<img class="art" src="${icons['Seed:Starweaver']}" alt="">` : ''}<b>No alarms yet</b>Pick the items you want, and this rings when they're in the shop.<br><button class="primary" id="goPick">Choose items</button></div>`;
    $('goPick').onclick = () => showTab('pick');
    return;
  }
  const byRarity = (a, b) => (RANK[b.it.rarity] ?? -1) - (RANK[a.it.rarity] ?? -1);
  const rows = items.map(it => ({ it, s: alarmStatus(it) }));
  const inShop = rows.filter(r => r.s.in).sort(byRarity), waiting = rows.filter(r => !r.s.in).sort(byRarity);
  let html = '';
  if (inShop.length) html += `<div class="label gold">🔔 Notification Items · in the shop now</div><div class="list">${inShop.map(r => alarmRow(r.it, r.s)).join('')}</div>`;
  if (waiting.length) html += `<div class="label">Waiting</div><div class="list">${waiting.map(r => alarmRow(r.it, r.s)).join('')}</div>`;
  $('mineList').innerHTML = html;
  tick(); // fill in the countdowns straight away
}
$('mineList').addEventListener('click', async e => {
  const lv = e.target.closest('[data-level-for]');
  if (lv) { openLevelMenu(lv); return; }
  const key = e.target.closest('[data-unwatch]')?.dataset.unwatch;
  if (key) { watched = new Set(await mg.watch(key, false)); renderAll(); }
});

// ---------- the level menu ----------
let menuFor = null;
function openLevelMenu(btn) {
  menuFor = btn.dataset.levelFor;
  const cur = levelOf(menuFor);
  $('lvlMenu').innerHTML = LEVEL_ORDER.map(id => `<button data-pick="${id}"${id === cur ? ' class="cur"' : ''}>
    <span class="li">${LEVELS[id].icon}</span><span><b>${LEVELS[id].name}</b><small>${LEVELS[id].desc}</small></span></button>`).join('');
  const r = btn.getBoundingClientRect(), m = $('lvlMenu');
  m.classList.add('show');
  const h = m.offsetHeight, w = m.offsetWidth;
  m.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px';
  m.style.top = (r.bottom + 6 + h < innerHeight ? r.bottom + 6 : r.top - h - 6) + 'px';
}
function closeLevelMenu() { $('lvlMenu').classList.remove('show'); menuFor = null; }
$('lvlMenu').addEventListener('click', async e => {
  const id = e.target.closest('[data-pick]')?.dataset.pick;
  if (!id || !menuFor) return;
  levels = await mg.setLevel(menuFor, id);
  closeLevelMenu();
  renderMine();
  previewLevel(id);
});
document.addEventListener('mousedown', e => { if (menuFor && !e.target.closest('#lvlMenu, [data-level-for]')) closeLevelMenu(); });
document.querySelector('main').addEventListener('scroll', closeLevelMenu, true);

// ---------- all items ----------
const FILTERS = [['all', 'All'], ['Seed', 'Seeds'], ['Egg', 'Eggs'], ['Tool', 'Tools'], ['Decor', 'Decor'], ['on', 'Ticked']];
$('chips').innerHTML = FILTERS.map(([k, l]) => `<button data-f="${k}"${k === 'all' ? ' class="active"' : ''}>${l}</button>`).join('');
$('chips').onclick = e => {
  const b = e.target.closest('[data-f]'); if (!b) return;
  typeFilter = b.dataset.f;
  $('chips').querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
  renderPick();
};
function renderPick() {
  const q = $('search').value.trim().toLowerCase();
  const groups = {};
  for (const it of catalog) {
    if (q && !it.name.toLowerCase().includes(q)) continue;
    if (typeFilter === 'on' ? !watched.has(it.key) : typeFilter !== 'all' && it.type !== typeFilter) continue;
    (groups[it.shop] ||= []).push(it);
  }
  let html = '';
  for (const [shop, items] of Object.entries(groups)) {
    let meta = '';
    if (OPENS_WITH[shop]) {
      const o = shopOpens(shop);
      meta = o?.now ? `<span class="open">open now</span>` : o?.at ? `opens in <span class="num" data-until="${o.at}"></span>` : `opens with ${OPENS_WITH[shop]}`;
    } else if (shops?.[shop]?.deadlineMs) meta = `restock <span class="num" data-until="${shops[shop].deadlineMs}"></span>`;
    html += `<div class="shopblock"><div class="shophead"><div class="label">${esc(shopName(shop))}</div><span class="meta">${meta}</span></div><div class="list">`;
    for (const it of items) {
      const on = watched.has(it.key), st = stockOf(it.key);
      html += `<button class="row item${on ? ' on' : ''}" data-key="${esc(it.key)}" data-r="${esc(it.rarity || 'Common')}" aria-pressed="${on}">
        <span class="pic">${pic(it.key, it.type)}</span>
        <span class="nm">${esc(it.name)}<span class="rar">${esc(it.rarity || '')}${seen[it.key] && !(st > 0) ? `<span class="seen"> · ${esc(seenText(it.key, true))}</span>` : ''}</span></span>
        ${st > 0 ? `<span class="stock num">×${st}</span>` : ''}<span class="switch"></span></button>`;
    }
    html += `</div></div>`;
  }
  $('pickList').innerHTML = html || `<div class="empty">${typeFilter === 'on' ? 'Nothing ticked yet.' : 'No items match.'}</div>`;
  tick();
}
$('pickList').addEventListener('click', async e => {
  const b = e.target.closest('[data-key]'); if (!b) return;
  const on = !watched.has(b.dataset.key);
  b.classList.toggle('on', on);
  b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce');
  watched = new Set(await mg.watch(b.dataset.key, on));
  renderMine();
  renderShop();
  if (typeFilter === 'on') renderPick();
});
$('search').oninput = renderPick;

// ---------- shop now ----------
function renderShop() {
  if (!shops) return;
  let html = '';
  // weather and event shops (rare, only open a while) first, then Seed, Egg, Tool, Decor
  const place = n => MAIN_SHOPS.includes(n) ? 100 + MAIN_SHOPS.indexOf(n) : 0;
  const order = Object.entries(shops).sort(([a], [b]) => place(a) - place(b));
  // cheapest first (by the game's coin price; rarity when a price isn't known)
  const cost = i => prices[i.key] ?? (RANK[i.rarity] ?? 0) * 1e9;
  // a shop box like the game's: coin price top left, how many bottom right, the name on the shelf below
  const short = n => n >= 1e9 ? +(n / 1e9).toFixed(1) + 'B' : n >= 1e6 ? +(n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'K' : n;
  const tile = i => `<div class="tile${watched.has(i.key) ? ' mine' : ''}" data-r="${esc(i.rarity || 'Common')}" data-tkey="${esc(i.key)}" title="${esc(i.name)} · ${esc(i.rarity || '')} · click to ${watched.has(i.key) ? 'remove the alarm' : 'set an alarm'}">
        <div class="box">${typeof prices[i.key] === 'number' ? `<span class="price num"><i class="coin"></i>${short(prices[i.key])}</span>` : ''}<div class="pic">${pic(i.key, i.type)}</div><span class="q num">×${i.stock}</span></div>
        <div class="nm">${esc(i.name.replace(/ (Seed|Spore|Pod|Cutting|Kernel|Bean|Pit)$/, ''))}</div>${buyBtn(i.key)}</div>`;
  // the items you have alarms for that are in the shop right now, in gold at the very top
  const mine = order.flatMap(([, s]) => s.items.filter(i => i.stock > 0 && watched.has(i.key))).sort((a, b) => cost(a) - cost(b));
  if (mine.length) html += `<div class="shopblock mine"><div class="shophead"><div class="label gold">🔔 Notification Items</div><span class="meta">${mine.length} in the shop now</span></div><div class="tiles">${mine.map(tile).join('')}</div></div>`;
  for (const [name, s] of order) {
    if (!s.items.length) continue;
    // your alarm items first (in gold), then cheapest to most expensive
    const inStock = s.items.filter(i => i.stock > 0).sort((a, b) => watched.has(b.key) - watched.has(a.key) || cost(a) - cost(b));
    const out = s.items.length - inStock.length;
    html += `<div class="shopblock"><div class="shophead"><div class="label">${esc(shopName(name))}</div><span class="meta num" data-until="${s.deadlineMs || 0}" data-prefix="restock "></span></div>`;
    html += inStock.length ? `<div class="tiles">` + inStock.map(tile).join('') + `</div>`
      : '<div class="more">Sold out</div>';
    if (inStock.length && out) html += `<div class="more">${out} more sold out</div>`;
    html += `</div>`;
  }
  $('shopList').innerHTML = html || '<div class="empty">No shops open right now.</div>';
}
// click a tile in Shop now to set (or remove) an alarm for it
$('shopList').addEventListener('click', async e => {
  const key = e.target.closest('[data-tkey]')?.dataset.tkey; if (!key) return;
  watched = new Set(await mg.watch(key, !watched.has(key)));
  renderMine(); renderPick(); renderShop();
});


// ---------- crop calculator: what a crop sells for ----------
// Worked out the way the game does it (from its own code):
//   price = base sell price × size multiplier × mutation multiplier
//   size multiplier = 1 + (max size − 1) × (size − 50) / 50, size runs 50..100
//   mutation multiplier = colour (Gold ×25, Rainbow ×50) × (1 + weather + moon − how many of those two)
let crops = {};
const CALC_MUTS = [
  ['Colour', [['Gold', 25], ['Rainbow', 50]]],
  ['Weather', [['Wet', 2], ['Chilled', 2], ['Thunderstruck', 5], ['Frozen', 6], ['Thundercharged', 7]]],
  ['Moon', [['Dawnlit', 4], ['Amberlit', 6], ['Dawnbound', 7], ['Amberbound', 10]]],
];
const MUT_EMOJI = { Gold: '🟡', Rainbow: '🌈', Wet: '💧', Chilled: '❄️', Frozen: '🧊', Thunderstruck: '⚡', Thundercharged: '🌩️', Dawnlit: '🌅', Amberlit: '🌕', Dawnbound: '🌄', Amberbound: '🟠' };
const calc = { crop: store.get('calcCrop') || 'Seed:Carrot', muts: (() => { try { return JSON.parse(store.get('calcMuts')) || {}; } catch { return {}; } })() };
function fmtCoins(n) {
  const a = Math.abs(n), s = n < 0 ? '−' : '';
  for (const [v, u] of [[1e15, 'Q'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if (a >= v) return s + (a / v).toFixed(a / v < 10 ? 2 : a / v < 100 ? 1 : 0).replace(/\.(\d*?)0+$/, '.$1').replace(/\.$/, '') + u;
  return s + Math.round(a).toLocaleString();
}
const calcSize = () => Math.min(100, Math.max(50, +$('calcSize').value || 75));
const calcQty = () => Math.max(1, Math.floor(+$('calcQty').value || 1));
function calcMutMult() {
  const colour = calc.muts.Colour ? CALC_MUTS[0][1].find(m => m[0] === calc.muts.Colour)[1] : 1;
  const others = ['Weather', 'Moon'].map(g => calc.muts[g] && CALC_MUTS.find(x => x[0] === g)[1].find(m => m[0] === calc.muts[g])[1]).filter(Boolean);
  return colour * (1 + others.reduce((s, m) => s + m, 0) - others.length);
}
function renderCalcGrid() {
  const q = $('calcSearch').value.trim().toLowerCase();
  const list = Object.entries(crops).map(([key, c]) => ({ key, c, name: c.name || key.split(':')[1], rarity: byKey[key]?.rarity || RARITY_OF(key) }))
    .filter(x => !q || x.name.toLowerCase().includes(q))
    .sort((a, b) => (RANK[a.rarity] ?? 9) - (RANK[b.rarity] ?? 9) || a.c.sell - b.c.sell);
  $('calcGrid').innerHTML = list.map(x => `<button class="cg${x.key === calc.crop ? ' on' : ''}" data-crop="${esc(x.key)}" data-r="${esc(x.rarity || 'Common')}" title="${esc(x.name)}${x.rarity ? ' · ' + esc(x.rarity) : ''}">
    <div class="pic">${pic(x.key, 'Seed')}</div><span><i class="dot"></i>${esc(x.name)}</span></button>`).join('') || '<div class="more">No crops match.</div>';
}
const RARITY_OF = key => byKey[key]?.rarity || null;
function renderCalcMuts() {
  $('calcMuts').innerHTML = CALC_MUTS.map(([g, opts]) => `<div class="mutgrp"><span class="gl">${g}</span><div class="opts">${opts.map(([m, x]) =>
    `<button class="mut${calc.muts[g] === m ? ' on' : ''}" data-g="${g}" data-m="${m}">${MUT_EMOJI[m] || ''} ${m} ×${x}</button>`).join('')}</div></div>`).join('');
}
function renderCalc() {
  const c = crops[calc.crop];
  const size = calcSize(), qty = calcQty();
  $('calcSizeVal').innerHTML = `size <b>${size}</b>${c ? ` · ×${(1 + (c.maxScale - 1) * (size - 50) / 50).toFixed(2)}` : ''}`;
  if (!c) { $('calcResult').innerHTML = `<div class="empty" style="padding:24px 10px"><b>${Object.keys(crops).length ? 'Pick a crop below' : "Reading the game's crops…"}</b>${Object.keys(crops).length ? '' : 'This takes a few seconds once the game has loaded.'}</div>`; return; }
  const sizeMult = 1 + (c.maxScale - 1) * (size - 50) / 50, mm = calcMutMult();
  const each = Math.round(c.sell * sizeMult * mm), total = each * qty;
  const seed = prices[calc.crop], rarity = RARITY_OF(calc.crop);
  const muts = ['Colour', 'Weather', 'Moon'].map(g => calc.muts[g]).filter(Boolean);
  const multi = c.harvest === 'Multiple';
  const perPlant = multi ? c.slots : c.slotMin ? `${c.slotMin}–${c.slotMax}` : 1;
  let extra = '';
  if (typeof seed === 'number') {
    const profit = multi ? null : each * (c.slotMin ? (c.slotMin + c.slotMax) / 2 : 1) - seed;
    extra = `<div class="calc-extra">
      <div>Seed costs<b class="num">${fmtCoins(seed)}</b></div>
      ${multi ? `<div>One full harvest (${c.slots} fruit)<b class="num good">${fmtCoins(each * c.slots)}</b></div>`
        : `<div>Profit per seed${c.slotMin ? ' (avg crops)' : ''}<b class="num ${profit >= 0 ? 'good' : 'bad'}">${fmtCoins(profit)}</b></div>`}
    </div>`;
  }
  $('calcResult').innerHTML = `<div class="calc-result" data-r="${esc(rarity || 'Common')}">
    <div class="calc-top"><div class="pic">${pic(calc.crop, 'Seed')}</div>
      <div class="info"><div class="nm">${muts.length ? esc(muts.join(' ')) + ' ' : ''}${esc(c.name)}</div>
        <div class="sub">${esc(rarity || '')}${rarity ? ' · ' : ''}${multi ? `keeps fruiting · ${perPlant} per plant` : c.slotMin ? `${perPlant} crops per seed` : 'one crop per seed'} · max size ×${c.maxScale}</div></div>
      <div class="calc-price"><b class="num">${fmtCoins(total)}</b><small>${qty > 1 ? `${qty} × ${fmtCoins(each)}` : 'sells for'}</small></div></div>
    <div class="calc-break"><span class="chip num">${fmtCoins(c.sell)}</span><span>base</span><span class="op">×</span><span class="chip num">${sizeMult.toFixed(2)}</span><span>size ${size}</span><span class="op">×</span><span class="chip num">${fmtCoins(mm)}</span><span>mutations</span>${qty > 1 ? `<span class="op">×</span><span class="chip num">${qty}</span>` : ''}</div>
    ${extra}
  </div>
  <div class="calc-note">Weather and moon mutations add together (Frozen + Amberlit is 1 + 6 + 6 − 2 = ×11), then Gold or Rainbow multiplies that. Size runs from 50 to 100; Crop Size Boost pets push crops towards 100.</div>`;
  // the price springs when it changes
  if (renderCalc.lastTotal !== undefined && renderCalc.lastTotal !== total) $('calcResult').querySelector('.calc-price b')?.classList.add('bump');
  renderCalc.lastTotal = total;
}
$('calcGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-crop]'); if (!b) return;
  calc.crop = b.dataset.crop; store.set('calcCrop', calc.crop);
  $('calcGrid').querySelectorAll('.cg').forEach(x => x.classList.toggle('on', x === b));
  renderCalc();
});
$('calcMuts').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  calc.muts[b.dataset.g] = calc.muts[b.dataset.g] === b.dataset.m ? undefined : b.dataset.m; // tap again to take it off
  store.set('calcMuts', JSON.stringify(calc.muts));
  renderCalcMuts(); renderCalc();
});
$('calcSize').value = store.get('calcSize') || 75;
$('calcSize').oninput = () => { store.set('calcSize', $('calcSize').value); renderCalc(); };
document.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { $('calcSize').value = b.dataset.size; $('calcSize').oninput(); });
$('calcQty').oninput = renderCalc;
$('calcSearch').oninput = renderCalcGrid;
renderCalcMuts();
function renderCalcAll() { renderCalcGrid(); renderCalc(); }

// ---------- the website's side column (wide screens): what weather is coming, and the rarest recent finds ----------
function renderSide() {
  const el = $('side'); if (!el || !IS_WEB) return;
  const t = now();
  const coming = (weather?.forecast || []).filter(f => f.startsAtMs > t).slice(0, 6);
  const recent = Object.entries(seen).map(([key, s]) => ({ key, s, it: byKey[key] }))
    .filter(x => x.it && t - x.s.at < 86400000)
    .sort((a, b) => (RANK[b.it.rarity] ?? -1) - (RANK[a.it.rarity] ?? -1) || b.s.at - a.s.at).slice(0, 14);
  const ago = key => seenText(key, true).replace(/^seen /, '');
  el.innerHTML = `<div class="label">Coming up</div><div class="list">${coming.map(f => `<div class="row side-row">
      <span class="side-ic">${wxIcon(f)}</span>
      <div class="info"><div class="nm">${esc(weatherName(f))}</div><div class="sub">${f.shop ? `opens the ${esc(shopName(f.shop))}` : f.group && !f.weather ? 'which one is a surprise' : 'no shop'}</div></div>
      <span class="side-when num" data-until="${f.startsAtMs}" data-prefix="in "></span></div>`).join('') || '<div class="more">Nothing on the forecast</div>'}</div>
    <div class="label">Rarest in the last day</div><div class="list">${recent.map(x => `<div class="row side-row pickable${watched.has(x.key) ? ' on' : ''}" data-side-key="${esc(x.key)}" data-r="${esc(x.it.rarity || 'Common')}" title="${watched.has(x.key) ? 'Alarm is on. Click to remove it' : 'Click to set an alarm for this'}">
      <span class="pic">${pic(x.key, x.it.type)}</span>
      <div class="info"><div class="nm">${esc(x.it.name)}${watched.has(x.key) ? ' <span class="side-bell">🔔</span>' : ''}</div><div class="sub"><span class="rar">${esc(x.it.rarity || '')}</span> · ${esc(shopName(x.it.shop))}</div></div>
      <span class="side-when">${esc(ago(x.key))}</span></div>`).join('') || '<div class="more">Nothing seen yet today</div>'}</div>`;
}
if (IS_WEB) setInterval(renderSide, 60000); // keep "how long ago" fresh
$('side')?.addEventListener('click', async e => {
  const r = e.target.closest('[data-side-key]'); if (!r) return;
  const key = r.dataset.sideKey;
  watched = new Set(await mg.watch(key, !watched.has(key)));
  renderAll();
});

function renderAll() { renderSummary(); renderSide(); renderMine(); renderPick(); renderShop(); renderCalcAll(); if (ringing.length) renderAlarm(); tick(); }

// ---------- the clock ----------
function tick() {
  const t = now();
  document.querySelectorAll('[data-until]').forEach(el => {
    const left = fmtLeft(Number(el.dataset.until) - t);
    el.textContent = left ? (el.dataset.prefix || '') + left : (Number(el.dataset.until) ? 'now' : '');
  });
  document.querySelectorAll('[data-clock]').forEach(el => {
    const start = Number(el.dataset.start), end = Number(el.dataset.end);
    el.querySelector('.t').textContent = end ? (fmtLeft(end - t) || '0:00') : '–:––';
    el.querySelector('.bar i').style.width = end > start ? Math.min(100, (t - start) / (end - start) * 100) + '%' : '0';
    el.classList.toggle('soon', end > 0 && end - t < 30000);
  });
  // how much of the weather has gone by
  document.querySelectorAll('[data-wstart]').forEach(el => {
    const s = Number(el.dataset.wstart), e = Number(el.dataset.wend);
    el.style.width = e > s ? Math.max(0, Math.min(100, (t - s) / (e - s) * 100)) + '%' : '0';
  });
}
setInterval(tick, 1000);

// ---------- sounds ----------
let audio = null;
function tone(t, f, dur, type, vol, slideTo) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slideTo) o.frequency.linearRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audio.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
const SOUNDS = {
  chime: { every: 1600, play(t, v) { [1047, 1319, 1568, 2093].forEach((f, i) => { tone(t + i * 0.12, f, 0.9, 'sine', v * 0.45); tone(t + i * 0.12, f * 2, 0.4, 'sine', v * 0.08); }); } },
  beep: { every: 1100, play(t, v) { [880, 1175, 880, 1175].forEach((f, i) => tone(t + i * 0.15, f, 0.13, 'square', v * 0.22)); } },
  siren: { every: 1000, play(t, v) { tone(t, 620, 0.5, 'triangle', v * 0.5, 1240); tone(t + 0.5, 1240, 0.5, 'triangle', v * 0.5, 620); } },
};
function startSound() {
  audio ||= new AudioContext();
  const snd = SOUNDS[settings.sound] || SOUNDS.chime;
  let stopped = false;
  const play = () => { if (!stopped) snd.play(audio.currentTime + 0.02, settings.volume ?? 0.7); };
  play();
  const iv = setInterval(play, snd.every);
  return () => { stopped = true; clearInterval(iv); };
}
// play the alarm sound n times, then stop by itself; returns a way to cut it short
function playTimes(n) {
  audio ||= new AudioContext();
  const snd = SOUNDS[settings.sound] || SOUNDS.chime;
  const timers = [];
  for (let i = 0; i < n; i++) timers.push(setTimeout(() => snd.play(audio.currentTime + 0.02, settings.volume ?? 0.7), i * snd.every));
  return () => timers.forEach(clearTimeout);
}
// what a level sounds like, for a moment, when it's picked
let levelPreview = null;
function previewLevel(id) {
  if (levelPreview) levelPreview();
  if (id === 'ping') levelPreview = playTimes(1);
  else if (id === 'alert') levelPreview = playTimes(3);
  else if (id === 'alarm') { const stop = startSound(); const t = setTimeout(stop, 2500); levelPreview = () => { clearTimeout(t); stop(); }; }
  else levelPreview = null;
}
function warnSound() {
  audio ||= new AudioContext();
  const t = audio.currentTime, v = settings.volume ?? 0.7;
  [0, 0.35, 0.7].forEach(d => tone(t + d, 330, 0.28, 'triangle', v * 0.4));
}

// ---------- the alarm: rings for as long as the item is in the shop ----------
let ringing = [], ringStop = null, shortSound = null, safetyTimer = null;
function stillInShop(h) {
  if (h.test) return h.deadlineMs > now();
  const s = shops?.[h.shop];
  if (!s) return true; // can't tell right now; the safety timer ends it at the restock
  if (s.restockId !== h.restockId) return false;
  return (s.items.find(i => i.key === h.key)?.stock || 0) > 0;
}
function renderAlarm() {
  const hits = [...ringing].sort((a, b) => (RANK[b.rarity] ?? -1) - (RANK[a.rarity] ?? -1));
  const top = hits[0];
  $('alarm').dataset.r = top?.rarity || 'Common';
  const art = uiTex[TOAST_ART[top?.shop] || 'ToastIllustrationAllShops'];
  $('alarm').style.setProperty('--ab-pic', art?.src ? `url("${art.src}")` : 'none');
  const lvl = strongest(ringing);
  $('alarm').dataset.level = lvl;
  $('stop').textContent = lvl === 'alarm' || lvl === 'alert' ? 'Stop alarm' : 'Dismiss';
  $('alarmList').innerHTML = hits.map(h => `<div class="hit" data-r="${esc(h.rarity || 'Common')}">
    <span class="pic">${pic(h.key, h.type)}</span>
    <div class="info"><div class="nm">${esc(h.name)}</div><div class="sub"><span class="rar">${esc(h.rarity || '')}</span> · ${esc(shopName(h.shop))}</div></div>
    <span class="q num">×${h.stock}</span>${h.test ? '' : buyBtn(h.key)}</div>`).join('');
  const end = Math.max(...hits.map(h => h.deadlineMs || 0));
  $('autoStop').innerHTML = end ? `<span class="num" data-until="${end}" data-prefix="gone in "></span>` : '';
  tick();
}
// the sound follows the loudest item showing: an Alarm item loops until it's gone; quieter ones
// play once (Ping) or three times (Alert) when they arrive; Silent ones make no sound
function updateSound(fresh = []) {
  if (strongest(ringing) === 'alarm') { if (!ringStop) ringStop = startSound(); return; }
  if (ringStop) { ringStop(); ringStop = null; }
  const arrival = fresh.length ? strongest(fresh) : 'silent';
  if (arrival === 'alert' || arrival === 'ping') {
    if (shortSound) shortSound();
    shortSound = playTimes(arrival === 'alert' ? 3 : 1);
  }
}
function ring(hits) {
  const fresh = hits.filter(h => !ringing.some(r => r.key === h.key && r.restockId === h.restockId))
    .map(h => ({ ...h, level: h.level || levelOf(h.key) }));
  ringing.push(...fresh);
  renderAlarm();
  $('alarm').classList.add('show');
  updateSound(fresh);
  // in case the shop can't be seen (connection lost), stop when the last item's restock comes round anyway
  clearTimeout(safetyTimer);
  const end = Math.max(...ringing.map(h => h.deadlineMs || 0));
  safetyTimer = setTimeout(stopRing, end > now() ? end - now() + 3000 : 10 * 60000);
}
function checkRinging() {
  if (!ringing.length) return;
  const before = ringing.length;
  ringing = ringing.filter(stillInShop);
  if (!ringing.length) stopRing();
  else if (ringing.length !== before) { renderAlarm(); updateSound(); } // an Alarm item that left stops the loop
  else renderAlarm();
}
setInterval(checkRinging, 1000);
function stopRing() {
  if (ringStop) ringStop();
  if (shortSound) shortSound();
  ringStop = null; shortSound = null; ringing = [];
  clearTimeout(safetyTimer);
  $('alarm').classList.remove('show');
  mg.stopFlash();
}
$('stop').onclick = stopRing;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('alarm').classList.contains('show')) stopRing(); else closeSettings(); }
});

// ---------- settings ----------
function openSettings() { $('settings').classList.add('show'); $('scrim').classList.add('show'); }
function closeSettings() { $('settings').classList.remove('show'); $('scrim').classList.remove('show'); }
$('openSettings').onclick = openSettings;
$('closeSettings').onclick = closeSettings;
$('scrim').onclick = closeSettings;
function showSettings() {
  $('volume').value = settings.volume; $('volumeVal').textContent = Math.round(settings.volume * 100) + '%';
  $('notify').checked = settings.notify;
  $('popup').checked = settings.popup !== false;
  $('trayOpt').checked = settings.tray !== false;
  $('startup').checked = !!settings.startup;
  $('soundOpts').querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.sound === settings.sound));
  $('defaultLevel').innerHTML = LEVEL_ORDER.map(id => `<button data-dl="${id}" title="${LEVELS[id].desc}"${id === (settings.defaultLevel || 'alarm') ? ' class="active"' : ''}>${LEVELS[id].name}</button>`).join('');
}
$('defaultLevel').onclick = e => {
  const id = e.target.closest('[data-dl]')?.dataset.dl; if (!id) return;
  settings.defaultLevel = id; mg.set('defaultLevel', id); showSettings(); renderMine();
};
$('volume').oninput = e => { settings.volume = Number(e.target.value); mg.set('volume', settings.volume); showSettings(); };
$('notify').onchange = e => { settings.notify = e.target.checked; mg.set('notify', settings.notify); };
// ---------- light / dark / auto (follows Windows) ----------
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const t = store.get('theme') || 'auto';
  document.documentElement.dataset.theme = t === 'dark' || (t === 'auto' && darkQuery.matches) ? 'dark' : 'light';
  $('themeOpts').querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.themePick === t));
}
$('themeOpts').onclick = e => { const b = e.target.closest('[data-theme-pick]'); if (!b) return; store.set('theme', b.dataset.themePick); applyTheme(); };
darkQuery.addEventListener('change', applyTheme);
applyTheme();
$('popup').onchange =e => { settings.popup = e.target.checked; mg.set('popup', settings.popup); };
$('trayOpt').onchange = e => { settings.tray = e.target.checked; mg.set('tray', settings.tray); };
$('startup').onchange = e => { settings.startup = e.target.checked; mg.set('startup', settings.startup); };
let preview = null;
$('soundOpts').onclick = e => {
  const b = e.target.closest('[data-sound]'); if (!b) return;
  settings.sound = b.dataset.sound; mg.set('sound', settings.sound); showSettings();
  if (preview) preview();
  const stop = startSound(); preview = stop; setTimeout(() => { stop(); if (preview === stop) preview = null; }, 1400);
};
$('test').onclick = () => {
  closeSettings();
  ring([{ test: true, key: 'Seed:Starweaver', name: 'Starweaver Pod', stock: 1, shop: 'seed', type: 'Seed', rarity: 'Celestial', restockId: 'test', deadlineMs: now() + 10000, level: 'alarm' }]);
};

// ---------- the game, always shown on the left ----------
// (setPlaying is kept so older calls still work; the game is never hidden now)
function setPlaying() {
  document.body.classList.add('playing');
  if (!$('gameArea').firstChild) {
    const wv = document.createElement('webview');
    wv.setAttribute('partition', 'persist:mg-player');
    wv.setAttribute('allowpopups', '');
    wv.setAttribute('webpreferences', 'backgroundThrottling=no');
    wv.src = 'https://magicgarden.gg';
    $('gameArea').appendChild(wv);
  }
}
if (!IS_EXT && !IS_WEB) setPlaying(); // only the desktop app shows the game
// the header's game button: in the app it reloads the game (handy if it gets stuck after an update);
// in the extension it takes you to your Magic Garden tab (or opens one)
$('play').onclick = () => IS_EXT ? mg.focusGame() : document.querySelector('#gameArea webview')?.reload();
if (IS_EXT) $('play').title = 'Go to your Magic Garden tab';

// ---------- buying from the side ----------
// Buy buttons buy through your game on the left, the same way its own Buy button does. One item per press.
const BUY_SAYS = {
  nogame: IS_EXT ? 'Open Magic Garden in a tab first.' : 'The game is still loading.',notsent: 'Join your garden in the game first, then try again.',
  rejected: "The game said no: not enough coins, it's sold out, or you've hit the limit.", timeout: 'No answer from the game. Check your coins and try again.',
  nosender: "Couldn't find the game's Buy button. The game may have updated.", error: 'Something went wrong talking to the game.', baditem: "That item can't be bought here.",
};
let toastTimer = null;
function toast(html, kind = '') {
  let t = $('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; $('shell').appendChild(t); }
  t.className = 'show ' + kind; t.innerHTML = html;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}
function shopOf(key) { for (const [name, s] of Object.entries(shops || {})) if (s.items.some(i => i.key === key && i.stock > 0)) return name; return null; }
async function buy(key, btn) {
  const shop = shopOf(key), name = byKey[key]?.name || key.split(':')[1];
  if (!shop) { toast(`<b>${esc(name)}</b> isn't in the shop right now.`, 'bad'); return; }
  if (btn) { btn.classList.add('busy'); btn.disabled = true; }
  const r = await mg.buy(key, shop).catch(() => ({ ok: false, reason: 'error' }));
  if (btn) { btn.classList.remove('busy'); btn.disabled = false; btn.classList.toggle('done', !!r?.ok); if (r?.ok) setTimeout(() => btn.classList.remove('done'), 1200); }
  if (r?.ok) toast(`${icons[key] ? `<img src="${icons[key]}" alt="">` : '🛒'}<span>Bought <b>${esc(name)}</b>!</span>`, 'good');
  else toast(`<span>${esc(BUY_SAYS[r?.reason] || BUY_SAYS.error)}</span>`, 'bad');
}
const buyBtn = key => `<button class="buy" data-buy="${esc(key)}" title="Buy one in your game"><i class="coin"></i>Buy</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-buy]'); if (!b) return;
  e.stopPropagation(); e.preventDefault();
  buy(b.dataset.buy, b);
}, true);

// ---------- the main on/off switch ----------
function showPower() {
  const on = settings.enabled !== false;
  $('power').classList.toggle('off', !on);
  $('power').querySelector('.pl').textContent = on ? 'On' : 'Off';
  $('power').title = on ? 'Alarms are on. Click to turn them off' : 'Alarms are off. Click to turn them on';
  $('offNote').classList.toggle('show', !on);
}
function setEnabled(on) {
  settings.enabled = on;
  mg.set('enabled', on);
  if (!on) stopRing();
  showPower();
}
$('power').onclick = () => setEnabled(settings.enabled === false);
$('turnOn').onclick = () => setEnabled(true);

// ---------- connection status ----------
let offlineSince = null, wasWarned = false;
function setStatus(s) {
  const on = s.connected;
  offlineSince = on ? null : s.offlineSince;
  $('status').className = 'status' + (on ? ' live' : '');
  $('status').innerHTML = `<span class="dot"></span>${on ? 'Live' : 'Connecting…'}` + (on ? '' : ' <button id="reconnect" title="Start the connection to the game again">Retry</button>');
  if (!on) $('reconnect').onclick = () => mg.reconnect();
  const warned = !on && s.warned;
  $('offline').classList.toggle('show', warned);
  if (warned && !wasWarned && settings.enabled !== false) warnSound();
  wasWarned = warned;
  tickOffline();
}
function tickOffline() {
  if (!offlineSince) return;
  const m = Math.max(1, Math.floor((Date.now() - offlineSince) / 60000));
  $('offlineFor').textContent = `${m} minute${m === 1 ? '' : 's'}`;
}
setInterval(tickOffline, 10000);

// ---------- wiring ----------
function setCatalog(c) { catalog = c; byKey = Object.fromEntries(c.map(i => [i.key, i])); }
function takeShops(d) {
  shops = d.shops;
  weather = d.weather || null;
  if (d.seen) seen = d.seen;
  if (d.serverNow) clockOffset = d.serverNow - Date.now();
  checkRinging();
  renderAll();
}
mg.on('shops', takeShops);
mg.on('alarm', hits => ring(hits.map(h => ({ ...h, type: h.type || byKey[h.key]?.type }))));
mg.on('status', setStatus);
mg.on('catalog', c => { setCatalog(c); renderAll(); });
mg.on('icons', i => { icons = i || {}; renderAll(); });
mg.on('prices', p => { prices = p || {}; renderShop(); renderCalc(); tick(); });
mg.on('crops', c => { crops = c || {}; renderCalcAll(); });
mg.on('wxart', a => { wxart = a || {}; lastWeatherKey = ''; renderWeather(); });
// the game's UI textures, as CSS variables the shop look uses (--ui-ShopShelfPlank, --ui-InventoryModal-slice, ...)
var uiTex = {}; // var: renderSummary may run before this line
function applyUi(u) {
  uiTex = u || {};
  const st = document.documentElement.style;
  for (const [n, x] of Object.entries(uiTex)) {
    if (!x?.src) continue;
    st.setProperty(`--ui-${n}`, `url("${x.src}")`);
    if (x.slice) st.setProperty(`--ui-${n}-slice`, `${x.slice.t || 1} ${x.slice.r || 1} ${x.slice.b || 1} ${x.slice.l || 1}`);
  }
  document.body.classList.toggle('has-ui', !!uiTex.ShopShelfPlank);
  renderSummary(); if (ringing.length) renderAlarm();
}
mg.on('ui', applyUi);
mg.on('enabled', on => { settings.enabled = on; if (!on) stopRing(); showPower(); }); // switched from the tray

mg.get().then(d => {
  setCatalog(d.catalog); watched = new Set(d.watched); settings = d.settings; icons = d.icons || {}; prices = d.prices || {}; levels = d.levels || {}; crops = d.crops || {}; seen = d.seen || {}; wxart = d.wxart || {}; applyUi(d.ui);
  showSettings();
  showPower();
  setStatus(d);
  if (d.shops) takeShops(d); else renderAll();
});
}

const start = () => ui.build(holder.mg);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
GM_registerMenuCommand('Show or hide Shop Alarm', ui.toggle);
})();
