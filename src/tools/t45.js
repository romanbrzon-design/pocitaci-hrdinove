const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage(); const errs=[];
 pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+process.argv[2]); await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>{
  const out={};
  const p=newProfile({grade:6}); migrate(p);
  out.nCats=p.cats.length; out.hasLca=p.cats.filter(c=>/lca|teplo/.test(c));
  out.vsV=p.vsV;
  // stávající VŠ hrdina z v44
  const old=newProfile({grade:6}); old.cats=old.cats.filter(c=>!/lca|teplo/.test(c)); old.vsV=4; migrate(old); out.oldAdded=old.cats.filter(c=>/lca|teplo/.test(c)).length;
  const areaTot={}, perDayHist={}; let maxSame=0, days=120, minAreas=9;
  for(let d=0; d<days; d++){ const s=genDaily(p,'2026-12-'+(d+1)+'x',10); const cnt={};
    s.forEach(x=>{vsTrack(p,x,Math.random()<.8,true); const a=vsArea(x.cat); cnt[a]=(cnt[a]||0)+1; areaTot[a]=(areaTot[a]||0)+1;});
    Object.values(cnt).forEach(v=>{perDayHist[v]=(perDayHist[v]||0)+1; maxSame=Math.max(maxSame,v)}); minAreas=Math.min(minAreas,Object.keys(cnt).length);
    if(d<3) out['den'+d]=s.map(x=>vsArea(x.cat)).join(' ');
  }
  out.areaTot=areaTot; out.histogram=perDayHist; out.maxSame=maxSame; out.minAreas=minAreas;
  const bt={}; for(let i=0;i<500;i++){ const q=battleProblem(p); const a=vsArea(q.cat||''); bt[a]=(bt[a]||0)+1; } out.battle=bt;
  // všechny LCA otázky jdou vyrobit, správná odpověď sedí
  let bad=[]; for(const x of VS_Q.filter(x=>/^L\d/.test(x.k))){ const o=vsMake(x); if(o.options.length!==4 || o.a<0) bad.push(x.k); } out.lcaBad=bad; out.lcaN=VS_Q.filter(x=>/^L\d/.test(x.k)).length;
  out.teploN=VS_Q.filter(x=>x.t==='teplo').length; out.calcLeft=Object.keys(VS_CALC);
  let tc=0; for(let i=0;i<200;i++){ const o=CATS.vs_teplo.gen(); if(o.vs==='calc') tc++; } out.teploCalcShare=tc/200;
  out.only2=(()=>{ const q=newProfile({grade:6}); q.cats=['vs_akustika','vs_lca_lcc','vs_lca_mca']; const s=genDaily(q,'z',10); const c={}; s.forEach(x=>{const a=vsArea(x.cat);c[a]=(c[a]||0)+1}); return c; })();
  return out; });
 console.log(JSON.stringify(r,null,1)); console.log('ERRORS',errs);
 // zobrazit LCA otázku
 await b.close();
})();
