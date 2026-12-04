import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('ph-intro','1');localStorage.setItem('ph-read','1'); window.__said=[]; speechSynthesis.speak=u=>window.__said.push(u.text);")
    await pg.route('**/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
    await pg.route('**/sw.js', lambda r: r.fulfill(status=404, body=''))
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{ document.querySelectorAll('.modal').forEach(m=>m.remove()); S.profiles=[]; const a=newProfile({id:'a',name:'Víťa',grade:3,mode:'quest',gender:'m'}); S.profiles.push(a); S.settings.miniAfter=false; S.settings.pin='1234'; view={name:'mini',pid:'a',g:'shop'}; render(); }""")
    # najít kolo s otázkou
    for i in range(6):
      if await pg.evaluate("!!document.querySelector('.shpopts')"): break
      await pg.evaluate("()=>{ document.querySelectorAll('.shprow').forEach(r=>r.querySelector('.shpv').click()); }")
      await pg.evaluate("()=>{ view={name:'mini',pid:'a',g:'shop'}; render(); }")
    await pg.evaluate("window.__said=[]; document.querySelector('.shpopts .brdopt').click()")
    print('arm:', await pg.evaluate("[window.__said, document.querySelectorAll('.brdopt.armed').length, document.querySelectorAll('.brdopt.good,.brdopt.bad').length]"))
    await pg.screenshot(path='/tmp/hs/arm.png')
    await pg.evaluate("document.querySelectorAll('.shpopts .brdopt')[1].click()")
    print('other arm:', await pg.evaluate("[window.__said.slice(-1), [...document.querySelectorAll('.brdopt')].findIndex(x=>x.classList.contains('armed'))]"))
    await pg.evaluate("document.querySelectorAll('.shpopts .brdopt')[1].click()")
    print('selected:', await pg.evaluate("document.querySelectorAll('.brdopt.good,.brdopt.bad').length"))
    # === limit ===
    await pg.evaluate("()=>{ S.settings.lim={min:20,bed:'',task:true}; go({name:'hero',pid:'a'}); }"); await pg.wait_for_timeout(200)
    print('pill:', await pg.evaluate("(document.querySelector('.limpill')||{}).textContent"))
    # rozehraná minihra + vypršení
    await pg.evaluate("()=>{ view={name:'mini',pid:'a',g:'shop'}; render(); limLastAct=Date.now(); fxDay(prof('a')).ps=20*60-5; }")
    # simulace ticku
    await pg.evaluate("""()=>{ const p=prof('a'); const before=limState(p); fxDay(p).ps+=15; const st=limState(p); if(st.sleep && !before.sleep){ if(limBusyView()){ limGrace=view; } else render(); } }""")
    print('during game view:', await pg.evaluate("view.name+'/'+(view.g||'')"), 'grace', await pg.evaluate("limGrace===view"))
    await pg.evaluate("render()"); print('render in game still allowed:', await pg.evaluate("view.name"))
    await pg.evaluate("miniWin(document.getElementById('mg'), prof('a'), 'shop', 4, 'x'); render()"); print('after win+again ->', await pg.evaluate("view.name"))
    await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/hs/sleep.png')
    print('sleep text:', await pg.evaluate("document.querySelector('.sleepcard').innerText.replace(/\\n+/g,' | ')"))
    await pg.evaluate("go({name:'battle',pid:'a'})"); print('start battle ->', await pg.evaluate("view.name"))
    # úkol povolen
    await pg.evaluate("go({name:'play',pid:'a'})"); print('daily task ->', await pg.evaluate("view.name"))
    # +15 min
    await pg.evaluate("go({name:'hero',pid:'a'}); document.querySelector('[data-act=limext]').click()"); await pg.fill('#mpin','1234'); await pg.evaluate("document.getElementById('mok').click()"); await pg.wait_for_timeout(200)
    print('after ext ->', await pg.evaluate("view.name"), await pg.evaluate("(document.querySelector('.limpill')||{}).textContent"))
    # večerka
    await pg.evaluate("()=>{ fxDay(prof('a')).ext=0; fxDay(prof('a')).ps=0; const d=new Date(Date.now()-60000); S.settings.lim={min:0,bed:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),task:false}; go({name:'hero',pid:'a'}); }")
    print('bedtime ->', await pg.evaluate("view.name"), await pg.evaluate("(document.querySelector('.sleepcard p')||{}).innerText"))
    # nastavení v rodiči
    await pg.evaluate("()=>{ S.settings.lim={min:30,bed:'20:00',task:true}; parentOk=true; parentTab='settings'; go({name:'parent'}); }"); await pg.wait_for_timeout(200)
    el=await pg.query_selector('.limbox'); await el.scroll_into_view_if_needed(); await pg.screenshot(path='/tmp/hs/set.png')
    await pg.select_option('#s-limmin','45'); await pg.select_option('#s-limbed',''); await pg.evaluate("document.querySelector('[data-act=savesettings]').click()")
    print('saved:', await pg.evaluate("JSON.stringify(S.settings.lim)"))
    # bez limitu -> nic
    await pg.evaluate("()=>{ S.settings.lim={min:0,bed:'',task:true}; go({name:'hero',pid:'a'}); }"); print('no limit ->', await pg.evaluate("view.name"), await pg.evaluate("!!document.querySelector('.limpill')"))
    print('errs', errs); await b.close()
asyncio.run(main())
