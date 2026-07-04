/* DOM-simulatie test voor De Mooiste Reis (node test_app.js) */
const fs = require('fs');

/* ---- mini-DOM ---- */
function El(id){
  return {
    id, children:[], _class:new Set(), style:{}, dataset:{}, _handlers:{},
    innerHTML:'', textContent:'', title:'', scrollTop:0,
    classList:{
      add(...c){ c.forEach(x=>this._s.add(x)); }, remove(...c){ c.forEach(x=>this._s.delete(x)); },
      toggle(c,f){ f===undefined ? (this._s.has(c)?this._s.delete(c):this._s.add(c)) : (f?this._s.add(c):this._s.delete(c)); },
      contains(c){ return this._s.has(c); }, _s:new Set()
    },
    addEventListener(ev,fn){ (this._handlers[ev]=this._handlers[ev]||[]).push(fn); },
    click(){ (this._handlers.click||[]).forEach(f=>f({target:this, stopPropagation(){}})); },
    querySelectorAll(){ return []; }, querySelector(){ return null; },
    appendChild(c){ this.children.push(c); }, prepend(c){ this.children.unshift(c); },
    removeAttribute(){}, setAttribute(){},
  };
}
const els = {};
const ids = ['home-daylabel','home-location','home-date','home-teaser','film-kicker','film-title','film-body','film-loc','toen-body','home-pilates-naam','home-quiz-cta','vlinder-spot','home-read-btn','home-verslag-card','home-listen-btn','home-pilates-card','weetje-modal','weetje-titel','weetje-text','weetje-close','verslag-crumb','verslag-body','verslag-to-quiz','verslag-listen','quiz-crumb','quiz-title','quiz-body','info-modal','info-card','pilates-naam','pilates-sub','coach-quote','pilates-stappen','pilates-trein','pilates-done','pilates-streak','album-grid','album-count','sterren-rij','album-score','album-score-sub','route-list',
'screen-vandaag','screen-verslag','screen-quiz','screen-pilates','screen-album','screen-route'];
ids.forEach(i=> els[i]=El(i));

// document.createElement moet echte elementen met event handlers geven
global.document = {
  getElementById:id=> els[id] || (els[id]=El(id)),
  querySelectorAll:sel=>{
    if(sel==='.screen') return ids.filter(i=>i.startsWith('screen-')).map(i=>els[i]);
    if(sel==='.appnav') return [];
    if(sel==='[data-nav]') return [];
    return [];
  },
  querySelector:sel=>{
    const m = sel.match(/#([\w-]+)/);
    if(m) return els[m[1]].scrollArea || (els[m[1]].scrollArea = El(m[1]+'-scroll'));
    return El('q');
  },
  createElement:tag=>{
    const e = El('dyn-'+tag);
    // quiz-kaarten: knoppen simuleren via innerHTML-parsing
    e.querySelectorAll = sel=>{
      if(sel==='.q-opt' && !e.innerHTML.includes('disabled')){
        const btns=[]; const re=/data-i="(\d+)"/g; let mm;
        while((mm=re.exec(e.innerHTML))) { const b=El('opt'); b.dataset={i:mm[1]}; btns.push(b); }
        return btns;
      }
      return [];
    };
    return e;
  },
  addEventListener(){}
};
let store={};
global.localStorage = { getItem:k=>store[k]||null, setItem:(k,v)=>store[k]=v, removeItem:k=>delete store[k] };
global.window = {};
global.Audio = function(){ return { load(){}, pause(){}, play(){ return {catch(){}}; } }; };
global.setTimeout = fn=>{}; // geen async in test

/* ---- laad app ---- */
eval(fs.readFileSync('data.js','utf8') + '\n' + fs.readFileSync('app.js','utf8') + '\n' + fs.readFileSync('test_body.js','utf8'));
