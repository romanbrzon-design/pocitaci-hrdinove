"""Vygeneruje src/part_vs6.js (otázky TZB) a obrázky assets/vs/tzb/*.webp.
Použití: python3 gen_tzb.py <adresář s data.py a obrázky (ex/, img/)>
data.py: Q = [(ID, přednáška, téma, otázka, správná, [špatné], vysvětlení, snímek)], P = [(ID, obrázek, otázka, správná, [špatné], vysvětlení, snímek)]."""
import sys, os, json, re
from PIL import Image
src = sys.argv[1]; sys.path.insert(0, src); os.chdir(src)
from data import Q, P
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
out_img = os.path.join(REPO, 'assets', 'vs', 'tzb'); os.makedirs(out_img, exist_ok=True)

def topic(i, lec):
    if i == 'T09-01': return 'tzb_voda'
    if lec == 1: return 'tzb_hyg'
    if lec in (2, 3, 4): return 'tzb_kan'
    if lec in (5, 6, 7, 8, 13): return 'tzb_voda'
    return 'tzb_plyn'

def bold(x, a):  # zvýrazní správnou odpověď ve vysvětlení, když tam doslova je
    return x.replace(a, f'<b>{a}</b>', 1) if a in x else x + f' Správně: <b>{a}</b>.'

out = []
for (i, lec, tema, q, a, w, x, sn) in Q:
    out.append({'k': i, 't': topic(i, lec), 'q': q, 'c': [a] + w, 'x': bold(x, a)})
for (i, f, q, a, w, x, sn) in P:
    im = Image.open(f).convert('RGB'); im.thumbnail((720, 720))
    im.save(os.path.join(out_img, f'{i}.webp'), 'WEBP', quality=80, method=6)
    out.append({'k': i, 't': 'tzb_pozn', 'q': q, 'c': [a] + w, 'x': bold(x, a), 'vp': ['tzbfoto', i]})
L = {'tzb_hyg': 'TZB: hygienická zařízení', 'tzb_kan': 'TZB: kanalizace a dešťová voda', 'tzb_voda': 'TZB: vodovod, teplá a požární voda',
     'tzb_plyn': 'TZB: plyn a plynové spotřebiče', 'tzb_pozn': 'TZB: poznávačka (obrázky)'}
js = f'''/* ============ 🎓 Vysoká škola – TZB (v47, 15. 12. 2026) ============
   {len(Q)} otázek a {len(P)} obrázků (poznávačka) z přednášek BT001 Ing. J. Vrány (Otazky_TZB_z_prednasek.xlsx, k = ID z Excelu).
   Generuje src/tools/gen_tzb.py. Obrázky assets/vs/tzb/TP-xx.webp – vp:['tzbfoto', ID]. Oblast „tzb“ (vsArea v part_vs5.js). */
const VS_V6_CATS = [];
(function(){{
  const Q={json.dumps(out, ensure_ascii=False)};
  for(const o of Q) VS_Q.push(o);
  const L={json.dumps(L, ensure_ascii=False)};
  for(const t of Object.keys(L)){{ CATS['vs_'+t]={{grade:6, subj:'vs', label:L[t], gen(){{ return vsMake(vsPick(t)); }}}}; VS_CATS.push('vs_'+t); VS_V6_CATS.push('vs_'+t); }}
}})();
'''
open(os.path.join(REPO, 'src', 'part_vs6.js'), 'w').write(js)
print(len(out), 'otázek →', os.path.join(REPO, 'src', 'part_vs6.js'))
