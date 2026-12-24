// v8 serveru: cizí e-maily, neexistující rodiny, vzorce v tabulce, změna kódu, týdenní zprávy. node t62_bezpecnost.js <Code.gs>
const {env}=require('./t61_server.js'); const E=env(process.argv[2]||'backend/Code.gs');
const ok=(c,t)=>{ console.log((c?'✅ ':'❌ ')+t); if(!c) process.exitCode=1; };
const H=(id,xp)=>JSON.stringify({id,name:'H',xp,totalCorrect:xp,ts:1,season:1});
const last=()=>E.mails.at(-1), kod=()=>(JSON.stringify(last()).match(/kód: (\d{6})/)||[])[1];
let r;
for(let i=0;i<8;i++) r=E.post({action:'report',family:'XX'+(1000+i),email:'k'+i+'@example.com',html:'<a href="http://zly.example">x</a>',now:true});
ok(E.mails.length===0 && r.error==='unknown','vymyšlená rodina nepošle žádný e-mail');
r=E.post({family:'QQQQQQ',action:'save',items:{h:H('h',1)}}); ok(r.error==='unknown' && !(E.sheets._data||{rows:[]}).rows.length,'vymyšlená rodina nic neuloží');
r=E.post({family:'BBBBBB',action:'create'}); ok(r.ok,'založení rodiny'); ok(!E.post({family:'BBBBBB',action:'create'}).ok,'stejný kód podruhé nejde'); ok(!E.get({f:'BBBBBB'}).error,'nová rodina bez dat se načte');
r=E.post({family:'BBBBBB',action:'save',items:{settings:'{"pin":"1"}',h1:H('h1',5)}}); ok(r.ok&&!r.failed.length,'založená rodina ukládá');
// ověření e-mailu
r=E.post({action:'report',family:'BBBBBB',email:'cizi@example.com',html:'<b>PODVOD</b>',week:'2026-12-21',now:true}); ok(r.verify&&E.mails.length===1&&!/PODVOD/.test(JSON.stringify(last())),'na neověřenou adresu jde jen kód, žádný cizí text');
r=E.post({action:'report',family:'BBBBBB',email:'cizi@example.com',html:'x',now:true}); ok(r.verify&&E.mails.length===1,'opakování neposílá další kód');
const k=kod(); r=E.post({action:'report',family:'BBBBBB',email:'cizi@example.com',html:'x',code:k==='111111'?'222222':'111111'}); ok(r.error==='code','špatný kód neprojde');
r=E.post({action:'report',family:'BBBBBB',email:'cizi@example.com',html:'<b>ZPRAVA</b>',week:'2026-12-21',code:k}); ok(r.ok&&!r.verify,'správný kód ověří');
r=E.post({action:'report',family:'BBBBBB',email:'cizi@example.com',html:'<b>ZPRAVA</b>',now:true}); ok(r.sent&&/ZPRAVA/.test(JSON.stringify(last())),'po ověření jde zkušební zpráva');
r=E.post({action:'report',family:'BBBBBB',email:'jiny@example.com',html:'<b>ZPRAVA</b>',now:true}); ok(r.verify,'změna adresy chce nové ověření');
for(let i=0;i<9;i++) r=E.post({action:'report',family:'BBBBBB',email:'dalsi'+i+'@example.com',html:'x'}); ok(E.mails.length<=4,'jedna rodina rozešle nejvýš 3 kódy ('+(E.mails.length-1)+')');
// 5 špatných pokusů
E.post({family:'CCCCCC',action:'create'}); E.post({action:'report',family:'CCCCCC',email:'c@example.com',html:'x'}); const kc=kod(); for(let i=0;i<5;i++) E.post({action:'report',family:'CCCCCC',email:'c@example.com',html:'x',code:'000000'});
r=E.post({action:'report',family:'CCCCCC',email:'c@example.com',html:'x',code:kc}); ok(!(r.ok&&!r.verify),'po 5 pokusech už starý kód neplatí');
// vzorce, kniha přání
E.post({family:'BBBBBB',action:'log',result:{date:'2026-12-24',name:'=IMPORTXML("http://z")',grade:1,c:1,n:1,pts:1,wrong:'+1'}}); ok(E.sheets['Výsledky'].rows.at(-1)[2][0]==="'",'jméno začínající = se uloží jako text');
const m0=E.mails.length; r=E.post({family:'BBBBBB',action:'wish',kind:'idea',text:'Přidejte prosím zlomky',email:'rodic@example.com'}); ok(r.wish&&r.sent&&last()[0]==='chytrolinci@email.cz'&&E.mails.length===m0+1,'kniha přání dál chodí na chytrolinci@email.cz');
// stará rodina s adresou z doby před v8
E.post({family:'TESTAA',action:'save',items:{settings:'{"a":1}',p2:H('p2',9)}}); E.sheets._zpravy.rows.push(['TESTAA','tata@example.com',6,'2026-12-21','<b>TYDEN</b>',new Date(),'','']);
r=E.post({action:'report',family:'TESTAA',email:'tata@example.com',html:'<b>TYDEN</b>',week:'2026-12-21'}); ok(r.ok&&!r.verify,'dřívější adresa se znovu neověřuje');
// změna kódu původní rodiny
const n=E.run('zmenitKodPuvodniRodiny'); ok(/^[A-Z2-9]{6}$/.test(n)&&n!=='TESTAA','nový kód vytvořen');
ok(E.get({f:n}).profiles.p2&&JSON.parse(E.get({f:n}).settings).a===1,'pod novým kódem jsou všechna data'); ok(E.get({f:'TESTAA'}).error==='unknown','starý kód nic neukáže'); ok(E.post({family:'TESTAA',action:'save',items:{p2:H('p2',99)}}).error==='unknown','starý kód nic neuloží');
ok(E.sheets._zpravy.rows.some(x=>x[0]===n)&&!E.sheets._zpravy.rows.some(x=>x[0]==='TESTAA'),'týdenní zpráva přešla na nový kód');
// smazaná rodina se z jiného zařízení neobnoví
E.post({family:'BBBBBB',action:'deleteFamily'}); ok(E.post({family:'BBBBBB',action:'save',items:{h1:H('h1',9)}}).error==='unknown'&&!E.sheets._data.rows.some(x=>String(x[0]).startsWith('BBBBBB')),'smazaná rodina se z druhého zařízení nevrátí');
module.exports={E};
