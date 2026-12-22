/* Obrázky pro vysokou školu (SVG) – sdílené pro náhled i hru */
const VI=(()=>{
const K='#3b2412', H='#d8432b', P='#fffdf6';
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${b}</svg>`;
const ln=(x1,y1,x2,y2,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${K}" stroke-width="1.6" ${o}/>`;
const rc=(x,y,w,h,f='none',s=K,sw=1.8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const pl=(pts,f='none',s=K,sw=1.8)=>`<polygon points="${pts.map(p=>p.map(v=>+v.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" font-family="Nunito,Arial,sans-serif" font-weight="800" font-size="13" fill="${K}" ${o}>${t}</text>`;
// výplň plochy: vnořené svg ořízne čáry bez clipPath
const area=(x,y,w,h,b,bg=P,frame=1)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden"><rect width="${w}" height="${h}" fill="${bg}"/>${b(w,h)}</svg>${frame?rc(x,y,w,h):''}`;
const diag=(step,styles,lw=1.4)=>(w,h)=>{let s='',i=0;for(let x=-h;x<w;x+=step,i++){const st=styles[i%styles.length]; if(st===null) continue; s+=`<line x1="${x}" y1="${h}" x2="${x+h}" y2="0" stroke="${K}" stroke-width="${lw}" ${st?`stroke-dasharray="${st}"`:''}/>`;}return s;};
const CER='13 3.5 2 3.5';
const rnd=seed=>()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const FILL={
  zdivo:diag(12,['']),
  zb:diag(9,['','',null,CER,null]),
  beton:diag(13,['',CER]),
  // tepelná izolace: smyčky s rovnými kříženými rameny (podle podkladů ČVUT KP1)
  vata:(w,h)=>{const p=Math.max(9,h*.36),a=p*1.05;let d=`M${-p} 3`;for(let x=-p;x<w+p;x+=p)d+=` C${(x+a).toFixed(1)} 3 ${(x+p/2-a).toFixed(1)} ${h-3} ${(x+p/2).toFixed(1)} ${h-3} C${(x+p/2+a).toFixed(1)} ${h-3} ${(x+p-a).toFixed(1)} 3 ${(x+p).toFixed(1)} 3`;
    return `<path d="${d}" fill="none" stroke="${K}" stroke-width="1.4"/>`;},
  // původní (rostlá) zemina: trojice plných šikmých čar s mezerou
  zemina:diag(7,['','','',null,null]),
  sterk:(w,h)=>{const R=rnd(7);let s='';const c=17;for(let y=c/2;y<h+c;y+=c*.82)for(let x=(Math.round(y/(c*.82))%2)*c/2;x<w+c;x+=c)s+=`<ellipse cx="${(x+R()*3).toFixed(1)}" cy="${(y+R()*3).toFixed(1)}" rx="${(6+R()*2).toFixed(1)}" ry="${(4.2+R()*1.6).toFixed(1)}" transform="rotate(${Math.round(R()*70-35)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#fff" stroke="${K}" stroke-width="1.3"/>`;return s;},
  drevo:(w,h)=>{let s='';for(let r=12;r<w*1.3;r+=10)s+=`<ellipse cx="${w*.3}" cy="${h*1.15}" rx="${r*1.15}" ry="${r}" fill="none" stroke="${K}" stroke-width="1.3"/>`;return s;},
  hydro:(w,h)=>{let s='';for(let x=0;x<w;x+=26)s+=`<rect x="${x}" y="0" width="14" height="${h}" fill="${K}"/>`;return s;},
  desky:(w,h)=>{let s='';for(let x=40;x<w;x+=52)s+=ln(x,0,x,h);return s;},
  nic:()=>''
};
const srafa=k=>k==='hydro'?svg(220,130,area(10,52,200,18,FILL.hydro)):svg(220,130,area(10,10,200,110,k==='vata'?(w,h)=>FILL.vata(w,h/1):FILL[k]));
/* ---- 3D ---- */
const V=[1,1,.95], pr=([x,y,z])=>[(x-y)*.87,(x+y)*.42-z*.98];
const sub=(a,b)=>a.map((v,i)=>v-b[i]), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const ctr=ps=>[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
const mix=(hex,t)=>'#'+[1,3,5].map(i=>Math.round(Math.max(0,Math.min(255,parseInt(hex.slice(i,i+2),16)*t))).toString(16).padStart(2,'0')).join('');
// těleso = konvexní mnohostěn: [[body],barva]; kreslí se jen přivrácené stěny
function solid(faces){const all=[].concat(...faces.map(f=>f[0])),c=ctr(all);return faces.map(([ps,col,o])=>{let n=cr(sub(ps[1],ps[0]),sub(ps[2],ps[0]));if(dt(n,sub(ctr(ps),c))<0)n=n.map(v=>-v);const l=Math.hypot(...n);n=n.map(v=>v/l);if(dt(n,V)<=.01)return null;const sh=n[2]>.9?1.04:.72+.16*n[2]+.2*n[1];return{ps,fill:o?col:mix(col,sh)};}).filter(Boolean);}
const box=(x,y,z,a,b,c,col)=>{const q=(i,j,k)=>[x+i*a,y+j*b,z+k*c];return solid([[[q(0,0,1),q(1,0,1),q(1,1,1),q(0,1,1)],col],[[q(1,0,0),q(1,1,0),q(1,1,1),q(1,0,1)],col],[[q(0,1,0),q(1,1,0),q(1,1,1),q(0,1,1)],col]].concat([[[q(0,0,0),q(1,0,0),q(1,1,0)],col]]));};
const prism=(cx,cy,z,r,h,col,n=12)=>{const p=[...Array(n)].map((_,i)=>[cx+r*Math.cos(2*Math.PI*i/n),cy+r*Math.sin(2*Math.PI*i/n)]);return solid([[p.map(a=>[...a,z+h]),col],[p.map(a=>[...a,z]),col],...p.map((a,i)=>{const b=p[(i+1)%n];return[[[...a,z],[...b,z],[...b,z+h],[...a,z+h]],col];})]);};
function scene(fs,W=240,Hh=165,extra=()=>''){const pts=[].concat(...fs.map(f=>f.ps.map(pr))),x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1])),s=Math.min((W-24)/(x1-x0),(Hh-20)/(y1-y0)),ox=(W-s*(x1-x0))/2-s*x0,oy=(Hh-s*(y1-y0))/2-s*y0,T=p=>{const q=pr(p);return[q[0]*s+ox,q[1]*s+oy];};
  return svg(W,Hh,extra(T)+fs.map(f=>pl(f.ps.map(T),f.fill,f.st||K,1.5)).join(''));}
function strecha(k){const R='#d9694f',Z='#f5e8c8',h=3;let W=10,D=7,r=3;if(k==='stan'){W=D=8;r=3.6;}const m=D/2,t=h+r,F=[];
  const wall=()=>{F.push([[[W,0,0],[W,D,0],[W,D,h],[W,0,h]],Z],[[[0,D,0],[W,D,0],[W,D,h],[0,D,h]],Z]);};
  const base=[[[0,0,0],[W,0,0],[W,D,0],[0,D,0]],Z];
  if(k==='sedl'||k==='valb'||k==='stan'){const e=k==='valb'?3:k==='stan'?W/2:0;wall();F.push(base,[k==='stan'?[[0,D,h],[W,D,h],[e,m,t]]:[[0,D,h],[W,D,h],[W-e,m,t],[e,m,t]],R],[[[W,0,h],[W,D,h],[W-e,m,t]],e?R:Z]);}
  if(k==='polo'){const q=.55,e=1.7*(1-q)+.3,yb=D-q*m,ya=q*m,zb=h+q*r;wall();F.push(base,[[[0,D,h],[W,D,h],[W,yb,zb],[W-e,m,t],[e,m,t],[0,yb,zb]],R],[[[W,0,h],[W,D,h],[W,yb,zb],[W,ya,zb]],Z],[[[W,ya,zb],[W,yb,zb],[W-e,m,t]],R]);}
  if(k==='pult'){const t2=h+2.6;F.push(base,[[[0,D,0],[W,D,0],[W,D,h],[0,D,h]],Z],[[[W,0,0],[W,D,0],[W,D,h],[W,0,t2]],Z],[[[0,D,h],[W,D,h],[W,0,t2],[0,0,t2]],R]);}
  if(k==='mans'){const z1=h+2.1,z2=h+3.1,a=.9;wall();F.push(base,[[[0,D,h],[W,D,h],[W,D-a,z1],[0,D-a,z1]],R],[[[0,D-a,z1],[W,D-a,z1],[W,m,z2],[0,m,z2]],R],[[[W,0,h],[W,D,h],[W,D-a,z1],[W,m,z2],[W,a,z1]],Z]);}
  if(k==='ploch'){const t2=4.2;F.push(base,[[[0,D,0],[W,D,0],[W,D,t2],[0,D,t2]],Z],[[[W,0,0],[W,D,0],[W,D,t2],[W,0,t2]],Z],[[[0,0,t2],[W,0,t2],[W,D,t2],[0,D,t2]],Z]);
    return scene([...solid(F),{ps:[[.5,.5,t2],[W-.5,.5,t2],[W-.5,D-.5,t2],[.5,D-.5,t2]],fill:R}]);}
  return scene(solid(F));}
function zaklad(k){const B='#c9c3b6',W='#e9a27c';
  if(k==='pas') return scene([...box(0,0,0,9,3,1.6,B),...box(0,1,1.6,9,1,2.6,W)]);
  if(k==='patka') return scene([...box(0,0,0,4,4,1.3,B),...box(1.5,1.5,1.3,1,1,3.4,W)]);
  if(k==='deska') return scene([...box(0,0,0,10,7,.8,B),...box(.5,.5,.8,9,.6,2,W),...box(.5,1.1,.8,.6,5.4,2,W),...[[4,3],[7.5,3],[4,5.4],[7.5,5.4]].flatMap(([x,y])=>box(x,y,.8,.7,.7,2,W))]);
  if(k==='rost'){const b=1.1,h=1.2;const o=[];[0,3,6].forEach(y=>{o.push(...box(0,y,0,10,b,h,B));});let s=[];
    // po pásech odzadu: pás podél x, pak kusy podél y do dalšího pásu
    [0,3,6].forEach((y,i)=>{s.push(...box(0,y,0,10,b,h,B));if(i<2)[0,4.45,8.9].forEach(x=>s.push(...box(x,y+b,0,b,1.9,h,B)));});
    // horní plocha jednolitá: přemalovat spoje bez čar
    const top=[];[0,3,6].forEach(y=>top.push({ps:[[0,y,h],[10,y,h],[10,y+b,h],[0,y+b,h]],fill:mix(B,1.04),st:mix(B,1.04)}));[0,4.45,8.9].forEach(x=>top.push({ps:[[x,0,h],[x+b,0,h],[x+b,7.1,h],[x,7.1,h]],fill:mix(B,1.04),st:mix(B,1.04)}));
    const ed=[[[0,0,h],[10,0,h],[10,7.1,h],[0,7.1,h]]];[0,1].forEach(j=>[0,1].forEach(i=>{const xa=[1.1,5.55][i],xb=[4.45,8.9][i],ya=[1.1,4.1][j],yb=[3,6][j];ed.push([[xa,ya,h],[xb,ya,h],[xb,yb,h],[xa,yb,h]]);}));
    const holes=ed.slice(1).flatMap(e=>[]);
    const A=mix(B,.72+.2*0);top.push({ps:[[10,0,0],[10,7.1,0],[10,7.1,h],[10,0,h]],fill:mix(B,.72)});
    return scene([...s,...top,...ed.map(ps=>({ps,fill:'none'}))]);}
  if(k==='pilota'){const s=[];[1.2,5,8.8].forEach(x=>s.push(...prism(x,1.5,0,.75,5.5,B,16).map(f=>({...f,st:f.fill}))));return scene([...s,...box(0,0,5.5,10,3,1,B),...box(0,1,6.5,10,1,1.6,W)]);}
}
/* ---- krov (příčný řez) ---- */
function krov(hl){const c=k=>k===hl?H:'#e8c48a';const beam=(x1,y1,x2,y2,w,k)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2;return pl([[x1+nx,y1+ny],[x2+nx,y2+ny],[x2-nx,y2-ny],[x1-nx,y1-ny]],c(k));};
  let s=rc(34,196,252,14,'#e2ddd2')+area(38,210,22,34,FILL.zdivo)+area(260,210,22,34,FILL.zdivo);
  s+=rc(56,184,208,12,c('tram'))+rc(40,180,16,16,c('pozed'))+rc(264,180,16,16,c('pozed'));
  s+=rc(98,134,9,50,c('sloupek'))+rc(213,134,9,50,c('sloupek'))+rc(95,117,15,17,c('vaznice'))+rc(210,117,15,17,c('vaznice'));
  const L=[20,206],R=[300,206],T=[160,36];
  const kr=beam(L[0],L[1],T[0],T[1]+2,10,'krokev')+beam(R[0],R[1],T[0],T[1]+2,10,'krokev'), kl=pl([[98.5,104],[221.5,104],[229.8,114],[90.2,114]],c('klestina'));
  s+=kr+kl; return svg(320,250,s);}
/* ---- schodiště v půdorysu ---- */
const arrow=(d,ex,ey,ang)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="1.8"/><polygon points="0,0 -11,-5 -11,5" transform="translate(${ex} ${ey}) rotate(${ang})" fill="${K}"/>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="${P}" stroke="${K}" stroke-width="1.8"/>`;
const vs=(x,y,w,h,n)=>[...Array(n+1)].map((_,i)=>ln(x+w*i/n,y,x+w*i/n,y+h)).join('')+rc(x,y,w,h);
const hs=(x,y,w,h,n)=>[...Array(n+1)].map((_,i)=>ln(x,y+h*i/n,x+w,y+h*i/n)).join('')+rc(x,y,w,h);
function schpud(k,hl){
  if(k==='prime') return svg(260,150,vs(20,45,220,60,11)+arrow('M30 75H236',236,75,0)+dot(30,75));
  if(k==='dvou'){const mp=hl==='mezi'?H:'none',z=hl==='zrc'?H:'none',rm=hl==='rameno'?H:'none';return svg(260,170,rc(170,15,60,140,mp)+rc(30,15,140,62,rm)+vs(30,15,140,62,8)+vs(30,93,140,62,8)+rc(30,77,140,16,z)+arrow('M40 124H200V46H36',36,46,180)+dot(40,124));}
  if(k==='tri') return svg(260,210,rc(20,15,220,180)+vs(80,15,100,60,5)+hs(20,75,60,120,6)+hs(180,75,60,120,6)+rc(80,75,100,120)+rc(20,15,60,60)+rc(180,15,60,60)+arrow('M50 185V45H210V188',210,190,90)+dot(50,185));
  if(k==='vret'){let s=`<circle cx="130" cy="95" r="80" fill="none" stroke="${K}" stroke-width="1.8"/>`;const n=14,a0=90,tot=330;for(let i=0;i<=n;i++){const a=(a0+tot*i/n)*Math.PI/180;s+=ln(130+10*Math.cos(a),95+10*Math.sin(a),130+80*Math.cos(a),95+80*Math.sin(a));}s+=`<circle cx="130" cy="95" r="10" fill="${K}"/>`;const pt=a=>[130+50*Math.cos(a*Math.PI/180),95+50*Math.sin(a*Math.PI/180)],A=pt(a0+8),B=pt(a0+tot-6);return svg(260,190,s+arrow(`M${A[0].toFixed(1)} ${A[1].toFixed(1)}A50 50 0 1 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)}`,B[0].toFixed(1),B[1].toFixed(1),a0+tot-6+84)+dot(A[0],A[1]));}
  if(k==='smis'){let s=vs(30,15,120,60,7)+vs(30,95,120,60,7)+`<path d="M150 15A70 70 0 0 1 150 155M150 75A10 10 0 0 1 150 95" fill="none" stroke="${K}" stroke-width="1.8"/>`;for(let i=0;i<=8;i++){const a=(-90+180*i/8)*Math.PI/180;s+=ln(150+10*Math.cos(a),85+10*Math.sin(a),150+70*Math.cos(a),85+70*Math.sin(a));}return svg(260,170,s+arrow('M40 125H150A40 40 0 0 0 150 45H36',36,45,180)+dot(40,125));}
}
function schrez(hl){let pts=[[40,230]];for(let i=0;i<7;i++){pts.push([40+28*i,230-16*(i+1)]);if(i<6)pts.push([40+28*(i+1),230-16*(i+1)]);}pts.push([290,118],[290,134],[214,134],[46,230]);
  let s=pl(pts,'#ddd6c8')+pl([[18,146],[46,130],[214,34],[242,18],[242,0],[214,14],[18,126]],'#ddd6c8');
  s+=ln(5,230,300,230);
  if(hl==='nastup') s+=pl([[40,230],[40,214],[68,214],[68,230]],H); if(hl==='jalovy') s+=pl([[208,134],[208,118],[236,118],[236,134]],H); if(hl==='podesta') s+=pl([[208,118],[290,118],[290,134],[208,134]],H);
  const dim=(a,b)=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${H}" stroke-width="3"/><polygon points="0,0 -10,-5 -10,5" fill="${H}" transform="translate(${b[0]} ${b[1]}) rotate(${g})"/><polygon points="0,0 -10,-5 -10,5" fill="${H}" transform="translate(${a[0]} ${a[1]}) rotate(${g+180})"/>`;};
  if(hl==='podch') s+=dim([124,166],[124,85.4]); if(hl==='pruch') s+=dim([124,166],[89.3,105.3]);
  return svg(305,240,s);}
/* ---- podlaha na terénu ---- */
const PODL=[['naslap',12,'desky','#eac08b'],['roznas',40,'beton',P],['pe',7,null],['ti',46,'vata',P],['hydro',10,'hydro',P],['podkl',46,'beton',P],['podsyp',42,'sterk',P]];
function podlaha(hl){let y=12,s='';for(const [k,h,f,bg] of PODL){if(f)s+=area(40,y,260,h,FILL[f],bg);else s+=`<rect x="40" y="${y}" width="260" height="${h}" fill="${P}"/><line x1="40" y1="${y+h/2}" x2="300" y2="${y+h/2}" stroke="${K}" stroke-width="2.5" stroke-dasharray="9 5"/>`;if(k===hl){s+=`<!--h-->`;var hy=y,hh=h;}y+=h;}
  s+=area(40,y,260,34,FILL.zemina,P,0)+ln(40,y,300,y);
  if(hl)s+=rc(40,hy,260,hh,'none',H,3.5)+`<circle cx="18" cy="${hy+hh/2}" r="13" fill="${H}"/>`+`<text x="18" y="${hy+hh/2+6}" text-anchor="middle" font-family="Arial" font-weight="900" font-size="17" fill="#fff">?</text>`;
  return svg(312,y+38,s);}
/* ---- detail s chybami ---- */
function detail(){const O=[];const z=(x,y,w,h)=>O.push(area(x,y,w,h,FILL.zemina,'#f1e6d0',0));
  z(10,174,120,120);z(130,264,134,30);z(264,200,86,94);
  O.push(ln(10,174,164,174,'style="stroke-width:3"'));
  O.push(area(130,180,134,84,FILL.beton));
  O.push(area(174,20,30,156,FILL.zdivo));
  O.push(area(164,20,10,156,(w,h)=>{let d=`M1 0`;for(let y=0;y<h;y+=8)d+=` Q${y%16?-3:13} ${y+4} ${5} ${y+8}`;return `<path d="${d}" fill="none" stroke="${K}" stroke-width="1.2"/>`;},'#fdf0b8'));
  O.push(rc(204,164,146,5,'#eac08b'),rc(204,169,146,7,'#e2ddd2'),area(264,180,86,20,FILL.beton));
  O.push(area(174,176,176,4,FILL.hydro,P,1));
  const dim=(x,a,b,t,left)=>ln(x,a,x,b)+[a,b].map(y=>ln(x-5,y+4,x+5,y-4)+ln(x-8,y,x+8,y)).join('')+tx(left?x-9:x+10,(a+b)/2+5,t,`text-anchor="${left?'end':'start'}" style="paint-order:stroke;stroke:#fffdf6;stroke-width:5px"`);
  O.push(dim(62,174,264,'450',1),dim(370,164,180,'80',0),dim(370,180,264,'420',0));
  O.push(tx(70,66,'EXTERIÉR','text-anchor="middle"'),tx(285,66,'INTERIÉR','text-anchor="middle"'),tx(285,82,'obývací pokoj','text-anchor="middle" style="font-size:11px"'));
  const lb=(x1,y1,x2,y2,t,a)=>ln(x1,y1,x2,y2,'style="stroke-width:1"')+`<circle cx="${x2}" cy="${y2}" r="2" fill="${K}"/>`+tx(x1+(a==='end'?-4:4),y1+4,t,`text-anchor="${a}" style="font-size:11px"`);
  O.push(lb(124,112,169,112,'min. vata 50','end'),lb(240,112,189,112,'keramická tvarovka 150','start'));
  return svg(415,300,O.join(''));}
/* ---- TZB (v59) – vlastní schémata místo obrázků z přednášek: plynový spotřebič A/B/C, redukční ventil, přerušovací nádrž ---- */
const AIR='#2b6fb8', WALL='#dcc9a0', STEEL='#eef0f2', BRASS='#e9cf8a', W1='#8fc3ec', W2='#cfe7f8';
const arw=(d,c,w=3)=>{ // lomená čára se šipkou na konci: [[x,y],…]
  const n=d.length,[x,y]=d[n-1],[u,v]=d[n-2],a=Math.atan2(y-v,x-u),L=w*3.1,q=.5, b=[x-L*.7*Math.cos(a),y-L*.7*Math.sin(a)];
  return `<polyline points="${d.slice(0,-1).concat([b]).map(p=>p.map(t=>+t.toFixed(1)).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`+pl([[x,y],[x-L*Math.cos(a-q),y-L*Math.sin(a-q)],[x-L*Math.cos(a+q),y-L*Math.sin(a+q)]],c,c,1); };
const flame=(x,y,h=16)=>`<path d="M${x} ${y-h}C${x+h*.55} ${y-h*.5} ${x+h*.45} ${y} ${x} ${y}C${x-h*.45} ${y} ${x-h*.55} ${y-h*.5} ${x} ${y-h}Z" fill="#f59a1c" stroke="#b9560c" stroke-width="1.2"/><path d="M${x} ${y-h*.5}C${x+h*.24} ${y-h*.25} ${x+h*.2} ${y} ${x} ${y}C${x-h*.2} ${y} ${x-h*.24} ${y-h*.25} ${x} ${y-h*.5}Z" fill="#ffe27a"/>`;
const lbl=(x,y,t,c=K,a='start')=>tx(x,y,t,`text-anchor="${a}" style="fill:${c}"`);
function tzbSpotr(t){
  const room=rc(84,30,242,142,WALL)+rc(94,40,222,122,'#fffaf0');            // stěny a místnost, vlevo je venku
  if(t==='A') return svg(340,180,room
    +rc(178,112,62,50,STEEL)+rc(186,128,46,26,'#fff')+ln(186,121,232,121)+rc(184,106,50,6,'#6b6f75')
    +flame(196,106,14)+flame(222,106,14)
    +arw([[106,146],[156,146],[156,116],[176,109]],AIR)+arw([[312,146],[262,146],[262,116],[242,109]],AIR)
    +arw([[196,86],[196,64],[158,60]],H)+arw([[222,86],[222,64],[260,60]],H)
    +lbl(102,138,'vzduch',AIR)+lbl(314,138,'vzduch',AIR,'end')+lbl(209,55,'spaliny',H,'middle')+lbl(42,104,'venku',K,'middle'));
  if(t==='B') return svg(340,180,room
    +rc(268,6,34,156,WALL)+rc(276,3,18,159,'#fff')                           // komín přes strop
    +rc(82,138,14,14,'#fffaf0','#fffaf0',0)+ln(84,138,94,138)+ln(84,152,94,152) // otvor pro přívod vzduchu
    +rc(178,92,46,56,STEEL)+rc(186,122,30,26,'#fff')+flame(201,145,17)
    +pl([[182,84],[220,84],[210,70],[192,70]],STEEL)+ln(186,84,186,92)+ln(216,84,216,92) // přerušovač tahu s mezerou
    +pl([[196,70],[196,54],[277,54],[277,64],[206,64],[206,70]],STEEL)
    +arw([[60,145],[166,145],[184,140]],AIR)+arw([[148,88],[176,88]],AIR,2.4)
    +arw([[201,118],[201,59],[285,59],[285,10]],H)
    +lbl(105,134,'vzduch',AIR)+lbl(188,62,'spaliny',H,'end')+lbl(40,104,'venku',K,'middle')+lbl(262,116,'komín',K,'middle" transform="rotate(-90 262 116)'));
  return svg(340,180,room
    +rc(150,58,62,84,STEEL)+rc(157,66,48,68,'#fff',K,1.8)+flame(181,130,18)  // uzavřená komora
    +pl([[60,76],[157,76],[157,104],[60,104]],'#dcebf8')+pl([[46,84],[168,84],[168,96],[46,96]],'#fbe0da')
    +arw([[52,80],[64,80],[120,80]],AIR,2.4)+arw([[52,100],[64,100],[120,100]],AIR,2.4)+arw([[181,108],[181,90],[24,90]],H)
    +lbl(42,68,'vzduch',AIR,'middle')+lbl(38,122,'spaliny',H,'middle')+lbl(40,150,'venku',K,'middle')+lbl(268,96,'uzavřená',K,'middle')+lbl(268,112,'komora',K,'middle')+ln(236,100,208,100,'stroke-dasharray="3 2.5"'));
}
function tzbReduk(){
  const body=pl([[30,106],[96,106],[110,94],[104,94],[104,80],[122,80],[122,18],[218,18],[218,80],[236,80],[236,94],[230,94],[244,106],[310,106],[310,154],[232,154],[218,172],[122,172],[108,154],[30,154]],BRASS);
  const hi=pl([[30,114],[124,114],[124,134],[208,134],[208,164],[128,164],[114,146],[30,146]],W1,'none',0)+rc(154,124,32,11,W1,'none',0);
  const lo=pl([[132,86],[212,86],[222,93],[238,114],[310,114],[310,146],[216,146],[216,126],[132,126]],W2,'none',0)+rc(154,120,32,8,W2,'none',0);
  const wall=pl([[124,88],[132,88],[132,126],[154,126],[154,134],[124,134]],BRASS)+pl([[186,126],[216,126],[216,164],[208,164],[208,134],[186,134]],BRASS);
  let z=`M152 78`; for(let i=1;i<=9;i++) z+=` L${i%2?188:152} ${(78-i*4.6).toFixed(1)}`;
  return svg(340,190,body+hi+lo+wall+rc(130,26,80,60,'#fff')
    +`<path d="M109 87H126Q136 93 147 86H193Q204 93 214 87H231" fill="none" stroke="#33373d" stroke-width="5" stroke-linecap="round"/>`
    +rc(144,79,52,5,'#9aa1a9')+`<path d="${z}" fill="none" stroke="#59616b" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`+rc(146,31,48,5,'#9aa1a9')
    +rc(166,8,8,23,'#9aa1a9')+rc(157,3,26,7,'#9aa1a9')
    +rc(167,88,6,52,'#9aa1a9',K,1.2)+pl([[150,152],[190,152],[182,140],[158,140]],'#9aa1a9')
    +arw([[38,130],[92,130]],'#174f8a',3.4)+arw([[250,130],[304,130]],'#174f8a',3.4)
    +lbl(60,98,'vyšší tlak',K,'middle')+lbl(282,98,'nižší tlak',K,'middle')
    +lbl(250,40,'pružina')+ln(247,36,192,52,'stroke-dasharray="3 2.5"')+lbl(250,64,'membrána')+ln(247,62,224,82,'stroke-dasharray="3 2.5"')+lbl(24,50,'stavěcí')+lbl(24,65,'šroub')+ln(74,48,163,20,'stroke-dasharray="3 2.5"'));
}
function tzbNadrz(){
  const y=104; // hladina
  return svg(340,158,'<g transform="translate(0,-36)">'+
    rc(104,52,132,122,'#dfe3e7')+rc(112,60,116,106,'#fff')+rc(112,y,116,166-y,W1,'none',0)+`<path d="M112 ${y}H228" stroke="${AIR}" stroke-width="2"/>`
    +rc(98,46,144,8,'#c3c9cf')
    // přívod s plovákovým ventilem, ústí nad hladinou
    +rc(6,68,120,10,W2)+rc(124,64,16,18,BRASS)+rc(128,82,8,7,BRASS)+`<path d="M132 91V${y-1}" stroke="${AIR}" stroke-width="3" stroke-dasharray="4 3"/>`
    +`<path d="M140 73L188 ${y-8}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`+`<circle cx="196" cy="${y-2}" r="12" fill="${H}" stroke="${K}" stroke-width="1.8"/>`
    +arw([[14,73],[92,73]],'#174f8a',2.6)
    // přepad: vývod nad hladinou, volný výtok do nálevky
    +pl([[226,88],[266,88],[266,128],[256,128],[256,98],[226,98]],STEEL)+pl([[247,140],[275,140],[266,152],[266,186],[256,186],[256,152]],STEEL)
    +arw([[261,112],[261,137]],AIR,2.2)
    // sání čerpadla
    +rc(62,146,52,10,W1)+rc(6,146,34,10,W1)+`<circle cx="50" cy="151" r="15" fill="#f3d37c" stroke="${K}" stroke-width="1.8"/>`+pl([[58,142],[58,160],[39,151]],'#fffdf6')
    +arw([[34,151],[8,151]],'#174f8a',2.6)
    +lbl(8,60,'z vodovodu')+lbl(8,182,'čerpadlo')+lbl(272,94,'přepad')+lbl(280,150,'do kana-')+lbl(280,165,'lizace')+lbl(170,146,'volná hladina','#174f8a','middle')+'</g>');
}
return {tzbSpotr,tzbReduk,tzbNadrz,srafa,strecha,zaklad,krov,schpud,schrez,podlaha,detail};
})();

