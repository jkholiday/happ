/* ===========================================================
   De Mooiste Reis — app-logica
   =========================================================== */

const STORE_KEY = 'heidi-app-state-v1';

function defaultState(){
  return {
    currentDay: dayFromDate(),
    quiz:{},      // day -> {answers:{idx:goedBool}, done:bool, score:int, max:int}
    ster:{},      // day -> true (goed) / false (fout, wel gedaan)
    weetjes:{},   // day -> true
    pilates:{}    // day -> true
  };
}
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw) return Object.assign(defaultState(), JSON.parse(raw));
  }catch(e){}
  return defaultState();
}
function saveState(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){} }
function dayFromDate(){
  const start = new Date(2026,6,5); // 5 juli 2026
  const d = Math.floor((new Date() - start) / 86400000) + 1;
  return Math.min(20, Math.max(1, d));
}

let state = loadState();
const $ = id => document.getElementById(id);
const dayData = n => DAYS[n-1];

/* ---------------- navigatie ---------------- */
const NAV_TABS = [
  {key:'vandaag', label:'Vandaag', icon:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>'},
  {key:'quiz',    label:'Quiz',    icon:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.45-1.2 1-1.2 1.8"/><circle cx="12" cy="16.6" r=".5"/>'},
  {key:'pilates', label:'Pilates', icon:'<circle cx="12" cy="5" r="2.4"/><path d="M4 20c2-5 5-7.5 8-7.5s6 2.5 8 7.5M12 9v3.5"/>'},
  {key:'album',   label:'Album',   icon:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15l5-4 5 4 4-3 4 3"/><circle cx="9" cy="9" r="1.6"/>'},
  {key:'route',   label:'Ik ben hier', icon:'<circle cx="12" cy="9" r="5"/><path d="M12 21l-5-10M12 21l5-10"/>'}
];
function renderNav(){
  document.querySelectorAll('.appnav').forEach(nav=>{
    const active = nav.dataset.active;
    nav.innerHTML = NAV_TABS.map(t=>{
      const c = t.key===active ? '#C9A9F5' : '#5D6899';
      return `<button class="navtab" data-goto="${t.key}">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>
        <span style="color:${c}">${t.label}</span>
      </button>`;
    }).join('');
    nav.querySelectorAll('.navtab').forEach(btn=>
      btn.addEventListener('click', ()=> goTo(btn.dataset.goto)));
  });
}
function goTo(key){
  stopSpreken();
  document.querySelectorAll('.screen').forEach(s=> s.classList.remove('active'));
  $('screen-'+key).classList.add('active');
  if(key==='vandaag') renderHome();
  if(key==='quiz') renderQuiz();
  if(key==='pilates') renderPilates();
  if(key==='album') renderAlbum();
  if(key==='route') renderRoute();
}
document.querySelectorAll('[data-nav]').forEach(b=>
  b.addEventListener('click', ()=> goTo(b.dataset.nav)));

/* ---------------- home ---------------- */
const VLINDER_POS = [
  {top:'190px', right:'10px'}, {top:'340px', left:'6px'}, {top:'260px', right:'14px'},
  {top:'420px', left:'10px'}, {top:'150px', left:'8px'}, {top:'380px', right:'8px'}
];
function renderHome(){
  const d = dayData(state.currentDay);
  $('home-daylabel').textContent = `ETAPPE ${d.day} VAN 20`;
  $('home-location').textContent = d.location;
  $('home-date').textContent = `${d.date} · ${d.place}`;
  $('home-teaser').textContent = d.teaser;
  $('film-kicker').textContent = d.film.kicker;
  $('film-title').textContent = d.film.titel;
  $('film-body').textContent = d.film.body;
  $('film-loc').innerHTML = d.film.loc;
  $('toen-body').textContent = d.toen;
  $('home-pilates-naam').textContent = d.pilates.naam + (d.pilates.trein ? ' · treinoefening' : '');
  const cta = $('home-quiz-cta');
  const q = state.quiz[d.day];
  if(q && q.done){
    cta.textContent = `✓ QUIZ GEDAAN · ${q.score}/${q.max} GOED`;
    cta.classList.add('done');
  } else {
    cta.textContent = d.day===20 ? 'START DE GROTE SLOTQUIZ' : 'START DE DAGQUIZ';
    cta.classList.remove('done');
  }
  // vlinder
  const v = $('vlinder-spot');
  v.classList.toggle('gevonden', !!state.weetjes[d.day]);
  v.removeAttribute('style');
  const pos = VLINDER_POS[d.day % VLINDER_POS.length];
  Object.assign(v.style, pos);
}
$('home-read-btn').addEventListener('click', ()=> openVerslag());
$('home-verslag-card').addEventListener('click', e=>{
  if(e.target.id!=='home-read-btn' && e.target.id!=='home-listen-btn') openVerslag();
});
$('home-quiz-cta').addEventListener('click', ()=> goTo('quiz'));
$('home-pilates-card').addEventListener('click', ()=> goTo('pilates'));
$('home-listen-btn').addEventListener('click', ()=> toggleSpreken($('home-listen-btn')));

/* ---------------- vlinder / weetje ---------------- */
$('vlinder-spot').addEventListener('click', ()=>{
  const d = dayData(state.currentDay);
  $('weetje-titel').textContent = d.weetje.titel;
  $('weetje-text').textContent = d.weetje.text;
  $('weetje-modal').classList.remove('hidden');
});
$('weetje-close').addEventListener('click', ()=>{
  state.weetjes[state.currentDay] = true; saveState();
  $('weetje-modal').classList.add('hidden');
  renderHome();
});

/* ---------------- verslag + voorlezen ---------------- */
function openVerslag(){
  const d = dayData(state.currentDay);
  $('verslag-crumb').textContent = `Etappe ${d.day} · ${d.place}`;
  $('verslag-body').innerHTML =
    `<div class="kop">Verslag van Jeroen Stekelenburg</div>` +
    d.verslag.map(p=>`<p>${p}</p>`).join('') +
    `<div class="kop">${d.film.titel}</div><p>${d.film.body}</p><p>${d.film.loc}</p>` +
    `<div class="kop">Toen &amp; nu</div><p>${d.toen}</p>`;
  const btn = $('verslag-to-quiz');
  const q = state.quiz[d.day];
  btn.textContent = (q && q.done) ? '← TERUG NAAR VANDAAG' : (d.day===20 ? 'NAAR DE SLOTQUIZ →' : 'NAAR DE DAGQUIZ →');
  btn.onclick = ()=> (q && q.done) ? goTo('vandaag') : goTo('quiz');
  document.querySelectorAll('.screen').forEach(s=> s.classList.remove('active'));
  $('screen-verslag').classList.add('active');
  document.querySelector('#screen-verslag .scroll-area').scrollTop = 0;
}
$('verslag-listen').addEventListener('click', ()=> toggleSpreken($('verslag-listen')));

/* Voorlezen: eigen opname (audio/dagN.mp3) als die er is, anders de "invalstem" */
let audioEl = null, sprekend = false, spreekBtn = null;
function stopSpreken(){
  if(audioEl){ audioEl.pause(); audioEl = null; }
  if('speechSynthesis' in window) speechSynthesis.cancel();
  if(spreekBtn) spreekBtn.classList.remove('speaking');
  sprekend = false; spreekBtn = null;
}
function spreekTekst(){
  const d = dayData(state.currentDay);
  return [`Etappe ${d.day}. ${d.place}.`, ...d.verslag,
          `${d.film.kicker.toLowerCase()}: ${d.film.titel}.`, d.film.body,
          'Toen en nu.', d.toen].join('\n');
}
function toggleSpreken(btn){
  if(sprekend){ stopSpreken(); return; }
  spreekBtn = btn; sprekend = true; btn.classList.add('speaking');
  const d = dayData(state.currentDay);
  const eigen = new Audio(`audio/dag${d.day}.mp3`);
  eigen.oncanplaythrough = ()=>{ if(!sprekend) return; audioEl = eigen; eigen.onended = stopSpreken; eigen.play().catch(spreekViaTTS); };
  eigen.onerror = ()=> { if(sprekend && !audioEl) spreekViaTTS(); };
  eigen.load();
  // veiligheidsnet: als na 1,2 s geen eigen audio, start de invalstem
  setTimeout(()=>{ if(sprekend && !audioEl && !(window.speechSynthesis && speechSynthesis.speaking)) spreekViaTTS(); }, 1200);
}
function spreekViaTTS(){
  if(!('speechSynthesis' in window)){ stopSpreken(); return; }
  speechSynthesis.cancel();
  const zinnen = spreekTekst().split('\n');
  let i = 0;
  const volgende = ()=>{
    if(!sprekend || i>=zinnen.length){ stopSpreken(); return; }
    const u = new SpeechSynthesisUtterance(zinnen[i++].replace(/<[^>]+>/g,''));
    u.lang = 'nl-NL'; u.rate = 0.96; u.pitch = 0.9;
    const stem = speechSynthesis.getVoices().find(v=> v.lang && v.lang.startsWith('nl'));
    if(stem) u.voice = stem;
    u.onend = volgende; u.onerror = volgende;
    speechSynthesis.speak(u);
  };
  volgende();
}
if('speechSynthesis' in window) speechSynthesis.getVoices();

/* ---------------- quiz ---------------- */
function quizVragen(d){
  const vragen = d.quiz.map((v,i)=>({ ...v, ster:false, idx:i }));
  if(d.ster) vragen.push({ q:d.ster.q, opts:d.ster.opts, a:d.ster.a, uitleg:d.ster.uitleg, boek:d.ster.boek, ster:true, idx:'ster' });
  return vragen;
}
function renderQuiz(){
  const d = dayData(state.currentDay);
  $('quiz-crumb').textContent = `ETAPPE ${d.day} · ${d.place.toUpperCase()}`;
  $('quiz-title').textContent = d.day===20 ? 'De grote slotquiz' : 'De dagquiz';
  const st = state.quiz[d.day] || { answers:{}, done:false, score:0, max:0 };
  const vragen = quizVragen(d);
  st.max = vragen.length;
  const body = $('quiz-body');
  body.innerHTML = '';

  vragen.forEach((v,n)=>{
    const card = document.createElement('div');
    card.className = 'q-card' + (v.ster ? ' ster' : '');
    const beantwoord = st.answers[v.idx] !== undefined;
    card.innerHTML =
      (v.ster
        ? `<div class="q-ster-head"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#zusster"/></svg><span>ZUSSEN-STER · ${v.boek.toUpperCase()}</span></div>`
        : `<span class="q-num">VRAAG ${n+1} VAN ${vragen.length}</span>`) +
      `<p class="q-vraag">${v.q}</p>
       <div class="q-opts">` +
      v.opts.map((o,i)=>{
        let cls = 'q-opt';
        if(beantwoord){
          if(i===v.a) cls += ' goed';
          else if(st.answers[v.idx]===i && i!==v.a) cls += ' fout';
        }
        return `<button class="${cls}" data-i="${i}" ${beantwoord?'disabled':''}>${o}</button>`;
      }).join('') +
      `</div>` +
      (beantwoord ? `<div class="q-uitleg">${v.uitleg}</div>` : '');
    body.appendChild(card);

    if(!beantwoord){
      card.querySelectorAll('.q-opt').forEach(btn=>
        btn.addEventListener('click', ()=>{
          const keuze = +btn.dataset.i;
          st.answers[v.idx] = keuze;
          if(keuze === v.a) st.score = (st.score||0) + 1;
          if(v.ster) state.ster[d.day] = (keuze === v.a);
          const klaar = Object.keys(st.answers).length === vragen.length;
          if(klaar) st.done = true;
          state.quiz[d.day] = st; saveState();
          renderQuiz();
          if(klaar) setTimeout(()=> toonQuizEind(d, st), 350);
        }));
    }
  });

  if(st.done){
    const eind = document.createElement('div');
    eind.className = 'quiz-eind';
    eind.innerHTML = eindTekst(d, st);
    body.prepend(eind);
  }
  document.querySelector('#screen-quiz .scroll-area').scrollTop = 0;
}
function eindTekst(d, st){
  const juryzin = st.score === st.max
    ? 'Foutloos. De jury is opgestaan. Uw verslaggever is er even stil van — en dat komt niet vaak voor.'
    : st.score >= Math.ceil(st.max*0.6)
      ? 'Sterke rit, hier en daar een tikje in de wind. Het klassement blijft ruim in handen van de kopvrouw.'
      : 'Zware etappe vandaag. Maar: morgen nieuwe kansen, zegt elke ploegleider. De jury blijft achter u staan.';
  return `<h2>${st.score} van ${st.max} goed</h2><div class="punten">+${st.score} punten</div><p>${juryzin}</p>`;
}
function toonQuizEind(d, st){
  const kaart = $('info-card');
  kaart.innerHTML = eindTekst(d, st) + `<button class="pill-btn" id="info-close">Naar het album</button>`;
  $('info-modal').classList.remove('hidden');
  $('info-close').addEventListener('click', ()=>{ $('info-modal').classList.add('hidden'); goTo('album'); });
}
$('info-modal').addEventListener('click', e=>{ if(e.target.id==='info-modal') $('info-modal').classList.add('hidden'); });

/* ---------------- pilates ---------------- */
function renderPilates(){
  const d = dayData(state.currentDay);
  $('pilates-naam').textContent = d.pilates.naam;
  $('pilates-sub').textContent = `Etappe ${d.day} · ${d.date}`;
  $('coach-quote').textContent = d.pilates.quote;
  $('pilates-stappen').innerHTML = d.pilates.stappen.map(s=>`<li>${s}</li>`).join('');
  $('pilates-trein').classList.toggle('hidden', !d.pilates.trein);
  const done = !!state.pilates[d.day];
  const btn = $('pilates-done');
  btn.textContent = done ? '✓ GEDAAN — GOED BEZIG, ZEGT HARRIE' : '✓ GEDAAN';
  btn.classList.toggle('done', done);
  const totaal = Object.keys(state.pilates).length;
  $('pilates-streak').textContent = totaal===0 ? 'Nog geen oefeningen afgevinkt.' :
    `${totaal} van 20 oefeningen gedaan.` + (totaal>=10 ? ' De coach spreekt van "een serieuze wielrenster".' : '');
}
$('pilates-done').addEventListener('click', ()=>{
  state.pilates[state.currentDay] = true; saveState(); renderPilates();
});

/* ---------------- album ---------------- */
function renderAlbum(){
  const grid = $('album-grid');
  grid.innerHTML = '';
  let gevonden = 0;
  for(let n=1;n<=20;n++){
    const heeft = !!state.weetjes[n];
    if(heeft) gevonden++;
    const cel = document.createElement('div');
    cel.className = 'album-cel' + (heeft ? '' : ' leeg');
    cel.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 26"><use href="#vlinder"/></svg><span>${heeft ? 'dag '+n : '?'}</span>`;
    if(heeft){
      const w = dayData(n).weetje;
      cel.addEventListener('click', ()=>{
        $('weetje-titel').textContent = w.titel;
        $('weetje-text').textContent = w.text;
        $('weetje-modal').classList.remove('hidden');
      });
    }
    grid.appendChild(cel);
  }
  $('album-count').textContent = `${gevonden} van 20 weetjes gevonden — de vlinder verstopt zich elke dag ergens op het Vandaag-scherm`;

  const sterren = $('sterren-rij');
  sterren.innerHTML = '';
  DAYS.filter(d=>d.ster).forEach(d=>{
    const behaald = state.ster[d.day] === true;
    const cel = document.createElement('div');
    cel.className = 'ster-cel' + (behaald ? ' behaald' : '');
    cel.title = d.ster.boek;
    cel.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24"><use href="#zusster"/></svg>`;
    sterren.appendChild(cel);
  });

  let punten = 0, vragen = 0, gedaan = 0;
  Object.values(state.quiz).forEach(q=>{ punten += q.score||0; vragen += q.max||0; if(q.done) gedaan++; });
  const sterGoed = Object.values(state.ster).filter(Boolean).length;
  $('album-score').textContent = `${punten} punten`;
  $('album-score-sub').textContent =
    `${gedaan} quizzen gedaan · ${sterGoed} van 8 zussen-sterren binnen` +
    (gevonden===20 ? ' · ALLE WEETJES GEVONDEN — de jury buigt.' : '');
}

/* ---------------- route ---------------- */
function renderRoute(){
  const list = $('route-list');
  const vandaag = dayFromDate();
  list.innerHTML = '';
  DAYS.forEach(d=>{
    const item = document.createElement('div');
    const toekomst = d.day > vandaag;
    item.className = 'route-item' + (d.day===state.currentDay?' actief':'') + (toekomst?' toekomst':'');
    const q = state.quiz[d.day];
    const vinkjes = [
      q && q.done ? '✓' : '·',
      state.weetjes[d.day] ? '🦋' : '·',
      state.pilates[d.day] ? '💪' : '·'
    ].join(' ');
    item.innerHTML = `
      <div class="route-dag">${d.day}</div>
      <div class="route-info">
        <span class="route-plaats">${d.place}</span>
        <span class="route-datum">${d.date}${d.ster ? ' · zussen-ster' : ''}</span>
      </div>
      <span class="route-vinkjes">${vinkjes}</span>`;
    if(!toekomst){
      item.addEventListener('click', ()=>{
        state.currentDay = d.day; saveState(); goTo('vandaag');
      });
    }
    list.appendChild(item);
  });
}

/* ---------------- start ---------------- */
renderNav();
renderHome();
