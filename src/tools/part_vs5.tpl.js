/* ============ 🎓 Vysoká škola – LCA a oblasti (v45, 14. 12. 2026) ============
   76 otázek z přednášek Hodnocení životního cyklu (Otazky_LCA_z_prednasek_doplnene.xlsx, k = ID z Excelu L01-01 … L13-08).
   Nová témata vs_lca_* a vs_teplo (Tepelná technika: výpočty R, tloušťka izolace, U + otázky o teple přesunuté z jiných témat).
   Oblasti: pozemní stavitelství / bezbariérovost / akustika / tepelná technika / LCA. Denní sada (vsDeck) dá z každé zapnuté
   oblasti 1–3 otázky a oblasti promíchá; souboj (vsAreaPick) vybírá nejdřív oblast, pak téma. */
(function(){
  const Q=/*LCA_Q*/;
  for(const o of Q) VS_Q.push(o);
  // otázky o tepelné technice a akustice ze stávajících témat → do jejich oblasti (k zůstává, postup hráče se neztratí)
  const MOVE={'15':'teplo','16':'teplo','17':'teplo','P02-09':'teplo','P06-16':'teplo','Z01-16':'teplo','Z03-15':'teplo','Z03-16':'teplo','Z10-07':'teplo','28':'akustika'};
  for(const x of VS_Q) if(MOVE[x.k]) x.t=MOVE[x.k];
  const L=/*LCA_L*/;
  for(const t of Object.keys(L)){ CATS['vs_'+t]={grade:6, subj:'vs', label:L[t], gen(){ return vsMake(vsPick(t)); }}; VS_CATS.push('vs_'+t); VS_V5_CATS.push('vs_'+t); }
  // tepelná technika: výpočty odporu, tloušťky izolace a U se přesouvají z vs_vypocty sem
  const TC={}; for(const k of ['odpor','izolace','u']) if(VS_CALC[k]){ TC[k]=VS_CALC[k]; delete VS_CALC[k]; }
  CATS.vs_vypocty.label='Výpočty (schody, základy, měřítka, spády)';
  CATS.vs_teplo={grade:6, subj:'vs', label:'Tepelná technika (otázky a výpočty)', gen(){
    if(R()<.4 && Object.keys(TC).length) return vsCalcObj(TC[pick(Object.keys(TC))]());
    return vsMake(vsPick('teplo')); }};
  VS_CATS.push('vs_teplo'); VS_V5_CATS.push('vs_teplo');
})();
function vsCalcObj(r){
  if(Array.isArray(r)){ const [q,a,unit,ex]=r; return {key:'vsc|'+q, vs:'calc', type:'num', q:`<span class="vsq">${q}</span>`, say:q, a, unit, ex, small:true}; }
  const opts=shuffle(r.set.slice());
  return {key:'vsc|'+r.q, vs:'calc', type:'choice', q:`<span class="vsq">${r.q}</span>`, say:r.q.replace(/<[^>]+>/g,''), options:opts.map(txt), a:opts.indexOf(r.good), ex:r.ex}; }
/* ---- oblasti ---- */
const VS_AREA_NAMES={ps:'Pozemní stavitelství', bb:'Bezbariérovost', ak:'Akustika', tt:'Tepelná technika', lca:'Hodnocení životního cyklu'};
function vsArea(c){ if(c==='vs_bezbar') return 'bb'; if(c==='vs_akustika') return 'ak'; if(c==='vs_teplo') return 'tt'; if(/^vs_lca_/.test(c)) return 'lca'; return 'ps'; }
function vsByArea(cats){ const g={}; for(const c of cats){ const a=vsArea(c); (g[a]=g[a]||[]).push(c); } return g; }
/* balíček na jedno kolo denní sady (10 míst): každá oblast 1×, zbytek náhodně, nejvýš 3 na oblast (při 1–3 oblastech víc);
   pořadí zamíchané tak, aby stejná oblast nešla dvakrát po sobě. V oblasti se témata střídají (slabá 2×). */
function vsDeck(cats, weak){
  const g=vsByArea(cats), areas=Object.keys(g), n=areas.length, N=10; if(!n) return [];
  const cap=Math.max(3, Math.ceil(N/n)), q={}; areas.forEach(a=>q[a]=1);
  let left=N-n; while(left>0){ const ok=areas.filter(a=>q[a]<cap); if(!ok.length) break; q[ok[Math.floor(R()*ok.length)]]++; left--; }
  const sub={}; for(const a of areas){ const d=g[a].concat(g[a].filter(c=>weak.includes(c))); for(let i=d.length-1;i>0;i--){const j=Math.floor(R()*(i+1)); [d[i],d[j]]=[d[j],d[i]];} sub[a]=d; }
  let seq=[]; for(const a of areas) for(let i=0;i<q[a];i++) seq.push(a);
  for(let tries=0; tries<40; tries++){ for(let i=seq.length-1;i>0;i--){const j=Math.floor(R()*(i+1)); [seq[i],seq[j]]=[seq[j],seq[i]];} if(n<2 || seq.every((a,i)=>!i||seq[i-1]!==a)) break; }
  const ix={}; return seq.map(a=>{ const d=sub[a], i=ix[a]=(ix[a]||0); ix[a]++; return d[i%d.length]; }).reverse();
}
function vsAreaPick(cats){ const g=vsByArea(cats), a=Object.keys(g); return a.length ? g[a[Math.floor(Math.random()*a.length)]] : cats; }
