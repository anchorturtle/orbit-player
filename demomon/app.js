{
/* ---------- data ---------- */
const MONS = [
  {id:'brimkin', name:'Brimkin', type:'Infernal', starter:true, tag:'Plays to the crowd.', line:['Brimkin','Brimbrawl','Hellbrand'], final:'Infernal/Brute', rival:'miregill',
   note:'A cocky hothead born in a lava vent. Struts after every hit and sulks with its back turned when benched.', role:'Fast brawler', art:'assets/card-brimkin.webp', big:'assets/card-brimkin.webp'},
  {id:'miregill', name:'Miregill', type:'Abyssal', starter:true, tag:'Sings you under.', line:['Miregill','Miresnap','Dreadtide'], final:'Abyssal/Wyrm', rival:'brimkin',
   note:'Grins like it knows how the story ends. Rides in on the tide and drags the tide back out with it.', role:'Slow spell tank', art:'assets/card-miregill.webp', big:'assets/card-miregill.webp'},
  {id:'thornling', name:'Thornling', type:'Fungal', starter:true, tag:'Waves. Never blinks.', line:['Thornling','Thorncrown','Rotmonarch'], final:'Fungal/Hex', rival:'fritzel',
   note:'Wears a sweater of jagged leaves. Its legs are roots, so it never walks: it grows toward you instead. Addicted to growing.', role:'Status and attrition', art:'assets/card-thornling.webp', big:'assets/card-thornling.webp'},
  {id:'fritzel', name:'Fritzel', type:'Arc', starter:true, tag:'Always moves first.', line:['Fritzel','Haywyre','Gridfiend'], final:'Arc', rival:'thornling',
   note:'Hatched beside a downed power line. Its face is a TV full of static and it skips frames when it moves.', role:'Glass-cannon speedster', art:'assets/card-fritzel.webp', big:'assets/card-fritzel.webp'},
  {id:'swoopimp', name:'Swoopimp', tag:'Dives first, aims later.', note:'Hangs upside down in the palms over the beach and drops on anything shiny.'},
  {id:'chainimp', name:'Chainimp', tag:'Wears somebody’s skull.', note:'Won’t say whose. Rattles when it laughs.'},
  {id:'sandhop', name:'Sandhop', tag:'Swims through sand.', note:'Surfaces under beach towels. The lemon sand is its ocean.'},
  {id:'emptycoat', name:'Emptycoat', tag:'Clocked out. Kept walking.', note:'A lab coat that left Advance Biolabs without its scientist. Still checks its phone.'},
  {id:'hermitch', name:'Hermitch', tag:'Lives in its own itch.', note:'Carries its shell like a grudge and pokes out on bubble stalks.'},
  {id:'specimite', name:'Specimite', tag:'Ate its own label.', note:'Escaped its specimen jar and is still wearing the lid.', big:'assets/card-specimite.webp'},
  {id:'needlimp', name:'Needlimp', tag:'Took a souvenir.', note:'Walked out of the lab with a syringe and won’t give it back.'},
  {id:'gullgrim', name:'Gullgrim', tag:'Steals off towels.', note:'Wears everything it has ever stolen around its neck.'},
  {id:'teethlet', name:'Teethlet', tag:'Don’t sit on it.', note:'Looks exactly like a rock until it doesn’t.', big:'assets/card-teethlet.webp'},
  {id:'stoopowl', name:'Stoopowl', tag:'Never hoots first.', note:'Perches on porch rails and stares until you leave.'},
  {id:'anchorback', name:'Anchorback', tag:'Sinks on purpose.', note:'Waits on the sea floor for boats to come to it.'},
  {id:'geckindle', name:'Geckindle', tag:'Spots stay warm.', note:'Leaves glowing footprints that are still hot an hour later.'},
];
const UNKNOWN = [
  {id:'unk-cat', name:'???', unknown:true, tag:'Unconfirmed sighting', note:'Something with ears and green eyes, east jungle. Not logged yet.', art:'assets/card-stoopowl.webp', big:'assets/card-stoopowl.webp'},
  {id:'unk-wisp', name:'???', unknown:true, tag:'Unconfirmed sighting', note:'A grinning blue wisp near the lab vents. Not logged yet.', art:'assets/card-emptycoat.webp', big:'assets/card-emptycoat.webp'},
];
/* display data read from the game's own demon, card and habitat tables (numbers, types, stats, moves, habitats, evolutions, dex lines) */
const GAME = {"brimkin":{"sp":"embrimp","no":1,"name":"Brimkin","types":["Infernal"],"stats":{"HP":40,"ATK":52,"DEF":43,"SPD":65},"seal":45,"found":[],"set":"Wakeup Beach","vice":"Wrath","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Ember","t":"Infernal","p":40,"lv":1},{"n":"Devil Leer","t":"Occult","p":0,"lv":5},{"n":"Hellspark","t":"Infernal","p":70,"lv":8}],"weak":["Abyssal","Divine"],"res":["Infernal","Fungal","Primal"],"evo":{"to":"Brimbrawl","lv":16},"from":null,"dex":"Born in a lava vent. Fights harder when someone's watching. The grin stays on while its cracks go white-hot.","starter":true,"img":"assets/card-brimkin.webp"},"miregill":{"sp":"drowlet","no":2,"name":"Miregill","types":["Abyssal"],"stats":{"HP":45,"ATK":48,"DEF":55,"SPD":50},"seal":45,"found":[],"set":"Wakeup Beach","vice":"Sloth","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Brine Jet","t":"Abyssal","p":40,"lv":1},{"n":"Abyss Gaze","t":"Void","p":0,"lv":5},{"n":"Undertow","t":"Abyssal","p":70,"lv":8}],"weak":["Fungal","Arc"],"res":["Infernal","Abyssal"],"evo":{"to":"Miresnap","lv":16},"from":null,"dex":"A drowned little monk. Carries its own puddle of deep sea and hums dirges in it.","starter":true,"img":"assets/card-miregill.webp"},"thornling":{"sp":"thornkin","no":3,"name":"Thornling","types":["Fungal","Primal"],"stats":{"HP":45,"ATK":49,"DEF":49,"SPD":45},"seal":45,"found":[],"set":"Wakeup Beach","vice":"Spite","moves":[{"n":"Tackle","t":"Primal","p":40,"lv":1},{"n":"Thorn Lash","t":"Fungal","p":40,"lv":1},{"n":"Spore Cloud","t":"Fungal","p":0,"lv":5},{"n":"Bramble Crush","t":"Fungal","p":70,"lv":8}],"weak":["Infernal","Chaos"],"res":["Arc","Spectral"],"evo":{"to":"Thorncrown","lv":16},"from":null,"dex":"Hears everything the mycelium whispers. Waves at everyone. Never blinks.","starter":true,"img":"assets/card-thornling.webp"},"fritzel":{"sp":"voltrix","no":4,"name":"Fritzel","types":["Arc"],"stats":{"HP":35,"ATK":55,"DEF":40,"SPD":80},"seal":45,"found":[],"set":"Wakeup Beach","vice":"Envy","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Static Nip","t":"Arc","p":40,"lv":1},{"n":"Hex Bolt","t":"Arc","p":0,"lv":5},{"n":"Volt Pounce","t":"Arc","p":70,"lv":8}],"weak":["Occult","Void","Primal"],"res":["Abyssal","Arc"],"evo":{"to":"Fraywire","lv":16},"from":null,"dex":"A ball of live TV static in a rubber skin. Glitches between poses. Chews cables.","starter":true,"img":"assets/card-fritzel.webp"},"swoopimp":{"sp":"batling","no":5,"name":"Swoopimp","types":["Spectral","Void"],"stats":{"HP":30,"ATK":40,"DEF":35,"SPD":70},"seal":70,"found":[{"n":"Volcano Slopes","p":17},{"n":"Shore","p":12},{"n":"The Hills","p":12}],"set":"Lab Point","vice":"Deceit","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Shadow Nip","t":"Spectral","p":45,"lv":1},{"n":"Grave Wail","t":"Spectral","p":0,"lv":4}],"weak":["Spectral","Divine"],"res":["Fungal","Arc","Chaos","Void","Primal"],"evo":null,"from":null,"dex":"One eye, two grudges. Hangs under bridges at dusk.","starter":false,"img":"assets/card-swoopimp.webp"},"chainimp":{"sp":"skulkit","no":6,"name":"Chainimp","types":["Occult"],"stats":{"HP":40,"ATK":46,"DEF":45,"SPD":55},"seal":60,"found":[{"n":"Shore","p":12},{"n":"The Woods","p":12},{"n":"The Hills","p":12}],"set":"Lab Point","vice":"Greed","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Bone Rattle","t":"Occult","p":50,"lv":1},{"n":"Curse","t":"Occult","p":0,"lv":4}],"weak":["Infernal","Spectral"],"res":["Occult","Divine"],"evo":null,"from":null,"dex":"Wears the skull of something bigger. Nobody asks what.","starter":false,"img":"assets/card-chainimp.webp"},"sandhop":{"sp":"hexhog","no":7,"name":"Sandhop","types":["Infernal","Chaos"],"stats":{"HP":55,"ATK":60,"DEF":55,"SPD":35},"seal":30,"found":[{"n":"Volcano Slopes","p":33}],"set":"Wakeup Beach","vice":"Gluttony","moves":[{"n":"Tackle","t":"Primal","p":40,"lv":1},{"n":"Ember","t":"Infernal","p":40,"lv":1},{"n":"Frenzy","t":"Chaos","p":55,"lv":4},{"n":"Rune Charge","t":"Chaos","p":75,"lv":6}],"weak":["Abyssal","Divine"],"res":["Infernal","Fungal","Occult","Chaos","Primal"],"evo":null,"from":null,"dex":"Its runes glow hotter the angrier it gets. They are always glowing.","starter":false,"img":"assets/card-sandhop.webp"},"emptycoat":{"sp":"haloth","no":8,"name":"Emptycoat","types":["Divine"],"stats":{"HP":40,"ATK":50,"DEF":48,"SPD":60},"seal":50,"found":[{"n":"The Woods","p":12},{"n":"The Hills","p":12}],"set":"Lab Point","vice":"Pride","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Smite","t":"Divine","p":55,"lv":1},{"n":"Grave Wail","t":"Spectral","p":0,"lv":4}],"weak":["Occult","Chaos"],"res":["Infernal","Spectral","Divine","Void"],"evo":null,"from":null,"dex":"Fell out of a halo nobody misses. It still thinks it's holy.","starter":false,"img":"assets/card-emptycoat.webp"},"hermitch":{"sp":"hermitch","no":9,"name":"Hermitch","types":["Abyssal"],"stats":{"HP":50,"ATK":38,"DEF":62,"SPD":30},"seal":55,"found":[{"n":"Shore","p":25}],"set":"Wakeup Beach","vice":"Sloth","moves":[{"n":"Tackle","t":"Primal","p":40,"lv":1},{"n":"Brine Jet","t":"Abyssal","p":40,"lv":1},{"n":"Curse","t":"Occult","p":0,"lv":4}],"weak":["Fungal","Arc"],"res":["Infernal","Abyssal"],"evo":null,"from":null,"dex":"a hermit crab that moved into a cursed conch. the lantern on its stalk lures swimmers out past the reef.","starter":false,"img":"assets/card-hermitch.webp"},"specimite":{"sp":"specimite","no":10,"name":"Specimite","types":["Occult"],"stats":{"HP":35,"ATK":52,"DEF":40,"SPD":58},"seal":60,"found":[{"n":"Behind the Lab","p":17},{"n":"The Woods","p":12}],"set":"Lab Point","vice":"Vanity","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Bone Rattle","t":"Occult","p":50,"lv":1},{"n":"Frenzy","t":"Chaos","p":55,"lv":4}],"weak":["Infernal","Spectral"],"res":["Occult","Divine"],"evo":null,"from":null,"dex":"a lab sample that ate its label. it still carries its jar around, in case anyone wants to put it back.","starter":false,"img":"assets/card-specimite.webp"},"needlimp":{"sp":"needlimp","no":11,"name":"Needlimp","types":["Occult","Void"],"stats":{"HP":30,"ATK":54,"DEF":34,"SPD":72},"seal":60,"found":[{"n":"Behind the Lab","p":17}],"set":"Wakeup Beach","vice":"Spite","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Bone Rattle","t":"Occult","p":50,"lv":1},{"n":"Curse","t":"Occult","p":0,"lv":4}],"weak":["Infernal","Spectral","Primal"],"res":["Fungal","Arc","Occult","Chaos","Void"],"evo":null,"from":null,"dex":"the lab's intro imp. its tail is a syringe and it never says what's in it.","starter":false,"img":"assets/card-needlimp.webp"},"gullgrim":{"sp":"gullgrim","no":15,"name":"Gullgrim","types":["Spectral","Chaos"],"stats":{"HP":50,"ATK":56,"DEF":42,"SPD":58},"seal":45,"found":[{"n":"Shore","p":12}],"set":"Wakeup Beach","vice":"Greed","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Shadow Nip","t":"Spectral","p":45,"lv":1},{"n":"Frenzy","t":"Chaos","p":55,"lv":4}],"weak":["Arc","Spectral","Divine","Void"],"res":["Occult","Chaos","Primal"],"evo":null,"from":null,"dex":"steals charms off the dead and wears them. grumpy about all of it.","starter":false,"img":"assets/card-gullgrim.webp"},"teethlet":{"sp":"teethlet","no":20,"name":"Teethlet","types":["Chaos","Primal"],"stats":{"HP":55,"ATK":58,"DEF":60,"SPD":22},"seal":40,"found":[{"n":"Volcano Slopes","p":33}],"set":"Wakeup Beach","vice":"Gluttony","moves":[{"n":"Bite","t":"Primal","p":45,"lv":1},{"n":"Frenzy","t":"Chaos","p":55,"lv":1},{"n":"Rune Charge","t":"Chaos","p":75,"lv":5}],"weak":["Abyssal","Fungal","Divine"],"res":["Spectral","Occult","Primal"],"evo":null,"from":null,"dex":"a rock with a mouth where the cracks meet. hikers sit on it once.","starter":false,"img":"assets/card-teethlet.webp"},"stoopowl":{"sp":"stoopowl","no":19,"name":"Stoopowl","types":["Spectral","Occult"],"stats":{"HP":45,"ATK":50,"DEF":44,"SPD":56},"seal":55,"found":[{"n":"The Woods","p":12},{"n":"The Hills","p":12}],"set":"Wakeup Beach","vice":"Sloth","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Shadow Nip","t":"Spectral","p":45,"lv":1},{"n":"Devil Leer","t":"Occult","p":0,"lv":4}],"weak":["Infernal","Arc","Spectral","Void"],"res":["Occult","Divine","Primal"],"evo":null,"from":null,"dex":"stares from porch rails all night. if it blinks first, you were never there.","starter":false,"img":"assets/card-stoopowl.webp"},"anchorback":{"sp":"anchorback","no":22,"name":"Anchorback","types":["Abyssal","Chaos"],"stats":{"HP":60,"ATK":52,"DEF":70,"SPD":24},"seal":35,"found":[{"n":"Shore","p":12}],"set":"Wakeup Beach","vice":"Wrath","moves":[{"n":"Tackle","t":"Primal","p":40,"lv":1},{"n":"Brine Jet","t":"Abyssal","p":40,"lv":1},{"n":"Undertow","t":"Abyssal","p":70,"lv":5}],"weak":["Fungal","Arc","Divine"],"res":["Infernal","Abyssal","Occult","Chaos","Primal"],"evo":null,"from":null,"dex":"drags itself up the beach at low tide. the shell cracks glow when it's hungry.","starter":false,"img":"assets/card-anchorback.webp"},"geckindle":{"sp":"geckindle","no":23,"name":"Geckindle","types":["Infernal"],"stats":{"HP":35,"ATK":50,"DEF":36,"SPD":70},"seal":60,"found":[{"n":"The Hills","p":25},{"n":"Volcano Slopes","p":17}],"set":"Wakeup Beach","vice":"Vanity","moves":[{"n":"Claw","t":"Primal","p":40,"lv":1},{"n":"Ember","t":"Infernal","p":40,"lv":1},{"n":"Devil Leer","t":"Occult","p":0,"lv":4}],"weak":["Abyssal","Divine"],"res":["Infernal","Fungal","Primal"],"evo":null,"from":null,"dex":"its spots are embers. touch one and it decides who you are.","starter":false,"img":"assets/card-geckindle.webp"}};
const cap1 = s => s.charAt(0).toUpperCase()+s.slice(1);
MONS.forEach(m=>{ const g=GAME[m.id]; if(!g) return; m.g=g; m.no='#'+String(g.no).padStart(3,'0'); m.dexNo=g.no; m.art=g.img; m.big=g.img; m.type=g.types[0]; m.note=cap1(g.dex);
  if(m.starter && g.evo) m.line=[g.name,g.evo.to]; });
MONS.sort((a,b)=>a.dexNo-b.dexNo);
const byId = Object.fromEntries(MONS.map(m=>[m.id,m]));

/* ---------- caught store (per viewer) ---------- */
let caught = new Set();
try { caught = new Set(JSON.parse(localStorage.getItem('demomon-caught')||'[]')); } catch(e) {}
const saveCaught = () => { try { localStorage.setItem('demomon-caught', JSON.stringify([...caught])); } catch(e) {} };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function cardHTML(m, opts={}){
  const tcls = m.unknown ? 't-unknown' : (m.type ? 't-'+m.type : 't-wild');
  const img = m.g ? `<img class="real" src="${m.art}" alt="" loading="lazy">` : `<img src="${m.art}" alt="" loading="lazy">`;
  return `<button type="button" class="card ${tcls}" data-id="${m.id}" aria-label="${esc(m.name==='???'?'Unconfirmed sighting':m.name)}">
    <div class="card-in">
      <span class="card-no">${m.unknown?'#???':m.no}</span>
      <span class="card-type">${m.type||'???'}</span>
      <div class="card-art">${img}</div>
      <div class="card-name">${esc(m.name)}</div>
      ${opts.tag===false?'':`<div class="card-tag">${esc(m.tag)}</div>`}
    </div>
    ${caught.has(m.id)?'<span class="seal">Sealed</span>':''}
  </button>`;
}

/* holo tilt on any card */
document.addEventListener('pointermove', e=>{
  const c = e.target.closest && e.target.closest('.card'); if(!c) return;
  const r = c.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--mx', (x*100)+'%');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !c.closest('.fan'))
    c.style.transform = `perspective(700px) rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*12}deg)`;
});
document.addEventListener('pointerout', e=>{ const c=e.target.closest&&e.target.closest('.card'); if(c && !c.contains(e.relatedTarget) && !c.closest('.fan')) c.style.transform=''; });

/* ---------- hero pack ---------- */
const pack=$('#pack3d'), fan=$('#fan'), tab=$('#tearTab'), prog=$('#tearProg'), hint=$('#packHint');
const starters = MONS.filter(m=>m.starter);
fan.innerHTML = starters.map(m=>cardHTML(m,{tag:false})).join('');
const fanPos = [[-216,0,-14],[-74,-34,-5],[74,-34,5],[216,0,14]];
let ripped=false;
function rip(){
  if(ripped) return; ripped=true;
  pack.classList.add('ripped'); prog.style.width='100%';
  hint.textContent='Four hatched. Tap one, or rip again.';
  $('#ripBtn').textContent='Rip again';
  setTimeout(()=>{ fan.classList.add('open');
    const sc = Math.min(1, (fan.offsetWidth-120)/460);
    [...fan.children].forEach((c,i)=>{ const [x,y,r]=fanPos[i]; c.style.transitionDelay=(i*80)+'ms'; c.style.transform=`translate(${x*sc}px,${y}px) rotate(${r}deg)`; });
  }, 260);
}
function reseal(){
  ripped=false; fan.classList.remove('open');
  [...fan.children].forEach(c=>{c.style.transitionDelay='0ms'; c.style.transform='';});
  pack.classList.remove('ripped'); prog.style.width='0'; tab.style.transform='';
  hint.innerHTML='Drag the tab across, or press <b>Rip the pack</b>.'; $('#ripBtn').textContent='Rip the pack';
}
$('#ripBtn').addEventListener('click', ()=> ripped ? reseal() : rip());
let drag=null;
tab.addEventListener('pointerdown', e=>{ if(ripped) return; drag={x:e.clientX, w:pack.offsetWidth}; tab.setPointerCapture(e.pointerId); });
tab.addEventListener('pointermove', e=>{ if(!drag) return; const d=Math.max(0,Math.min(drag.w,e.clientX-drag.x)); const p=d/drag.w; tab.style.transform=`translateX(${d}px)`; prog.style.width=(p*100)+'%'; if(p>.72){drag=null; rip();} });
tab.addEventListener('pointerup', ()=>{ if(drag && !ripped){ tab.style.transform=''; prog.style.width='0'; } drag=null; });
tab.addEventListener('click', ()=>{ if(!ripped && !drag) rip(); });
fan.addEventListener('click', e=>{ const c=e.target.closest('.card'); if(c) choose(c.dataset.id, true); });

/* ---------- starter picker ---------- */
const board=$('#pickBoard'), result=$('#pickResult');
const POS={brimkin:'w', miregill:'e', thornling:'n', fritzel:'s'};
board.innerHTML = `<span class="axis" style="transform:rotate(0deg) translateX(-50%);width:70%;left:50%"></span>
  <span class="axis" style="transform:rotate(90deg) translateX(-50%);transform-origin:0 50%;width:70%;left:50%"></span>
  <span class="vs">VS</span>` + starters.map(m=>`<div class="slot" data-pos="${POS[m.id]}" data-slot="${m.id}" role="radio" aria-checked="false">${cardHTML(m,{tag:false})}</div>`).join('');
board.querySelectorAll('.axis')[0].style.cssText='left:15%;width:70%;transform:none';
board.querySelectorAll('.axis')[1].style.cssText='left:50%;top:15%;width:4px;height:70%;transform:none';
board.addEventListener('click', e=>{ const s=e.target.closest('.slot'); if(s) choose(s.dataset.slot); });
function choose(id, scroll){
  const me=byId[id], rv=byId[me.rival];
  const scattered=starters.filter(m=>m.id!==id && m.id!==rv.id);
  board.querySelectorAll('.slot').forEach(s=>{
    const sid=s.dataset.slot; s.className='slot'; s.querySelector('.role')?.remove();
    let role='scatter', label='Scatters';
    if(sid===id){role='pick';label='Your partner';} else if(sid===rv.id){role='rival';label='Rival';}
    s.classList.add('is-'+role); s.setAttribute('aria-checked', sid===id);
    s.insertAdjacentHTML('afterbegin', `<span class="role ${role==='pick'?'partner':role}">${label}</span>`);
  });
  result.innerHTML = `<div class="pr-art"><img src="${me.art}" alt="${esc(me.name)}"></div>
    <div><h3>${esc(me.name)}</h3><span class="pr-type">${me.type}</span> <span class="pr-type">${me.role}</span>
    <div class="pr-line">${me.line.map((n,i)=>`${i?`<i>Lv ${me.g.evo.lv} →</i>`:''}<span>${n}</span>`).join('')}</div>
    <p>${esc(me.note)}</p>
    <p class="pr-rival"><b>${rv.name}</b> becomes your rival. It stalks you across the island and evolves between run-ins. ${scattered.map(m=>m.name).join(' and ')} scatter into the wild as rare finds.</p></div>`;
  if(scroll) $('#starters').scrollIntoView({behavior:'smooth'});
}
choose('brimkin');

/* ---------- binder ---------- */
const sleeves=$('#sleeves'); let filter='all';
function renderBinder(){
  const list=[...MONS, ...UNKNOWN].filter(m=> filter==='all' || (filter==='starter'&&m.starter) || (filter==='wild'&&!m.starter&&!m.unknown) || (filter==='caught'&&caught.has(m.id)));
  sleeves.innerHTML = list.length ? list.map(m=>`<div class="pocket ${m.unknown?'unknown':''}">${cardHTML(m)}</div>`).join('')
    : `<p style="grid-column:1/-1;margin:20px;color:var(--muted)">Nothing sealed yet. Head to the capture range and land three pulls.</p>`;
  $('#nAll').textContent='('+(MONS.length+UNKNOWN.length)+')';
  $('#caughtCount').textContent=caught.size;
}
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{ document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b)); filter=b.dataset.f; renderBinder(); }));
renderBinder();

/* popup rows, all from the game's data; "Sealed" is this browser's own capture-range stamp */
function gameFacts(m){
  const g=m.g, mv=g.moves.map(x=>`${x.n} (${x.t}${x.p?', '+x.p:', status'}${x.lv>1?', Lv '+x.lv:''})`).join(' · ');
  const rows=[['Type',g.types.join(' / ')],
    ['Found', g.starter ? 'Starter hatch, Wakeup Beach' : g.found.map(f=>`${f.n} (${f.p}%)`).join(', ')],
    ['Sealed', caught.has(m.id)?'Yes':'Not yet'],
    ['Card set','Area 1 · '+g.set],
    ['Seal odds',g.seal+'% base'],
    ['Base stats',Object.entries(g.stats).map(([k,v])=>k+' '+v).join(' · ')],
    ['Moves',mv],
    ['Weak to',g.weak.length?g.weak.join(', '):'Nothing'],
    ['Resists',g.res.length?g.res.join(', '):'Nothing'],
    ['Vice',g.vice||'Unknown'],
    ['Evolves',g.evo?`${g.evo.to} at Lv ${g.evo.lv}`:'Not yet']];
  if(m.starter) rows.push(['Rival',byId[m.rival].name]);
  return rows;
}
/* reveal dialog */
const dlg=$('#reveal');
document.addEventListener('click', e=>{
  const c=e.target.closest('.sleeves .card, .pick-board .card'); if(!c) return;
  if(c.closest('.pick-board')) return;
  const m=byId[c.dataset.id] || UNKNOWN.find(u=>u.id===c.dataset.id); if(!m) return;
  const big=m.big||m.art;
  $('#rvArt').innerHTML = `<img class="${m.big?'full':''}" src="${big}" alt="${esc(m.name)}">`;
  $('#rvNo').textContent = m.unknown ? 'Not in the binder yet' : m.no + (m.starter ? ' · Starter' : ' · Wild');
  $('#rvName').textContent = m.name;
  $('#rvTag').textContent = m.tag;
  const facts = m.g ? gameFacts(m) : [['Status','Sighted, not confirmed']];
  $('#rvFacts').innerHTML = facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  $('#rvNote').textContent = m.note;
  if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
});
dlg.addEventListener('click', e=>{ if(e.target===dlg) dlg.close(); });

/* ---------- capture range ---------- */
const wild=$('#wild'), wildImg=$('#wildImg'), wildName=$('#wildName'), stage=$('#rangeStage');
const needle=$('#needle'), zone=$('#zone'), msg=$('#rangeMsg'), hold=$('#holdBtn'), stamp=$('#stamp');
const pullNames=['Tether','Draw','Seal'];
const wildPool = MONS.filter(m=>!m.starter);
let cur=null, step=0, misses=0, holding=false, t0=0, raf=0, pos=0, zoneL=0, zoneW=0, busy=false;
function newWild(){
  const pool = wildPool.filter(m=>!caught.has(m.id)); const src = pool.length?pool:wildPool;
  let pick; do { pick = src[Math.floor(Math.random()*src.length)]; } while(src.length>1 && cur && pick.id===cur.id);
  cur=pick; step=0; misses=0; busy=false;
  wildImg.src=cur.art; wild.className='wild'; stamp.hidden=true;
  wildName.textContent='A wild '+cur.name;
  setZone(); lamps(); msg.textContent='Pull 1, Tether: hold the button, let go in the pink.';
  hold.disabled=false;
}
function setZone(){ zoneW=[26,20,14][step]; zoneL=20+Math.random()*(75-zoneW-20); zone.style.left=zoneL+'%'; zone.style.width=zoneW+'%'; needle.style.left='0%'; }
function lamps(){ document.querySelectorAll('#pulls li').forEach((li,i)=>{ li.classList.toggle('done',i<step); li.classList.toggle('now',i===step); }); }
function tick(t){ const p=((t-t0)/1100)%2; pos = p<1 ? p*100 : (2-p)*100; needle.style.left=pos+'%'; raf=requestAnimationFrame(tick); }
function start(){ if(holding||busy) return; holding=true; hold.classList.add('held'); stage.classList.add('firing'); t0=performance.now(); raf=requestAnimationFrame(tick); }
function release(){
  if(!holding) return; holding=false; cancelAnimationFrame(raf); hold.classList.remove('held'); stage.classList.remove('firing');
  const hit = pos>=zoneL && pos<=zoneL+zoneW;
  if(hit){
    step++; lamps();
    if(step===3){ busy=true; hold.disabled=true; wild.classList.add('pulled'); msg.textContent=`${cur.name} is in the canister. Clamps shut.`;
      setTimeout(()=>{ stamp.hidden=false; caught.add(cur.id); saveCaught(); renderBinder(); }, 520);
    } else { msg.textContent=`${pullNames[step-1]} landed. Pull ${step+1}, ${pullNames[step]}: the window is smaller.`; setZone(); }
  } else {
    misses++; wild.classList.remove('shake'); void wild.offsetWidth; wild.classList.add('shake');
    if(misses>=3){ busy=true; hold.disabled=true; msg.textContent=`${cur.name} broke free. The clamps popped. Try a new one.`; step=0; lamps(); }
    else msg.textContent=`Missed. ${cur.name} is fighting the beam. ${3-misses} slip${3-misses===1?'':'s'} left before it breaks free.`;
  }
}
hold.addEventListener('pointerdown', e=>{ e.preventDefault(); hold.setPointerCapture(e.pointerId); start(); });
hold.addEventListener('pointerup', release);
hold.addEventListener('pointercancel', release);
hold.addEventListener('keydown', e=>{ if((e.code==='Space'||e.key==='Enter') && !e.repeat){ e.preventDefault(); start(); } });
hold.addEventListener('keyup', e=>{ if(e.code==='Space'||e.key==='Enter'){ e.preventDefault(); release(); } });
hold.addEventListener('contextmenu', e=>e.preventDefault());
$('#nextBtn').addEventListener('click', newWild);
newWild();

/* ---------- island ---------- */
const STOPS=[
  {n:'Wakeup Beach', x:21, y:84, cls:'beach', d:'Lemon sand, a busted bike and four eggs that already hatched. This is where you pick.'},
  {n:'The jungle path', x:40, y:60, d:'Thick, wet and full of things that wave at you. Your rival shows up here first.'},
  {n:'Advance Biolabs', x:58, y:33, d:'Where the 300 got out. The doors are open. The scientists are not inside.'},
  {n:'The volcano road', x:74, y:60, d:'Fuchsia lava and hot ground. Infernal demons like it here. You won’t.'},
  {n:'Gate 1', x:83.5, y:68, d:'The first of eight trials. Get through it and the council knows your name.'},
];
$('#pins').innerHTML = STOPS.map((s,i)=>`<button type="button" class="pin" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-label="${s.n}"><span>${i+1}</span></button>`).join('');
$('#stops').innerHTML = STOPS.map((s,i)=>`<li data-i="${i}" class="${s.cls||''}"><h3>${s.n}</h3><p>${s.d}</p></li>`).join('');
function stop(i){ document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',+p.dataset.i===i)); document.querySelectorAll('#stops li').forEach(l=>l.classList.toggle('on',+l.dataset.i===i)); }
$('#pins').addEventListener('click',e=>{const p=e.target.closest('.pin'); if(p) stop(+p.dataset.i);});
$('#stops').addEventListener('click',e=>{const l=e.target.closest('li'); if(l) stop(+l.dataset.i);});
stop(0);

/* ---------- gallery arrows ---------- */
const gal=$('#gal');
const galStep = d => gal.scrollBy({left:d*(gal.firstElementChild.offsetWidth+18), behavior:'smooth'});
$('#galPrev').addEventListener('click',()=>galStep(-1));
$('#galNext').addEventListener('click',()=>galStep(1));
gal.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){e.preventDefault();galStep(1);} if(e.key==='ArrowLeft'){e.preventDefault();galStep(-1);} });
}
