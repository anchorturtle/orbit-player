/* ============================================
   ORBIT PLAYER — utils.js
   Shared helpers used across modules
   ============================================ */

/* ── SHARED FRAME LOOP ──
   One requestAnimationFrame for the whole site (3D sky, DemoBoy bolts, lyrics follow).
   orbitFrame.add(fn) -> fn(now) every frame; orbitFrame.remove(fn).
   Sleeps when nothing is subscribed or the tab is hidden. */
window.orbitFrame = (function () {
  const subs = [];
  let id = 0;
  function loop(now) {
    id = 0;
    if (document.hidden || !subs.length) return;
    id = requestAnimationFrame(loop);
    const list = subs.slice();
    for (let i = 0; i < list.length; i++) {
      try { list[i](now); } catch (e) { console.error(e); }
    }
  }
  function wake() { if (!id && subs.length && !document.hidden) id = requestAnimationFrame(loop); }
  document.addEventListener('visibilitychange', wake);
  return {
    add(fn) { if (subs.indexOf(fn) < 0) subs.push(fn); wake(); },
    remove(fn) { const i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); },
    has(fn) { return subs.indexOf(fn) >= 0; }
  };
})();

function isMob() {
  return window.innerWidth < 768;
}

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
         (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/* ── Z-INDEX MANAGEMENT ── */
let _zBase = 300;

function isWinVisible(el) {
  if (!el || el.id === 'dock-win') return false;
  if (el.style.display === 'none') return false;
  if (el.style.display === 'flex' || el.style.display === 'block') return true;
  try {
    return getComputedStyle(el).display !== 'none';
  } catch (e) {
    return false;
  }
}

function winZ(el) {
  const inline = parseInt(el && el.style.zIndex, 10);
  if (inline) return inline;
  try {
    const css = parseInt(getComputedStyle(el).zIndex, 10);
    if (css) return css;
  } catch (e) { /* ignore */ }
  return 0;
}

function highestVisibleWinZ(exceptId) {
  let max = _zBase;
  document.querySelectorAll('.win').forEach((el) => {
    if (el.id === 'dock-win') return;
    if (exceptId && el.id === exceptId) return;
    if (!isWinVisible(el)) return;
    const z = winZ(el);
    if (z > max) max = z;
  });
  return max;
}

function isWinFront(el) {
  if (!isWinVisible(el)) return false;
  return winZ(el) >= highestVisibleWinZ(el.id);
}

/** Only the topmost visible window gets heavy glass blur; others use lite glass (same look, far cheaper). */
function syncWindowGlassTiers() {
  const wins = [...document.querySelectorAll('.win:not(#dock-win)')].filter(isWinVisible);
  let topZ = -1;
  let topWin = null;
  wins.forEach(w => {
    const z = winZ(w);
    if (z >= topZ) {
      topZ = z;
      topWin = w;
    }
  });
  wins.forEach(w => {
    w.classList.remove('win-glass-full', 'win-glass-lite');
    if (w === topWin) w.classList.add('win-glass-full');
    else w.classList.add('win-glass-lite');
  });
}

function bringToFront(winId) {
  const w = document.getElementById(winId);
  if (!w) {
    syncWindowGlassTiers();
    return;
  }
  let z = highestVisibleWinZ(winId) + 10;
  // Modal viewers (gallery lightbox + video) sit above the normal desktop stack.
  if (winId === 'image-win' || winId === 'video-win') {
    z = Math.max(z, 640);
  }
  if (winId === 'lyrics-win') {
    z = Math.max(z, 650);
  }
  if (isMob() && (winId === 'gallery-win' || winId === 'games-win')) {
    z = Math.max(z, 650);
  }
  // On mobile, the tracklist element is now full-height to the nav bar (to give "entire screen").
  // Always keep it below the player sheet in z-order. This stops the tracklist from
  // randomly coming to the front when tapping the (overlaid) media player, and ensures
  // clicks cannot pass through / hit the wrong window.
  if (isMob() && winId === 'tracklist-win') {
    const pl = document.getElementById('player-win');
    if (isWinVisible(pl)) {
      const pz = winZ(pl) || 600;
      z = Math.max(300, pz - 5);
    }
  }
  w.style.zIndex = String(z);
  _zBase = Math.max(_zBase, z);
  syncWindowGlassTiers();
}

/* ── MOBILE HEIGHT HELPERS ── */
function updateMobPlayerHeight() {
  if (!isMob()) return;
  const pl = document.getElementById('player-win');
  const dock = document.getElementById('mobile-dock');
  const dockH = dock ? (dock.offsetHeight || 70) : 70;
  const plH = (pl && pl.style.display === 'flex' ? (pl.offsetHeight || 0) : 0) || 160;
  document.documentElement.style.setProperty('--mob-player-h', plH + 'px');
  document.documentElement.style.setProperty('--mob-dock-h', dockH + 'px');
}

/* ── TIME FORMATTER ── */
function fmt(s) {
  if (s === null || s === undefined || isNaN(s) || !isFinite(s) || s < 0) return '0:00';
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

function isGoodDuration(d) {
  return typeof d === 'number' && isFinite(d) && d > 0 && d < 18000;
}

/* ── MATH ── */
function clamp(v, mn, mx) {
  return Math.max(mn, Math.min(mx, v));
}

/* ── MOBILE ACTIVE STATE ── */
function setMobActive(id, on) {
  const b = document.getElementById(id);
  if (b) on ? b.classList.add('active') : b.classList.remove('active');
}

/* ── SMART WINDOW POSITIONING HELPERS (fixes info window + better defaults) ── */
function clampWindowToViewport(win, margin = 8) {
  if (!win) return;
  /* Theater uses CSS !important box; writing getBoundingClientRect back
     to inline width/height poisons the small-card restore. */
  if (win.id === 'video-win' && win.classList.contains('video-enlarged')) return;
  const rect = win.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let left = rect.left;
  let top = rect.top;
  let w = rect.width || win.offsetWidth || 320;
  let h = rect.height || win.offsetHeight || 380;
  // also shrink if the window itself is now larger than the viewport (after browser resize)
  const maxW = vw - margin * 2;
  const maxH = vh - margin * 2;
  if (w > maxW) w = maxW;
  if (h > maxH) h = maxH;
  if (left < margin) left = margin;
  if (top < margin) top = margin;
  if (left + w > vw - margin) left = Math.max(margin, vw - w - margin);
  if (top + h > vh - margin) top = Math.max(margin, vh - h - margin);
  win.style.left = Math.round(left) + 'px';
  win.style.top = Math.round(top) + 'px';
  win.style.width = Math.round(w) + 'px';
  win.style.height = Math.round(h) + 'px';
  win.style.bottom = '';
  win.style.right = '';
}

let _sessionWindowPositions = {};

/* Session-only memory for close/reopen via nav bar (dies on refresh).
   This gives "remember the position it had when closed" for the same page load,
   while refresh always gets the standard layout from applyDesktopLayout().
*/
function saveSessionWindowPosition(winId) {
  const w = document.getElementById(winId);
  if (!w) return;
  _sessionWindowPositions[winId] = {
    left: w.style.left,
    top: w.style.top,
    width: w.style.width,
    height: w.style.height
  };
}

function restoreSessionWindowPosition(winId) {
  const w = document.getElementById(winId);
  const pos = _sessionWindowPositions[winId];
  if (!w || !pos) return;
  if (pos.left && pos.top) {
    w.style.left = pos.left;
    w.style.top = pos.top;
    if (pos.width) w.style.width = pos.width;
    if (pos.height) w.style.height = pos.height;
    w.style.bottom = '';
    w.style.right = '';
    w.dataset.userPositioned = 'true';
  }
}

function positionDetailWindow(win) {
  if (!win) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const player = document.getElementById('player-win');
  // sensible default width for the info panel (adapts to screen)
  const targetW = Math.min(420, Math.max(320, Math.floor(vw * 0.30)));
  win.style.width = targetW + 'px';
  // height left auto (content-sized; CSS min-height + max-height apply)
  let left, top;
  if (player && player.style.display === 'flex') {
    const pr = player.getBoundingClientRect();
    // prefer to the right of the player window
    left = pr.right + 16;
    top = Math.max(30, pr.top - 10);
    if (left + targetW + 12 > vw) {
      // not enough room right → try left of player
      left = Math.max(10, pr.left - targetW - 16);
    }
    if (left < 10 || left + targetW + 12 > vw) {
      // final fallback: center
      left = Math.max(16, Math.floor((vw - targetW) / 2));
    }
    // prevent bottom overflow (estimate needed height)
    const estH = Math.min(520, Math.max(340, vh * 0.58));
    if (top + estH > vh - 16) {
      top = Math.max(16, vh - estH - 16);
    }
  } else {
    left = Math.max(24, Math.floor((vw - targetW) / 2));
    top = Math.max(40, Math.floor((vh - 400) / 2.5));
  }
  win.style.left = left + 'px';
  win.style.top = top + 'px';
  win.style.bottom = '';
  win.style.right = '';
  win.style.transform = '';
}