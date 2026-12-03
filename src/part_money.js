
/* ==== 🐷 Prasátko – cíl spoření (finanční gramotnost, v35) ====
   Dítě si v obchodě vybere věc, na kterou šetří (fx(p).money.goal = {slot, tier}).
   Na obrazovce hrdiny vidí, kolik už má a kolik chybí. Když chce koupit něco jiného a tím by
   se cíl oddálil, hra se zeptá (nic nezakazuje). Útraty se zapisují do fx(p).money.sp a jdou
   do týdenní zprávy pro rodiče. Data jen v p.fx (postup se nemění). */
function money(p){ const f=fx(p); const m=f.money=f.money||{}; m.sp=m.sp||{}; m.buys=m.buys||[]; m.res=m.res||{}; return m; }
function goalOf(p){
  const m=money(p), g=m.goal; if(!g) return null;
  const sl=slotOf(p,g.slot); if(!sl || !sl.items[g.tier-1]) { m.goal=null; return null; }
  const own=((p.owned||{})[g.slot])||0;
  if(own>=g.tier){ m.goal=null; return null; } // už koupeno
  return {slot:g.slot, tier:g.tier, sl, it:sl.items[g.tier-1], name:sl.items[g.tier-1][0], cost:price(g.slot,g.tier,p), next:own+1===g.tier};
}
// průměrný denní výdělek (z úkolů dne za posledních 14 dní, kdy hrál) – jen pro odhad „asi za X dní“
function dailyEarn(p){
  const ks=Object.keys(p.history||{}).sort().slice(-14), v=ks.map(k=>+(p.history[k].pts||0)).filter(x=>x>0);
  return v.length ? Math.max(5, Math.round(v.reduce((a,b)=>a+b,0)/v.length)) : 25;
}
function daysFor(p, pts){ return pts<=0 ? 0 : Math.max(1, Math.ceil(pts/dailyEarn(p))); }
function dniTxt(n){ return n+' '+plural(n,'den','dny','dní'); }
function logSpend(p, c, name){
  const m=money(p), k=todayKey(); m.sp[k]=(m.sp[k]||0)+c;
  m.buys.push({d:k, n:name, c}); while(m.buys.length>40) m.buys.shift();
  const ks=Object.keys(m.sp).sort(); while(ks.length>70) delete m.sp[ks.shift()];
}
function goalHTML(p){
  if(!p) return '';
  const g=goalOf(p), M=modeOf(p);
  if(!g) return `<div class="card goalcard"><div class="goalrow"><span class="goalpig">🐷</span><div style="flex:1"><b>Prasátko</b><div class="sub">Vyber si v obchodě věc, na kterou budeš šetřit – tlačítko <b>🎯 Šetřit</b>. Prasátko ti ukáže, kolik ještě chybí.</div></div></div></div>`;
  const have=Math.min(p.points, g.cost), pc=Math.round(have/g.cost*100), miss=g.cost-p.points;
  const ready = miss<=0;
  return `<div class="card goalcard ${ready?'ready':''}"><div class="goalrow"><span class="goalpig">${ready?'🎉':'🐷'}</span><div style="flex:1">
      <div><b>🎯 Můj cíl:</b> ${g.name} <span class="muted">(${g.sl.name})</span></div>
      <div class="goalbar"><span style="width:${pc}%"></span><em>⭐ ${Math.min(p.points,g.cost)} / ${g.cost}</em></div>
      <div class="sub">${ready ? `Už na to máš! ${g.next?'Můžeš si to koupit.':'Nejdřív si ale musíš koupit předchozí věci v téhle řadě.'}`
        : `Chybí ještě <b>⭐ ${miss}</b> – když budeš každý den plnit úkol, máš to asi za <b>${dniTxt(daysFor(p,miss))}</b>.`}</div></div>
      <div class="col" style="display:flex;flex-direction:column;gap:6px">${ready&&g.next&&p.points>=g.cost?`<button class="btn small gold" data-goalbuy="1">🛍️ Koupit</button>`:''}<button class="btn small sec" data-goalx="1" title="Zrušit cíl">✖</button></div></div></div>`;
}
function setGoal(slot){
  const p=prof(view.pid); if(!p) return; const own=((p.owned||{})[slot])||0, sl=slotOf(p,slot); if(!sl || own>=sl.items.length) return;
  money(p).goal={slot, tier:own+1, at:todayKey()}; save();
  const c=price(slot,own+1,p), miss=c-p.points;
  toast(miss>0 ? `🐷 Tvůj cíl: ${sl.items[own][0]}. Chybí ⭐ ${miss} (asi ${dniTxt(daysFor(p,miss))}).` : `🐷 ${sl.items[own][0]} – na to už máš!`);
  render(); const gc=document.querySelector('.goalcard'); if(gc) gc.scrollIntoView({behavior:'smooth',block:'center'});
}
function clearGoal(){ const p=prof(view.pid); if(!p) return; money(p).goal=null; save(); toast('🐷 Cíl zrušen.'); render(); }

// potvrzení, když nákup oddálí cíl
function goalAsk(p, what, cost, onYes){
  const g=goalOf(p);
  if(!g || isTest(p)) return onYes();
  const isGoal = what && what.slot===g.slot && (((p.owned||{})[g.slot])||0)+1===g.tier;
  if(isGoal) return onYes();
  const after=p.points-cost, missBefore=Math.max(0,g.cost-p.points), missAfter=g.cost-after;
  if(missAfter<=0) return onYes(); // i po nákupu na cíl zbude
  const dB=daysFor(p,missBefore), dA=daysFor(p,missAfter), later=dA-dB;
  document.querySelectorAll('.modal.goalm').forEach(m=>m.remove());
  const m=document.createElement('div'); m.className='modal goalm';
  const txt = `🎯 Tvůj cíl: <b>${g.name}</b><br>🛍️ Chceš koupit: <b>${esc(what.name)}</b> za ⭐ ${cost}<br><br>`
    + (missBefore<=0 ? `Na cíl už máš dost. Po tomhle nákupu by ti chybělo <b>⭐ ${missAfter}</b> – šetřil${p.gender==='f'?'a':''} bys ještě asi <b>${dniTxt(dA)}</b>.`
      : `Teď ti chybí ⭐ ${missBefore}, po nákupu by chybělo <b>⭐ ${missAfter}</b>${later>0?` – cíl by se odsunul asi o <b>${dniTxt(later)}</b>`:''}.`);
  m.innerHTML=`<div class="card center" style="max-width:440px"><div style="font-size:46px">🐷</div><h3>Opravdu utratit?</h3>
    <p style="font-size:17px">${txt}</p>
    <div class="row" style="justify-content:center"><button class="btn ok" id="gmno">🐷 Ne, šetřím dál</button><button class="btn sec" id="gmyes">Koupit</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector('#gmno').onclick=()=>{ m.remove(); const r=money(p).res, k=todayKey(); r[k]=(r[k]||0)+1; const ks=Object.keys(r).sort(); while(ks.length>70) delete r[ks.shift()]; save(); sfx('ok'); toast('👍 Výborně, prasátko má radost!'); };
  m.querySelector('#gmyes').onclick=()=>{ m.remove(); onYes(); };
  try{ speak(cleanSpeech(m.querySelector('p').innerText)); }catch(e){}
}

// obal nákupu výbavy
const _buyMoney=buy;
buy=function(slot){
  const p=prof(view.pid); if(!p) return; const own=((p.owned||{})[slot])||0, sl=slotOf(p,slot);
  if(!sl || own>=sl.items.length) return; const c=price(slot,own+1,p); if(p.points<c) return;
  const g=goalOf(p), wasGoal = g && g.slot===slot && g.tier===own+1;
  goalAsk(p, {slot, name:sl.items[own][0]}, c, ()=>{
    const before=p.points; _buyMoney(slot);
    if(p.points<before){ logSpend(p, before-p.points, sl.items[own][0]); if(wasGoal){ const m=money(p); m.done=(m.done||0)+1; m.goal=null; confetti(70); setTimeout(()=>toast(`🐷🎉 Hurá, našetřeno! ${sl.items[own][0]} – koupeno z prasátka.`),1200); } save(); }
  });
};
// obal krmení zvířátka (jídlo je potřeba – ale i tak se ptáme, jestli cíl neodsune)
if(typeof feed==='function'){ const _feedMoney=feed; feed=function(fid){
  const p=prof(view.pid), f=FOODS.find(x=>x.id===fid); if(!p||!f) return; const c=Math.max(5,Math.round(f.price*mult()*2/5)*5); if(p.points<c) return;
  const run=()=>{ const before=p.points; _feedMoney(fid); if(p.points<before){ logSpend(p, before-p.points, f.name); save(); } };
  if(!fedToday(p)) return run(); // první jídlo dne bez otázek
  goalAsk(p, {name:f.name}, c, run);
}; }

// obrazovka hrdiny: prasátko nahoře, tlačítka 🎯 Šetřit u obchodu
const _funHeroMoney=funHeroHTML; funHeroHTML=function(p){ const h=_funHeroMoney(p); try{ return goalHTML(p)+h; }catch(e){ return h; } };
const _renderMoney=render; render=function(){
  _renderMoney.apply(this, arguments);
  try{ moneyDecorate(); }catch(e){ console.warn('money', e); }
};
function moneyDecorate(){
  if(view.name!=='hero') return; const p=prof(view.pid); if(!p) return; const g=goalOf(p);
  document.querySelectorAll('.slot .buy').forEach(box=>{
    const b=box.querySelector('[data-buy]'); if(!b || box.querySelector('[data-goal]')) return;
    const slot=b.dataset.buy, own=((p.owned||{})[slot])||0;
    if(typeof gearLocked==='function' && typeof plusOn==='function' && plusOn() && plusLocked(p) && gearLocked(p, own+1)) return;
    const on = g && g.slot===slot && g.tier===own+1;
    const gb=document.createElement('button'); gb.className='btn small '+(on?'ok':'sec')+' goalbtn'; gb.dataset.goal=slot;
    gb.innerHTML=on?'🐷 Šetřím':'🎯 Šetřit'; gb.title=on?'Na tohle šetříš':'Šetřit na tuhle věc';
    gb.onclick=ev=>{ ev.stopPropagation(); if(on) clearGoal(); else setGoal(slot); };
    b.insertAdjacentElement('beforebegin', gb);
  });
  document.querySelectorAll('[data-goalx]').forEach(b=>b.onclick=ev=>{ ev.stopPropagation(); clearGoal(); });
  document.querySelectorAll('[data-goalbuy]').forEach(b=>b.onclick=ev=>{ ev.stopPropagation(); const gg=goalOf(p); if(gg) buy(gg.slot); });
}

// ---- týdenní zpráva: utráceno / šetření ----
function moneyWeek(p, ws){
  const m=money(p), we=addDays(ws,6); let spent=0, res=0;
  for(const [k,v] of Object.entries(m.sp)) if(k>=ws && k<=we) spent+=v;
  for(const [k,v] of Object.entries(m.res)) if(k>=ws && k<=we) res+=v;
  const items=m.buys.filter(b=>b.d>=ws && b.d<=we).map(b=>b.n);
  return {spent, res, items};
}
function moneyReportHTML(p, ws, E){
  const w=moneyWeek(p, ws), g=goalOf(p), f=p.gender==='f';
  const cnt={}; w.items.forEach(n=>cnt[n]=(cnt[n]||0)+1);
  const list=Object.entries(cnt).map(([n,c])=>E(n)+(c>1?` ${c}×`:'')).join(', ');
  let h=`<div style="margin-top:6px">🐷 <b>Hospodaření:</b> ${w.spent?`utratil${f?'a':''} <b>${w.spent} ⭐</b> (${list})`:`tento týden nic neutratil${f?'a':''}`} · zůstatek <b>${p.points} ⭐</b>`;
  h+= g ? ` · cíl spoření: <b>${E(g.name)}</b> (${p.points>=g.cost?'už má dost':`chybí ${g.cost-p.points} ⭐`})` : ' · zatím nešetří na žádný cíl';
  if(w.res) h+=` · ${w.res}× ${f?'odolala':'odolal'} nákupu, aby nepřišel${f?'a':''} o cíl 👍`;
  return h+'</div>';
}
if(typeof emailReportHTML==='function'){ const _repMoney=emailReportHTML; emailReportHTML=function(){
  let h=_repMoney.apply(this, arguments);
  try{ const ws=weekStart(), E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    for(const p of realHeroes()){ const key=`<h3 style="margin:0 0 6px">${E(p.name)} `; const i=h.indexOf(key); if(i<0) continue;
      const j=h.indexOf('<div style="margin-top:6px">', i); if(j<0) continue;
      h=h.slice(0,j)+moneyReportHTML(p, ws, E)+h.slice(j); }
  }catch(e){ console.warn('money report', e); }
  return h;
}; }
if(typeof reportHTML==='function'){ const _repMoneyIn=reportHTML; reportHTML=function(){
  let h=_repMoneyIn.apply(this, arguments);
  try{ const ws=weekStart();
    for(const p of realHeroes()){ const key=`<h3 style="margin:6px 0">${esc(p.name)} `; const i=h.indexOf(key); if(i<0) continue;
      const j=h.indexOf('<div style="margin-top:4px">', i); if(j<0) continue;
      h=h.slice(0,j)+moneyReportHTML(p, ws, esc).replace('margin-top:6px','margin-top:4px')+h.slice(j); }
  }catch(e){ console.warn('money report', e); }
  return h;
}; }
