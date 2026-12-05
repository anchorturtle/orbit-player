/* ============================================
   ORBIT PLAYER — gallery.js
   Gallery data, rendering, image viewer (lightbox / enlarged viewer) + navigation
   ============================================ */

const GALLERY = [
  {src: 'images/jestr-gradient.PNG'},
  {src: 'images/demoboypeace.PNG'},
  {src: 'images/19800879_207324159793930_1257706135595812184_o.jpg'},
  {src: 'images/1facethefear.png'},
  {src: 'images/2fullmandala.png'},
  {src: 'images/3mandala.jpg'},
  {src: 'images/4jestr-untitled.png'},
  {src: 'images/5JESTR-SQUARE.jpg'},
  {src: 'images/6jestr_earth_banner.png'},
  {src: 'images/7color2.jpg'},
  {src: 'images/8stimulus.gif'},
  {src: 'images/9brain.gif'},
  {src: 'images/alldogsdreams.png'},
  {src: 'images/boyvector.png'},
  {src: 'images/camo.png'},
  {src: 'images/CCITW2.png'},
  {src: 'images/collectivity-future3.png'},
  {src: 'images/Coolest-charity-logo.png'},
  {src: 'images/disinform.png'},
  {src: 'images/doomed-color.PNG'},
  {src: 'images/dream1hd.png'},
  {src: 'images/dream2hd.png'},
  {src: 'images/dsnatbb_calt.png'},
  {src: 'images/eyemonster.jpg'},
  {src: 'images/File_000.png'},
  {src: 'images/FRB-logo-black-outline-orange-with-river.png'},
  {src: 'images/goatfacepng.png'},
  {src: 'images/hippie-jesus-b-&-w.png'},
  {src: 'images/Jesterdaze.png'},
  {src: 'images/jestr dollar.jpg'},
  {src: 'images/JeStR.PNG'},
  {src: 'images/jestr-square.png'},
  {src: 'images/joker-bang.png'},
  {src: 'images/jstar.png'},
  {src: 'images/jstr.jpg'},
  {src: 'images/lightning-2020square.png'},
  {src: 'images/Majesticpng.png'},
  {src: 'images/murica.png'},
  {src: 'images/p4K.jpg'},
  {src: 'images/scratchyjstr.jpg'},
  {src: 'images/TL1turn-on-to-it.png'},
  {src: 'images/TL2tune-in-to-it.png'},
  {src: 'images/TL3drop-out.png'},
  {src: 'images/uninc_revision.png'},
  {src: 'images/uninc_revision3.png'},
  {src: 'images/uninc_revision8.png'},
  {src: 'images/zbanana2.jpg'},
  {src: 'images/zbuild_blocks_album.jpg'},
  {src: 'images/zbuildingblocks.jpg'},
];

const VIDEOS = [
  {
    slug: 'quarters',
    src: 'videos/quarters.mp4',
    title: 'Quarters',
    artist: 'jestR',
    poster: 'videos/quarters-poster.jpg',
  },
  {
    slug: 'thousand-dragon',
    src: 'videos/thousand-dragon.mp4',
    title: 'Thousand Dragon',
    artist: 'jestR',
    poster: 'videos/thousand-dragon-poster.jpg',
  },
  {
    slug: 'ko',
    src: 'videos/ko.mp4',
    title: 'K.O.',
    artist: 'jestR',
    poster: 'videos/ko-poster.jpg',
  },
  {
    slug: 'jazzpotwax',
    src: 'videos/jazzpotwax.mp4',
    title: 'Jazzpot Wax',
    artist: 'jestR',
    poster: 'videos/jazzpotwax-poster.jpg',
    /** Reuse timed lyrics from TRACKS (player.js) for on-video captions */
    lyricsTrackSlug: 'jazzpot',
    // Do not set cdnSrc to GitHub Releases: those URLs send
    // Content-Disposition: attachment and <video> will not play.
    // 221MB now streams from media.githubusercontent.com / media-store.
  },
  {
    slug: 'jazzpot-not-art-remix',
    src: 'videos/jazzpot-not-art-remix.mp4',
    title: 'Jazzpot Not_Art_Remix',
    artist: 'jestR',
    poster: 'videos/jazzpot-not-art-remix-poster.jpg',
  },
  {
    slug: 'jazzpot-holo',
    src: 'videos/jazzpot-holo.mp4',
    title: 'Jazzpot Holo',
    artist: 'jestR',
    poster: 'videos/jazzpot-holo-thumb.jpg',
  },
];

/** Full MP4 on branch media-store (too large for Pages). Local dev uses videos/jazzpotwax.mp4. */
const ORBIT_VIDEO_MEDIA_BRANCH = 'media-store';
const ORBIT_VIDEO_REPO = 'anchorturtle/orbit-player';

function videoSrcForEntry(v) {
  const rel = String(v.src || '').replace(/^\//, '');
  if (/^https?:\/\//i.test(rel)) return rel;
  const host = typeof location !== 'undefined' ? location.hostname : '';
  const isLocal = host === 'localhost' || host === '127.0.0.1';
  if (isLocal) return rel;
  if (v.cdnSrc) return v.cdnSrc;
  if (/\.mp4$/i.test(rel)) {
    return `https://media.githubusercontent.com/media/${ORBIT_VIDEO_REPO}/${ORBIT_VIDEO_MEDIA_BRANCH}/${rel}`;
  }
  return rel;
}

function findVideoBySlug(slug) {
  return VIDEOS.findIndex(v => v.slug === slug);
}

function videoShareUrl(slug) {
  return `${location.origin}/video/${slug}`;
}

function videoArtistForEntry(entry) {
  return (entry && entry.artist) || 'jestR';
}

function syncVideoEnlargeMeta(entry) {
  const title = (entry && entry.title) || 'Video';
  const artist = videoArtistForEntry(entry);
  const titleEl = document.getElementById('video-enlarge-title');
  const artistEl = document.getElementById('video-enlarge-artist');
  if (titleEl) titleEl.textContent = title;
  if (artistEl) artistEl.textContent = artist;
}

function videoDownloadFilename(entry) {
  const rel = String(entry?.src || 'video.mp4').replace(/^\//, '');
  const parts = rel.split('/');
  return parts[parts.length - 1] || 'video.mp4';
}

function downloadCurrentVideo() {
  const entry = VIDEOS[_videoIdx];
  if (!entry) return;
  const rel = videoSrcForEntry(entry);
  const url = /^https?:\/\//i.test(rel) ? rel : new URL(rel, window.location.href).href;
  const filename = videoDownloadFilename(entry);
  const btn = document.getElementById('video-btn-download');

  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();

  const sameOrigin = url.startsWith(window.location.origin);
  if (typeof showToast === 'function') {
    showToast(
      sameOrigin
        ? 'Download started'
        : 'Download started (~200 MB). If it opens in the browser, use Save or Share → Save.',
      3200
    );
  }
  if (btn) {
    const icon = btn.querySelector('.material-symbols-outlined');
    const prev = icon ? icon.textContent : '';
    if (icon) icon.textContent = 'check';
    btn.classList.add('copied');
    setTimeout(() => {
      if (icon && prev) icon.textContent = prev;
      btn.classList.remove('copied');
    }, 1600);
  }
}

let currentGalleryTab = 'images';

function setGalleryTab(tab) {
  currentGalleryTab = tab;
  document.querySelectorAll('.gallery-tabs .tab').forEach(t => {
    t.classList.toggle('active', t.dataset.galleryTab === tab);
  });
  const imgPanel = document.getElementById('gallery-panel-images');
  const vidPanel = document.getElementById('gallery-panel-videos');
  if (imgPanel) imgPanel.hidden = tab !== 'images';
  if (vidPanel) vidPanel.hidden = tab !== 'videos';
}

document.querySelectorAll('.gallery-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => setGalleryTab(tab.dataset.galleryTab));
});

function renderGalleryImages() {
  const grid = document.getElementById('gw-grid');
  if (!grid) return;
  grid.innerHTML = GALLERY.map((g, i) =>
    `<div class="gallery-item" data-gi="${i}"><img src="${g.src}" alt="" loading="lazy"/><button class="gallery-view-btn" title="Open in Viewer"><span class="material-symbols-outlined">zoom_in</span></button></div>`
  ).join('');

  grid.querySelectorAll('.gallery-item').forEach(el => {
    const idx = +el.dataset.gi;

    /* FIX: TAP_MIN_MS reduced to 30ms — registers a quick intentional tap
       without being so fast it fires accidentally when starting a scroll.
       MOVE_TOL stays at 12px to cancel if the finger drifts while browsing. */
    const TAP_MIN_MS = 30;
    const TAP_MAX_MS = 700;
    const MOVE_TOL = 12;
    let ts = 0, sx = 0, sy = 0, moved = false;

    el.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') {
        ts = performance.now(); sx = e.clientX; sy = e.clientY; moved = false;
      }
    });
    el.addEventListener('pointermove', e => {
      if (!ts) return;
      if (Math.abs(e.clientX - sx) > MOVE_TOL || Math.abs(e.clientY - sy) > MOVE_TOL) { moved = true; }
    });
    el.addEventListener('pointerup', e => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') { openImageWin(idx); return; }
      if (!ts) return;
      const dt = performance.now() - ts;
      ts = 0;
      if (!moved && dt >= TAP_MIN_MS && dt <= TAP_MAX_MS) { openImageWin(idx); }
    });
    el.addEventListener('pointercancel', () => { ts = 0; });
  });
}

function videoCardBadgesHTML(v) {
  const bits = [];
  if (v.explicit) {
    bits.push('<span class="explicit-badge gallery-card-badge">Explicit</span>');
  }
  if (v.ai || v.group === 'AI') {
    bits.push('<span class="ai-badge gallery-card-badge">AI</span>');
  }
  if (!bits.length) return '';
  return `<div class="gallery-card-badges">${bits.join('')}</div>`;
}

function renderGalleryVideoCard(v, i) {
  const poster = v.poster || v.src;
  return `<div class="gallery-item gallery-item-video" data-vi="${i}">
      <img class="gallery-video-thumb" src="${poster}" alt="${v.title || 'Video'}" loading="lazy"/>
      ${videoCardBadgesHTML(v)}
      <div class="gallery-video-hover-play" aria-hidden="true">
        <span class="gallery-video-glass-play"><span class="material-symbols-outlined">play_arrow</span></span>
      </div>
    </div>`;
}

function renderGalleryVideos() {
  const grid = document.getElementById('gw-videos-grid');
  if (!grid) return;
  const grouped = new Map();
  const order = [];
  VIDEOS.forEach((v, i) => {
    const key = v.group || '';
    if (!grouped.has(key)) {
      grouped.set(key, []);
      order.push(key);
    }
    grouped.get(key).push({ v, i });
  });
  const hasNamedGroup = order.some(k => k);
  if (!hasNamedGroup) {
    grid.innerHTML = VIDEOS.map((v, i) => renderGalleryVideoCard(v, i)).join('');
  } else {
    grid.classList.add('gallery-videos-grouped');
    grid.innerHTML = order.map(key => {
      const cards = grouped.get(key).map(({ v, i }) => renderGalleryVideoCard(v, i)).join('');
      if (!key) {
        return `<div class="gallery-video-group"><div class="gallery-grid">${cards}</div></div>`;
      }
      return `<div class="gallery-video-group">
        <div class="gallery-video-group-head" aria-label="${key} videos">${key}</div>
        <div class="gallery-grid">${cards}</div>
      </div>`;
    }).join('');
  }

  grid.querySelectorAll('.gallery-item-video').forEach(el => {
    const idx = +el.dataset.vi;
    const open = () => openVideoWin(idx);
    el.addEventListener('click', () => open());
  });
}

/* FIX: removed the early-exit guard so gallery always re-renders when opened. */
function renderGallery() {
  renderGalleryImages();
  renderGalleryVideos();
  setGalleryTab(currentGalleryTab);
}

/* ── IMAGE VIEWER (enlarged / lightbox) ── */
let _imgIdx = 0;
let _imgPreFsRect = null;
let _imgFsWasActive = false;
let _imgFsHideTimer = null;
let _imgFsGraceTimer = null;
let _imgFsChromeBound = false;
let _imgFsPostGrace = false;
let _imgFsChromeOpen = false;
const IMG_FS_CHROME_IDLE_MS = 3000;
const IMG_FS_BOTTOM_ZONE = 0.85;

function captureImageWinGeometry(win) {
  if (!win || isMob()) return;
  const r = win.getBoundingClientRect();
  _imgPreFsRect = {
    left: Math.round(r.left) + 'px',
    top: Math.round(r.top) + 'px',
    width: Math.round(r.width) + 'px',
    height: Math.round(r.height) + 'px',
    userPositioned: win.dataset.userPositioned === 'true',
  };
  win.style.left = _imgPreFsRect.left;
  win.style.top = _imgPreFsRect.top;
  win.style.width = _imgPreFsRect.width;
  win.style.height = _imgPreFsRect.height;
  win.style.bottom = '';
  win.style.right = '';
  win.style.maxWidth = '';
  win.style.maxHeight = '';
}

function restoreImageWinAfterFullscreen() {
  const win = document.getElementById('image-win');
  if (!win || win.style.display !== 'flex' || isMob()) return;
  const rect = _imgPreFsRect;
  const apply = () => {
    if (rect) {
      win.style.left = rect.left;
      win.style.top = rect.top;
      win.style.width = rect.width;
      win.style.height = rect.height;
      win.style.bottom = '';
      win.style.right = '';
      win.style.maxWidth = '';
      win.style.maxHeight = '';
      if (rect.userPositioned) win.dataset.userPositioned = 'true';
    } else if (win.dataset.userPositioned !== 'true') {
      const vw = window.innerWidth, vh = window.innerHeight;
      const w = Math.min(560, vw - 80), h = Math.min(520, vh - 120);
      win.style.width = w + 'px';
      win.style.height = h + 'px';
      win.style.left = ((vw - w) / 2) + 'px';
      win.style.top = ((vh - h) / 2) + 'px';
      win.style.bottom = '';
      win.style.right = '';
    }
    if (typeof clampWindowToViewport === 'function') clampWindowToViewport(win, 8);
    if (typeof syncWindowGlassTiers === 'function') syncWindowGlassTiers();
  };
  requestAnimationFrame(() => requestAnimationFrame(apply));
}

function isImageFullscreenActive() {
  const win = document.getElementById('image-win');
  const active = document.fullscreenElement || document.webkitFullscreenElement;
  return !!(win && active === win);
}

function imgFsPointerInBottomZone(clientY) {
  const h = window.innerHeight || document.documentElement.clientHeight || 1;
  return clientY >= h * IMG_FS_BOTTOM_ZONE;
}

function setImageFsChromeHidden(hidden) {
  const win = document.getElementById('image-win');
  if (!win) return;
  win.classList.toggle('image-fs-chrome-hidden', !!hidden);
}

function clearImageFsChromeTimers() {
  if (_imgFsHideTimer) { clearTimeout(_imgFsHideTimer); _imgFsHideTimer = null; }
  if (_imgFsGraceTimer) { clearTimeout(_imgFsGraceTimer); _imgFsGraceTimer = null; }
}

function closeImageFsChrome() {
  setImageFsChromeHidden(true);
  _imgFsChromeOpen = false;
  if (_imgFsHideTimer) { clearTimeout(_imgFsHideTimer); _imgFsHideTimer = null; }
}

function openImageFsChrome() {
  setImageFsChromeHidden(false);
  _imgFsChromeOpen = true;
}

function bumpImageFsMouseIdle() {
  if (_imgFsHideTimer) { clearTimeout(_imgFsHideTimer); _imgFsHideTimer = null; }
  if (!isImageFullscreenActive() || !_imgFsChromeOpen) return;
  _imgFsHideTimer = setTimeout(() => {
    _imgFsHideTimer = null;
    if (!isImageFullscreenActive()) return;
    closeImageFsChrome();
  }, IMG_FS_CHROME_IDLE_MS);
}

function onImageFullscreenPointerMove(e) {
  if (!isImageFullscreenActive()) return;
  const win = document.getElementById('image-win');
  if (!win) return;
  const inZone = imgFsPointerInBottomZone(e.clientY);
  if (win.classList.contains('image-fs-pointer-in-zone') !== inZone) {
    win.classList.toggle('image-fs-pointer-in-zone', inZone);
  }
  if (!_imgFsPostGrace) return;
  if (inZone) {
    openImageFsChrome();
    bumpImageFsMouseIdle();
    return;
  }
  if (_imgFsChromeOpen) bumpImageFsMouseIdle();
}

function onImageFullscreenPointerActivity(e) {
  if (!isImageFullscreenActive() || !_imgFsPostGrace) return;
  if (imgFsPointerInBottomZone(e.clientY)) {
    openImageFsChrome();
    bumpImageFsMouseIdle();
  } else if (_imgFsChromeOpen) {
    bumpImageFsMouseIdle();
  }
}

function onImageFullscreenEnter() {
  const win = document.getElementById('image-win');
  if (!win) return;
  bindImageFsChromeListeners();
  _imgFsPostGrace = false;
  _imgFsChromeOpen = true;
  win.classList.remove('image-fs-pointer-in-zone');
  setImageFsChromeHidden(false);
  clearImageFsChromeTimers();
  _imgFsGraceTimer = setTimeout(() => {
    _imgFsGraceTimer = null;
    _imgFsPostGrace = true;
    if (!isImageFullscreenActive()) return;
    closeImageFsChrome();
  }, IMG_FS_CHROME_IDLE_MS);
}

function onImageFullscreenLeave() {
  clearImageFsChromeTimers();
  _imgFsPostGrace = false;
  _imgFsChromeOpen = false;
  const win = document.getElementById('image-win');
  if (win) win.classList.remove('image-fs-pointer-in-zone', 'image-fs-chrome-hidden');
  restoreImageWinAfterFullscreen();
}

function bindImageFsChromeListeners() {
  if (_imgFsChromeBound) return;
  _imgFsChromeBound = true;
  document.addEventListener('pointermove', onImageFullscreenPointerMove, { passive: true });
  document.addEventListener('pointerdown', onImageFullscreenPointerActivity, { passive: true });
}

function syncImageFullscreenUi() {
  const win = document.getElementById('image-win');
  const icon = document.getElementById('img-fullscreen-icon');
  const barIcon = document.getElementById('img-fs-bar-icon');
  const btn = document.getElementById('img-btn-fullscreen');
  const barBtn = document.getElementById('img-btn-fs-bar');
  const activeEl = document.fullscreenElement || document.webkitFullscreenElement;
  const on = !!(win && activeEl === win);
  if (icon) icon.textContent = on ? 'fullscreen_exit' : 'fullscreen';
  if (barIcon) barIcon.textContent = on ? 'fullscreen_exit' : 'fullscreen';
  if (btn) {
    btn.classList.toggle('active', on);
    btn.title = on ? 'Exit fullscreen' : 'Fullscreen';
  }
  if (barBtn) barBtn.title = on ? 'Exit fullscreen' : 'Fullscreen';
  if (on && !_imgFsWasActive) onImageFullscreenEnter();
  else if (!on && _imgFsWasActive) onImageFullscreenLeave();
  _imgFsWasActive = on;
}

function toggleImageFullscreen() {
  const win = document.getElementById('image-win');
  if (!win) return;
  const doc = document;
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  if (active === win) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) exit.call(doc);
    return;
  }
  if (active) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) {
      exit.call(doc).then(() => toggleImageFullscreen()).catch(() => {});
    }
    return;
  }
  captureImageWinGeometry(win);
  const req = win.requestFullscreen || win.webkitRequestFullscreen;
  if (req) {
    req.call(win)
      .then(() => syncImageFullscreenUi())
      .catch(() => {});
  }
}

function closeImageWin() {
  const win = document.getElementById('image-win');
  const doc = document;
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  const finish = () => {
    if (win) win.style.display = 'none';
    syncImageFullscreenUi();
    if (window.orbitDock) orbitDock.hide('image-win');
  };
  if (active === win) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) {
      exit.call(doc).then(finish).catch(finish);
      return;
    }
  }
  finish();
}

function openImageWin(idx) {
  const win = document.getElementById('image-win');
  _imgIdx = idx;
  document.getElementById('image-win-img').src = GALLERY[idx].src;

  if (isMob()) {
    /* FIX: on mobile force true full-screen dimensions via inline style
       (CSS already handles it via @media but inline ensures no leftover
       desktop sizing from a previous desktop session bleeds through). */
    win.style.width = '100vw';
    win.style.height = '100dvh';
    win.style.left = '0';
    win.style.top = '0';
    win.style.bottom = '';
    win.style.right = '';
  } else if (win.dataset.userPositioned !== 'true') {
    /* Auto-center for current viewport size. This keeps the enlarged viewer
       nicely "front and center" even after browser zoom or window resize.
       Only skipped if user explicitly dragged/resized it (userPositioned flag set by drag logic). */
    const vw = window.innerWidth, vh = window.innerHeight;
    const w = Math.min(560, vw - 80), h = Math.min(520, vh - 120);
    win.style.width = w + 'px'; win.style.height = h + 'px';
    win.style.left = ((vw - w) / 2) + 'px'; win.style.top = ((vh - h) / 2) + 'px';
    win.style.bottom = ''; win.style.right = '';
  }
  win.style.display = 'flex';
  bringToFront('image-win');
  if (window.orbitDock) orbitDock.show('image-win');

  // Always clamp (brings back on-screen if zoom/resize made previous pos invalid) and ensure front.
  // For non-user-positioned it will have just been centered; for user ones it just safety-clamps.
  if (!isMob() && typeof clampWindowToViewport === 'function') {
    requestAnimationFrame(() => clampWindowToViewport(win, 8));
  }
}

document.getElementById('close-image-win').addEventListener('click', closeImageWin);

document.addEventListener('fullscreenchange', syncImageFullscreenUi);
document.addEventListener('webkitfullscreenchange', syncImageFullscreenUi);

(function initImageFullscreenControls() {
  const fsBtn = document.getElementById('img-btn-fullscreen');
  const fsBar = document.getElementById('img-btn-fs-bar');
  const prevBar = document.getElementById('img-btn-prev');
  const nextBar = document.getElementById('img-btn-next');
  if (fsBtn) fsBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleImageFullscreen(); });
  if (fsBar) fsBar.addEventListener('click', (e) => { e.stopPropagation(); toggleImageFullscreen(); });
  if (prevBar) prevBar.addEventListener('click', (e) => { e.stopPropagation(); imgNavGo(-1); });
  if (nextBar) nextBar.addEventListener('click', (e) => { e.stopPropagation(); imgNavGo(1); });
})();

/* ── IMAGE NAV ── */
function imgNavGo(dir) {
  _imgIdx = (_imgIdx + dir + GALLERY.length) % GALLERY.length;
  document.getElementById('image-win-img').src = GALLERY[_imgIdx].src;
}

document.getElementById('img-nav-prev').addEventListener('click', () => imgNavGo(-1));
document.getElementById('img-nav-next').addEventListener('click', () => imgNavGo(1));
document.getElementById('img-nav-prev').addEventListener('touchend', e => { e.preventDefault(); imgNavGo(-1); }, { passive: false });
document.getElementById('img-nav-next').addEventListener('touchend', e => { e.preventDefault(); imgNavGo(1); }, { passive: false });

/* Edge hover navigation visibility */
(function () {
  const winEl = document.getElementById('image-win');
  const prevBtn = document.getElementById('img-nav-prev');
  const nextBtn = document.getElementById('img-nav-next');
  const EDGE = 72;
  let leaveTimer = null;

  function show(btn) { if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; } btn.classList.add('edge-visible'); }
  function hideAll() { leaveTimer = setTimeout(() => { prevBtn.classList.remove('edge-visible'); nextBtn.classList.remove('edge-visible'); }, 320); }

  winEl.addEventListener('mousemove', e => {
    if (isImageFullscreenActive()) return;
    const r = winEl.getBoundingClientRect(); const x = e.clientX - r.left; const w = r.width;
    if (x < EDGE) { show(prevBtn); nextBtn.classList.remove('edge-visible'); }
    else if (x > w - EDGE) { show(nextBtn); prevBtn.classList.remove('edge-visible'); }
    else { hideAll(); }
  });
  winEl.addEventListener('mouseleave', hideAll);
  [prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('mouseenter', () => { if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; } });
    btn.addEventListener('mouseleave', hideAll);
  });
})();

/* ── SWIPE NAV IN IMAGE VIEWER (MOBILE / TABLET) ── */
(function () {
  const img = document.getElementById('image-win-img');
  let startX = 0, startY = 0, startTime = 0;
  const SWIPE_DIST = 50;
  const SWIPE_TIME = 600;

  img.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY; startTime = performance.now();
  }, { passive: true });

  img.addEventListener('touchend', e => {
    if (e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    const dt = performance.now() - startTime;
    if (dt <= SWIPE_TIME && Math.abs(dx) >= SWIPE_DIST && Math.abs(dy) < 40) {
      if (dx < 0) imgNavGo(1); else imgNavGo(-1);
    }
  }, { passive: true });
})();

/* ── KEYBOARD GALLERY ── */
document.addEventListener('keydown', e => {
  const win = document.getElementById('image-win');
  if (!win || win.style.display !== 'flex') return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); imgNavGo(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); imgNavGo(1); }
  else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleImageFullscreen(); }
  else if (e.key === 'Escape') {
    e.preventDefault();
    if (isImageFullscreenActive()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document);
    } else {
      closeImageWin();
    }
  }
});

/* ── VIDEO VIEWER ── */
function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + String(s).padStart(2, '0');
}

let _videoIdx = 0;
let _videoPreFsRect = null;
let _videoUiRaf = 0;
let _videoNudgePaint = false;

function scheduleSyncVideoUi() {
  if (_videoUiRaf) return;
  _videoUiRaf = requestAnimationFrame(() => {
    _videoUiRaf = 0;
    syncVideoUi();
  });
}

function isVideoCardRectSize(w, h) {
  const vw = window.innerWidth || 0;
  const vh = window.innerHeight || 0;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 200 || h < 160) return false;
  if (vw && w > vw * 0.88) return false;
  if (vh && h > vh * 0.78) return false;
  return true;
}

/** Remember the small card box. Never write theater getBoundingClientRect back to inline. */
function captureVideoWinGeometry(win) {
  if (!win || isMob()) return;
  if (win.classList.contains('video-enlarged')) return;
  const left = parseFloat(win.style.left);
  const top = parseFloat(win.style.top);
  let w = parseFloat(win.style.width);
  let h = parseFloat(win.style.height);
  if (!Number.isFinite(w) || !Number.isFinite(h)) {
    const r = win.getBoundingClientRect();
    w = r.width;
    h = r.height;
  }
  if (!isVideoCardRectSize(w, h)) return;
  _videoPreFsRect = {
    left: (Number.isFinite(left) ? Math.round(left) : Math.round(win.offsetLeft || 0)) + 'px',
    top: (Number.isFinite(top) ? Math.round(top) : Math.round(win.offsetTop || 0)) + 'px',
    width: Math.round(w) + 'px',
    height: Math.round(h) + 'px',
    userPositioned: win.dataset.userPositioned === 'true',
  };
}

function restoreVideoWinAfterFullscreen() {
  const win = document.getElementById('video-win');
  if (!win || win.style.display !== 'flex') return;
  if (typeof isMob === 'function' && isMob()) {
    layoutVideoWinMobileRoom(win);
    return;
  }
  let rect = _videoPreFsRect;
  if (rect) {
    const rw = parseFloat(rect.width);
    const rh = parseFloat(rect.height);
    if (!isVideoCardRectSize(rw, rh)) rect = null;
  }
  const apply = () => {
    if (rect) {
      win.style.left = rect.left;
      win.style.top = rect.top;
      win.style.width = rect.width;
      win.style.height = rect.height;
      if (rect.userPositioned) win.dataset.userPositioned = 'true';
    } else if (typeof layoutVideoWinDefault === 'function') {
      layoutVideoWinDefault(win);
    }
    win.style.bottom = '';
    win.style.right = '';
    win.style.maxWidth = '';
    win.style.maxHeight = '';
    if (typeof syncWindowGlassTiers === 'function') syncWindowGlassTiers();
    nudgeVideoPaint(document.getElementById('video-win-player'));
  };
  apply();
  requestAnimationFrame(apply);
}

function layoutVideoWinDefault(win) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(720, vw - 80);
  /* Short viewports (phone landscape) get less top/bottom margin so the stage + controls fit. */
  const h = Math.min(540, vh - Math.max(40, Math.min(120, vh - 440)));
  delete win.dataset.mobileRoom;
  win.style.width = w + 'px';
  win.style.height = h + 'px';
  win.style.left = ((vw - w) / 2) + 'px';
  win.style.top = ((vh - h) / 2) + 'px';
  win.style.bottom = '';
  win.style.right = '';
}

/** Fix Chrome frozen video frame after window resize (audio keeps going). */
function nudgeVideoPaint(player) {
  if (!player || !player.src || player.paused) return;
  requestAnimationFrame(() => {
    if (!player || player.paused) return;
    try {
      // Read the time at restore point (not at schedule) so a user seek made
      // in between isn't silently reverted.
      const t = player.currentTime;
      _videoNudgePaint = true;
      player.pause();
      void player.offsetHeight;
      player.currentTime = t;
      const p = player.play();
      const clearNudge = () => { _videoNudgePaint = false; };
      if (p && typeof p.finally === 'function') p.catch(() => {}).finally(clearNudge);
      else clearNudge();
    } catch (_) {
      _videoNudgePaint = false;
    }
    syncVideoUi();
  });
}

function toggleVideoPlayback() {
  const player = document.getElementById('video-win-player');
  if (!player) return;
  if (player.paused || player.ended) {
    if (player.ended) player.currentTime = 0;
    if (useNativeDeviceVideoPlayer()) applyNativeDeviceVideoAttrs(player);
    player.play().catch(() => {});
    if (useNativeDeviceVideoPlayer() && !_videoUserExitedFs) {
      requestNativeDeviceVideoFullscreen();
    }
  } else {
    player.pause();
  }
  syncVideoUi();
}

function syncVideoFullscreenUi() {
  const icon = document.getElementById('video-fullscreen-icon');
  const btn = document.getElementById('video-btn-fullscreen');
  const on = isVideoFullscreenActive();
  if (icon) icon.textContent = on ? 'fullscreen_exit' : 'fullscreen';
  if (btn) {
    btn.classList.toggle('active', on);
    btn.title = on ? 'Exit fullscreen' : 'Fullscreen';
  }
  if (on && !_videoFsWasActive) onVideoFullscreenEnter();
  else if (!on && _videoFsWasActive) onVideoFullscreenLeave();
  _videoFsWasActive = on;
}

const VIDEO_FS_CHROME_IDLE_MS = 3000;
let _videoFsHideTimer = null;
let _videoFsChromeBound = false;
let _videoFsWasActive = false;
let _videoFsChromeOpen = false;
let _videoFsPending = false;
let _videoFsRequesting = false;
let _videoAutoHideOn = false;
let _videoUserExitedFs = false;

function isVideoWinOpen() {
  const win = document.getElementById('video-win');
  return !!(win && win.style.display === 'flex');
}

function isVideoPlayingNow() {
  const player = document.getElementById('video-win-player');
  return !!(player && !player.paused && !player.ended);
}

/** Phone: native device player. Desktop uses Fullscreen API on the container. */
function useNativeDeviceVideoPlayer() {
  /* iPhone landscape can be ≥768px; still the phone native-player path. */
  if (typeof navigator !== 'undefined' && /iPhone|iPod/.test(navigator.userAgent)) return true;
  if (typeof isMob === 'function' && isMob()) {
    /* A narrow desktop window (e.g. a portrait monitor) is not a phone: the bare <video>
       would go fullscreen with no controls. Only touch-first devices take the native path. */
    if (window.matchMedia) return window.matchMedia('(pointer: coarse)').matches;
    return true;
  }
  return false;
}

/** Desktop theater target: the video container, not the <video> element. */
function getVideoFullscreenContainer() {
  return document.getElementById('video-fullscreen-host') || document.getElementById('video-win');
}

function isDesktopVideoContainerFullscreen() {
  if (useNativeDeviceVideoPlayer()) return false;
  const container = getVideoFullscreenContainer();
  const active = document.fullscreenElement || document.webkitFullscreenElement;
  return !!(container && active === container);
}

/** iPhone Safari: playsInline=false so play() uses the default device player. */
function applyNativeDeviceVideoAttrs(player) {
  if (!player) return;
  if (useNativeDeviceVideoPlayer()) {
    player.removeAttribute('playsinline');
    player.removeAttribute('webkit-playsinline');
    try { player.playsInline = false; } catch (_) {}
    /* Native iOS FS player supplies device controls. Do not stack HTML controls
       on the existing room-scale window chrome. */
  } else {
    player.setAttribute('playsinline', '');
    player.setAttribute('webkit-playsinline', '');
    try { player.playsInline = true; } catch (_) {}
  }
}

function isNativeVideoElementFullscreen(player) {
  const el = player || document.getElementById('video-win-player');
  if (!el) return false;
  if (el.webkitDisplayingFullscreen) return true;
  const active = document.fullscreenElement || document.webkitFullscreenElement;
  return active === el;
}

function isNativeVideoFullscreen() {
  const win = document.getElementById('video-win');
  const container = getVideoFullscreenContainer();
  const active = document.fullscreenElement || document.webkitFullscreenElement;
  return !!(win && active === win) || !!(container && active === container) || isNativeVideoElementFullscreen();
}

function isVideoEnlarged() {
  if (isDesktopVideoContainerFullscreen()) return true;
  const win = document.getElementById('video-win');
  return !!(win && win.classList.contains('video-enlarged'));
}

function isVideoFullscreenActive() {
  if (useNativeDeviceVideoPlayer()) return isNativeVideoElementFullscreen();
  return isDesktopVideoContainerFullscreen();
}

function applyOrbitDockClearance() {
  const win = document.getElementById('video-win');
  if (!win) return;
  let px = 84;
  if (typeof isMob === 'function' && isMob()) {
    const dock = document.getElementById('mobile-dock');
    px = dock && dock.offsetHeight ? dock.offsetHeight : 70;
  } else {
    const dock = document.getElementById('dock-win');
    if (dock && dock.offsetHeight) {
      const r = dock.getBoundingClientRect();
      // Dock floats above the bottom edge. Prefer height+gap over innerHeight-r.top.
      const gap = Math.max(0, window.innerHeight - r.bottom);
      px = Math.round(dock.offsetHeight + gap + 8);
    }
  }
  px = Math.max(64, Math.min(px, Math.floor(window.innerHeight * 0.28)));
  win.style.setProperty('--orbit-dock-clearance', px + 'px');
  document.documentElement.style.setProperty('--orbit-dock-clearance', px + 'px');
}

/** Room-scale phone player — full viewport. Compact card is desktop-only. */
function layoutVideoWinMobileRoom(win) {
  if (!win) return;
  win.dataset.mobileRoom = '1';
  win.style.position = 'fixed';
  win.style.width = '100vw';
  win.style.height = '100dvh';
  win.style.left = '0';
  win.style.top = '0';
  win.style.right = '';
  win.style.bottom = '';
  win.style.maxWidth = '';
  win.style.maxHeight = '';
  win.style.borderRadius = '';
}
function clearVideoWinInlineBox(win) {
  if (!win) return;
  ['left', 'top', 'right', 'bottom', 'width', 'height', 'max-width', 'max-height'].forEach((p) => {
    win.style.removeProperty(p);
  });
}

function applyVideoEnlargeInlineBox(win) {
  if (!win) return;
  const clear = (document.documentElement.style.getPropertyValue('--orbit-dock-clearance') ||
    getComputedStyle(document.documentElement).getPropertyValue('--orbit-dock-clearance') ||
    '84px').trim() || '84px';
  // Nuclear fill so leftover card left/top/width cannot leave a mid-size floater.
  win.style.setProperty('position', 'fixed', 'important');
  win.style.setProperty('left', '0px', 'important');
  win.style.setProperty('top', '0px', 'important');
  win.style.setProperty('right', '0px', 'important');
  win.style.setProperty('bottom', clear, 'important');
  win.style.setProperty('width', '100%', 'important');
  win.style.setProperty('height', 'calc(100dvh - ' + clear + ')', 'important');
  win.style.setProperty('max-width', 'none', 'important');
  win.style.setProperty('max-height', 'none', 'important');
}

function enterVideoEnlarge() {
  /* Phone never uses desktop container fullscreen or CSS enlarge. */
  if (useNativeDeviceVideoPlayer()) {
    requestNativeDeviceVideoFullscreen();
    return;
  }
  requestDesktopVideoContainerFullscreen();
}

function exitVideoEnlarge() {
  const win = document.getElementById('video-win');
  const host = document.getElementById('video-fullscreen-host');
  if (win) {
    win.classList.remove('video-enlarged', 'video-fs-chrome-hidden', 'video-fs-pointer-in-zone');
    win.style.removeProperty('--orbit-dock-clearance');
    /* Desktop real FS never rewrites the card box. Only undo a leftover CSS theater. */
    if (typeof isMob === 'function' && isMob()) {
      clearVideoWinInlineBox(win);
      win.style.removeProperty('position');
      layoutVideoWinMobileRoom(win);
    }
  }
  if (host) host.classList.remove('video-fs-chrome-hidden', 'video-fs-pointer-in-zone');
  document.documentElement.style.removeProperty('--orbit-dock-clearance');
  document.documentElement.classList.remove('orbit-video-enlarge-lock');
}

/** Idle-hide the fullscreen bar only — never the windowed card controls. */
function isVideoChromeIdleArmed() {
  return isVideoWinOpen() && _videoAutoHideOn && isDesktopVideoContainerFullscreen();
}

function setVideoFsChromeHidden(hidden) {
  const win = document.getElementById('video-win');
  const host = document.getElementById('video-fullscreen-host');
  if (win) win.classList.toggle('video-fs-chrome-hidden', !!hidden);
  if (host) host.classList.toggle('video-fs-chrome-hidden', !!hidden);
}

function resetVideoChromeClasses() {
  const win = document.getElementById('video-win');
  const host = document.getElementById('video-fullscreen-host');
  if (win) win.classList.remove('video-fs-pointer-in-zone', 'video-fs-chrome-hidden');
  if (host) host.classList.remove('video-fs-pointer-in-zone', 'video-fs-chrome-hidden');
}

function clearVideoFsChromeTimers() {
  if (_videoFsHideTimer) {
    clearTimeout(_videoFsHideTimer);
    _videoFsHideTimer = null;
  }
}

function closeVideoFsChrome() {
  setVideoFsChromeHidden(true);
  _videoFsChromeOpen = false;
  document.getElementById('video-ai-disclaimer')?.classList.remove('open');
  document.getElementById('video-ai-badge')?.setAttribute('aria-expanded', 'false');
  hideVideoCaptionSettings();
  if (_videoFsHideTimer) {
    clearTimeout(_videoFsHideTimer);
    _videoFsHideTimer = null;
  }
}

function openVideoFsChrome() {
  setVideoFsChromeHidden(false);
  _videoFsChromeOpen = true;
}

/** Hide custom chrome after 3s idle while theater auto-hide is armed. */
function bumpVideoFsMouseIdle() {
  if (_videoFsHideTimer) {
    clearTimeout(_videoFsHideTimer);
    _videoFsHideTimer = null;
  }
  if (!isVideoChromeIdleArmed() || !_videoFsChromeOpen) return;
  _videoFsHideTimer = setTimeout(() => {
    _videoFsHideTimer = null;
    if (!isVideoChromeIdleArmed()) return;
    closeVideoFsChrome();
  }, VIDEO_FS_CHROME_IDLE_MS);
}

function videoChromeEventOnWin(e) {
  if (isVideoFullscreenActive()) return true;
  const win = document.getElementById('video-win');
  return !!(win && e && e.target && win.contains(e.target));
}

function revealVideoChromeFromActivity() {
  if (!isVideoChromeIdleArmed()) return;
  openVideoFsChrome();
  bumpVideoFsMouseIdle();
}

function maybeFulfillPendingVideoFullscreen(e) {
  if (!useNativeDeviceVideoPlayer()) return;
  if (!_videoFsPending || _videoUserExitedFs || isNativeVideoElementFullscreen()) return;
  if (!isVideoWinOpen()) return;
  if (e && (e.key === 'Escape' || e.key === 'Esc')) return;
  requestNativeDeviceVideoFullscreen();
}

function onVideoFullscreenPointerMove(e) {
  if (!isVideoWinOpen() || !videoChromeEventOnWin(e)) return;
  if (!isVideoChromeIdleArmed()) return;
  revealVideoChromeFromActivity();
}

function onVideoFullscreenPointerActivity(e) {
  if (!isVideoWinOpen() || !videoChromeEventOnWin(e)) return;
  maybeFulfillPendingVideoFullscreen(e);
  if (!isVideoChromeIdleArmed()) return;
  revealVideoChromeFromActivity();
}

function onVideoChromeKeyActivity(e) {
  if (!isVideoWinOpen()) return;
  const imgWin = document.getElementById('image-win');
  if (imgWin && imgWin.style.display === 'flex' && !isVideoFullscreenActive()) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
  maybeFulfillPendingVideoFullscreen(e);
  if (!isVideoChromeIdleArmed()) return;
  revealVideoChromeFromActivity();
}

function startVideoChromeIdleSession() {
  const win = document.getElementById('video-win');
  if (!win) return;
  bindVideoFsChromeListeners();
  _videoAutoHideOn = true;
  openVideoFsChrome();
  bumpVideoFsMouseIdle();
}

function stopVideoChromeIdleSession() {
  clearVideoFsChromeTimers();
  _videoFsChromeOpen = false;
  _videoAutoHideOn = false;
  resetVideoChromeClasses();
}

function onVideoFullscreenEnter() {
  const win = document.getElementById('video-win');
  if (!win) return;
  _videoFsPending = false;
  _videoUserExitedFs = false;
  win.classList.remove('video-fs-pointer-in-zone');
  /* Native iOS/Safari player owns chrome. Desktop FS idle-hide is desktop only. */
  if (useNativeDeviceVideoPlayer()) return;
  captureVideoWinGeometry(win);
  document.documentElement.classList.add('orbit-video-enlarge-lock');
  startVideoChromeIdleSession();
}

function onVideoFullscreenLeave() {
  _videoFsPending = false;
  _videoUserExitedFs = true;
  stopVideoChromeIdleSession();
  exitVideoEnlarge();
  if (!useNativeDeviceVideoPlayer()) restoreVideoWinAfterFullscreen();
}

function onVideoEnlargeViewportChange() {
  /* Desktop theater is the Fullscreen API — do not apply a CSS enlarge box. */
}

function bindVideoFsChromeListeners() {
  if (_videoFsChromeBound) return;
  _videoFsChromeBound = true;
  document.addEventListener('pointermove', onVideoFullscreenPointerMove, { passive: true });
  document.addEventListener('pointerdown', onVideoFullscreenPointerActivity, { passive: true });
  document.addEventListener('keydown', onVideoChromeKeyActivity);
  window.addEventListener('resize', onVideoEnlargeViewportChange);
  window.addEventListener('orientationchange', onVideoEnlargeViewportChange);
}

function exitNativeDeviceVideoFullscreen() {
  const player = document.getElementById('video-win-player');
  const doc = document;
  if (player && player.webkitDisplayingFullscreen && typeof player.webkitExitFullscreen === 'function') {
    try { player.webkitExitFullscreen(); } catch (_) {}
  }
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  if (active) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) return Promise.resolve(exit.call(doc)).catch(() => {});
  }
  return Promise.resolve();
}

/** iPhone Safari / phone: native device player (webkitEnterFullscreen). Not CSS enlarge. */
function requestNativeDeviceVideoFullscreen() {
  const player = document.getElementById('video-win-player');
  if (!player) return Promise.resolve(false);
  applyNativeDeviceVideoAttrs(player);
  if (isNativeVideoElementFullscreen(player)) {
    _videoFsPending = false;
    _videoFsRequesting = false;
    syncVideoFullscreenUi();
    return Promise.resolve(true);
  }
  if (_videoFsRequesting) return Promise.resolve(false);

  const markBlocked = () => {
    _videoFsRequesting = false;
    _videoFsPending = true;
    return false;
  };

  if (typeof player.webkitEnterFullscreen === 'function') {
    try {
      player.webkitEnterFullscreen();
      if (player.webkitDisplayingFullscreen) {
        _videoFsPending = false;
        _videoFsRequesting = false;
        syncVideoFullscreenUi();
        return Promise.resolve(true);
      }
    } catch (_) {}
  }

  const req = player.requestFullscreen || player.webkitRequestFullscreen;
  if (req) {
    _videoFsRequesting = true;
    return Promise.resolve(req.call(player))
      .then(() => {
        _videoFsRequesting = false;
        _videoFsPending = false;
        syncVideoFullscreenUi();
        return true;
      })
      .catch(markBlocked);
  }
  return Promise.resolve(markBlocked());
}

/** Desktop: Fullscreen API on the video container. Phone: native device player. */
function requestDesktopVideoContainerFullscreen() {
  const container = getVideoFullscreenContainer();
  if (!container) return Promise.resolve(false);
  const win = document.getElementById('video-win');
  if (win) captureVideoWinGeometry(win);
  const doc = document;
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  if (active === container) {
    _videoFsPending = false;
    _videoFsRequesting = false;
    syncVideoFullscreenUi();
    return Promise.resolve(true);
  }

  const enter = () => {
    const req = container.requestFullscreen || container.webkitRequestFullscreen;
    if (!req) return false;
    _videoFsRequesting = true;
    let result;
    try {
      result = req.call(container);
    } catch (_) {
      _videoFsRequesting = false;
      return false;
    }
    return Promise.resolve(result)
      .then(() => {
        _videoFsRequesting = false;
        _videoFsPending = false;
        syncVideoFullscreenUi();
        return true;
      })
      .catch(() => {
        _videoFsRequesting = false;
        return false;
      });
  };

  if (active) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) {
      return Promise.resolve(exit.call(doc)).then(enter).catch(() => false);
    }
  }
  return Promise.resolve(enter());
}

function requestVideoFullscreen() {
  if (useNativeDeviceVideoPlayer()) {
    return requestNativeDeviceVideoFullscreen();
  }
  return requestDesktopVideoContainerFullscreen();
}

function toggleVideoFullscreen() {
  const win = document.getElementById('video-win');
  if (!win) return;
  const doc = document;
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  const container = getVideoFullscreenContainer();

  if (useNativeDeviceVideoPlayer()) {
    if (isNativeVideoElementFullscreen()) {
      _videoUserExitedFs = true;
      _videoFsPending = false;
      _videoAutoHideOn = false;
      Promise.resolve(exitNativeDeviceVideoFullscreen()).finally(() => {
        onVideoFullscreenLeave();
        syncVideoFullscreenUi();
      });
      return;
    }
    _videoUserExitedFs = false;
    requestNativeDeviceVideoFullscreen();
    return;
  }

  if (isDesktopVideoContainerFullscreen() || active === container || active === win) {
    _videoUserExitedFs = true;
    _videoFsPending = false;
    _videoAutoHideOn = false;
    if (active) {
      const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) {
        Promise.resolve(exit.call(doc)).catch(() => {}).finally(() => {
          syncVideoFullscreenUi();
        });
        return;
      }
    }
    onVideoFullscreenLeave();
    syncVideoFullscreenUi();
    return;
  }
  _videoUserExitedFs = false;
  _videoAutoHideOn = true;
  requestVideoFullscreen();
}

function seekVideoBy(deltaSec) {
  const player = document.getElementById('video-win-player');
  if (!player || !isFinite(player.duration)) return;
  player.currentTime = Math.max(0, Math.min(player.duration, player.currentTime + deltaSec));
  syncVideoUi();
}

function toggleVideoMute() {
  const player = document.getElementById('video-win-player');
  if (!player) return;
  if (_videoUserMuted || player.muted || player.volume === 0) {
    _videoUserMuted = false;
    player.muted = false;
    setVideoVolume(_videoPremuteVol || 80);
  } else {
    _videoPremuteVol = Math.round(player.volume * 100) || 80;
    _videoUserMuted = true;
    player.muted = true;
    syncVideoUi();
  }
}

function tryAutoplayVideo(player) {
  if (!player || !player.src) return;
  player.preload = 'auto';
  const attempt = () => {
    if (!player.src) return;
    player.play().then(() => syncVideoUi()).catch(() => {
      player.muted = true;
      player.play().then(() => {
        player.muted = false;
        syncVideoUi();
      }).catch(() => syncVideoUi());
    });
  };
  if (player.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) attempt();
  else {
    player.addEventListener('canplay', attempt, { once: true });
    player.load();
  }
}

function openVideoWin(idx) {
  const entry = VIDEOS[idx];
  if (!entry) return;
  _videoIdx = idx;
  const win = document.getElementById('video-win');
  const player = document.getElementById('video-win-player');
  const titleEl = document.getElementById('video-win-title');
  if (!win || !player) return;

  titleEl.textContent = entry.title || 'Video';
  syncVideoEnlargeMeta(entry);
  const vidExp = document.getElementById('video-explicit-badge');
  if (vidExp) vidExp.hidden = !entry.explicit;
  document.title = (entry.title || 'Video') + ' | AnchorTurtle';

  const mediaSrc = videoSrcForEntry(entry);
  const nextSrc = /^https?:\/\//i.test(mediaSrc)
    ? mediaSrc
    : new URL(mediaSrc, window.location.href).href;
  const hadSrc = !!(player.currentSrc || player.getAttribute('src'));
  const sameSrc = hadSrc && (player.currentSrc === nextSrc || player.src === nextSrc);

  if (!sameSrc) {
    player.src = mediaSrc;
    if (entry.poster) player.setAttribute('poster', entry.poster);
    else player.removeAttribute('poster');
    player.currentTime = 0;
    player.load();
  } else if (player.readyState < HTMLMediaElement.HAVE_METADATA) {
    player.load();
  }

  applyNativeDeviceVideoAttrs(player);

  if (isMob()) {
    layoutVideoWinMobileRoom(win);
  } else {
    if (typeof restoreSessionWindowPosition === 'function') {
      restoreSessionWindowPosition('video-win');
    }
    if (win.dataset.userPositioned !== 'true') {
      layoutVideoWinDefault(win);
    }
  }

  win.style.display = 'flex';
  bringToFront('video-win');
  if (window.orbitDock) orbitDock.show('video-win');
  requestAnimationFrame(() => bringToFront('video-win'));
  setVideoCaptionSource(entry);
  _videoUserExitedFs = false;
  _videoAutoHideOn = false;
  _videoFsPending = false;
  if (useNativeDeviceVideoPlayer()) {
    /* Same user-gesture turn as the gallery tap — native iOS player, not CSS enlarge. */
    requestNativeDeviceVideoFullscreen();
  }
  tryAutoplayVideo(player);
  syncVideoUi();
  syncVideoFullscreenUi();

  if (!isMob() && typeof clampWindowToViewport === 'function') {
    requestAnimationFrame(() => clampWindowToViewport(win, 8));
  }
}

function closeVideoWin() {
  _videoFsPending = false;
  _videoUserExitedFs = false;
  stopVideoChromeIdleSession();
  const win = document.getElementById('video-win');
  const player = document.getElementById('video-win-player');
  const doc = document;
  const active = doc.fullscreenElement || doc.webkitFullscreenElement;
  const finishClose = () => {
    exitVideoEnlarge();
    if (!isMob() && win && typeof saveSessionWindowPosition === 'function') {
      saveSessionWindowPosition('video-win');
    }
    if (player) player.pause();
    if (win) win.style.display = 'none';
    document.title = 'AnchorTurtle';
    syncVideoFullscreenUi();
    if (window.orbitDock) orbitDock.hide('video-win');
  };
  if (useNativeDeviceVideoPlayer() && isNativeVideoElementFullscreen(player)) {
    Promise.resolve(exitNativeDeviceVideoFullscreen()).then(finishClose).catch(finishClose);
    return;
  }
  if (active) {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) {
      exit.call(doc).then(finishClose).catch(finishClose);
      return;
    }
  }
  finishClose();
}

function syncVideoUi() {
  const player = document.getElementById('video-win-player');
  const playBtn = document.getElementById('video-btn-play');
  const playIcon = document.getElementById('video-play-icon');
  const volIcon = document.getElementById('video-vol-icon');
  const volSlider = document.getElementById('video-vol-slider');
  const volPct = document.getElementById('video-vol-pct');
  const timeCur = document.getElementById('video-time-current');
  const timeTot = document.getElementById('video-time-total');
  const seek = document.getElementById('video-seek');
  const fill = document.getElementById('video-progress-fill');
  const thumb = document.getElementById('video-progress-thumb');
  if (!player) return;

  const playing = !player.paused && !player.ended;
  if (playBtn) playBtn.classList.toggle('playing', playing);
  if (playIcon) {
    if (playing) {
      playIcon.textContent = 'pause';
      playIcon.classList.add('material-symbols-outlined');
    } else {
      playIcon.textContent = '';
      playIcon.classList.remove('material-symbols-outlined');
    }
  }

  const volPctNum = Math.round((player.muted ? 0 : player.volume) * 100);
  if (volSlider) {
    volSlider.value = String(volPctNum);
    volSlider.style.setProperty('--vol-pct', volPctNum + '%');
  }
  if (volPct) volPct.textContent = volPctNum + '%';
  if (volIcon) {
    const muted = player.muted || player.volume === 0;
    volIcon.classList.toggle('muted', muted);
    volIcon.textContent = muted ? 'volume_off' : volPctNum < 50 ? 'volume_down' : 'volume_up';
  }

  const dur = player.duration;
  const cur = player.currentTime;
  if (timeCur) timeCur.textContent = fmtTime(cur);
  if (timeTot) timeTot.textContent = isFinite(dur) ? fmtTime(dur) : '0:00';
  if (seek && isFinite(dur) && dur > 0) {
    const pct = cur / dur;
    const pct100 = pct * 100;
    seek.value = String(Math.round(pct * 1000));
    if (fill) fill.style.width = pct100 + '%';
    if (thumb) thumb.style.left = pct100 + '%';
  }
  updateVideoCaptions(cur);
}

/* ── VIDEO CAPTIONS (timed lyrics from TRACKS, e.g. Jazzpot) ── */
const VIDEO_LYRICS_SLUG_FALLBACK = { jazzpotwax: 'jazzpot' };
const VIDEO_CAPTION_PREF_KEY = 'orbit-video-caption-prefs';
let _videoCaptionsOn = true;
let _videoCaptionLines = [];
let _videoCaptionIdx = -1;
let _videoCaptionPrefs = { size: 'md', style: 'subtle', pos: 'bottom' };

function loadVideoCaptionPrefs() {
  try {
    const raw = localStorage.getItem(VIDEO_CAPTION_PREF_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      _videoCaptionPrefs = {
        size: parsed.size || 'md',
        style: parsed.style || 'subtle',
        pos: parsed.pos || 'bottom',
      };
      if (typeof parsed.on === 'boolean') _videoCaptionsOn = parsed.on;
    }
  } catch (_) {}
}

function saveVideoCaptionPrefs() {
  try {
    localStorage.setItem(VIDEO_CAPTION_PREF_KEY, JSON.stringify({
      ..._videoCaptionPrefs,
      on: _videoCaptionsOn,
    }));
  } catch (_) {}
}

function orbitTracksPool() {
  if (typeof window !== 'undefined' && Array.isArray(window.ORBIT_TRACKS)) return window.ORBIT_TRACKS;
  try {
    if (typeof TRACKS !== 'undefined' && Array.isArray(TRACKS)) return TRACKS;
  } catch (_) {}
  return [];
}

function lyricsForVideoEntry(entry) {
  if (!entry) return [];
  if (Array.isArray(entry.lyrics) && entry.lyrics.length) return entry.lyrics;
  const slug = entry.lyricsTrackSlug || VIDEO_LYRICS_SLUG_FALLBACK[entry.slug] || entry.slug;
  const track = orbitTracksPool().find(t => t && t.slug === slug);
  if (track && Array.isArray(track.lyrics) && track.lyrics.length) {
    entry.lyrics = track.lyrics;
    return track.lyrics;
  }
  return [];
}

function hydrateVideoLyrics() {
  VIDEOS.forEach((v) => {
    if (!v || (Array.isArray(v.lyrics) && v.lyrics.length)) return;
    const lines = lyricsForVideoEntry(v);
    if (lines.length) v.lyrics = lines;
  });
}

function applyVideoCaptionChrome() {
  const host = document.getElementById('video-captions');
  const btn = document.getElementById('video-btn-cc');
  const sizeEl = document.getElementById('video-caption-size');
  const styleEl = document.getElementById('video-caption-style');
  const posEl = document.getElementById('video-caption-pos');
  if (sizeEl) sizeEl.value = _videoCaptionPrefs.size;
  if (styleEl) styleEl.value = _videoCaptionPrefs.style;
  if (posEl) posEl.value = _videoCaptionPrefs.pos;
  if (host) {
    host.dataset.size = _videoCaptionPrefs.size;
    host.dataset.style = _videoCaptionPrefs.style;
    host.dataset.pos = _videoCaptionPrefs.pos;
    const show = _videoCaptionsOn && _videoCaptionLines.length > 0;
    host.hidden = !show;
    host.classList.toggle('is-on', show);
  }
  if (btn) {
    const ready = _videoCaptionLines.length > 0;
    btn.classList.toggle('active', _videoCaptionsOn && ready);
    btn.setAttribute('aria-pressed', (_videoCaptionsOn && ready) ? 'true' : 'false');
    btn.disabled = !ready;
    btn.title = !ready
      ? 'No captions for this video'
      : (_videoCaptionsOn ? 'Captions on' : 'Captions off');
  }
  const settingsBtn = document.getElementById('video-btn-cc-settings');
  if (settingsBtn) {
    settingsBtn.disabled = !_videoCaptionLines.length;
    settingsBtn.classList.toggle('active', !document.getElementById('video-caption-settings')?.hidden);
  }
}

function setVideoCaptionSource(entry) {
  hydrateVideoLyrics();
  _videoCaptionLines = lyricsForVideoEntry(entry).slice().sort((a, b) => (a.time || 0) - (b.time || 0));
  _videoCaptionIdx = -1;
  const line = document.getElementById('video-caption-line');
  if (line) {
    line.textContent = '';
    line.classList.remove('on');
  }
  applyVideoCaptionChrome();
  const player = document.getElementById('video-win-player');
  updateVideoCaptions(player ? player.currentTime : 0);
}

function captionIndexAtTime(t) {
  if (!_videoCaptionLines.length) return -1;
  let lo = 0, hi = _videoCaptionLines.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if ((_videoCaptionLines[mid].time || 0) <= t) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

function updateVideoCaptions(t) {
  if (_videoCaptionFlashTimer) return; // don't stomp the on/off confirmation flash
  const host = document.getElementById('video-captions');
  const line = document.getElementById('video-caption-line');
  if (!host || !line) return;
  if (!_videoCaptionsOn || !_videoCaptionLines.length) {
    host.hidden = true;
    return;
  }
  host.hidden = false;
  const idx = captionIndexAtTime(t);
  if (idx === _videoCaptionIdx) return;
  _videoCaptionIdx = idx;
  if (idx < 0) {
    line.classList.remove('on');
    line.textContent = '';
    return;
  }
  const next = _videoCaptionLines[idx];
  const isLast = idx >= _videoCaptionLines.length - 1;
  if (isLast && t > (next.time || 0) + 4.5) {
    line.classList.remove('on');
    line.textContent = '';
    return;
  }
  line.textContent = next.text || '';
  line.classList.remove('on');
  void line.offsetWidth;
  line.classList.add('on');
}

let _videoCaptionFlashTimer = null;

/* Toggle captions with immediate visual confirmation: briefly flash the state
   in the caption area so the button click always has visible feedback, even
   before the first timed line. */
function toggleVideoCaptionsOn() {
  hydrateVideoLyrics();
  if (!_videoCaptionLines.length) {
    const entry = VIDEOS[_videoIdx];
    _videoCaptionLines = lyricsForVideoEntry(entry).slice().sort((a, b) => (a.time || 0) - (b.time || 0));
  }
  if (!_videoCaptionLines.length) return;
  _videoCaptionsOn = !_videoCaptionsOn;
  saveVideoCaptionPrefs();
  applyVideoCaptionChrome();
  _videoCaptionIdx = -1;

  const host = document.getElementById('video-captions');
  const line = document.getElementById('video-caption-line');
  if (host && line) {
    clearTimeout(_videoCaptionFlashTimer);
    host.hidden = false;
    line.textContent = _videoCaptionsOn ? 'Captions on' : 'Captions off';
    line.classList.remove('on');
    void line.offsetWidth;
    line.classList.add('on');
    _videoCaptionFlashTimer = setTimeout(() => {
      _videoCaptionFlashTimer = null;
      _videoCaptionIdx = -1;
      const playerEl = document.getElementById('video-win-player');
      line.classList.remove('on');
      line.textContent = '';
      updateVideoCaptions(playerEl ? playerEl.currentTime : 0);
    }, 1100);
  } else {
    const playerEl = document.getElementById('video-win-player');
    updateVideoCaptions(playerEl ? playerEl.currentTime : 0);
  }
}

function hideVideoCaptionSettings() {
  const panel = document.getElementById('video-caption-settings');
  if (panel) {
    panel.hidden = true;
    panel.classList.remove('open');
  }
  document.getElementById('video-btn-cc-settings')?.classList.remove('active');
}

function toggleVideoCaptionSettings(force) {
  const panel = document.getElementById('video-caption-settings');
  if (!panel) return;
  if (!_videoCaptionLines.length) {
    hydrateVideoLyrics();
    const entry = VIDEOS[_videoIdx];
    _videoCaptionLines = lyricsForVideoEntry(entry).slice().sort((a, b) => (a.time || 0) - (b.time || 0));
    applyVideoCaptionChrome();
  }
  if (!_videoCaptionLines.length) return;
  const shouldOpen = typeof force === 'boolean' ? force : panel.hidden;
  panel.hidden = !shouldOpen;
  panel.classList.toggle('open', shouldOpen);
  document.getElementById('video-btn-cc-settings')?.classList.toggle('active', shouldOpen);
}

loadVideoCaptionPrefs();
hydrateVideoLyrics();

let _videoPremuteVol = 100;
let _videoUserMuted = false;

function setVideoVolume(pct) {
  const player = document.getElementById('video-win-player');
  const volSlider = document.getElementById('video-vol-slider');
  if (!player) return;
  pct = Math.max(0, Math.min(100, pct));
  player.volume = pct / 100;
  player.muted = pct === 0;
  _videoUserMuted = pct === 0;
  if (volSlider) volSlider.style.setProperty('--vol-pct', pct + '%');
  syncVideoUi();
}

(function initVideoPlayer() {
  const player = document.getElementById('video-win-player');
  const body = document.querySelector('#video-win .win-body');
  const seek = document.getElementById('video-seek');
  const volSlider = document.getElementById('video-vol-slider');
  const closeBtn = document.getElementById('close-video-win');
  const playBtnEl = document.getElementById('video-btn-play');
  const progressRail = document.getElementById('video-progress-rail');
  if (!player || !body) return;

  applyNativeDeviceVideoAttrs(player);

  if (closeBtn) closeBtn.addEventListener('click', closeVideoWin);

  const aiBadge = document.getElementById('video-ai-badge');
  const aiDisclaimer = document.getElementById('video-ai-disclaimer');
  if (aiBadge && aiDisclaimer) {
    aiBadge.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = aiDisclaimer.classList.toggle('open');
      aiBadge.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!aiDisclaimer.classList.contains('open')) return;
      if (e.target.closest('#video-ai-badge') || e.target.closest('#video-ai-disclaimer')) return;
      aiDisclaimer.classList.remove('open');
      aiBadge.setAttribute('aria-expanded', 'false');
    });
  }

  if (playBtnEl) {
    playBtnEl.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (useNativeDeviceVideoPlayer()) _videoUserExitedFs = false;
      toggleVideoPlayback();
    });
  }

  player.addEventListener('play', () => {
    syncVideoUi();
    if (_videoNudgePaint) return;
    if (!useNativeDeviceVideoPlayer()) return;
    if (_videoUserExitedFs) return;
    if (!isNativeVideoElementFullscreen(player)) requestNativeDeviceVideoFullscreen();
  });
  player.addEventListener('webkitbeginfullscreen', () => {
    _videoFsPending = false;
    syncVideoFullscreenUi();
  });
  player.addEventListener('webkitendfullscreen', () => {
    _videoUserExitedFs = true;
    _videoFsPending = false;
    syncVideoFullscreenUi();
  });
  player.addEventListener('pause', () => {
    syncVideoUi();
    if (_videoNudgePaint) return;
    if (!isVideoFullscreenActive()) {
      openVideoFsChrome();
      if (_videoFsHideTimer) { clearTimeout(_videoFsHideTimer); _videoFsHideTimer = null; }
    }
  });
  player.addEventListener('timeupdate', scheduleSyncVideoUi);
  player.addEventListener('loadedmetadata', syncVideoUi);
  player.addEventListener('volumechange', syncVideoUi);
  player.addEventListener('ended', () => {
    syncVideoUi();
    if (!isVideoFullscreenActive()) {
      openVideoFsChrome();
      if (_videoFsHideTimer) { clearTimeout(_videoFsHideTimer); _videoFsHideTimer = null; }
    }
  });

  const videoWin = document.getElementById('video-win');
  if (videoWin && typeof ResizeObserver !== 'undefined') {
    let roTimer;
    const ro = new ResizeObserver(() => {
      clearTimeout(roTimer);
      roTimer = setTimeout(() => nudgeVideoPaint(player), 100);
    });
    ro.observe(videoWin);
  }

  player.addEventListener('click', (e) => {
    if (e.target !== player) return;
    if (isVideoChromeIdleArmed() && !_videoFsChromeOpen) {
      openVideoFsChrome();
      bumpVideoFsMouseIdle();
    }
    if (useNativeDeviceVideoPlayer() && player.paused) _videoUserExitedFs = false;
    toggleVideoPlayback();
  });

  let _videoLastTap = 0;
  player.addEventListener('dblclick', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleVideoFullscreen();
  });
  /* iOS / touch: treat rapid second tap as double-tap fullscreen */
  player.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'mouse') return;
    const now = performance.now();
    if (now - _videoLastTap < 320) {
      _videoLastTap = 0;
      toggleVideoFullscreen();
    } else {
      _videoLastTap = now;
    }
  });

  if (seek) {
    const setSeekDrag = (on) => {
      if (progressRail) progressRail.classList.toggle('dragging', on);
    };
    const seekPreview = document.getElementById('video-seek-preview');
    const showVideoSeekPreview = (clientX) => {
      if (!seekPreview || !progressRail) return;
      const dur = player.duration;
      const r = progressRail.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
      seekPreview.textContent = isFinite(dur) && dur > 0 ? fmtTime(frac * dur) : '--:--';
      seekPreview.style.display = 'block';
      const half = (seekPreview.offsetWidth || 36) / 2;
      const x = Math.max(half, Math.min(r.width - half, clientX - r.left));
      seekPreview.style.left = x + 'px';
    };
    const hideVideoSeekPreview = () => {
      if (seekPreview) seekPreview.style.display = 'none';
    };
    seek.addEventListener('pointerdown', () => setSeekDrag(true));
    seek.addEventListener('pointerup', () => setSeekDrag(false));
    seek.addEventListener('pointercancel', () => setSeekDrag(false));
    seek.addEventListener('input', () => {
      const dur = player.duration;
      if (isFinite(dur) && dur > 0) {
        player.currentTime = (parseInt(seek.value, 10) / 1000) * dur;
      }
      syncVideoUi();
    });
    if (progressRail) {
      progressRail.addEventListener('pointermove', (e) => showVideoSeekPreview(e.clientX));
      progressRail.addEventListener('pointerleave', () => {
        if (!progressRail.classList.contains('dragging')) hideVideoSeekPreview();
      });
      progressRail.addEventListener('pointerup', hideVideoSeekPreview);
    }
  }

  if (volSlider) {
    volSlider.addEventListener('input', () => {
      _videoUserMuted = false;
      setVideoVolume(parseInt(volSlider.value, 10));
    });
    volSlider.addEventListener('pointerdown', () => {
      volSlider.closest('.volume-module')?.classList.add('slider-active');
    });
    const clearVolActive = () => volSlider.closest('.volume-module')?.classList.remove('slider-active');
    volSlider.addEventListener('pointerup', clearVolActive);
    volSlider.addEventListener('pointercancel', clearVolActive);
  }

  document.addEventListener('fullscreenchange', syncVideoFullscreenUi);
  document.addEventListener('webkitfullscreenchange', syncVideoFullscreenUi);

  body.addEventListener('click', (e) => {
    if (e.target.closest('#video-btn-play')) return;

    const volWrap = e.target.closest('#video-vol-icon-wrap');
    if (volWrap) {
      e.stopPropagation();
      e.stopImmediatePropagation();
      toggleVideoMute();
      return;
    }

    const downloadBtn = e.target.closest('#video-btn-download');
    if (downloadBtn) {
      e.stopPropagation();
      e.stopImmediatePropagation();
      downloadCurrentVideo();
      return;
    }

    const shareBtn = e.target.closest('#video-btn-share');
    if (shareBtn) {
      e.stopPropagation();
      e.stopImmediatePropagation();
      const entry = VIDEOS[_videoIdx];
      const slug = entry?.slug;
      if (!slug) return;
      const url = videoShareUrl(slug);
      const originalHTML = shareBtn.innerHTML;
      const copy = () => {
        shareBtn.classList.add('copied');
        shareBtn.innerHTML = '<span style="font-size:11px;margin-right:4px;">Copied</span><span class="material-symbols-outlined" style="font-size:15px">check</span>';
        setTimeout(() => {
          shareBtn.innerHTML = originalHTML;
          shareBtn.classList.remove('copied');
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(copy).catch(() => prompt('Copy this link:', url));
      } else {
        prompt('Copy this link:', url);
      }
      return;
    }

    const fsBtn = e.target.closest('#video-btn-fullscreen');
    if (fsBtn) {
      e.stopPropagation();
      e.stopImmediatePropagation();
      toggleVideoFullscreen();
      return;
    }

  });

  const sizeEl = document.getElementById('video-caption-size');
  const styleEl = document.getElementById('video-caption-style');
  const posEl = document.getElementById('video-caption-pos');
  const onCaptionPrefChange = () => {
    _videoCaptionPrefs = {
      size: sizeEl?.value || 'md',
      style: styleEl?.value || 'subtle',
      pos: posEl?.value || 'bottom',
    };
    saveVideoCaptionPrefs();
    applyVideoCaptionChrome();
  };
  sizeEl?.addEventListener('change', onCaptionPrefChange);
  styleEl?.addEventListener('change', onCaptionPrefChange);
  posEl?.addEventListener('change', onCaptionPrefChange);

  const ccBtnDirect = document.getElementById('video-btn-cc');
  const ccSettingsDirect = document.getElementById('video-btn-cc-settings');
  ccBtnDirect?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleVideoCaptionsOn();
  });
  ccSettingsDirect?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleVideoCaptionSettings();
  });

  document.addEventListener('click', (e) => {
    const panel = document.getElementById('video-caption-settings');
    if (!panel || panel.hidden) return;
    if (e.target.closest('#video-caption-settings') || e.target.closest('#video-btn-cc-settings')) return;
    hideVideoCaptionSettings();
  });
  hydrateVideoLyrics();
  applyVideoCaptionChrome();

  document.addEventListener('keydown', e => {
    const win = document.getElementById('video-win');
    if (!win || win.style.display !== 'flex') return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
    const imgWin = document.getElementById('image-win');
    if (imgWin && imgWin.style.display === 'flex') return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (isVideoFullscreenActive()) {
        toggleVideoFullscreen();
      } else {
        closeVideoWin();
      }
    } else if (e.key === ' ') {
      e.preventDefault();
      toggleVideoPlayback();
      if (isVideoChromeIdleArmed()) revealVideoChromeFromActivity();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekVideoBy(-5);
      if (isVideoChromeIdleArmed()) revealVideoChromeFromActivity();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekVideoBy(5);
      if (isVideoChromeIdleArmed()) revealVideoChromeFromActivity();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleVideoFullscreen();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleVideoMute();
    } else if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      toggleVideoCaptionsOn();
      if (isVideoChromeIdleArmed()) revealVideoChromeFromActivity();
    }
  });

  setVideoVolume(100);
})();

/* ── VIDEO SHARE LINKS (/video/slug, #video/slug) ── */
function handleVideoRouting() {
  let slug = null;

  if (window.location.pathname.startsWith('/video/')) {
    slug = window.location.pathname.replace('/video/', '').replace(/\/$/, '');
    history.replaceState(null, '', `/#video/${slug}`);
  } else if (location.hash.startsWith('#video/')) {
    slug = location.hash.replace('#video/', '');
  }

  if (!slug) return;

  const openShared = () => {
    const idx = findVideoBySlug(slug);
    if (idx === -1) return;
    setGalleryTab('videos');
    const gw = document.getElementById('gallery-win');
    if (gw && gw.style.display !== 'flex') {
      gw.style.display = 'flex';
      const btn = document.getElementById('btn-gallery');
      if (btn) btn.classList.add('win-open');
    }
    openVideoWin(idx);
  };

  openShared();
  setTimeout(openShared, 280);
}

window.addEventListener('hashchange', handleVideoRouting);
window.addEventListener('load', handleVideoRouting);

/* Gallery now uses the same native scroller as the tracklist (see .no-scrollbar in CSS + matching HTML structure).
   No custom DOM scrollbar or JS updates needed anymore. */