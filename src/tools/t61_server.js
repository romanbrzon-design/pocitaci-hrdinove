// Simulace Google tabulky a Apps Scriptu: node t61_server.js <Code.gs> test | serve <port>
const fs=require('fs'), vm=require('vm'), http=require('http');
const LIMIT=50000; const stat={props:0, cells:0, chars:0};
function mkSheet(name){ const sh={name, rows:[], frozen:0, max:1000,
  getLastRow:()=>{ let n=sh.rows.length; while(n>0 && sh.rows[n-1].every(c=>c===''||c==null)) n--; return n; },
  getMaxRows:()=>Math.max(sh.max,sh.rows.length), getFrozenRows:()=>sh.frozen, setFrozenRows:n=>{sh.frozen=n;}, insertRowAfter:()=>{sh.max++;},
  appendRow:r=>{ const n=sh.getLastRow(); sh.rows.length=n; sh.rows.push(r.slice()); }, deleteRow:i=>sh.deleteRows(i,1),
  deleteRows:(i,n)=>{ if(n>=sh.getMaxRows()-sh.frozen) throw new Error('not possible to delete all non-frozen rows'); sh.rows.splice(i-1,n); sh.max-=n; },
  getDataRange:()=>sh.getRange(1,1,Math.max(1,sh.getLastRow()),Math.max(1,...sh.rows.map(r=>r.length))),
  getRange:(r,c,nr=1,nc=1)=>{ if(typeof r==='string'){ const L=r.match(/^([A-Z]|\d)/)[0]; const col=/\d/.test(L)?1:L.charCodeAt(0)-64; const whole=sh.getRange(1,col,Math.max(1,sh.getMaxRows()),1); return whole; }
    const g={ getValues:()=>{ const o=[]; for(let i=0;i<nr;i++){ const row=[]; for(let j=0;j<nc;j++){ const v=(sh.rows[r-1+i]||[])[c-1+j]; row.push(v==null?'':v); stat.cells++; stat.chars+=String(v==null?'':v).length; } o.push(row); } return o; },
      getValue:()=>g.getValues()[0][0], setValue:v=>g.setValues([[v]]),
      setValues:vs=>{ vs.forEach(x=>x.forEach(v=>{ if(typeof v==='string' && v.length>LIMIT) throw new Error('Your input contains more than the maximum of 50000 characters in a single cell.'); })); if(vs.length!==nr||vs[0].length!==nc) throw new Error('rozměr'); vs.forEach((x,i)=>{ while(sh.rows.length<r+i) sh.rows.push([]); x.forEach((v,j)=>{ sh.rows[r-1+i][c-1+j]=v; }); }); return g; },
      setNumberFormat:()=>g, setNumberFormats:()=>g, setFontWeight:()=>g }; return g; } }; return sh; }
function env(file){ const sheets={}, props={LEGACY_CODE:'TESTAA'}, cache={}; const mails=[];
  const ss={ getSheetByName:n=>sheets[n]||null, insertSheet:n=>sheets[n]=mkSheet(n) };
  const ctx={ console, Date, JSON, Math, String, Object, Array, isNaN,
    SpreadsheetApp:{getActive:()=>ss}, LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>{stat.props++; return props[k]||null;}, setProperty:(k,v)=>{props[k]=v;}, deleteProperty:k=>{delete props[k];}})},
    CacheService:{getScriptCache:()=>({get:k=>cache[k]||null, put:(k,v)=>{cache[k]=v;}})},
    ContentService:{createTextOutput:t=>({setMimeType:()=>t}), MimeType:{JSON:1}},
    Utilities:{formatDate:(d,tz,f)=>{ const p=n=>String(n).padStart(2,'0'); return f==='yyyy-MM-dd'?`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`:f==='u'?String(d.getDay()||7):f==='H'?String(d.getHours()):d.toISOString(); }},
    GmailApp:{getAliases:()=>['chytrolinci@email.cz'], sendEmail:(...a)=>mails.push(a)}, MailApp:{sendEmail:(...a)=>mails.push(a), getRemainingDailyQuota:()=>100}, Session:{getEffectiveUser:()=>({getEmail:()=>'x@y.cz'})}, ScriptApp:{} };
  const run=(fn,...a)=>{ vm.createContext(ctx); if(!ctx.__ok){ ctx.__src=new vm.Script(fs.readFileSync(file,'utf8')); }
    // každé volání = nové spuštění skriptu (globální proměnné od začátku)
    const c=vm.createContext(Object.assign({},ctx)); ctx.__src.runInContext(c); ctx.__ok=1; c.__a=a; return vm.runInContext(`${fn}(...__a)`,c); };
  return {sheets,props,cache,mails,run, post:b=>JSON.parse(run('doPost',{postData:{contents:JSON.stringify(b)}})), get:p=>JSON.parse(run('doGet',{parameter:p}))}; }
module.exports={env,stat};
if(require.main!==module) return;
const [,, file, mode, port]=process.argv;
if(mode==='serve'){ const E=env(file); http.createServer((q,r)=>{ let b=''; q.on('data',d=>b+=d); q.on('end',()=>{ let out; try{ const u=new URL(q.url,'http://x'); if(u.pathname==='/__sheets'){ out=JSON.stringify(Object.fromEntries(Object.entries(E.sheets).map(([k,s])=>[k,s.rows]))); } else out=q.method==='POST'?JSON.stringify(E.post(JSON.parse(b))):JSON.stringify(E.get(Object.fromEntries(u.searchParams))); }catch(e){ out='<html>Chyba '+e.message+'</html>'; }
   r.writeHead(200,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'}); r.end(out); }); }).listen(+port); return; }
const ok=(c,t)=>{ console.log((c?'✅ ':'❌ ')+t); if(!c) process.exitCode=1; };
const hero=(id,xp,len,extra={})=>JSON.stringify(Object.assign({id,name:'H'+id,xp,totalCorrect:xp,ts:Date.now(),season:1,pad:'ž'.repeat(len)},extra));
const E=env(file);
// od v8 smí ukládat jen založená rodina → každou zkušební rodinu nejdřív založit
const post0=E.post; E.post=b=>{ if(b.action==='save' && b.family && b.family!=='TESTAA') post0({family:b.family,action:'create'}); return post0(b); };
let r=E.post({family:'AAAAAA',action:'save',items:{settings:'{"pin":"1"}',h1:hero('h1',5,100),h2:hero('h2',5,100)}}); ok(r.ok&&!r.rejected.length,'nová rodina uložena');
r=E.post({family:'AAAAAA',action:'save',items:{h1:hero('h1',9,56000),h2:hero('h2',9,100)}});
let g=E.get({f:'AAAAAA'}); ok(g.profiles&&JSON.parse(g.profiles.h1||'{}').xp===9,'hrdina s 56 000 znaky se uloží a přečte celý'); ok(g.profiles&&JSON.parse(g.profiles.h2).xp===9,'sourozenec velkého hrdiny se uloží taky');
r=E.post({family:'AAAAAA',action:'save',items:{h1:hero('h1',10,200)}}); g=E.get({f:'AAAAAA'}); ok(JSON.parse(g.profiles.h1).xp===10,'po zmenšení nezůstane starý konec dat');
r=E.post({family:'AAAAAA',action:'save',items:{h1:hero('h1',2,50)}}); ok(r.rejected[0]==='h1','starší kopie je odmítnutá');
const n0=E.sheets['_data'].rows.length; r=E.post({action:'save',items:{cizi:hero('cizi',1,10)}}); ok(E.sheets['_data'].rows.length===n0,'bez rodinného kódu se nic nezapíše k původní rodině');
r=E.post({family:'TESTAA',action:'save',items:{p4:hero('p4',7,10)}}); g=E.get({f:'TESTAA'}); ok(g.profiles.p4&&!g.profiles['AAAAAA|h1'],'původní rodina vidí jen své hrdiny');
r=E.post({family:'AAAAAA',action:'backups',id:'h1'}); ok(r.list.length>=2,'zálohy: '+r.list.length);
r=E.post({family:'AAAAAA',action:'restore',id:'h1',row:r.list.find(x=>x.xp===9||x.xp===5).row}); ok(r.ok,'obnovení ze zálohy');
E.post({family:'AAAAAA',action:'report',email:'a@b.cz',day:6,week:'x',html:'<p>x</p>'}); E.post({family:'AAAAAA',action:'wish',kind:'idea',text:'ahoj ahoj',email:'a@b.cz'}); E.post({family:'AAAAAA',action:'log',result:{date:'2026-12-23',name:'H',grade:2,c:1,n:1,pts:1,wrong:''}});
E.post({family:'AAAAAA',action:'deleteFamily'}); const left=Object.entries(E.sheets).filter(([k,s])=>s.rows.some(x=>x.some(c=>String(c).includes('AAAAAA')||String(c)==='a@b.cz'))).map(x=>x[0]); ok(!left.length,'smazání rodiny nic nenechá'+(left.length?' – zůstalo v: '+left.join(', '):''));
// úklid záloh
if(/uklidZaloh/.test(fs.readFileSync(file,'utf8'))){ const z=E.sheets['_zaloha'], day=864e5; z.rows.length=1; for(let d=60;d>=0;d--) for(let h=0;h<4;h++) z.rows.push([new Date(Date.now()-d*day-h*36e5),'BBBBBB|h9','průběžná záloha','{}','']); z.rows.push([new Date(Date.now()-90*day),'CCCCCC|h1','x','{}','']); const b=z.rows.length; console.log('   ',E.run('uklidZaloh')); ok(z.rows.length<70&&z.rows.some(x=>x[1]==='CCCCCC|h1'),`úklid záloh ${b} → ${z.rows.length} řádků, jediná stará záloha zůstala`); }
// zátěž: 300 rodin po 2 hrdinech
const L=env(file); L.post({family:'AAAAAA',action:'save',items:{settings:'{}'}}); const d=L.sheets['_data']; for(let i=0;i<300;i++){ const f='F'+String(10000+i); d.rows.push([f+'|settings','{}',new Date()],[f+'|a',hero('a',5,22000),new Date()],[f+'|b',hero('b',5,22000),new Date()]); }
stat.props=stat.cells=stat.chars=0; const t=Date.now(); L.get({f:'F10150'}); console.log(`300 rodin, jedno načtení: ${stat.props}× čtení vlastností, ${(stat.chars/1e6).toFixed(2)} mil. znaků`);
