const BACKEND = (window.BACKEND_URL||'').trim();
const HAS_GAS = !!BACKEND;
async function gas(fn, arg, keep){
  if(fn==='loadAll'){ const r=await fetch(BACKEND+'?t='+Date.now()); if(!r.ok) throw new Error(r.status); return r.json(); }
  const body = fn==='saveItems' ? {action:'save', items:arg} : {action:'log', result:arg};
  const bs=JSON.stringify(body); const r=await fetch(BACKEND,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:bs,keepalive:!!keep&&bs.length<60000});
  if(!r.ok) throw new Error(r.status); return r.json();
}
let writing=false, pendingWrite=false, saveTimer=null, syncState=HAS_GAS?'loading':'local';
const lastSent={};
let pulledOnce=false; const shadow={};
const bodyOf=p=>{ const o=p.ts; delete p.ts; const j=JSON.stringify(p); if(o!==undefined) p.ts=o; return j; };
// časové razítko u profilu, jehož obsah se změnil – podle něj pull nepřepíše novější místní postup starší verzí ze serveru
function stampDirty(){ if(!pulledOnce) return; const now=Date.now();
  for(const p of S.profiles){ const j=bodyOf(p); if(shadow[p.id]!==j){ shadow[p.id]=j; p.ts=now; } } }
// pojistka velikosti: nad 42 000 znaků zkrátit to, bez čeho se hra obejde (fronta opakování, stará historie, paměť už viděných otázek).
// Body, zkušenosti, výbava, nálepky ani zvládnuté otázky se nikdy nezkracují.
const SAFE_CHARS=42000;
function shrinkProfile(p){
  const big=()=>JSON.stringify(p).length>SAFE_CHARS; if(!p || p.deleted || !big()) return;
  const keep=(o,n)=>{ const ks=Object.keys(o||{}).sort(); while(ks.length>n) delete o[ks.shift()]; };
  const steps=[()=>reviewClean(p), ()=>{ p.seen=(p.seen||[]).slice(-250); }, ()=>revTrim(fx(p),9000), ()=>keep(p.history,60), ()=>keep(fx(p).days,45),
    ()=>{ if(p.fx.vsSh) p.fx.vsSh=p.fx.vsSh.slice(-500); }, ()=>revTrim(fx(p),4000), ()=>keep(p.history,35), ()=>{ p.seen=p.seen.slice(-120); }];
  for(const st of steps){ try{ st(); }catch(e){} if(!big()) return; }
}
function dirtyItems(){ const items={}; S.profiles.forEach(shrinkProfile);
  const sj=JSON.stringify(S.settings); if(lastSent.settings!==sj) items.settings=sj;
  for(const p of S.profiles){ const j=JSON.stringify(p); if(lastSent[p.id]!==j) items[p.id]=j; }
  return items; }
// Do zařízení se ukládá hned po každé odpovědi. Na server během hraní nejvýš jednou za 45 s, po dohrání, v nastavení a při zavření hned (v62).
const SAVE_QUIET=700, SAVE_PLAY=45000; let saveDue=0;
function playing(){ const n=view&&view.name; return ['play','battle','timed','duel'].includes(n) || (n==='mini' && !!view.g); }
function planFlush(wait){ clearTimeout(saveTimer); saveDue=Date.now()+wait; saveTimer=setTimeout(()=>{ saveTimer=null; flush(); }, wait); }
function save(){
  S.savedAt=Date.now();
  stampDirty();
  saveLocal();
  if(!HAS_GAS) return;
  if(playing()){ if(!saveTimer) planFlush(SAVE_PLAY); } else planFlush(SAVE_QUIET);
}
// konec hraní (jiná obrazovka) → neodeslané odeslat hned
function syncSoon(){ if(saveTimer && !playing() && saveDue-Date.now()>SAVE_QUIET) planFlush(SAVE_QUIET); }
// server neodpovídá → zkoušet čím dál řidčeji a ne všichni ve stejnou chvíli
let _fails=0; function backoff(){ _fails=Math.min(_fails+1,5); return Math.round(4000*Math.pow(2,_fails)*(.7+Math.random()*.6)); }
// rodinný kód na serveru neexistuje (rodina smazaná, nebo má nový kód) → nic neposílat, postup zůstává v zařízení
let famGone=false;
function onFamGone(){ if(famGone) return; famGone=true; syncState='nofam'; updateSyncNote(); if(typeof famRekeyBox==='function') famRekeyBox(); }
async function flush(){
  if(!HAS_GAS || famGone) return;
  if(writing){ pendingWrite=true; return; }
  writing=true;
  try{
    if(!pulledOnce){ writing=false; return; } // nejdřív načíst stav ze serveru – jinak by staré zařízení přepsalo novější postup
    const items=dirtyItems();
    if(Object.keys(items).length){ const res=await gas('saveItems', items);
      if(res && res.error==='unknown'){ writing=false; onFamGone(); return; }
      Object.assign(lastSent, items);
      if(res && res.failed) for(const k of res.failed) delete lastSent[k];
      // server odmítl starší kopii hrdiny (má u sebe víc postupu) → převzít serverovou verzi
      if(res && res.rejected && res.rejected.length){ for(const k of res.rejected) delete lastSent[k]; setTimeout(()=>pull(true), 50); } }
    syncState='cloud'; _fails=0;
  }catch(e){ syncState='offline'; setTimeout(flush, backoff()); }
  writing=false;
  if(pendingWrite){ pendingWrite=false; flush(); }
  updateSyncNote();
}
// server má u hrdiny víc postupu (stejná výprava, víc bodů / správných odpovědí) → serverová verze vyhrává, i kdyby místní měla novější čas
function serverAhead(loc,o){ if(loc.deleted || o.deleted) return false; const ls=+loc.season||1, os=+o.season||1;
  if(os!==ls) return os>ls; return (+o.xp||0)>(+loc.xp||0) || (+o.totalCorrect||0)>(+loc.totalCorrect||0); }
async function pull(rerender){
  if(!HAS_GAS || writing || famGone) return;
  try{
    _lastPull=Date.now();
    const r = await gas('loadAll');
    const setDirty = lastSent.settings!==undefined && JSON.stringify(S.settings)!==lastSent.settings;
    if(r && r.settings && setDirty){ /* rodič právě změnil nastavení – nepřepisovat, odešle se */ }
    else if(r && r.settings){ S.settings=JSON.parse(r.settings); lastSent.settings=r.settings; const before=S.settings.ver; migrateSettings(); if(before!==S.settings.ver) setTimeout(flush,100); }
    let keptLocal=false;
    for(const [id,j] of Object.entries((r&&r.profiles)||{})){
      const o=migrate(JSON.parse(j)); const i=S.profiles.findIndex(p=>p.id===id);
      // místní verze má neodeslané změny a je novější než serverová → nechat místní (a odeslat ji)
      if(i>=0){ const loc=S.profiles[i]; const dirty=JSON.stringify(loc)!==j;
        if(dirty && !serverAhead(loc,o) && ((loc.ts||0)>(o.ts||0) || serverAhead(o,loc))){ keptLocal=true; continue; } S.profiles[i]=o; }
      else S.profiles.push(o);
      lastSent[id]=j; shadow[id]=bodyOf(o);
    }
    pulledOnce=true;
    saveLocal(); syncState='cloud'; _fails=0;
    if(!r || !r.settings || keptLocal || setDirty) setTimeout(flush, 50);
    if(rerender) render();
  }catch(e){ if(e && e.message==='unknown') return onFamGone(); syncState='offline'; if(!pulledOnce) setTimeout(()=>pull(true), backoff()); }
  updateSyncNote();
}
function logResult(p, h){
  if(!HAS_GAS || isTest(p)) return;
  gas('logResult', {date:todayKey(), name:p.name, grade:p.grade, c:h.c, n:h.n, pts:h.pts,
    wrong:(h.wrongCats||[]).map(c=>CATS[c]?CATS[c].label:c).join(', ')}).catch(()=>{});
}
// refresh while someone (parent) watches the overview
// rodič u přehledu: každou minutu; úvodní obrazovka: jednou za 5 minut a po návratu do hry
let _lastPull=0;
function pullIfOld(){ if(document.hidden || document.querySelector('.modal')) return; const par=view.name==='parent' && parentOk && parentTab==='history';
  if((par || view.name==='home') && Date.now()-_lastPull>(par?55000:290000)) pull(true); }
setInterval(pullIfOld, 60000);
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden && pulledOnce && view.name==='home' && !document.querySelector('.modal') && Date.now()-_lastPull>60000) pull(true); });
function updateSyncNote(){ const el=$('#syncnote'); if(!el) return;
  el.textContent = syncState==='cloud' ? '☁️ Uloženo online – výsledky vidí rodič odkudkoliv.' :
                   syncState==='loading' ? '⏳ Načítám postup…' :
                   syncState==='nofam' ? '⚠️ Rodinný kód už neplatí. Po novém otevření hry zadejte nový, postup je zatím uložený v zařízení.' :
                   syncState==='offline' ? '⚠️ Nepodařilo se spojit s úložištěm – zkusím to znovu.' :
                   '💾 Postup se ukládá v tomto prohlížeči.'; }

// při zavření / přepnutí aplikace hned odeslat neuložené změny (i když běží odpočet 700 ms)
function flushOnHide(){ if(!HAS_GAS || !pulledOnce || (typeof FAMILY!=='undefined' && !FAMILY)) return; clearTimeout(saveTimer); saveTimer=null; if(famGone) return;
  const items=dirtyItems(); if(!Object.keys(items).length) return;
  gas('saveItems', items, true).then(()=>Object.assign(lastSent, items)).catch(()=>{}); }
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') flushOnHide(); });
addEventListener('pagehide', flushOnHide);

// ---- automatická aktualizace: okno hry otevřené několik dní by jinak běželo se starou verzí (a starými otázkami) ----
let _updChecked=0;
function checkUpdate(){
  if(BUILD.startsWith('__') || Date.now()-_updChecked<10*60*1000) return; _updChecked=Date.now();
  fetch('sw.js?'+Date.now(), {cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{ const m=t.match(/C='([^']+)'/);
    if(!m || m[1]===BUILD) return;
    const safe=()=>['home','hero','family','parent','map','summary',''].includes(view&&view.name||'') && !document.querySelector('.modal');
    const go=()=>{ try{ if(typeof flushOnHide==='function') flushOnHide(); }catch(e){} setTimeout(()=>location.reload(), 300); };
    if(safe()) go(); else { const iv=setInterval(()=>{ if(safe()){ clearInterval(iv); go(); } }, 5000); }
  }).catch(()=>{});
}
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') checkUpdate(); });
setInterval(checkUpdate, 30*60*1000); setTimeout(checkUpdate, 60*1000);
