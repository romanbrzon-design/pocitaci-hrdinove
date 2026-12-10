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
  vata:(w,h)=>{const a=h/2*0.8,p=Math.max(9,h*.22);let d=`M0 ${h/2}`;let x=0,u=1;while(x<w){d+=` C${x+p*1.5} ${h/2-u*a*1.35} ${x-p*.5+p} ${h/2-u*a*1.35} ${x+p} ${h/2}`;x+=p;u=-u;}
    let s='',n=0;const st=Math.max(12,h*.3);let dd='';for(let X=0;X<w+st;X+=st){dd+=`${n?'':`M${X} ${h-3}`} C${X+st*.9} ${h-3} ${X+st*.9} 3 ${X+st*.5} 3 C${X+st*.1} 3 ${X+st*.1} ${h-3} ${X+st} ${h-3}`;n++;}
    return `<path d="${dd}" fill="none" stroke="${K}" stroke-width="1.5"/>`;},
  zemina:(w,h)=>{let s='';const c=34;for(let r=0;r*c<h;r++)for(let i=0;i*c<w;i++){const x=i*c+4,y=r*c+4,f=(i+r)%2;for(let k=0;k<3;k++)s+=f?ln(x+k*8,y+22,x+k*8+14>x+30?x+30:x+k*8+14,y+4):ln(x+k*8,y+4,x+k*8+14>x+30?x+30:x+k*8+14,y+22);}return s;},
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
  s+=rc(72,184,176,12,c('tram'))+rc(40,180,16,16,c('pozed'))+rc(264,180,16,16,c('pozed'));
  s+=rc(98,134,9,50,c('sloupek'))+rc(213,134,9,50,c('sloupek'))+rc(95,117,15,17,c('vaznice'))+rc(210,117,15,17,c('vaznice'));
  const L=[20,206],R=[300,206],T=[160,36];
  const kr=beam(L[0],L[1],T[0],T[1]+2,10,'krokev')+beam(R[0],R[1],T[0],T[1]+2,10,'krokev'), kl=rc(76,104,168,10,c('klestina'));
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
return {srafa,strecha,zaklad,krov,schpud,schrez,podlaha,detail};
})();
if(typeof module!=='undefined') module.exports=VI;
