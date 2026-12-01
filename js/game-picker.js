/* Dock game picker: a small caret on the DemoBoy dock button opens "Choose a game".
   The main button is untouched (one tap still opens DemoBoy). The picker is an undimmed overlay. */
(function () {
  'use strict';
  var IDS = ['btn-demoboy', 'btn-mob-demoboy'];
  var CSS = '' +
    '.gp-caret{position:absolute;top:0;right:0;width:24px;height:22px;display:grid;place-items:start end;padding:2px 4px 0 0;box-sizing:border-box;z-index:5;cursor:pointer;color:rgba(214,196,255,.78);font:700 13px/1 system-ui,sans-serif;-webkit-tap-highlight-color:transparent;border-radius:0 10px 0 8px}' +
    '.gp-caret:hover,.gp-caret:focus-visible,.gp-caret[aria-expanded="true"]{color:#fff;background:rgba(123,47,255,.28);outline:none}' +
    '.gp-caret svg{width:11px;height:11px;display:block;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}' +
    '.gp-caret[aria-expanded="true"] svg{transform:rotate(180deg)}' +
    '.gp-pop{position:fixed;z-index:9000;box-sizing:border-box;width:min(300px,calc(100vw - 16px));padding:8px;border-radius:16px;background:rgba(7,4,20,.94);backdrop-filter:blur(22px) saturate(1.7);-webkit-backdrop-filter:blur(22px) saturate(1.7);border:1px solid rgba(123,47,255,.4);box-shadow:0 14px 36px rgba(0,0,0,.55),0 0 24px rgba(123,47,255,.18);display:flex;flex-direction:column;gap:4px;opacity:0;transform:translateY(6px);transition:opacity .14s,transform .14s}' +
    '.gp-pop.on{opacity:1;transform:none}' +
    '.gp-pop[hidden]{display:none}' +
    '.gp-kick{font:700 10px/1 system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(190,160,255,.7);padding:4px 8px 6px}' +
    '.gp-item{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:11px;color:#c9e7ff;text-decoration:none;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);min-height:44px;-webkit-tap-highlight-color:transparent}' +
    '.gp-item:hover,.gp-item:focus-visible{background:rgba(123,47,255,.2);border-color:rgba(167,123,255,.5);outline:none}' +
    '.gp-item svg{width:24px;height:24px;flex:0 0 24px}' +
    '.gp-item b{display:block;font:700 12px/1.2 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}' +
    '.gp-item span{display:block;margin-top:2px;font:500 11px/1.25 system-ui,sans-serif;color:rgba(196,220,255,.62)}';
  var DM = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect x="16" y="8" width="68" height="84" rx="12" fill="#1a0b33" stroke="#a77bff" stroke-width="6"/><path d="M34 70V30L50 52 66 30V70" fill="none" stroke="#ff7ac2" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  var pop, openFor = null;

  function build(src) {
    var mark = src.querySelector('svg.demoboy-mark');
    pop = document.createElement('div');
    pop.className = 'gp-pop';
    pop.id = 'game-picker';
    pop.hidden = true;
    pop.setAttribute('role', 'menu');
    pop.setAttribute('aria-label', 'Choose a game');
    pop.innerHTML =
      '<div class="gp-kick">Choose a game</div>' +
      '<a class="gp-item" role="menuitem" href="https://www.anchorturtle.com/demoboy/" target="_blank" rel="noopener">' + (mark ? mark.outerHTML : '') +
      '<div><b>DemoBoy</b><span>The Madness Within \u2014 play now</span></div></a>' +
      '<a class="gp-item" role="menuitem" href="https://www.anchorturtle.com/demomon/" target="_blank" rel="noopener">' + DM +
      '<div><b>DemoMon</b><span>Spin-off \u2014 in development</span></div></a>';
    pop.addEventListener('click', function (e) { if (e.target.closest('.gp-item')) close(false); });
    document.body.appendChild(pop);
  }

  function place(btn) {
    var r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var w = pop.offsetWidth, left = Math.min(Math.max(8, r.right - w), vw - w - 8);
    pop.style.left = left + 'px';
    pop.style.bottom = Math.max(8, vh - r.top + 10) + 'px';
  }

  function open(caret) {
    var btn = caret.parentNode;
    if (!btn.offsetWidth) return;
    if (!pop) build(btn);
    pop.hidden = false;
    place(btn);
    void pop.offsetWidth;
    pop.classList.add('on');
    caret.setAttribute('aria-expanded', 'true');
    openFor = caret;
  }

  function close(refocus) {
    if (!openFor) return;
    var c = openFor;
    openFor = null;
    c.setAttribute('aria-expanded', 'false');
    pop.classList.remove('on');
    pop.hidden = true;
    if (refocus) c.focus();
  }

  function toggle(caret) { if (openFor === caret) close(false); else { close(false); open(caret); } }

  function init() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    IDS.forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      var c = document.createElement('span');
      c.className = 'gp-caret';
      c.setAttribute('role', 'button');
      c.setAttribute('tabindex', '0');
      c.setAttribute('aria-haspopup', 'true');
      c.setAttribute('aria-expanded', 'false');
      c.setAttribute('aria-controls', 'game-picker');
      c.setAttribute('aria-label', 'Choose a game');
      c.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';
      c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(c); });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(c); }
      });
      btn.appendChild(c);
    });
    document.addEventListener('pointerdown', function (e) {
      if (!openFor) return;
      if (e.target.closest('.gp-pop') || e.target.closest('.gp-caret')) return;
      close(false);
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openFor) { e.stopPropagation(); close(true); } }, true);
    window.addEventListener('resize', function () { close(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
