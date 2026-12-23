# v61: velikost dat hrdiny, zámek 11–15 pro nové rodiny. Web na :8765, server t61_server.js na :8766
import json, sys, urllib.request
from playwright.sync_api import sync_playwright
U='http://localhost:8765/index.html'; OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp'
def post(b): return json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8766/',data=json.dumps(b).encode())).read())
def get(f): return json.loads(urllib.request.urlopen('http://localhost:8766/?f='+f).read())
bad=[]
def ok(c,t):
    print(('✅ ' if c else '❌ ')+t)
    if not c: bad.append(t)
with sync_playwright() as p:
    b=p.chromium.launch(); errs=[]
    def page(fam=None):
        ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); pg=ctx.new_page(); pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.route('**/config.js', lambda r: r.fulfill(status=200,content_type='application/javascript',body="window.BACKEND_URL='http://localhost:8766/';"))
        pg.route('**/sw.js*', lambda r: r.fulfill(status=404,body=''))
        pg.add_init_script("localStorage.setItem('ph-intro','1');"+(f"if(!localStorage.getItem('ph-family')) localStorage.setItem('ph-family','\"{fam}\"');" if fam else ''))
        pg.goto(U); pg.wait_for_timeout(1500); return pg
    # 1) stávající rodina s obřím hrdinou VŠ i dítětem (staré tvary dat)
    S={'pin':'1234','reward':'x','length':'mid','perDay':10,'ver':3}
    post({'family':'STARAA','action':'save','items':{'settings':json.dumps(S)}})
    pg=page('STARAA')
    pg.evaluate("""()=>{ const mk=(id,grade,subs)=>{ const p=newProfile({id,name:'Velký '+grade,grade,cats:defaultCats(grade,subs)}); if(grade===6) p.vsV=6; p.xp=2600; p.totalCorrect=2200; p.beaten=14; p.points=500;
        const f=fx(p), on=VS_Q.filter(x=>!x.off); if(grade===6){ f.vsSh=on.map(x=>x.k).slice(0,900); f.vsOk=on.map(x=>x.k).slice(60); }
        for(let i=0;i<40;i++){ let pr; if(grade===6) pr=Object.assign(vsMake(on[i]),{cat:'vs_schody'}); else { VS_P=null; pr=null; for(let k=0;k<50&&!pr;k++){ const c=p.cats[(i*7+k)%p.cats.length]; const q=CATS[c].gen(); if(q){ q.cat=c; pr=q; } } }
          const c={}; REV_KEYS.forEach(x=>{ if(pr[x]!==undefined) c[x]=pr[x]; }); if(grade!==6) c.ex='v'.repeat(500); f.rev.push({id:pr.key||String(pr.q),pr:c,n:0,miss:1,due:'2026-12-01'}); }
        for(let i=0;i<90;i++) p.history[addDays(todayKey(),-i-1)]={c:9,n:10,pts:40,extra:2,wrongCats:['vs_schody','vs_zaklady','vs_konstr']}; for(let i=0;i<70;i++) f.days[addDays(todayKey(),-i-1)]={extra:3,subj:{vs:[20,25],m:[3,4]},timed:12};
        p.seen=Array.from({length:400},(_,i)=>1000000000+i); return p; };
      window.__a=mk('big6',6,['vs']); window.__b=mk('big3',3,['m','en','pr','cj']); window.__n=[JSON.stringify(__a).length,JSON.stringify(__b).length]; S.profiles.push(__a,__b); save(); }""")
    n=pg.evaluate("()=>__n"); pg.wait_for_timeout(2500)
    pr=get('STARAA')['profiles']
    print('   velikost před:',n,'na serveru:',{k:len(v) for k,v in pr.items()})
    ok(n[0]>50000,'zkušební hrdina VŠ je nad limitem 50 000'); ok('big6' in pr and len(pr['big6'])<=45000,'hrdina VŠ se vejde a uloží'); ok('big3' in pr and len(pr['big3'])<=45000,'dětský hrdina se vejde a uloží')
    q=json.loads(pr['big6']); ok(q['xp']==2600 and q['points']==500 and q['beaten']==14 and len(q['fx']['vsOk'])>=850,'zkušenosti, body, soupeři a zvládnuté otázky zůstaly')
    r=pg.evaluate("()=>{ const p=prof('big6'); const it=fx(p).rev; const o=it.map(reviewProb); return [it.length, o.every(x=>x.q&&x.type&&x.review&&(x.options||x.type==='num')), JSON.stringify(it[0].pr)]; }"); ok(r[0]>0 and r[1],f'opakování VŠ jde složit z klíče ({r[0]} ve frontě, {r[2]})')
    r=pg.evaluate("()=>{ const p=prof('big6'); const n0=fx(p).rev.length, a=fx(p).rev[0].pr.vs, q=Object.assign(vsMake(vsOf(a)),{cat:'vs_schody'}); reviewTrack(p,q,true,true); const n1=fx(p).rev.length; reviewTrack(p,q,false,true); reviewTrack(p,q,false,true); return [n0,n1,fx(p).rev.length, fx(p).rev.filter(r=>r.pr.vs===a).length]; }"); ok(r[1]==r[0]-1 and r[2]==r[0] and r[3]==1,f'správně → z fronty zmizí, chyba → vrátí se jednou {r}')
    pg.evaluate("()=>go({name:'map',pid:'big3',sel:14})"); pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>S.settings.lg===undefined && !legendLocked(prof('big3')) && !!document.querySelector('[data-fight=\"14\"]')"),'stávající rodina: soupeři 11–15 fungují dál')
    # 2) nová rodina
    pg=page(); pg.click('[data-act="fam-new"]'); pg.wait_for_timeout(1800); fam=pg.evaluate("()=>FAMILY"); pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.remove())")
    ok(json.loads(get(fam)['settings']).get('lg')==0,'nová rodina '+fam+' má zámek uložený na serveru')
    pg.evaluate("()=>{ for(const [i,m] of ['quest','home','pet'].entries()){ const h=newProfile({id:'n'+i,name:'Eliška',gender:'f',grade:3,mode:m,cats:defaultCats(3,['m','cj'])}); h.beaten=10; h.xp=400; h.points=900; if(m==='quest'){ h.owned={weapon:6,shield:5,armor:5,head:5,boots:5,cape:4}; h.eq=Object.assign({},h.owned);} S.profiles.push(h);} save(); }")
    for i,m in enumerate(['quest','home','pet']):
        pg.evaluate(f"()=>{{ view={{name:'hero',pid:'n{i}'}}; render(); }}"); pg.wait_for_timeout(300); t=pg.inner_text('[data-act="map"]'); ok('další' not in t,f'{m}: tlačítko mapy „{t}“')
        pg.click('[data-act="map"]'); pg.wait_for_timeout(500); t=pg.inner_text('#app'); ok(t.count('Připravujeme')==5 and 'legendárními soupeři 11–15 připravujeme' in t and not pg.query_selector('[data-fight="10"]'),f'{m}: na mapě 5× Připravujeme')
        if i==0: pg.screenshot(path=OUT+'/l_mapa.png',full_page=True)
    pg.evaluate("()=>{ view={name:'map',pid:'n0'}; render(); }"); pg.query_selector_all('.mcard')[10].click(); pg.wait_for_timeout(400); ok(bool(pg.query_selector('.legm')),'klepnutí na 11. soupeře → okno'); pg.screenshot(path=OUT+'/l_okno.png')
    pg.evaluate("()=>{ startBattle(10); }"); ok(pg.evaluate("()=>view.name")=='map','souboj s 11. nejde spustit')
    pg.click('#lgp'); pg.wait_for_timeout(400); 
    pg.evaluate("()=>{ parentOk=true; render(); }"); pg.wait_for_timeout(300); ok('legendárními soupeři' in pg.input_value('#w-text'),'rodič má v Knize přání předvyplněný zájem'); pg.screenshot(path=OUT+'/l_rodic.png')
    pg.click('[data-act="wish-send"]'); pg.wait_for_timeout(900); sh=json.loads(urllib.request.urlopen('http://localhost:8766/__sheets').read()); ok(any('legendárními' in str(x[3]) and x[1]==fam for x in sh['Přání'][1:]),'zájem dorazil do listu Přání')
    pg.evaluate("()=>{ parentTab='settings'; render(); }"); ok(not pg.is_visible('#s-reward2'),'nastavení: odměna za 15. soupeře skrytá')
    pg.evaluate("()=>{ const p=prof('n0'); p.beaten=10; view={name:'battleEnd',pid:'n0',e:{win:true,first:true,mi:9,hits:9,miss:0,gold:50}}; }"); h=pg.evaluate("()=>battleEndView()"); ok('5 legendárních' not in h and 'Odemklo se' not in h and 'odměna od rodičů' in h,'výhra nad 10. soupeřem neslibuje pokračování')
    pg.evaluate("()=>{ view={name:'home'}; render(); }"); t=pg.inner_text('#app'); ok('10/10' in t and '/15' not in t,'úvod ukazuje 10/10')
    ok(not errs,'bez chyb v konzoli '+str(errs[:3])); b.close()
print('CHYBY:',bad) if bad else print('VŠE V POŘÁDKU')
