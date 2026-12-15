// v47/v50 (akustika + LCA = jedna oblast „al“): TZB + rovnoměrné oblasti v sadě i souboji + souboj bez dnešních otázek. node t47_tzb.js /cesta/site/index.html
const {chromium}=require(process.env.PWMOD||'playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage(); const errs=[];
 pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+process.argv[2]); await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>{
  const out={};
  const p=newProfile({grade:6}); migrate(p); p.id='t47';
  out.vsV=p.vsV; out.tzbCats=p.cats.filter(c=>/tzb/.test(c));
  const old=newProfile({grade:6}); old.cats=old.cats.filter(c=>!/tzb/.test(c)); old.vsV=5; migrate(old); out.oldAdded=old.cats.filter(c=>/tzb/.test(c)).length;
  const areaTot={}, hist={}, alSplit={}; let days=200, notEven=0, battleClash=0, battleN=0, sameRow=0, extraClash=0;
  const bt={}; let lastA=null;
  for(let d=0; d<days; d++){ const k='2026-12-'+(d+1)+'y'; const s=genDaily(p,k,10); p.today={date:k,problems:s};
    const cnt={}; s.forEach(x=>{ const a=vsArea(x.cat); cnt[a]=(cnt[a]||0)+1; areaTot[a]=(areaTot[a]||0)+1; });
    const key=Object.values(cnt).sort().join(','); hist[key]=(hist[key]||0)+1; if(Object.keys(cnt).length!==4 || Object.values(cnt).some(v=>v<2||v>3) || cnt.al!==2) notEven++;
    s.forEach(x=>{ if(vsArea(x.cat)==='al'){ const t=x.cat==='vs_akustika'?'ak':'lca'; alSplit[t]=(alSplit[t]||0)+1; } });
    s.forEach((x,i)=>{ if(i && vsArea(x.cat)===vsArea(s[i-1].cat)) sameRow++; });
    if(d<3) out['den'+d]=s.map(x=>vsArea(x.cat)).join(' ');
    // souboje PŘED odehráním sady: nesmí přijít dnešní otázka
    const kk=x=>x.vs && x.vs!=='calc' && x.vs!=='detail' ? x.vs : dispKey(x); const ks=new Set(s.map(kk));
    for(let i=0;i<12;i++){ const q=battleProblem(p); battleN++; if(ks.has(kk(q))) battleClash++; const a=vsArea(q.cat); bt[a]=(bt[a]||0)+1; if(a===lastA) out.battleSameRow=(out.battleSameRow||0)+1; lastA=a; }
    // sada navíc nesmí opakovat dnešní
    if(d%10===0){ const e=genDaily(p,k+'-extra-'+d,10); p.extraSet={date:k,problems:e}; if(e.some(x=>ks.has(kk(x)))) extraClash++; }
    s.forEach(x=>vsTrack(p,x,Math.random()<.8,true));
  }
  Object.assign(out,{alSplit, areaTot, hist, notEven, sameRow, battle:bt, battleN, battleClash, extraClash});
  let bad=[]; for(const x of VS_Q.filter(x=>/^T(\d|P-)/.test(x.k))){ const o=vsMake(x); if(o.options.length!==4 || o.a<0 || o.options[o.a]!==txt(x.c[0])) bad.push(x.k); }
  out.tzbBad=bad; out.tzbN=VS_Q.filter(x=>/^T(\d|P-)/.test(x.k)).length;
  out.topics={}; for(const x of VS_Q.filter(x=>/^T(\d|P-)/.test(x.k))) out.topics[x.t]=(out.topics[x.t]||0)+1;
  out.pic=vsPic(['tzbfoto','TP-01']);
  // jen dvě oblasti
  const q=newProfile({grade:6}); q.cats=['vs_akustika','vs_tzb_plyn','vs_tzb_hyg']; const s2=genDaily(q,'z',10); const c2={}; s2.forEach(x=>{const a=vsArea(x.cat);c2[a]=(c2[a]||0)+1}); out.only2=c2;
  return out; });
 console.log(JSON.stringify(r,null,1)); console.log('ERRORS',errs);
 // zobrazit obrázkovou otázku TZB
 await pg.evaluate(()=>{ const o=vsMake(VS_Q.find(x=>x.k==='TP-19')); document.body.innerHTML=`<div style="max-width:420px;margin:20px">${o.q}${vsPic(o.vp)}${o.options.join(' | ')}</div>`; });
 await pg.waitForTimeout(800); await pg.screenshot({path:'/tmp/t47.png'});
 await b.close();
})();
