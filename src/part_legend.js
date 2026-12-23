/* ============ 🐉 Legendární soupeři 11–15 – zatím „připravujeme“ (v61, 23. 12. 2026) ============
   Rodina založená od v61 má v nastavení lg=0 → dobrodružství končí 10. soupeřem a velkou odměnou, 11–15 jsou zamčení s oknem „připravujeme“.
   Rodiny založené dřív lg nemají → nic se jim nemění. Odemčení: smazat lg (nebo lg=1) v nastavení rodiny, později koupě Plus.
   Zájem rodičů se posílá přes Knihu přání (list „Přání“ + e-mail), aby bylo vidět, jestli se vyplatí placená verze. */
const LEGEND_WISH='Máme zájem o pokračování s legendárními soupeři 11–15.';
function legendLocked(p){ return !(p && isTest(p)) && S.settings.lg===0 && !(PLUS && PLUS.active); }
function foeMax(p){ return legendLocked(p) ? REWARD_AT+1 : FOE_N; }
function legendInfo(){
  document.querySelectorAll('.modal.legm').forEach(m=>m.remove());
  const m=document.createElement('div'); m.className='modal legm';
  m.innerHTML=`<div class="card center" style="max-width:440px"><div style="font-size:46px">🐉</div><h3>Pokračování připravujeme!</h3>
    <p style="font-size:18px">Pět legendárních soupeřů se teprve chystá. Zatím můžeš dál plnit úkoly, sbírat nálepky, vylepšovat výbavu a hrát minihry.</p>
    <p class="muted" style="font-size:15px">Chcete pokračování? Rodič nám může dát vědět – podle zájmu ho dokončíme.</p>
    <div class="row" style="justify-content:center"><button class="btn gold" id="lgp">👨‍👩‍👦 Pro rodiče: máme zájem</button><button class="btn sec" id="lgx">Zavřít</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector('#lgx').onclick=()=>m.remove();
  m.querySelector('#lgp').onclick=()=>{ m.remove(); wishDraft.kind='idea'; if(!wishDraft.text.trim()) wishDraft.text=LEGEND_WISH; parentOk=false; parentTab='wish'; go({name:'parent'}); };
  try{ if(readOn()) speak('Pokračování připravujeme. Zatím můžeš dál plnit úkoly, sbírat nálepky a hrát minihry.'); }catch(e){}
}
const _startBattleLg=startBattle; startBattle=function(mi){ if(mi>REWARD_AT && legendLocked(prof(view.pid))){ legendInfo(); return; } return _startBattleLg(mi); };
const _heroViewLg=heroView; heroView=function(){ const p=prof(view.pid); let h=_heroViewLg(); if(!p || !legendLocked(p) || p.beaten<=REWARD_AT) return h;
  const M=modeOf(p), n=foesOf(p)[p.beaten]; return n ? h.replace(`${M.mapTitle} – další: ${n.name}`, `${M.mapTitle} (${M.doneShort})`) : h; };
const _mapViewLg=mapView; mapView=function(){ const p=prof(view.pid); if(!p || !legendLocked(p)) return _mapViewLg();
  if(view.sel>REWARD_AT) view.sel=null;
  const M=modeOf(p); return _mapViewLg().replace(M.goal, `${M.goal.split(' Pak ')[0]} Pokračování s legendárními soupeři 11–15 připravujeme.`); };
const _battleEndLg=battleEndView; battleEndView=function(){ const p=prof(view.pid), h=_battleEndLg(); if(!p || !legendLocked(p) || !view.e || view.e.mi!==REWARD_AT) return h;
  return h.replace(' A pokračuj – čeká tě ještě 5 legendárních výzev!',' Dál tě čekají denní úkoly, nálepky a minihry.').replace(`<p>Odemklo se další: <b>${foesOf(p)[REWARD_AT+1].name}</b> 🔓</p>`,''); };
const _createViewLg=createView; createView=function(){ const h=_createViewLg(); return legendLocked(null) ? h.replace(' a pak i legendární obludy','') : h; };
const _parentViewLg=parentView; parentView=function(){ const h=_parentViewLg(); return legendLocked(null) ? h.replace('<div class="field"><label>Odměna za legendární konec','<div class="field" style="display:none"><label>Odměna za legendární konec') : h; };
const _renderLg=render; render=function(){ _renderLg.apply(this, arguments);
  if(view.name!=='map') return; const p=prof(view.pid); if(!p || !legendLocked(p)) return;
  document.querySelectorAll('.mcard').forEach(c=>{ const n=parseInt((c.querySelector('.num')||{}).textContent,10); if(!(n-1>REWARD_AT)) return;
    c.classList.add('locked'); c.classList.remove('next'); c.removeAttribute('data-sel'); c.style.cursor='pointer';
    const bd=c.querySelector('.badge'); if(bd) bd.textContent='🔒'; else c.insertAdjacentHTML('afterbegin','<span class="badge">🔒</span>');
    const nm=c.querySelector('b'); if(nm) nm.textContent='???'; const s=c.querySelector('.sub'); if(s) s.textContent='Připravujeme';
    c.onclick=ev=>{ ev.stopPropagation(); legendInfo(); }; }); };
