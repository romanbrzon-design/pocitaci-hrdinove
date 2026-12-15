# Generuje src/part_vs7.js z vs_navrh/otazky_tt.json (otázky schválené Romanem 15. 12. 2026) a vs_navrh/tt_svg.json (kresby z tools/tt_imgs.py)
import json,os
D=os.path.dirname(os.path.abspath(__file__))+'/..'
Q=json.load(open(D+'/vs_navrh/otazky_tt.json')); S=json.load(open(D+'/vs_navrh/tt_svg.json'))
out=[]
for q in Q:
    o={'k':'TT-'+q['id'],'t':'teplo','q':q['q']}
    if q['typ']=='číslo':
        o['n']=q['ok']; o['u']=q.get('u') or ''
        if q.get('rng'): o['r']=list(q['rng'])
    else: o['c']=[q['ok']]+q['w']
    o['x']=q['x']
    if q['img']: o['vp']=['ttimg',q['img']]
    out.append(o)
js=f'''/* ============ 🎓 Vysoká škola – Tepelná technika z přednášek (v48, 15. 12. 2026) ============
   {len(out)} otázek z BH059 (Bantová), Zásady návrhu obálky EÚB (Ostrý) a EPBD IV; schválil Roman (Otazky_TT_z_prednasek.xlsx).
   k = 'TT-' + ID z Excelu (T01-01 … E08-20; předpona kvůli shodě s ID TZB). Vše do tématu „teplo“ (oblast tt).
   Obrázky = vlastní SVG kresby (tools/tt_imgs.py → vs_navrh/tt_svg.json), vp:['ttimg', id]. Generuje tools/gen_tt.py. */
const VS_TT_SVG = {json.dumps(S,ensure_ascii=False)};
VI.ttimg = id => VS_TT_SVG[id] || '';
(function(){{
  const Q={json.dumps(out,ensure_ascii=False)};
  for(const o of Q) VS_Q.push(o);
}})();
'''
open(D+'/part_vs7.js','w').write(js); print(len(out), len(js))
