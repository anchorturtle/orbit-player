/* Shared helpers for the DemoMon site (home + guide). Data comes from data.js (window.DM). */
(function(){
const DM = window.DM;
const T = DM.typeOrder;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mult1 = (a, d) => { const r = DM.chart[a] && DM.chart[a][d]; return r === undefined ? 1 : r; };
const mult = (a, defTypes) => defTypes.reduce((m, d) => m * mult1(a, d), 1);
const byId = Object.fromEntries(DM.demons.map(d => [d.id, d]));
const STAT = ['HP','Attack','Defense','Speed'];
const STAT_SHORT = ['HP','ATK','DEF','SPD'];
const ORBS = [
  {id:'starter', name:'Soul Orb', m:1, img:'/demomon/assets/orb-starter.webp'},
  {id:'greater', name:'Greater Orb', m:1.5, img:'/demomon/assets/orb-greater.webp'},
  {id:'grand', name:'Grand Orb', m:2, img:'/demomon/assets/orb-grand.webp'},
  {id:'sovereign', name:'Sovereign Orb', m:Infinity, img:'/demomon/assets/orb-sovereign.webp'},
];
const ink = hex => { const n = parseInt(hex.slice(1),16), r = n>>16, g = (n>>8)&255, b = n&255; return (0.299*r + 0.587*g + 0.114*b) > 140 ? '#000' : '#fff'; };
function typeChip(t){ return `<span class="tchip" style="--tc:${DM.types[t]};color:${ink(DM.types[t])}">${cap(t)}</span>`; }
function artHTML(d, cls=''){
  if (d.art) return `<img class="${d.art.includes('/tok-')?'tok ':d.art.includes('/card-')?'real ':''}${cls}" src="${d.art}" alt="" loading="lazy">`;
  return `<span class="noart ${cls}" style="--tc:${DM.types[d.types[0]]}" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M30 38 L22 8 L42 30 M70 38 L78 8 L58 30" fill="currentColor"/><circle cx="50" cy="58" r="32" fill="currentColor"/><path d="M34 54 l12 6 l-12 4 Z M66 54 l-12 6 l12 4 Z" fill="var(--void)"/></svg></span>`;
}
/* Defensive profile: multiplier from each attacking type */
function defense(d){ const out = {}; T.forEach(a => out[a] = mult(a, d.types)); return out; }
/* Soul Orb odds */
function hpFactor(hpPct){ return 0.30 + (1 - hpPct/100) * 0.85; }
function catchChance(rate, hpPct, status, orbM, possessor){
  const st = status === 'asleep' ? 1.6 : status === 'other' ? 1.25 : 1;
  let start = Math.min(0.95, rate * st * hpFactor(hpPct) + 0.05);
  if (possessor) start = Math.min(0.95, start + 0.25);
  if (orbM === Infinity) return 1;
  return Math.min(0.98, start * orbM);
}
/* Orb calculator widget: mount(el, {onSeal}) */
function orbCalc(el, opts={}){
  const wild = DM.demons.filter(d => !d.starter && d.evoFrom === '');
  el.innerHTML = `
  <div class="oc-stage">
    <div class="oc-foe"><div class="oc-art" data-r="art"></div><p class="oc-name" data-r="name"></p></div>
    <div class="oc-orb" data-r="orbWrap"><img data-r="orbImg" src="${ORBS[0].img}" alt=""></div>
    <div class="oc-stamp" data-r="stamp" hidden></div>
  </div>
  <div class="oc-panel">
    <label>Wild demon<select data-r="foe">${wild.map(d=>`<option value="${d.id}">${esc(d.name)} (catch rate ${Math.round(d.catch*100)}%)</option>`).join('')}</select></label>
    <label>HP left <output data-r="hpO">35%</output><input type="range" data-r="hp" min="1" max="100" value="35"></label>
    <div class="seg" role="group" aria-label="Status" data-r="st">
      <button type="button" data-v="none" class="on">No status</button><button type="button" data-v="other">Burned, Shocked…</button><button type="button" data-v="asleep">Asleep</button>
    </div>
    <div class="orbs" role="group" aria-label="Orb" data-r="orbs">${ORBS.map((o,i)=>`<button type="button" data-i="${i}" class="${i?'':'on'}"><img src="${o.img}" alt=""><span>${o.name}</span></button>`).join('')}</div>
    <div class="oc-odds"><span data-r="pct">0%</span><small>chance to seal</small><div class="oc-bar"><i data-r="bar"></i></div></div>
    <p class="oc-shakes" data-r="msg">Each shake is one passed check.</p>
    <button class="btn btn-hot oc-fire" type="button" data-r="fire">Fire the orb</button>
  </div>`;
  const r = n => el.querySelector(`[data-r="${n}"]`);
  let st = 'none', orb = 0, busy = false;
  const foe = () => byId[r('foe').value];
  function update(){
    const d = foe(), hp = +r('hp').value;
    r('hpO').textContent = hp + '%';
    r('art').innerHTML = artHTML(d); r('name').innerHTML = esc(d.name) + ' ' + d.types.map(typeChip).join('');
    const p = catchChance(d.catch, hp, st, ORBS[orb].m, false);
    r('pct').textContent = Math.round(p*100) + '%'; r('bar').style.width = (p*100) + '%';
    r('orbImg').src = ORBS[orb].img;
    return p;
  }
  r('foe').addEventListener('change', () => { r('stamp').hidden = true; update(); });
  r('hp').addEventListener('input', update);
  r('st').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; st = b.dataset.v; r('st').querySelectorAll('button').forEach(x => x.classList.toggle('on', x===b)); update(); });
  r('orbs').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; orb = +b.dataset.i; r('orbs').querySelectorAll('button').forEach(x => x.classList.toggle('on', x===b)); update(); });
  r('fire').addEventListener('click', () => {
    if (busy) return; busy = true; r('fire').disabled = true;
    const p = update(), per = Math.pow(p, 1/3), d = foe();
    const wrap = r('orbWrap'), stamp = r('stamp'); stamp.hidden = true;
    wrap.className = 'oc-orb fly';
    let passed = 0; const msg = r('msg'); msg.textContent = 'The orb is pulling…';
    const shake = () => {
      if (passed === 3) { wrap.className = 'oc-orb lock'; stamp.textContent = 'Sealed'; stamp.className = 'oc-stamp ok'; stamp.hidden = false; msg.textContent = `${d.name}'s soul is now yours.`; busy = false; r('fire').disabled = false; opts.onSeal && opts.onSeal(d.id); return; }
      if (Math.random() < per) { passed++; wrap.className = 'oc-orb hover'; void wrap.offsetWidth; wrap.className = 'oc-orb hover shake'; msg.textContent = `Shake ${passed} of 3…`; setTimeout(shake, 750); }
      else { wrap.className = 'oc-orb burst'; stamp.textContent = 'Broke free'; stamp.className = 'oc-stamp bad'; stamp.hidden = false; msg.textContent = `${d.name} tore loose after ${passed} shake${passed===1?'':'s'}.`; busy = false; r('fire').disabled = false; }
    };
    setTimeout(shake, 700);
  });
  update();
}
window.DMX = { ink, DM, T, cap, esc, mult, mult1, byId, STAT, STAT_SHORT, ORBS, typeChip, artHTML, defense, catchChance, orbCalc };
})();
