import json,sys
L=json.load(open(sys.argv[1]))
TOP={'L01':'lca_uvod','L02':'lca_metoda','L04':'lca_stavby','L06':'lca_lcc','L07':'lca_slca','L08':'lca_mca','L09':'lca_bioklima','L11':'lca_prirmat','L13':'lca_zdroje'}
LAB={'lca_uvod':'LCA: úvod do udržitelnosti','lca_metoda':'LCA: metodika LCA','lca_stavby':'LCA: LCA ve stavebnictví, EPD','lca_lcc':'LCA: náklady životního cyklu (LCC)','lca_slca':'LCA: sociální LCA','lca_mca':'LCA: multikriteriální hodnocení, certifikace','lca_bioklima':'LCA: bioklimatické navrhování','lca_prirmat':'LCA: přírodní stavební materiály','lca_zdroje':'LCA: lokální zdroje energie'}
FIX={ # (sloupec, nový text) – opravy proti Excelu
 'L08-07':{'x':'Stupnice BREEAM má úrovně Pass (≥ 30 %), Good (≥ 45 %), Very Good (≥ 55 %), Excellent (≥ 70 %) a <b>Outstanding (≥ 85 %)</b>, kterou dosáhne méně než 1 % nejlepších budov.'},
 'L08-08':{'c0':'obsahuje 16 základních indikátorů rozdělených do 6 makro-cílů'},
 'L11-04':{'c0':'lesklá vápenná omítka hlazená kamenem a ošetřená mýdlem, po vyschnutí voděodolná – používá se např. v koupelnách a sprchách'},
 'L11-05':{'q':'Jaké požární odolnosti mohou dosáhnout stěny ze slaměných balíků oboustranně opatřené 3 cm vrstvou hliněné omítky?'},
 'L11-08':{'c0':'zachovává si dobré tepelněizolační vlastnosti i ve vlhčím prostředí, reguluje vlhkost a je těžko zápalná (spíše doutná, než aby hořela plamenem)'},
}
def sub(s): return s.replace('CO2','CO₂').replace('SO2','SO₂') if isinstance(s,str) else s
Q=[]
for r in L:
  k=r[0]; f=FIX.get(k,{})
  assert r[4]=='výběr' and all(r[i] for i in (5,6,9,10,11,12)), k
  c=[f.get('c0',r[6]),r[9],r[10],r[11]]
  assert len(set(c))==4, k
  Q.append({'k':k,'t':TOP[k[:3]],'q':sub(f.get('q',r[5])),'c':[sub(x) for x in c],'x':sub(f.get('x',r[12]))})
from collections import Counter; print(Counter(q['t'] for q in Q), len(Q), file=sys.stderr)
js=open(sys.argv[2]).read().replace('/*LCA_Q*/',json.dumps(Q,ensure_ascii=False,separators=(',',':'))).replace('/*LCA_L*/',json.dumps(LAB,ensure_ascii=False))
open(sys.argv[3],'w').write(js)
