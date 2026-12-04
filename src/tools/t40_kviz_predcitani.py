import asyncio
from playwright.async_api import async_playwright
MOCK="""window.__said=[]; const SS={speaking:false,pending:false,cancel(){},resume(){},getVoices(){return [{lang:'cs-CZ',name:'x',localService:false}]},speak(u){window.__said.push(u.text)},onvoiceschanged:null};
Object.defineProperty(window,'speechSynthesis',{value:SS}); window.SpeechSynthesisUtterance=function(t){this.text=t};"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('ph-intro','1');localStorage.setItem('ph-read','true');"+MOCK)
    await pg.route('**/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
    await pg.route('**/sw.js', lambda r: r.fulfill(status=404, body=''))
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(600)
    print('TOUCH',await pg.evaluate("TOUCH"),'readOn',await pg.evaluate("readOn()"))
    await pg.evaluate("""()=>{ document.querySelectorAll('.modal').forEach(m=>m.remove()); S.profiles=[]; const a=newProfile({id:'a',name:'Míša',grade:2,mode:'quest',cats:['add10']}); S.profiles.push(a); go({name:'hero',pid:'a'}); quizOpen('vs'); }""")
    await pg.wait_for_timeout(800); await pg.evaluate("window.__said=[]")
    print('q:',await pg.inner_text('.modal h2'))
    bs=await pg.query_selector_all('.modal [data-o]'); t=await bs[1].inner_text()
    await bs[1].tap(); await pg.wait_for_timeout(300)
    print('1st tap -> said',await pg.evaluate("window.__said"),'armed',await pg.evaluate("!!document.querySelector('.modal .choice.armed')"),'fb',repr(await pg.inner_text('#qfb')))
    await pg.screenshot(path='/tmp/hs/kviz1.png')
    await bs[1].tap(force=True); await pg.wait_for_timeout(300)
    print('2nd tap -> fb',repr(await pg.inner_text('#qfb')))
    print(errs); await b.close()
asyncio.run(main())
