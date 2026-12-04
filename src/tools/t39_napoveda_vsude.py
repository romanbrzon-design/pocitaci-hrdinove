import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.route('**/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
    await pg.route('**/sw.js', lambda r: r.fulfill(status=404, body=''))
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(600)
    r=await pg.evaluate("""()=>{ const out={};
      for(const c of Object.keys(CATS)){ let n=0,ok=0; const miss=new Set(); for(let g=0;g<=5;g++) for(const ez of [true,false]){ CUR_GRADE=g; EASY=ez; for(let i=0;i<120;i++){ let q; try{q=genOne(c);}catch(e){break;} if(!q) continue; q.cat=q.cat||c; n++; if(_explainProbV39(q)) ok++; else if(miss.size<4) miss.add(XP.plain(q.q).slice(0,70)); } }
        out[c]={n,ok,subj:CATS[c].subj||'m',label:CATS[c].label,miss:[...miss]}; } return out; }""")
    json.dump(r,open('/tmp/xaudit.json','w'),ensure_ascii=False,indent=0)
    bad={k:v for k,v in r.items() if v['n'] and v['ok']<v['n']}
    print(len(r),'cats;', len(bad),'with gaps')
    for k,v in sorted(bad.items(), key=lambda x:x[1]['subj']): print(f"{v['subj']:4} {k:16} {v['ok']}/{v['n']} {v['label'][:40]} | {v['miss'][:2]}")
    await b.close()
asyncio.run(main())
