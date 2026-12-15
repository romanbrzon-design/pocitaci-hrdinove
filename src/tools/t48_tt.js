// Test v48: otázky z tepelné techniky (part_vs7.js) – počet, výroba všech úloh, obrázky, duplicity klíčů, losování tématu teplo
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:900,height:1400}}); const errs=[];
 pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+process.argv[2]); await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>{
  const out={}; const tt=VS_Q.filter(x=>/^TT-/.test(x.k));
  out.ttN=tt.length; out.teploN=VS_Q.filter(x=>x.t==='teplo').length;
  const keys=VS_Q.map(x=>x.k); out.dupKeys=keys.filter((k,i)=>keys.indexOf(k)!==i);
  const bad=[]; let pics=0, nums=0;
  for(const x of tt){ const o=vsMake(x);
    if(x.n!==undefined){ nums++; if(o.type!=='num'||o.a!==x.n) bad.push(x.k); }
    else if(o.options.length!==4||o.a<0||o.options[o.a].indexOf(x.c[0])<0) bad.push(x.k);
    if(x.vp){ const h=vsPic(x.vp); if(!/<svg/.test(h)) bad.push(x.k+':pic'); else pics++; } }
  out.bad=bad; out.pics=pics; out.nums=nums;
  const p=newProfile({grade:6}); migrate(p); out.hasTeplo=p.cats.includes('vs_teplo');
  const seen=new Set(); let calc=0; VS_P=p;
  for(let i=0;i<600;i++){ const o=CATS.vs_teplo.gen(); if(o.vs&&/^TT-/.test(o.vs)){ seen.add(o.vs); vsTrack(p,o,true,true);} else calc++; }
  out.ttSeenIn600=seen.size; out.calcShare=calc/600;
  const areas={}; for(let d=0;d<30;d++) genDaily(p,'2026-12-'+(d+1)+'t',10).forEach(x=>{const a=vsArea(x.cat); areas[a]=(areas[a]||0)+1;}); out.areas30days=areas;
  return out; });
 console.log(JSON.stringify(r,null,1));
 const ids=['TT-T07-09','TT-E05-04','TT-T09-08','TT-E02-11'];
 await pg.evaluate(ids=>{ document.body.innerHTML='<div id=w style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px"></div>';
   for(const k of ids){ const o=vsMake(VS_Q.find(x=>x.k===k)); w.insertAdjacentHTML('beforeend',`<div style="border:1px solid #ccc;padding:6px;font:14px Arial">${o.q}${vsPic(o.vp)}${o.options.join('<br>')}</div>`);} },ids);
 await pg.waitForTimeout(500); await pg.screenshot({path:'/tmp/t48.png'});
 console.log('ERRORS',errs); await b.close();
})();
