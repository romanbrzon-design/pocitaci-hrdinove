# 🎓 Vysoká škola: srovnání s klíčem (Excel jako 1. parametr), výběr předmětů, odpovědi, průchod sadou
import asyncio, json, sys
from playwright.async_api import async_playwright
SH='/tmp/vs/'
async def main():
  import os; os.makedirs(SH,exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('ph-intro','1')")
    await pg.route('**/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
    await pg.route('**/sw.js', lambda r: r.fulfill(status=404, body=''))
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(600)
    print('items', await pg.evaluate("VS_Q.length"))
    if len(sys.argv)>1:
      import openpyxl
      ws=openpyxl.load_workbook(sys.argv[1]).worksheets[0]; key={}
      from collections import Counter
      rows=[r for r in ws.iter_rows(min_row=2,values_only=True) if isinstance(r[0],int)]; cnt=Counter(r[0] for r in rows)
      for r in rows: key[f"{r[0]}{r[1] if cnt[r[0]]>1 else ''}"]=r
      Q={x['k']:x for x in await pg.evaluate("VS_Q") if x['k'][0].isdigit()}
      print('chybi v hre:',sorted(set(key)-set(Q)),'navic:',set(Q)-set(key))
      import re
      n=lambda s: re.sub(r'\s+',' ',s).strip()
      for k,x in Q.items():
        r=key[k]; typ=r[5]; ok=True
        if typ=='cislo':
          lo,hi=x.get('r',[x['n']]*2); ok = x['n']==int(r[7]) and (lo,hi)==(r[8],r[9])
        elif typ in('vice','vice_aspon'):
          good=set(map(n,r[7].split('|'))); ok=set(x['m'])==good and set(x['m'])|set(x['w'])==set(map(n,r[6].split('|'))) and bool(x.get('any'))==(typ=='vice_aspon')
        elif typ in('vyber','anone'): ok = x['c'][0]==n(r[7]) and set(x['c'])==set(map(n,r[6].split('|')))
        elif typ=='poradi': ok = x['c'][0].split(' → ')==r[7].split('|')
        elif typ=='text': ok = x['c'][0]==r[7]
        if not ok: print('NESEDI',k,typ,x,r)
      print('srovnani s klicem hotovo:',len(Q),'uloh,',len({re.sub(r"[a-z]","",k) for k in Q}),'otazek')
    # založení hrdiny přes obrazovku
    await pg.evaluate("()=>{ S.profiles=[]; draft=null; go({name:'create'}); }")
    subj="[...document.querySelectorAll('[data-subj]')].map(x=>x.dataset.subj+(x.classList.contains('sec')?'':'*')).join()"
    print('dite:', await pg.evaluate(subj)); await pg.select_option('#c-grade','6'); await pg.wait_for_timeout(200); print('VS:', await pg.evaluate(subj)); await pg.screenshot(path=SH+'create.png')
    await pg.select_option('#c-grade','3'); print('zpet:', await pg.evaluate(subj)); await pg.select_option('#c-grade','6')
    await pg.fill('#c-name','Student'); await pg.evaluate("act('createok')"); await pg.wait_for_timeout(400)
    print(await pg.evaluate("(()=>{const p=S.profiles[0];return [p.grade,p.cats,view.name]})()"))
    await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.remove()); go({name:'hero',pid:S.profiles[0].id})"); await pg.wait_for_timeout(200); await pg.screenshot(path=SH+'hero.png')
    # pokrytí: kolik dní, než uvidí vše
    print('pokryti', await pg.evaluate("""()=>{ const p=newProfile({id:'cov',grade:6}); const s=new Set(); const o=[]; for(let d=0;d<20;d++){ genDaily(p,'2027-01-'+(d+10),10).forEach(x=>s.add(x.vs)); o.push(s.size);} return o; }"""))
    # každá úloha: zobrazení na mobilu, špatná + správná odpověď skutečným klikáním
    res=await pg.evaluate("VS_Q.map(x=>x.k)"); bad=[]; over=[]
    for w in (390,320):
     await pg.set_viewport_size({'width':w,'height':844})
     for k in res:
      await pg.evaluate("""k=>{ document.querySelectorAll('.modal').forEach(m=>m.remove()); busy=false; const p=S.profiles[0]; const x=vsOf(k), pr=Object.assign(vsMake(x.pool?Object.assign({},x,{c:[x.c[0],...pickN(x.pool,3)]}):x),{cat:'vs_'+x.t}); go({name:'play',pid:p.id,practice:{date:todayKey(),problems:[pr,pr,pr],idx:0,tries:0,res:[],pts:0}}); window.__pr=pr; }""",k)
      m=await pg.evaluate("({sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight})")
      if m['sw']>w: over.append((w,k,m))
      if w==320: continue
      t=await pg.evaluate("__pr.type")
      if t=='num':
        await pg.fill('#a1','1'); await pg.click('[data-k=ok]'); 
      elif t=='choice':
        await pg.click(f"[data-choice='{await pg.evaluate('(__pr.a+1)%__pr.options.length')}']")
      else:
        wi=await pg.evaluate("__pr.options.findIndex((_,i)=>!__pr.a.includes(i))"); await pg.click(f"[data-multi='{wi}']"); await pg.click('[data-multiok]')
      tr=await pg.evaluate("view.practice.tries"); hid=await pg.evaluate("(()=>{const r=document.getElementById('fb').getBoundingClientRect();return r.top<0||r.bottom>innerHeight})()")
      if k in('A4','B3','C2','F6','G2','H2','J7','J11','D4','5','14','19','12b','17'): await pg.screenshot(path=SH+f'q{k}.png')
      hidx=await pg.evaluate("!!document.querySelector('[data-explain]')")
      if t=='num':
        await pg.fill('#a1',str(await pg.evaluate("__pr.a"))); await pg.click('[data-k=ok]')
      elif t=='choice': await pg.click(f"[data-choice='{await pg.evaluate('__pr.a')}']")
      else:
        await pg.click(f"[data-multi='{wi}']")
        for i in await pg.evaluate("__pr.a"): await pg.click(f"[data-multi='{i}']")
        await pg.click('[data-multiok]')
      r=await pg.evaluate("view.practice.res[0]")
      if tr!=1 or r!=1 or not hidx or hid: bad.append((k,t,tr,r,hidx,'fb mimo' if hid else ''))
      await pg.wait_for_timeout(720)
    print('chyby:',bad); print('presahy:',over)
    # vysvětlení, souboj, 2× špatně, rodič
    await pg.set_viewport_size({'width':390,'height':844})
    await pg.evaluate("()=>{ busy=false; const p=S.profiles[0], pr=Object.assign(vsMake(vsOf('32')),{cat:'vs_konstr'}); go({name:'play',pid:p.id,practice:{date:todayKey(),problems:[pr,pr],idx:0,tries:0,res:[],pts:0}}); }"); await pg.click('[data-explain]'); await pg.wait_for_timeout(300); await pg.screenshot(path=SH+'xp.png',full_page=True)
    await pg.click("[data-multi='0']"); await pg.click('[data-multiok]'); await pg.wait_for_timeout(100); print('spatne:', await pg.inner_text('#fb')); await pg.screenshot(path=SH+'wrong.png')
    await pg.wait_for_timeout(2400)
    await pg.evaluate("()=>{ const p=S.profiles[0]; go({name:'hero',pid:p.id}); startBattle(0); view.b.pr=Object.assign(vsMake(vsOf('3')),{cat:'vs_zaklady'}); render(); }"); await pg.screenshot(path=SH+'battle.png',full_page=True)
    await pg.evaluate("()=>{ submit(view.b.pr.a); }"); print('souboj:', await pg.inner_text('#fb')); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{ parentOk=true; parentHero=S.profiles[0].id; parentTab='heroes'; view={name:'parent'}; parentOk=true; render(); }"); print('rodic:', await pg.evaluate("[...document.querySelectorAll('[data-subjon]')].map(x=>x.dataset.subjon+':'+x.checked).join()"))
    if await pg.query_selector('#p-grade'):
      await pg.select_option('#p-grade','4'); await pg.evaluate("act('saveprofile')"); print('->4', await pg.evaluate("[S.profiles[0].grade, [...new Set(S.profiles[0].cats.map(subjOf))]]"))
      await pg.evaluate("parentHero=S.profiles[0].id;render()"); await pg.select_option('#p-grade','6'); await pg.evaluate("act('saveprofile')"); print('->6', await pg.evaluate("[S.profiles[0].grade, S.profiles[0].cats]"))
    print('errs',errs); await b.close()
asyncio.run(main())
