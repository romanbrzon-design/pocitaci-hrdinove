/* ============ 🎓 6. úroveň: Vysoká škola (stavební) – Pozemní stavitelství I ============
   45 otázek vyučujícího (klíč „Klic_opraveny.xlsx“, 9. 12. 2026; otázky 1–47 bez dvou obrázkových: 30 a 31).
   Otázky s více částmi jsou rozdělené na samostatné úlohy. Pole: k = číslo otázky v klíči (stálé – ukládá se do rozehraných úloh),
   t = téma, q = otázka, x = vysvětlení (Nevím – vysvětli mi to) a odpověď:
   c:[správně, špatně…] výběr · n:číslo, u:jednotka, r:[od,do] uznávaný rozsah · m:[správné], w:[špatné] více správných (any = stačí jedna). */
SUBJECTS.vs = {name:'Pozemní stavitelství', icon:'🏗️'};
const VS_Q = [
  // ---- schodiště a zábradlí ----
  {k:'1', t:'schody', q:'Jaká je minimální šířka stupně u zakřiveného schodiště?', n:130, u:'mm', x:'V zakřivené části se stupně ke středu zužují. I nejužší místo stupně musí mít podle ČSN 73 4130 aspoň <b>130 mm</b>, aby se na něj dalo bezpečně došlápnout.'},
  {k:'2', t:'schody', q:'Jaká je maximální výška stupně u bezbariérově užívaných staveb?', n:160, u:'mm', x:'Bezbariérové schodiště musí být pohodlnější než běžné: výška stupně nejvýše <b>160 mm</b> a šířka aspoň 300 mm.'},
  {k:'9', t:'schody', q:'Jaká je minimální výška zábradlí?', n:900, r:[900,1000], u:'mm', x:'V rodinném domě je to <b>900 mm</b>. Uznává se i 1 000 mm.'},
  {k:'12a', t:'schody', q:'Konstrukční výška podlaží RD je 2 975 mm. Kolik stupňů navrhneš, aby výška stupně byla co nejblíže 175 mm?', n:17, u:'stupňů', x:'Vyděl konstrukční výšku požadovanou výškou stupně: 2 975 : 175 = <b>17</b> stupňů.'},
  {k:'12b', t:'schody', q:'Konstrukční výška podlaží RD je 2 975 mm a schodiště má 17 stupňů. Jaká je výška stupně h?', n:175, r:[174,176], u:'mm', x:'Vyděl konstrukční výšku počtem stupňů: 2 975 : 17 = <b>175 mm</b>.'},
  {k:'12c', t:'schody', q:'Výška stupně je 175 mm. Jaká je jeho šířka b podle krokového vzorce 2h + b = 630 mm?', n:280, r:[275,285], u:'mm', x:'Dosaď do vzorce: b = 630 − 2 · 175 = 630 − 350 = <b>280 mm</b>.'},
  {k:'13a', t:'schody', q:'Jaká je minimální šířka schodišťového ramene v rodinném domě?', n:900, u:'mm', x:'Hlavní schodiště v rodinném domě musí mít podle ČSN 73 4130 rameno široké aspoň <b>900 mm</b>.'},
  {k:'13b', t:'schody', q:'Jaká je minimální šířka schodišťového ramene v bytovém domě?', n:1100, u:'mm', x:'V bytovém domě je provoz větší než v rodinném (900 mm), proto musí být rameno široké aspoň <b>1 100 mm</b>.'},
  {k:'14', t:'schody', q:'Jaká je minimální šířka mezipodesty a podesty a co ji ovlivňuje?', c:['aspoň šířka ramene, dále ji ovlivňuje např. otevírání dveří','polovina šířky ramene, dveře na ni nemají vliv','vždy přesně 2 000 mm bez ohledu na šířku ramene a dveře','1,5násobek výšky stupně podle sklonu schodiště'], x:'Na podestě se člověk musí otočit stejně pohodlně, jako jde po rameni. Proto je široká <b>aspoň jako rameno</b>. Když do ní zasahují dveře, musí být větší.'},
  {k:'23', t:'schody', q:'Co je to jalový stupeň?', c:['poslední stupeň, jehož plocha už je součástí podesty či podlahy','poškozený stupeň, který je určený k výměně za nový','stupeň bez podstupnice, používaný u lehkých schodišť','první (nástupní) stupeň ramene, vyšší než ostatní stupně'], x:'Jalový stupeň je ten <b>poslední nahoře</b>: došlápneš na něj a už stojíš na podestě nebo na podlaze.'},
  {k:'25', t:'schody', q:'Co je to Lehmannův vzorec?', c:['2h + b = 630 mm – vztah výšky a šířky stupně (délka kroku)','h + b = 460 mm – vzorec bezpečnosti pro výšku a šířku stupně','b − h = 120 mm – vzorec pohodlí pro výšku a šířku stupně','h · b = 0,045 m² – nejmenší nášlapná plocha jednoho stupně'], x:'Vychází z délky lidského kroku: dvě výšky stupně a jedna šířka dají <b>630 mm</b>. Vzorce h + b = 460 mm (bezpečnost) a b − h = 120 mm (pohodlí) existují také, ale nejsou Lehmannovy.'},
  {k:'45', t:'schody', q:'Co je zrcadlo (u schodiště)?', c:['volný prostor mezi rameny schodiště','plocha podesty mezi dvěma rameny','spodní líc schodišťového ramene','zrcadlový obklad stěny schodiště'], x:'Podívej se shora doprostřed schodiště – ta <b>mezera mezi rameny</b> je zrcadlo.'},
  {k:'46', t:'schody', q:'Co je výstupní čára?', c:['čára ukazující směr výstupu (kroužek dole, šipka nahoře)','hrana posledního stupně zakreslená v půdorysu schodiště','čára řezu vedená schodištěm, kreslená v půdorysu','výška madla zábradlí měřená nad hranou stupňů'], x:'Kreslí se <b>v půdorysu</b> a ukazuje, kudy se jde nahoru: začíná kroužkem dole a končí šipkou nahoře.'},
  {k:'47', t:'schody', q:'Jaký je maximální sklon schodiště u bezbariérově užívaných staveb?', n:28, r:[27,29], u:'°', x:'Odpovídá to nejvyššímu stupni 160 mm a nejužšímu 300 mm: tangens je 160 : 300, tedy asi <b>28°</b>.'},
  // ---- základy a výkopy ----
  {k:'3', t:'zaklady', q:'Jaká je minimální šířka základu pod nosnou stěnou?', m:['dle návrhu statika','tloušťka stěny + rozšíření min. 50 mm na každou stranu'], w:['stejná jako tloušťka stěny','vždy min. 1 000 mm'], any:1, x:'Základ musí být <b>širší než stěna</b>, aspoň o 50 mm na každou stranu. Přesný rozměr určí <b>statik</b>.'},
  {k:'4', t:'zaklady', q:'Je nutné mít pod příčkou základ?', c:['záleží na posouzení statika','ano, vždy samostatný pas','ne, příčka stojí vždy jen na podlaze'], x:'Nedá se to říct obecně, záleží na hmotnosti příčky a na podkladu. <b>Rozhodne statik</b>.'},
  {k:'5', t:'zaklady', q:'Do jaké hloubky je nutné zakládat stavbu?', m:['dle nezámrzné hloubky','dle typu zeminy'], w:['500 mm','800 mm','1 000 mm'], x:'Jedno číslo pro všechny stavby neexistuje. Rozhoduje, <b>kam až půda promrzá</b> a <b>jaká zemina</b> pod stavbou je.'},
  {k:'6a', t:'zaklady', q:'Co ovlivňuje výšku základu?', c:['nezámrzná hloubka (a hloubka únosné vrstvy)','zatížení a únosnost základové půdy','tloušťka tepelné izolace podlahy nad základem','druh a hmotnost střešní krytiny'], x:'Základ musí sahat <b>pod nezámrznou hloubku</b> a až na únosnou vrstvu. Tím je dané, jak bude vysoký.'},
  {k:'6b', t:'zaklady', q:'Co ovlivňuje šířku základu?', c:['zatížení a únosnost základové půdy','nezámrzná hloubka (a hloubka únosné vrstvy)','tloušťka tepelné izolace podlahy nad základem','druh a hmotnost střešní krytiny'], x:'Čím <b>větší zatížení</b> a <b>slabší půda</b>, tím větší plochu základ potřebuje, a proto musí být širší.'},
  {k:'26a', t:'zaklady', q:'Co ovlivňuje sklon svahu výkopové jámy?', m:['druh a soudržnost zeminy','hloubka výkopu','podzemní voda','zatížení u hrany výkopu'], w:['barva zeminy','roční období'], any:1, x:'Přemýšlej, kvůli čemu by se stěna výkopu mohla sesunout: <b>zemina, hloubka, voda a zatížení</b> u hrany.'},
  {k:'26b', t:'zaklady', q:'Musí mít výkopová jáma vždy svah?', c:['Ne','Ano'], x:'<b>Ne.</b> Místo svahování se dají stěny výkopu zapažit.'},
  {k:'36', t:'zaklady', q:'Jaká je přibližná tloušťka ornice?', n:200, r:[100,300], u:'mm', x:'Ornice je úrodná vrchní vrstva, která se před stavbou sejme. Má přibližně <b>200 mm</b> (uznává se 100–300 mm).'},
  {k:'37', t:'zaklady', q:'Co je to lavička (u výkopu)?', c:['vodorovná plošina ve svahu hlubokého výkopu','lavička pro dělníky u stavební buňky na staveništi','dřevěný prvek pažení, který rozpírá pažnice','schodišťový stupeň bez podstupnice ve výkopu'], x:'Ve svahu hlubokého výkopu se dělá <b>vodorovný stupeň</b>, který svah přeruší. Říká se mu lavička.'},
  {k:'38', t:'zaklady', q:'Do jaké hloubky ještě nemusím pažit výkop?', n:1300, u:'mm', x:'Podle NV č. 591/2006 Sb. se svislé stěny výkopu hlubšího než 1,3 m (1 300 mm) v zastavěném území musí zajistit pažením (v nezastavěném území od 1,5 m). Do <b>1 300 mm</b> pažit nemusíš.'},
  {k:'39', t:'zaklady', q:'Co je základová spára?', c:['styčná plocha mezi základem a základovou půdou','spára mezi horním lícem základu a nosnou stěnou','dilatační spára oddělující dva základové bloky','hladina podzemní vody pod úrovní základu'], x:'Je to místo, kde se <b>základ dotýká půdy</b> a předává jí zatížení.'},
  {k:'40', t:'zaklady', q:'Jak se vypočítá napětí v základové spáře?', c:['σ = N / A (svislá síla / plocha základu)','σ = N · A (svislá síla · plocha základu)','σ = A / N (plocha základu / svislá síla)','σ = N / h (svislá síla / výška základu)'], say:'Jak se vypočítá napětí v základové spáře?', x:'Napětí je <b>síla rozložená na plochu</b>. Síla N se proto dělí plochou základu A.'},
  {k:'41', t:'zaklady', q:'Na čem záleží nezámrzná hloubka?', m:['klimatické podmínky / nadmořská výška','druh zeminy','hladina podzemní vody'], w:['počet podlaží','barva fasády','tloušťka zdiva'], any:1, x:'Jde o to, jak hluboko promrzne půda. Záleží tedy na <b>podnebí, zemině a vodě</b> v ní, ne na domě.'},
  {k:'42', t:'zaklady', q:'Jak rozdělujeme základy?', c:['plošné a hlubinné','nosné a nenosné','vnitřní a obvodové','betonové a zděné'], x:'<b>Plošné</b> (pasy, patky, desky) roznášejí zatížení těsně pod stavbou, <b>hlubinné</b> (třeba piloty) ho přenášejí do hloubky.'},
  {k:'43', t:'zaklady', q:'Jaký je rozdíl v tvaru základu z prostého betonu a ze železobetonu?', c:['z prostého betonu je vyšší (malý přesah), ze ŽB může být nižší a širší','z prostého betonu je nižší a širší, ze ŽB musí být vždy vyšší a užší','tvar se neliší, rozhoduje jen pevnostní třída použitého betonu','ŽB základ musí mít vždy odstupňovaný profil, z prostého betonu ne'], x:'Prostý beton špatně snáší tah, takže nesmí moc přečnívat a musí být <b>vyšší</b>. V železobetonu tah přenese výztuž, proto může být <b>nižší a širší</b>.'},
  // ---- konstrukce, izolace, tepelná technika ----
  {k:'8a', t:'konstr', q:'Co je modul zdiva?', c:['základní rozměr, jehož násobky tvoří rozměry stěn, pilířů a otvorů','pevnost zdiva v tlaku, udávaná v MPa podle druhu tvárnice','modul pružnosti malty v ložné spáře mezi tvárnicemi','počet tvárnic potřebných na vyzdění 1 m² stěny tloušťky 300 mm'], x:'Modul je <b>rozměr</b>, jehož násobky se navrhují stěny, pilíře a otvory, aby se tvárnice nemusely řezat.'},
  {k:'8b', t:'konstr', q:'Jaký modul má systém Porotherm?', m:['125 mm','250 mm'], w:['50 mm','100 mm','300 mm'], any:1, x:'Základní délka tvárnice je <b>250 mm</b>, poloviční modul <b>125 mm</b>. Uznává se kterýkoli z nich.'},
  {k:'15', t:'konstr', q:'Jak se spočítá součinitel prostupu tepla?', c:['U = 1 / R_T, kde R_T = R_si + Σ(d/λ) + R_se','U = Σ(d · λ), kde d je tloušťka každé vrstvy','U = R_si + Σ(d/λ) + R_se, tedy přímo součet odporů','U = λ · R_T, kde R_T je odpor celé konstrukce'], say:'Jak se spočítá součinitel prostupu tepla?', x:'Sečti odpory všech vrstev (d/λ) a odpory při přestupu tepla na obou stranách. Součinitel U je <b>převrácená hodnota</b> tohoto součtu.'},
  {k:'16', t:'konstr', q:'Co je to tepelná vodivost?', c:['schopnost materiálu vést teplo – λ [W/(m·K)]','teplo naakumulované v materiálu – c [J/(kg·K)]','odpor konstrukce proti průchodu tepla – R [m²·K/W]','teplota rosného bodu – θ [°C]'], say:'Co je to tepelná vodivost?', x:'Značí se λ a říká, jak dobře <b>materiál vede teplo</b>. Čím menší λ, tím lépe materiál izoluje.'},
  {k:'17', t:'konstr', q:'Jaké je pořadí materiálů od nejhoršího po nejlepší tepelný vodič?', c:['tepelná izolace → zdivo → beton → hliník','hliník → beton → zdivo → tepelná izolace','tepelná izolace → beton → zdivo → hliník','zdivo → tepelná izolace → hliník → beton'], x:'Nejhůř vede teplo <b>izolace</b>, pak zdivo a beton. Nejlepší vodič je kov, tedy <b>hliník</b>.'},
  {k:'21', t:'konstr', q:'Co je to plovoucí podlaha?', c:['podlaha, jejíž nášlapná a roznášecí vrstva je od stropu i stěn oddělena pružnou izolací','jakákoli podlaha z laminátových dílců, které se kladou bez lepení k podkladu','podlaha s teplovodním vytápěním zalitým v anhydritovém potěru','zdvojená podlaha z desek na stavěčích, pod kterou se vedou všechny rozvody'], x:'„Plave“ na pružné izolaci a <b>nikde se nedotýká stropu ani stěn</b>, takže do nich nepřenáší kroky.'},
  {k:'27', t:'konstr', q:'Jaká je minimální výška vytažení hydroizolace základů nad terén?', n:300, u:'mm', x:'Chrání zdivo před odstřikující vodou a sněhem, proto se vytahuje aspoň <b>300 mm</b> nad terén.'},
  {k:'28', t:'konstr', q:'Co je to kročejová neprůzvučnost?', c:['schopnost stropu omezit přenos hluku z kroků do místnosti pod ním','schopnost okna tlumit hluk z ulice pronikající do místnosti','neprůzvučnost stěny mezi byty pro hluk šířený vzduchem','hlučnost venkovních schodů při chůzi po kamenných stupních'], x:'Kročejová je od slova krok: jde o to, jak málo slyšíš <b>sousedy dupat nad sebou</b>.'},
  {k:'29', t:'konstr', q:'Jaký je rozdíl mezi krokví a vaznicí?', c:['krokev je šikmá ve spádu střechy, vaznice je vodorovný nosník pod krokvemi','krokev je vodorovný nosník pod vaznicemi, vaznice je šikmá ve spádu střechy','krokev je ocelový nosník, vaznice dřevěný trám ve stejném směru','obojí jsou svislé sloupky krovu, liší se jen průřezem a délkou'], x:'<b>Krokev</b> jde šikmo po spádu střechy. <b>Vaznice</b> leží vodorovně podél domu a krokve podpírá.'},
  {k:'32', t:'konstr', q:'Jaké máme typy izolací?', m:['hydroizolace','tepelná izolace','zvuková (akustická) izolace','parotěsná vrstva (parozábrana)'], w:['světelná izolace','magnetická izolace'], x:'Na stavbě izolujeme proti <b>vodě, teplu, hluku a vodní páře</b>. Vyber všechny čtyři.'},
  {k:'44', t:'konstr', q:'Jaký je rozdíl mezi koutovým a zpětným spojem (hydroizolace)?', c:['zpětný spoj nelze použít proti tlakové vodě, koutový ano – koutový spoj je bezpečnější','koutový spoj nelze použít proti tlakové vodě, zpětný ano – zpětný spoj je bezpečnější','liší se jen materiálem pásů, proti tlakové vodě jsou oba spoje rovnocenné','koutový spoj se dělá jen na plochých střechách, zpětný jen u základů'], x:'Proti <b>tlakové vodě</b> se smí použít jen <b>koutový</b> spoj, protože je bezpečnější.'},
  // ---- předpisy, rozměry a perličky ----
  {k:'7a', t:'predpisy', q:'Je minimální výška parapetu vždy 800 mm?', c:['Ne','Ano'], x:'<b>Ne.</b> Výška parapetu se určuje podle toho, jak hluboko by se dalo z okna spadnout.'},
  {k:'7c', t:'predpisy', q:'Co ovlivňuje minimální výšku parapetu?', c:['hloubka volného prostoru (výška možného pádu)','šířka okna a počet jeho otevíravých křídel','orientace okna ke světovým stranám','materiál okenního rámu a typ zasklení'], x:'Parapet chrání před pádem. Čím <b>hlubší volný prostor</b> pod oknem, tím vyšší parapet.'},
  {k:'10a', t:'predpisy', q:'Jaká je minimální světlá výška v rodinném domě?', n:2500, u:'mm', x:'V rodinném domě je to <b>2 500 mm</b>.'},
  {k:'10b', t:'predpisy', q:'Jaká je minimální světlá výška v bytovém domě?', n:2500, u:'mm', x:'Nově je to i v bytovém domě <b>2 500 mm</b>, stejně jako v rodinném.'},
  {k:'11', t:'predpisy', q:'Jaká je minimální lokálně snížená průchozí světlá výška u bytových staveb?', n:2100, u:'mm', x:'I pod místním snížením se musí dát bezpečně projít: aspoň <b>2 100 mm</b>.'},
  {k:'18', t:'predpisy', q:'Jaké je označení zakreslovací normy?', c:['ČSN 01 3420','ČSN 73 0540','ČSN 73 4301','ČSN 73 4130'], x:'Výkresy pozemních staveb se kreslí podle <b>ČSN 01 3420</b>. Ostatní jsou o teple (73 0540), obytných budovách (73 4301) a schodištích (73 4130).'},
  {k:'19', t:'predpisy', q:'Jaký je rozdíl mezi konstrukční a světlou výškou?', c:['konstrukční = od horního líce nosné konstrukce po horní líc nosné konstrukce dalšího podlaží; světlá = od podlahy k podhledu','konstrukční = od podlahy k podhledu; světlá = od horního líce nosné konstrukce po horní líc nosné konstrukce dalšího podlaží','konstrukční = výška stěny bez omítek; světlá = výška okna','žádný, jsou to synonyma'], x:'<b>Světlá</b> výška je volný prostor v místnosti od podlahy ke stropu. <b>Konstrukční</b> je celé podlaží i se stropem.'},
  {k:'20', t:'predpisy', q:'Jaký je název vyhlášky č. 146/2024 Sb.?', c:['o požadavcích na výstavbu','o technických požadavcích na stavby','o obecných požadavcích na využívání území','o dokumentaci staveb'], x:'Jmenuje se <b>o požadavcích na výstavbu</b>. Pozor na chyták: „o technických požadavcích na stavby“ byla stará vyhláška 268/2009 Sb.'},
  {k:'22', t:'predpisy', q:'Jaká je minimální plocha obytné místnosti?', n:8, u:'m²', x:'Podle ČSN 73 4301 aspoň <b>8 m²</b>. Když má byt jedinou obytnou místnost, tak 16 m².'},
  {k:'24', t:'predpisy', q:'Kolik milimetrů na metr je 7 %?', n:70, u:'mm/m', x:'Metr má 1 000 mm. 7 % z 1 000 je <b>70 mm</b>.'},
  {k:'33', t:'predpisy', q:'Kdo je Sheldon Lee Cooper?', c:['fyzik ze seriálu Teorie velkého třesku','architekt mrakodrapu Empire State Building','autor ČSN 73 4130','hlavní postava seriálu Dexter'], x:'Bazinga! Je to <b>fyzik ze seriálu Teorie velkého třesku</b>.'},
  {k:'34', t:'predpisy', q:'Jak se jmenuje hlavní postava seriálu Dexter?', c:['Dexter Morgan','Walter White','Ted Mosby','Sheldon Cooper'], x:'Seriál se jmenuje podle něj: <b>Dexter Morgan</b>.'},
  {k:'35', t:'predpisy', q:'Jaké označení má předmět Pozemní stavitelství I?', c:['BHA040','BHA014','BHB040','BAH040'], x:'Najdeš ho v rozvrhu jako <b>BHA040</b>.'},
];
const VS_TOPICS = {schody:'Schodiště a zábradlí', zaklady:'Zakládání a výkopy', konstr:'Konstrukce a izolace', predpisy:'Předpisy, rozměry a perličky'};
const vsOf = k => VS_Q.find(x=>x.k===k);
function vsMake(x){
  const o={key:'vs|'+x.k, vs:x.k, q:`<span class="vsq">${x.q}</span>`, say:x.say||x.q}; if(x.vp) o.vp=x.vp;
  if(x.m) o.q+=` <span class="vsmulti">${x.any?'Označ aspoň jednu správnou odpověď':'Označ všechny správné odpovědi'}</span>`;
  if(x.n!==undefined) return Object.assign(o, {type:'num', a:x.n, unit:x.u, small:true}, x.r?{acc:x.r}:{});
  const good=x.m||[x.c[0]], opts=shuffle([...good, ...(x.w||x.c.slice(1))]), fmtO=s=>txt(s.replace(/R_(T|si|se)/g,'R<sub>$1</sub>'));
  const base=Object.assign(o, {options:opts.map(fmtO), wide:x.vp?opts.some(s=>s.length>24||s.split(' ').some(v=>v.length>13)):opts.some(s=>s.length>16)});
  return x.m ? Object.assign(base, {type:'multi', small:true, a:good.map(s=>opts.indexOf(s)).sort((a,b)=>a-b), any:!!x.any}) : Object.assign(base, {type:'choice', a:opts.indexOf(x.c[0])});
}
/* ---- balíček otázek na hrdinu (14. 12. 2026): správně napoprvé zodpovězená otázka (fx.vsOk) se nevrací, dokud hráč neprojde
   všechny ostatní v tématu; nejdřív přicházejí ještě nikdy nezodpovězené (fx.vsSh). Chybné zůstávají v balíčku. Když je téma
   celé zodpovězené správně, balíček tématu se zamíchá znovu. VS_P = hrdina, pro kterého se právě generuje (genDaily, souboj). */
/*    VS_EX = povinně vynechat (dnešní sada, otázky už vybrané do téže sady), VS_EX2 = raději vynechat (nedávné souboje). */
let VS_EX = null, VS_EX2 = null;
function vsPick(t){ const full=VS_Q.filter(x=>x.t===t&&!x.off), p=VS_P; let pool=full;
  if(VS_EX && VS_EX.size){ const pe=full.filter(x=>!VS_EX.has(x.k)); if(pe.length) pool=pe; }
  if(VS_EX2 && VS_EX2.size){ const pe=pool.filter(x=>!VS_EX2.has(x.k)); if(pe.length) pool=pe; }
  if(!p) return pick(pool);
  const f=p.fx=p.fx||{}, ok=new Set(f.vsOk||[]), sh=new Set(f.vsSh||[]);
  let c=pool.filter(x=>!ok.has(x.k));
  // v45: když v tématu zbývají méně než 3 nezvládnuté otázky, začne nové kolo (jinak by se dokola točily 1–2 chybné a oblast by v denní sadě chyběla)
  if(c.length<Math.min(3,pool.length)){ const inT=new Set(full.map(x=>x.k)); f.vsOk=(f.vsOk||[]).filter(k=>!inT.has(k)); c=pool; }
  const fresh=c.filter(x=>!sh.has(x.k)); if(fresh.length) return pick(fresh);
  // všechno už bylo: přednost mají otázky zodpovězené nejdávněji
  const at=new Map((f.vsSh||[]).map((k,i)=>[k,i])); c=c.slice().sort((x,y)=>(at.get(x.k)||0)-(at.get(y.k)||0));
  return pick(c.slice(0, Math.max(1, Math.ceil(c.length/2)))); }
function vsTrack(p, pr, ok, firstTry){ if(!p || !pr || !pr.vs || pr.vs==='detail' || pr.review) return; const f=p.fx=p.fx||{}, k=pr.vs;
  f.vsSh=(f.vsSh||[]).filter(x=>x!==k).concat(k); if(f.vsSh.length>900) f.vsSh=f.vsSh.slice(-900);
  if(ok && firstTry){ if(!(f.vsOk||[]).includes(k)) f.vsOk=(f.vsOk||[]).concat(k); }
  else if(!ok) f.vsOk=(f.vsOk||[]).filter(x=>x!==k); }
for(const t of Object.keys(VS_TOPICS)){ CATS['vs_'+t]={grade:6, subj:'vs', label:VS_TOPICS[t], gen(){ return vsMake(vsPick(t)); }}; }
const VS_CATS = Object.keys(VS_TOPICS).map(t=>'vs_'+t), VS_NEW_CATS = [], VS_V5_CATS = [];
SUBJ_DEFAULTS.vs = {6:VS_CATS};
DEFAULT_CATS[6] = DEFAULT_CATS[5];
for(const s of ['en','pr','cj']) SUBJ_DEFAULTS[s][6] = SUBJ_DEFAULTS[s][5];
// předměty podle ročníku: vysoká škola začíná jen s pozemním stavitelstvím, u dětí se tento předmět vůbec nenabízí
const SUBJ_ORDER = ['m','en','pr','cj','vs'];
const subjFor = g => Object.entries(SUBJECTS).filter(([k])=>k!=='vs' || +g===6);
function subjsForGrade(g, prev, list){ if(+g===6) return +prev===6 ? list : ['vs']; const l=list.filter(s=>s!=='vs'); return l.length?l:['m']; }

/* ---- otázky s více správnými odpověďmi (type 'multi') ---- */
function multiHTML(pr){ return `<div class="choices multi wide">${pr.options.map((o,i)=>`<button class="choice" data-multi="${i}" aria-pressed="false"><span class="mck"></span>${o}</button>`).join('')}</div><div class="center"><button class="btn ok" data-multiok="1">✓ Potvrdit</button></div>`; }
function multiOK(pr,val){ return Array.isArray(val) && val.length>0 && val.every(i=>pr.a.includes(i)) && (pr.any || val.length===pr.a.length); }
document.addEventListener('click', e=>{ if(!e.target.closest) return;
  const b=e.target.closest('[data-multi]'); if(b){ if(busy) return; const on=b.classList.toggle('on'); b.setAttribute('aria-pressed', on); return; }
  if(e.target.closest('[data-multiok]')){ if(busy) return; const v=[...document.querySelectorAll('[data-multi].on')].map(x=>+x.dataset.multi); if(!v.length){ toast('Vyber aspoň jednu odpověď'); return; } submit(v); try{ const fb=document.getElementById('fb'); if(fb && fb.scrollIntoView) fb.scrollIntoView({block:'nearest', behavior:'smooth'}); }catch(e){} } });
