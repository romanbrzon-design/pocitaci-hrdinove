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
    if(R()<.15 && Object.keys(TC).length) return vsCalcObj(TC[pick(Object.keys(TC))]());
    return vsMake(vsPick('teplo')); }};
  VS_CATS.push('vs_teplo'); VS_V5_CATS.push('vs_teplo');
})();
function vsCalcObj(r){
  if(Array.isArray(r)){ const [q,a,unit,ex]=r; return {key:'vsc|'+q, vs:'calc', type:'num', q:`<span class="vsq">${q}</span>`, say:q, a, unit, ex, small:true}; }
  const opts=shuffle(r.set.slice());
  return {key:'vsc|'+r.q, vs:'calc', type:'choice', q:`<span class="vsq">${r.q}</span>`, say:r.q.replace(/<[^>]+>/g,''), options:opts.map(txt), a:opts.indexOf(r.good), ex:r.ex}; }
/* ---- oblasti (v50): pozemní stavitelství (vč. bezbariérovosti) / tepelná technika / TZB / akustika + LCA (jedna oblast, dokud je
   otázek málo) ---- */
const VS_AREA_NAMES={ps:'Pozemní stavitelství', tt:'Tepelná technika', tzb:'TZB', al:'Akustika a LCA'};
function vsArea(c){ if(c==='vs_teplo') return 'tt'; if(/^vs_tzb_/.test(c)) return 'tzb'; if(c==='vs_akustika' || /^vs_lca_/.test(c)) return 'al'; return 'ps'; }
// váha tématu v balíčku oblasti: akustika je v oblasti s 9 tématy LCA, ale má asi čtvrtinu jejích otázek → 3×
const vsTW = c => c==='vs_akustika' ? 3 : 1;
const vsTDeck = (tc, wk) => { const d=[]; for(const c of tc) for(let i=0;i<vsTW(c)*(wk.includes(c)?2:1);i++) d.push(c); return d; };
// oblasti s malou zásobou otázek (al) nedostávají místa navíc, když 10 nejde rozdělit beze zbytku
const VS_SMALL = ['al'];
function vsByArea(cats){ const g={}; for(const c of cats){ const a=vsArea(c); (g[a]=g[a]||[]).push(c); } return g; }
function vsShuf(d,r){ r=r||R; for(let i=d.length-1;i>0;i--){const j=Math.floor(r()*(i+1)); [d[i],d[j]]=[d[j],d[i]];} return d; }
/* balíček na jedno kolo denní sady (10 míst): každá zapnutá oblast stejně (4 oblasti = 2 + 2 + 2 + 2), zbytek po dělení
   dostanou náhodně různé oblasti – přednostně ne malé (VS_SMALL). Pořadí zamíchané tak, aby stejná oblast nešla dvakrát po sobě. V oblasti se témata střídají (slabá 2×). */
function vsDeck(cats, weak){
  const g=vsByArea(cats), areas=Object.keys(g), n=areas.length, N=10; if(!n) return [];
  const q={}, base=Math.floor(N/n); areas.forEach(a=>q[a]=base);
  const big=vsShuf(areas.filter(a=>!VS_SMALL.includes(a))), sm=vsShuf(areas.filter(a=>VS_SMALL.includes(a)));
  big.concat(sm).slice(0, N-base*n).forEach(a=>q[a]++);
  const sub={}; for(const a of areas) sub[a]=vsShuf(vsTDeck(g[a], weak));
  let seq=[]; for(const a of areas) for(let i=0;i<q[a];i++) seq.push(a);
  for(let tries=0; tries<60; tries++){ vsShuf(seq); if(n<2 || seq.every((a,i)=>!i||seq[i-1]!==a)) break; }
  const ix={}; return seq.map(a=>{ const d=sub[a], i=ix[a]=(ix[a]||0); ix[a]++; return d[i%d.length]; }).reverse();
}
/* souboj: oblasti se berou z balíčku na hrdinu (fx.vsBA) – každá zapnutá oblast jednou, pak nové zamíchání; stejná oblast
   nejde dvakrát po sobě ani na přelomu balíčků. V oblasti se témata berou také z balíčku (fx.vsBT). */
function vsAreaPick(cats, p){ const g=vsByArea(cats), a=Object.keys(g); if(!a.length) return cats; if(!p) return g[a[Math.floor(Math.random()*a.length)]];
  const f=p.fx=p.fx||{}; let d=(f.vsBA||[]).filter(x=>g[x]);
  if(!d.length){ d=vsShuf(a.slice(), Math.random); if(d.length>1 && d[d.length-1]===f.vsBL){ const t=d[0]; d[0]=d[d.length-1]; d[d.length-1]=t; } }
  const ar=d.pop(); f.vsBA=d; f.vsBL=ar;
  const tc=g[ar]; let td=(f.vsBT&&f.vsBT[ar]||[]).filter(c=>tc.includes(c)); if(!td.length){ const wk=typeof weakCats==='function'?weakCats(p):[]; td=vsShuf(vsTDeck(tc, wk), Math.random); }
  const c=td.pop(); f.vsBT=Object.assign({}, f.vsBT, {[ar]:td}); return [c]; }
