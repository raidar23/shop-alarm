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
