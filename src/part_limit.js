
/* ==== ⏰ RODIČOVSKÝ LIMIT HRANÍ (v38) ====
   Rodič → Nastavení: kolik minut denně smí každé dítě hrát (0 = bez limitu) a případně večerka.
   Čas se počítá jen při skutečném hraní (aplikace na obrazovce, vybraný hrdina, dotek/klávesa v posledních 2 minutách),
   každému dítěti zvlášť a na všech zařízeních rodiny dohromady (fxDay(p).ps v sekundách).
   Když čas vyprší uprostřed úkolu, souboje, časovky nebo minihry, nechá se to dohrát. Pak hrdina „jde spát“ –
   nic dalšího už nejde spustit. Rodič může PINem přidat 15 minut. Dnešní úkol (učení) jde podle nastavení dodělat vždy. */
function limCfg(){ const l=(S.settings&&S.settings.lim)||{}; return {min:Math.max(0,+l.min||0), bed:l.bed||'', task:l.task!==false}; }
function limOn(){ const L=limCfg(); return !!(L.min || L.bed); }
const LIM_TICK=15, LIM_IDLE=120000;
let limLastAct=Date.now(), limGrace=null, limTicks=0;
['pointerdown','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>{ limLastAct=Date.now(); },{capture:true, passive:true}));
function limBedPassed(L){ if(!L.bed) return false; const d=new Date(), hm=d.getHours()*60+d.getMinutes(); const [h,m]=L.bed.split(':').map(Number); return hm>=h*60+m || hm<5*60; }
function limState(p){ // {sleep, why, left (s)}
  if(!p || isTest(p) || !limOn()) return {sleep:false, left:Infinity};
  const L=limCfg(), d=fxDay(p), ext=(d.ext||0)>Date.now();
  const left=L.min ? L.min*60 - (d.ps||0) : Infinity;
  if(ext) return {sleep:false, left:Math.round(((d.ext||0)-Date.now())/1000)};
  if(L.min && left<=0) return {sleep:true, why:'min', left:0};
  if(limBedPassed(L)) return {sleep:true, why:'bed', left:0};
  return {sleep:false, left};
}
// obrazovky, kde se něco právě hraje – ty se nepřeruší, jen se po nich už nic nového nespustí
function limBusyView(){ return (view.name==='mini' && view.g) || ['play','battle','timed'].includes(view.name); }
// výsledkové obrazovky po dohrání ukázat ještě smí
const LIM_RESULT=['summary','bend','timedEnd'];
function limAllowed(p){
  if(limGrace && view===limGrace && !view._done) return true;
  if(LIM_RESULT.includes(view.name)) return true;
  const L=limCfg(); if(L.task && view.name==='play' && !view.practice && !(p.today && p.today.done)) return true;
  return false;
}
function limCounting(){ return document.visibilityState==='visible' && view.pid && !['home','parent','family','create','sleep'].includes(view.name) && Date.now()-limLastAct<LIM_IDLE; }
setInterval(()=>{ try{
  if(!limOn() || !limCounting()) return; const p=prof(view.pid); if(!p || isTest(p)) return;
  const before=limState(p); const d=fxDay(p); d.ps=(d.ps||0)+LIM_TICK; limTicks++;
  if(limTicks%8===0) save(); else saveLocal();
  const st=limState(p);
  if(!before.sleep && st.left<=300 && st.left>300-LIM_TICK && !st.sleep) toast('⏰ Na hraní zbývá 5 minut');
  if(st.sleep && !before.sleep){
    save();
    if(limBusyView()){ limGrace=view; toast(`⏰ Čas na hraní vypršel. Dohraj to, pak ${modeSleepWho(p)} půjde spát. 🌙`); }
    else render();
  }
}catch(e){} }, LIM_TICK*1000);
function modeSleepWho(p){ const m=p.mode||'quest'; return m==='pet' ? (p.petName||'mazlíček') : m==='home' ? esc(p.name) : G(p,'rytíř','rytířka'); }
function sleepView(){
  const p=prof(view.pid), st=limState(p), L=limCfg(), m=p.mode||'quest';
  const who = m==='pet' ? `${esc(p.petName||'Mazlíček')} spinká` : m==='home' ? `${esc(p.name)} už spinká v pokojíčku` : `${G(p,'Rytíř','Rytířka')} ${esc(p.name)} ${G(p,'šel','šla')} spát`;
  const played=Math.round((fxDay(p).ps||0)/60);
  const why = st.why==='bed' ? `Je večerka – od ${L.bed} se už nehraje.` : `Dnešní čas na hraní vypršel (${L.min} ${plural(L.min,'minuta','minuty','minut')}).`;
  return `<div class="top"><button class="btn sec small" data-act="limhome">← Hrdinové</button><h1>🌙 Dobrou noc</h1></div>
  <div class="card center sleepcard noread"><button class="say slsay" type="button" title="Přečíst nahlas">🔊</button>
    <div class="slmoon">🌙</div><div class="slstars">✦ ✧ ✦ ✧ ✦</div>
    <div class="slav">${avatarSVG(p)}<div class="slblanket"></div><div class="slzzz"><span>Z</span><span>z</span><span>z</span></div></div>
    <h2>${who}</h2>
    <p style="font-size:19px">${why}${played?`<br>Dnes jsi ${G(p,'hrál','hrála')} ${played} ${plural(played,'minutu','minuty','minut')}.`:''}</p>
    <p style="font-size:18px">Zítra se zase uvidíme! 👋<br>Mezitím si můžeš číst, kreslit nebo jít ven. 🌳</p>
    <div class="row" style="justify-content:center"><button class="btn sec" data-act="limext">👨‍👩‍👧 Rodič: ještě 15 minut</button></div>
  </div>`;
}
const _actLim=act; act=function(a){
  if(a==='limhome'){ limGrace=null; go({name:'home'}); return; }
  if(a==='limext'){ const pid=view.pid; pinBox('PIN rodiče – přidat 15 minut hraní:', v=>{ if(v===String(S.settings.pin)){ const d=fxDay(prof(pid)); d.ext=Math.max(Date.now(), d.ext||0)+15*60000; save(); toast('Přidáno 15 minut ✓'); go({name:'hero',pid}); } else toast('Špatný PIN'); }); return; }
  return _actLim(a);
};
const _renderLim=render; render=function(){
  const p=view.pid && prof(view.pid);
  if(p && view.name!=='sleep' && limState(p).sleep && !limAllowed(p)){ limGrace=null; view={name:'sleep', pid:p.id}; }
  if(view.name==='sleep'){
    if(!p || !limState(p).sleep){ view=p?{name:'hero',pid:p.id}:{name:'home'}; return render(); }
    document.querySelectorAll('.conf').forEach(x=>x.remove()); $('#app').innerHTML=sleepView(); bind(); updateSyncNote(); addReaders(); try{ MUSIC.set(null); }catch(e){}
    const sayS=()=>{ const c=$('.sleepcard'); if(c) speak(cleanSpeech([...c.querySelectorAll('h2,p')].map(x=>x.innerText).join('. '))); };
    { const sb=$('.slsay'); if(sb) sb.onclick=sayS; } if(readOn()) setTimeout(sayS,300);
    return; }
  const r=_renderLim.apply(this, arguments);
  // na obrazovce hrdiny ukázat, kolik času dnes zbývá
  if(p && view.name==='hero' && limOn()){ const st=limState(p); if(st.left!==Infinity && !st.sleep){ const top=$('#app .top'); if(top){ const m=Math.max(1,Math.ceil(st.left/60)); const s=document.createElement('span'); s.className='pill limpill'; s.textContent=`⏰ ${m} min`; s.title='Dnes zbývá na hraní'; top.appendChild(s); } } }
  return r;
};
