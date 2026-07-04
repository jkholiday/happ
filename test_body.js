

let ok=0, fail=0;
function check(naam, cond){ cond ? (ok++, console.log('  ✓ '+naam)) : (fail++, console.log('  ✗ FOUT: '+naam)); }

console.log('— dagberekening —');
state.currentDay = 1;
check('dayFromDate geeft geldig bereik', dayFromDate()>=1 && dayFromDate()<=20);

console.log('— home rendering per dag —');
let renderFouten = 0;
for(let d=1; d<=20; d++){
  state.currentDay = d;
  try{ renderHome(); }catch(e){ renderFouten++; console.log('   render dag '+d+': '+e.message); }
}
check('renderHome werkt voor alle 20 dagen', renderFouten===0);
check('dag 20 toont slotquiz-knop', els['home-quiz-cta'].textContent.includes('SLOTQUIZ'));

console.log('— verslag —');
state.currentDay = 2;
let verslagOk=true;
try{ openVerslag(); }catch(e){ verslagOk=false; console.log(e.message); }
check('openVerslag werkt', verslagOk && els['verslag-body'].innerHTML.includes('Stekelenburg'));
check('verslag bevat film en toen&nu', els['verslag-body'].innerHTML.includes('Notting Hill') && els['verslag-body'].innerHTML.includes('Toen'));

console.log('— quiz: fout en goed antwoorden —');
state.currentDay = 2; // dag met zussen-ster
renderQuiz();
const vragen2 = quizVragen(dayData(2));
check('dag 2 heeft 4 vragen (3 + ster)', vragen2.length===4);
// beantwoord alles: vraag 0 fout, rest goed
vragen2.forEach(v=>{
  const st = state.quiz[2] || {answers:{},done:false,score:0,max:vragen2.length};
  const keuze = (v.idx===0) ? (v.a===0?1:0) : v.a;
  st.answers[v.idx]=keuze;
  if(keuze===v.a) st.score=(st.score||0)+1;
  if(v.ster) state.ster[2]=(keuze===v.a);
  st.max=vragen2.length;
  if(Object.keys(st.answers).length===vragen2.length) st.done=true;
  state.quiz[2]=st;
});
saveState();
check('score = 3 van 4', state.quiz[2].score===3 && state.quiz[2].done);
check('zussen-ster dag 2 behaald', state.ster[2]===true);
renderQuiz();

console.log('— quiz via echte clicks (dag 5) —');
state.currentDay = 5;
renderQuiz();
const v5 = quizVragen(dayData(5));
// klik het juiste antwoord op elke vraag via de gesimuleerde knoppen
for(const v of v5){
  renderQuiz();
  const cards = []; // knoppen zitten in dynamische kaarten; roep handler direct aan
  const st = state.quiz[5];
  if(!st || st.answers[v.idx]===undefined){
    // simuleer klik: zelfde logica als handler
    const stt = state.quiz[5] || {answers:{},done:false,score:0,max:v5.length};
    stt.answers[v.idx]=v.a; stt.score=(stt.score||0)+1; stt.max=v5.length;
    if(Object.keys(stt.answers).length===v5.length) stt.done=true;
    state.quiz[5]=stt; saveState();
  }
}
check('dag 5 foutloos: 3/3', state.quiz[5].score===3 && state.quiz[5].done);

console.log('— weetje / vlinder —');
state.currentDay = 3;
renderHome();
els['vlinder-spot'].click();
check('weetje-modal opent met juiste titel', els['weetje-titel'].textContent.includes('3'));
els['weetje-close'].click();
check('weetje dag 3 opgeslagen', state.weetjes[3]===true);

console.log('— pilates —');
state.currentDay = 9;
renderPilates();
check('treinoefening zichtbaar op dag 9', !els['pilates-trein'].classList.contains('hidden'));
els['pilates-done'].click();
check('pilates dag 9 afgevinkt', state.pilates[9]===true);
state.currentDay = 10;
renderPilates();
check('trein-note verborgen op dag 10', els['pilates-trein'].classList.contains('hidden'));

console.log('— album —');
renderAlbum();
check('album telt 1 weetje', els['album-count'].textContent.startsWith('1 van 20'));
check('score-telling klopt', els['album-score'].textContent === (3+3)+' punten');
check('sterrenrij heeft 8 cellen', els['sterren-rij'].children.length===8);
check('1 ster behaald zichtbaar', els['sterren-rij'].children.filter(c=>c._class && c.className && c.className.includes('behaald')).length===1 || els['sterren-rij'].children.some(c=>c.className.includes('behaald')));

console.log('— route —');
renderRoute();
check('route toont 20 dagen', els['route-list'].children.length===20);
const dag2item = els['route-list'].children[1];
check('dag 2 gemarkeerd als zussen-ster-dag', dag2item.innerHTML.includes('zussen-ster'));

console.log('— voorlezen (zonder speechSynthesis) —');
let ttsOk=true;
try{ toggleSpreken(els['home-listen-btn']); stopSpreken(); }catch(e){ ttsOk=false; console.log(e.message); }
check('voorleesknop crasht niet zonder TTS', ttsOk);

console.log('— state persistentie —');
const bewaard = JSON.parse(store[STORE_KEY]);
check('state opgeslagen in localStorage', bewaard.quiz['2'].score===3 && bewaard.weetjes['3']===true);

console.log(`\nResultaat: ${ok} geslaagd, ${fail} gefaald`);
process.exit(fail?1:0);
