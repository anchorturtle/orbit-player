{
const { ink, DM, T, cap, esc, mult, mult1, byId, STAT, STAT_SHORT, typeChip, artHTML, defense, orbCalc } = window.DMX;
const $ = s => document.querySelector(s);
const D = DM.demons;
const syncTocOffset = () => {
  const h = document.querySelector('.top');
  if (h) document.documentElement.style.setProperty('--toc-top', Math.round(h.getBoundingClientRect().height) + 'px');
};
syncTocOffset();
addEventListener('resize', syncTocOffset);
addEventListener('load', syncTocOffset);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncTocOffset);


/* ---------- tabs ---------- */
const TABS = [...document.querySelectorAll('#gTabs a')].map(a => a.dataset.tab);
function show(tab){
  if (!TABS.includes(tab)) tab = 'basics';
  document.querySelectorAll('.g-panel').forEach(p => p.hidden = p.dataset.panel !== tab);
  document.querySelectorAll('#gTabs a').forEach(a => { a.classList.toggle('on', a.dataset.tab === tab); a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'); });
  const cur = document.querySelector('#gTabs a.on');
  const label = document.getElementById('gTocCurrent');
  if (label && cur) label.textContent = cur.textContent;
  const toc = document.getElementById('gToc');
  const btn = document.getElementById('gTocToggle');
  if (toc && innerWidth < 900) {
    toc.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}
addEventListener('hashchange', () => show(location.hash.slice(1)));
show(location.hash.slice(1));
document.getElementById('gTabs').addEventListener('click', e => {
  const a = e.target.closest('a[data-tab]');
  if (!a) return;
  if (location.hash.slice(1) === a.dataset.tab) show(a.dataset.tab);
});
const tocEl = document.getElementById('gToc');
const tocBtn = document.getElementById('gTocToggle');
if (tocBtn && tocEl) {
  tocBtn.addEventListener('click', () => {
    const open = tocEl.classList.toggle('open');
    tocBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}


/* ---------- stats tab ---------- */
const top = i => { const m = [...D].sort((a,b) => b.base[i]-a.base[i])[0]; return `${m.name} (${m.base[i]})`; };
$('#topHp').textContent = top(0); $('#topAtk').textContent = top(1); $('#topDef').textContent = top(2); $('#topSpd').textContent = top(3);
const statAt = (base, lv, v=1) => Math.floor((Math.floor(2*base*lv/100)+5) * v);
function sc(){ const b=+$('#scBase').value, l=+$('#scLv').value, v=+$('#scVice').value; $('#scBaseO').textContent=b; $('#scLvO').textContent=l; $('#scOut').textContent=statAt(b,l,v); }
['#scBase','#scLv','#scVice'].forEach(s => $(s).addEventListener('input', sc)); sc();
const SN = {hp:'HP', atk:'Attack', def:'Defense', spd:'Speed', spa:'Spell Attack'};
const vices = {};
D.forEach(d => { const k = d.vice.replace('*',''); (vices[k] ||= {up:d.up, down:d.down, list:[]}).list.push(d.name); });
$('#vices').innerHTML = Object.entries(vices).map(([k,v]) => `<div class="vice"><b>${cap(k)}</b><span class="up">+ ${SN[v.up]}</span><span class="down">− ${SN[v.down]}</span><small>${v.list.map(esc).join(', ')}</small></div>`).join('');

/* ---------- type chart ---------- */
const cell = m => m === 2 ? ['m2','2'] : m === 0.5 ? ['mh','½'] : m === 0 ? ['m0','0'] : ['m1',''];
const tchart = $('#tchart');
tchart.innerHTML = `<thead><tr><th class="corner-cell">Attack ↓ · Defend →</th>${T.map((t,j)=>`<th scope="col" data-c="${j}"><button type="button" class="th-btn" data-t="${t}" style="--tc:${DM.types[t]};color:${ink(DM.types[t])}">${cap(t)}</button></th>`).join('')}</tr></thead>
<tbody>${T.map((a,i)=>`<tr data-r="${i}"><th scope="row"><button type="button" class="th-btn" data-t="${a}" style="--tc:${DM.types[a]};color:${ink(DM.types[a])}">${cap(a)}</button></th>${T.map((d,j)=>{const [c,v]=cell(mult1(a,d));return `<td class="${c}" data-c="${j}" title="${cap(a)} into ${cap(d)}: ${mult1(a,d)}×">${v}</td>`;}).join('')}</tr>`).join('')}</tbody>`;
let hiT = null;
tchart.addEventListener('click', e => {
  const b = e.target.closest('.th-btn'); if (!b) return;
  const t = b.dataset.t; hiT = hiT === t ? null : t; const k = T.indexOf(t);
  tchart.querySelectorAll('tr').forEach(tr => tr.classList.toggle('hi', hiT && +tr.dataset.r === k));
  tchart.querySelectorAll('[data-c]').forEach(c => c.classList.toggle('hi', hiT && +c.dataset.c === k));
  document.querySelectorAll('.type-card').forEach(c => c.classList.toggle('on', c.dataset.t === hiT));
  if (hiT) document.querySelector(`.type-card[data-t="${t}"]`)?.scrollIntoView({behavior:'smooth', block:'nearest'});
});
const list = (arr) => arr.length ? arr.map(typeChip).join('') : '<em>none</em>';
$('#typeCards').innerHTML = T.map(t => {
  const strong = T.filter(d => mult1(t,d) === 2), weakInto = T.filter(d => mult1(t,d) === 0.5), none = T.filter(d => mult1(t,d) === 0);
  const fears = T.filter(a => mult1(a,t) === 2), shrugs = T.filter(a => mult1(a,t) === 0.5), immune = T.filter(a => mult1(a,t) === 0);
  const who = D.filter(d => d.types.includes(t)).map(d => d.name);
  return `<article class="type-card" data-t="${t}" style="--tc:${DM.types[t]}"><h3>${cap(t)}</h3>
  <dl><div><dt>Hits hard into</dt><dd>${list(strong)}</dd></div><div><dt>Resisted by</dt><dd>${list(weakInto)}</dd></div>${none.length?`<div><dt>Can't touch</dt><dd>${list(none)}</dd></div>`:''}
  <div><dt>Weak to</dt><dd>${list(fears)}</dd></div><div><dt>Resists</dt><dd>${list(shrugs)}</dd></div>${immune.length?`<div><dt>Immune to</dt><dd>${list(immune)}</dd></div>`:''}</dl>
  <p class="tc-who">${who.length ? who.map(esc).join(', ') : 'No demons yet'}</p></article>`;
}).join('');
$('#muAtk').innerHTML = T.map(t => `<option value="${t}">${cap(t)}</option>`).join('');
$('#muDef').innerHTML = D.map(d => `<option value="${d.id}">${esc(d.name)} (${d.types.map(cap).join('/')})</option>`).join('');
$('#muAtk').value = 'arc'; $('#muDef').value = 'drowlet';
function mu(){ const m = mult($('#muAtk').value, byId[$('#muDef').value].types);
  $('#muOut').textContent = (m === 0.5 ? '½' : m === 0.25 ? '¼' : m) + '×';
  $('#muWord').textContent = m >= 4 ? 'Devastating' : m >= 2 ? 'Weak spot' : m === 0 ? 'Passes right through' : m < 1 ? 'Resisted' : 'Normal hit';
  $('#muOut').className = m >= 2 ? 'hot' : m === 0 ? 'dead' : m < 1 ? 'cool' : ''; }
$('#muAtk').addEventListener('change', mu); $('#muDef').addEventListener('change', mu); mu();

/* ---------- demodex ---------- */
function profile(d){
  const p = defense(d), g = v => T.filter(t => p[t] === v);
  return {x4:g(4), x2:g(2), h:g(0.5), q:g(0.25), z:g(0)};
}
function renderDexTable(){
  const s = $('#dxSort').value, ty = $('#dxType').value;
  let rows = D.filter(d => !ty || d.types.includes(ty));
  rows.sort((a,b) => s==='no' ? a.no-b.no : s==='bst' ? b.bst-a.bst : s==='catch' ? b.catch-a.catch : b.base[+s]-a.base[+s]);
  $('#dexTable').innerHTML = `<thead><tr><th>#</th><th>Demon</th><th>Type</th><th>HP</th><th>ATK</th><th>DEF</th><th>SPD</th><th>Total</th></tr></thead><tbody>${rows.map(d=>`<tr data-id="${d.id}" tabindex="0" class="${d.id===cur?'on':''}"><td>${String(d.no).padStart(3,'0')}</td><td class="dn">${artHTML(d,'mini')}<span>${esc(d.name)}</span></td><td>${d.types.map(typeChip).join('')}</td>${d.base.map(v=>`<td class="num">${v}</td>`).join('')}<td class="num b">${d.bst}</td></tr>`).join('')}</tbody>`;
}
let cur = 'embrimp';
const HAB = {shore:'The shore', labpoint:'Behind the lab', wood:'The woods', hills:'The hills', slopes:'Volcano slopes'};
function detail(id){
  cur = id; const d = byId[id], p = profile(d), tag = DM.tagline[id];
  document.querySelectorAll('#dexTable tr').forEach(tr => tr.classList.toggle('on', tr.dataset.id === id));
  const evo = d.evoInto ? `Evolves into <b>${esc(byId[d.evoInto].name)}</b> at Lv ${d.evoLv}` : d.evoFrom ? `Evolves from <b>${esc(byId[d.evoFrom].name)}</b> at Lv 16` : 'Does not evolve';
  const hab = d.habitats.length ? d.habitats.map(h => HAB[h.h] + (h.w>1?' (common)':'')).join(', ') : (d.starter || d.evoFrom ? 'Starter line only' : 'Not found in the wild yet');
  $('#dexDetail').innerHTML = `
   <div class="dd-head" style="--tc:${DM.types[d.types[0]]}"><div class="dd-art">${artHTML(d)}</div>
     <div><p class="dd-no">#${String(d.no).padStart(3,'0')}${d.starter?' · Starter':''}</p><h3>${esc(d.name)}</h3><p>${d.types.map(typeChip).join('')}</p>${tag?`<p class="dd-tag">${esc(tag)}</p>`:''}</div></div>
   <p class="dd-dex">${esc(d.dex)}</p>
   <div class="dd-lv"><label for="ddLv">Stats at Lv <output id="ddLvO">16</output></label><input type="range" id="ddLv" min="1" max="50" value="16"></div>
   <div class="bars" id="ddBars"></div>
   <dl class="dd-facts">
     <div><dt>Weak to</dt><dd>${p.x4.map(t=>typeChip(t)+'<b class="x4">4×</b>').join('')}${list(p.x2)}</dd></div>
     <div><dt>Resists</dt><dd>${p.q.map(t=>typeChip(t)+'<b class="xq">¼</b>').join('')}${list(p.h)}</dd></div>
     ${p.z.length?`<div><dt>Immune to</dt><dd>${list(p.z)}</dd></div>`:''}
     <div><dt>Vice</dt><dd>${cap(d.vice.replace('*',''))}: +${SN[d.up]}, −${SN[d.down]}</dd></div>
     <div><dt>Catch rate</dt><dd>${Math.round(d.catch*100)}%</dd></div>
     <div><dt>XP yield</dt><dd>${d.xp}</dd></div>
     <div><dt>Evolution</dt><dd>${evo}</dd></div>
     <div><dt>Found</dt><dd>${hab}</dd></div>
   </dl>
   <h4>Moves</h4><ol class="moves">${d.moves.map(([lv,n])=>`<li><span>Lv ${lv}</span>${esc(n)}</li>`).join('')}</ol>`;
  const bars = () => { const lv = +$('#ddLv').value; $('#ddLvO').textContent = lv;
    const vm = i => (['hp','atk','def','spd'][i] === d.up ? 1.1 : ['hp','atk','def','spd'][i] === d.down ? 0.9 : 1);
    $('#ddBars').innerHTML = d.base.map((b,i)=>`<div class="bar"><span>${STAT_SHORT[i]}</span><div class="track"><i style="width:${b}%"></i></div><b>${b}</b><em>${i===0?'base':statAt(b,lv,vm(i))}</em></div>`).join(''); };
  $('#ddLv').addEventListener('input', bars); bars();
}
$('#dxType').innerHTML += T.map(t => `<option value="${t}">${cap(t)}</option>`).join('');
$('#dxSort').addEventListener('change', renderDexTable); $('#dxType').addEventListener('change', renderDexTable);
$('#dexTable').addEventListener('click', e => { const tr = e.target.closest('tr[data-id]'); if (tr) { detail(tr.dataset.id); if (innerWidth < 900) $('#dexDetail').scrollIntoView({behavior:'smooth'}); } });
$('#dexTable').addEventListener('keydown', e => { if (e.key === 'Enter') { const tr = e.target.closest('tr[data-id]'); if (tr) detail(tr.dataset.id); } });
renderDexTable(); detail(cur);

/* ---------- strategy: starters ---------- */
const wildPool = D.filter(d => d.habitats.length);
$('#starterStrat').innerHTML = D.filter(d => d.starter).map(s => {
  const e = byId[s.evoInto], opp = D.find(o => o.starter && o.name === ({embrimp:'Miregill',drowlet:'Brimkin',thornkin:'Fritzel',voltrix:'Thornling'})[s.id]);
  const ps = profile(s), pe = profile(e);
  const threats = [...new Set([...ps.x4, ...ps.x2])];
  const covers = wildPool.map(w => ({w, score: threats.reduce((a,t) => a + mult(t, w.types), 0)})).sort((a,b) => a.score-b.score || b.w.bst-a.w.bst).slice(0,3);
  const hits = T.filter(t => s.types.some(st => mult1(st, t) === 2));
  const vsOpp = Math.max(...s.types.map(t => mult(t, opp.types)));
  return `<article class="ss" style="--tc:${DM.types[s.types[0]]}">
    <div class="ss-art">${artHTML(s)}</div>
    <div class="ss-body"><h3>${esc(s.name)} <small>→ ${esc(e.name)} at 16</small></h3>
      <p>${s.types.map(typeChip).join('')} <span class="arrow">→</span> ${e.types.map(typeChip).join('')}</p>
      <dl>
        <div><dt>Hits hard into</dt><dd>${list(hits)}</dd></div>
        <div><dt>Watch out for</dt><dd>${list(threats)}</dd></div>
        <div><dt>After evolving, weak to</dt><dd>${list([...pe.x4,...pe.x2])}</dd></div>
        <div><dt>First fight</dt><dd>${esc(opp.name)} fights you. Your best hit on it is ${vsOpp === 0.5 ? '½' : vsOpp}×.</dd></div>
        <div><dt>Good early catches</dt><dd>${covers.map(c=>`<b>${esc(c.w.name)}</b>`).join(', ')}: they shrug off what threatens ${esc(s.name)}.</dd></div>
      </dl></div></article>`;
}).join('');

/* ---------- where ---------- */
$('#habitats').innerHTML = DM.habitats.map(h => {
  const ws = D.flatMap(d => d.habitats.filter(x => x.h === h.id).map(x => ({d, w:x.w})));
  const tot = ws.reduce((a,x) => a + x.w, 0);
  return `<article class="hab ${h.id==='shore'?'sand':''}"><h3>${HAB[h.id]}</h3><p class="hab-cap">${h.cap} out at once</p>
   <ul>${ws.sort((a,b)=>b.w-a.w).map(x=>`<li>${artHTML(x.d,'mini')}<span>${esc(x.d.name)}</span><div class="track"><i style="width:${x.w/tot*100}%"></i></div><b>${Math.round(x.w/tot*100)}%</b></li>`).join('')}</ul></article>`;
}).join('');

/* ---------- catch ---------- */
orbCalc($('#orbCalcGuide'));

/* ---------- leveling ---------- */
const xpNeed = L => Math.floor((L <= 7 ? 0.45 + 0.07*L : 1) * (30 + 9 * Math.pow(L, 1.85)));
const maxN = xpNeed(40);
$('#xpBars').innerHTML = [1,5,10,15,16,20,25,30,35,40].map(L => `<div class="bar"><span>Lv ${L}</span><div class="track"><i style="width:${xpNeed(L)/maxN*100}%"></i></div><b>${xpNeed(L).toLocaleString()}</b></div>`).join('');
$('#xpFoe').innerHTML = wildPool.sort((a,b)=>b.xp-a.xp).map(d => `<option value="${d.id}">${esc(d.name)} (yield ${d.xp})</option>`).join('');
function xp(){ const L = +$('#xpLv').value, f = byId[$('#xpFoe').value], tr = +$('#xpTr').value; $('#xpLvO').textContent = L;
  const gain = Math.max(1, Math.floor(f.xp * L / 6 * tr)); const n = Math.ceil(xpNeed(L) / gain);
  $('#xpOut').textContent = n; $('#xpSmall').textContent = `fight${n===1?'':'s'} to reach Lv ${L+1} (${gain} XP each, foe at your level)`; }
['#xpLv','#xpFoe','#xpTr'].forEach(s => $(s).addEventListener('input', xp)); xp();

/* ---------- status ---------- */
const SC = {Burned:'#FF3B4E', Spored:'#2F8F5B', Shocked:'#9BFBFB', Asleep:'#6B3FA0', Hexed:'#CB0464'};
$('#statusGrid').innerHTML = DM.statuses.map(([n, what, dur, cure]) => `<article class="status" style="--tc:${SC[n]}"><h3>${n}</h3><p>${esc(what)}</p><dl><div><dt>Lasts</dt><dd>${esc(dur === 'No timer found' ? 'Until cured' : dur)}</dd></div><div><dt>Cure</dt><dd>${esc(cure)}</dd></div></dl></article>`).join('');
}
