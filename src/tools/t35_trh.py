# v35: prasátko (cíl spoření), minihra Na trhu, hospodaření v týdenní zprávě
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('ph-intro','1');localStorage.setItem('ph-read','0');")
    await pg.route('**/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
    await pg.route('**/sw.js', lambda r: r.fulfill(status=404, body=''))
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{ document.querySelectorAll('.modal').forEach(m=>m.remove()); S.profiles=[]; const a=newProfile({id:'a',name:'Víťa',grade:2,mode:'quest',gender:'m'}); S.profiles.push(a);
      a.owned={weapon:2}; a.points=40; a.history={}; for(let i=1;i<=5;i++) a.history[addDays(todayKey(),-i)]={c:9,n:10,pts:30}; go({name:'hero',pid:'a'}); }""")
    await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/hs/g0.png')
    n=await pg.evaluate("document.querySelectorAll('[data-goal]').length"); print('tlačítek Šetřit:', n)
    slot=await pg.evaluate("[...document.querySelectorAll('[data-goal]')].map(b=>b.dataset.goal)")
    print('sloty:', slot)
    # cíl = kůň (horse), pokud existuje, jinak poslední
    tgt='horse' if 'horse' in slot else slot[-1]
    await pg.evaluate(f"document.querySelector('[data-goal=\"{tgt}\"]').click()"); await pg.wait_for_timeout(400)
    print('cíl:', await pg.evaluate("JSON.stringify(goalOf(prof('a')) && {n:goalOf(prof('a')).name,c:goalOf(prof('a')).cost})"))
    print('karta:', await pg.evaluate("document.querySelector('.goalcard').innerText.replace(/\\n/g,' | ')"))
    await pg.screenshot(path='/tmp/hs/g1.png', full_page=False)
    # koupit něco jiného -> otázka
    other=[s for s in slot if s!=tgt][0]
    await pg.evaluate(f"()=>{{ prof('a').points=price('{tgt}',(prof('a').owned['{tgt}']||0)+1,prof('a'))+5; render(); document.querySelector('[data-buy=\"{other}\"]').click(); }}"); await pg.wait_for_timeout(300)
    print('okno:', await pg.evaluate("(document.querySelector('.goalm')||{}).innerText"))
    await pg.screenshot(path='/tmp/hs/g2.png')
    await pg.evaluate("document.getElementById('gmno').click()"); await pg.wait_for_timeout(200)
    print('odolal:', await pg.evaluate("JSON.stringify(money(prof('a')).res)"))
    await pg.evaluate(f"document.querySelector('[data-buy=\"{other}\"]').click()"); await pg.wait_for_timeout(200)
    await pg.evaluate("document.getElementById('gmyes').click()"); await pg.wait_for_timeout(300)
    print('utraceno:', await pg.evaluate("JSON.stringify(money(prof('a')).sp)"), 'owned', await pg.evaluate("JSON.stringify(prof('a').owned)"))
    # koupit cíl
    await pg.evaluate(f"()=>{{ prof('a').points=1000; render(); document.querySelector('[data-goalbuy]').click(); }}"); await pg.wait_for_timeout(400)
    print('po koupi cíle:', await pg.evaluate("JSON.stringify({g:money(prof('a')).goal, done:money(prof('a')).done, modal:!!document.querySelector('.goalm')})"))
    # zpráva
    rep=await pg.evaluate("emailReportHTML()"); i=rep.find('Hospodaření'); print('email:', rep[i-20:i+300])
    await pg.evaluate("()=>{ parentOk=true; parentTab='report'; go({name:'parent'}); }"); await pg.wait_for_timeout(300)
    print('v aplikaci:', 'Hospodaření' in await pg.evaluate("document.body.innerText"))
    # minihra na všech úrovních
    for g in [0,1,2,4]:
      await pg.evaluate(f"()=>{{ document.querySelectorAll('.modal').forEach(m=>m.remove()); const a=prof('a'); a.grade={g}; S.settings.miniAfter=false; view={{name:'mini',pid:'a',g:'shop'}}; render(); }}"); await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'/tmp/hs/m{g}_0.png')
      for r in range(6):
        await pg.wait_for_timeout(150)
        kind=await pg.evaluate("document.querySelector('.shplist')?'basket':'q'")
        if kind=='basket':
          await pg.evaluate("""()=>{ document.querySelectorAll('.shprow').forEach(row=>{ const bs=[...row.querySelectorAll('.shpv')]; const c=bs.map(b=>parseInt(b.querySelector('.shpc').textContent)); bs[c[0]<=c[1]?0:1].click(); }); }""")
          if r==0: await pg.screenshot(path=f'/tmp/hs/m{g}_b.png')
          await pg.evaluate("document.querySelector('.shpbox .btn.gold').click()")
        else:
          await pg.evaluate("""()=>{ const bs=[...document.querySelectorAll('.shpopts .brdopt')]; for(const b of bs){ if(!b.disabled && !document.querySelector('.brdopt.good')) b.click(); } }""")
        await pg.wait_for_timeout(150)
        if r==1: await pg.screenshot(path=f'/tmp/hs/m{g}_{r}.png')
        ok=await pg.evaluate("!!document.querySelector('.brdfact .btn.ok')")
        if not ok: print('  kolo',r,'bez tlačítka Další!', await pg.evaluate("document.querySelector('#mg').innerText.slice(0,300)"))
        await pg.evaluate("document.querySelector('.brdfact .btn.ok') && document.querySelector('.brdfact .btn.ok').click()")
      await pg.wait_for_timeout(300)
      print('ročník',g,'konec:', await pg.evaluate("(document.querySelector('.mgwin')||{}).innerText"))
    # hromadná kontrola generátorů
    bad=await pg.evaluate("""()=>{ const out=[]; for(let L=0;L<6;L++) for(const t of Object.keys(SHOP_ROUNDS)){ for(let i=0;i<400;i++){ let r; try{ r=SHOP_ROUNDS[t](SHOP_CFG[L]); if(!r) continue; }catch(e){ out.push(t+L+' '+e); break; }
        const ok=r.opts.filter(o=>o.ok).length, hs=r.opts.map(o=>o.h); if(ok!==1 || new Set(hs).size!==hs.length || r.opts.length<2 || /NaN|undefined|-\\d/.test(r.q+hs.join()+r.ex)) { out.push(t+L+': '+r.q.replace(/<[^>]+>/g,'')+' | '+hs.map(h=>h.replace(/<[^>]+>/g,'')).join(' / ')+' ok='+ok); break; } } } return out; }""")
    print('generátory:', bad or 'OK')
    print('chyby:',errs); await b.close()
asyncio.run(main())
