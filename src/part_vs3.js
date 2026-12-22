/* ============ 🎓 Vysoká škola – obrázkové úlohy (schváleno Romanem 10. 12. 2026) ============
   Obrázky kreslí part_vsimg.js (VI) až při zobrazení – v úloze je jen odkaz vp:[funkce, parametry], aby se neposílaly do zálohy. */
const VS_FOTO = {"eiffel": ["Julie Anne Workman", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_from_north_Avenue_de_New_York,_Aug_2010.jpg"], "sagradaB": ["Bernard Gagnon", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_01.jpg"], "tugendhat": ["Justraveling.com", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tugendhat_Villa_in_Brno.jpg"], "jestedB": ["O. Mejsnar", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Jested_002.JPG"], "karlstejn2": ["Ввласенко", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:View_of_the_castle_Karlstejn_from_the_southeast._Czech_Republic.jpg"], "tancici": ["Hans Peter Schaefer", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Prag_ginger_u_fred_gehry.jpg"], "muller": ["Hpschaefer", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Villa-Mueller-Prag.jpg"], "sydney": ["Dietmar Rabich", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Sydney_(AU),_Opera_House_--_2019_--_3061-4.jpg"]}; // Wikimedia Commons: [autor, licence, zdroj]
// obrázky TZB z Wikimedia Commons (výřezy); plné odkazy a licence jsou v assets/vs/tzb/ZDROJE.txt
const VS_TZBFOTO = {"TP-03w": ["Kai Kemmann", "CC BY-SA 4.0"], "TP-04w": ["Norbert Nagel", "CC BY-SA 3.0"], "TP-05w": ["Ente75", "CC0"], "TP-06w": ["Dapete", "volné dílo"], "TP-07w": ["Montgomery County Planning Commission", "CC BY-SA 2.0"], "TP-10w": ["Pam Broviak", "CC BY-SA 2.0"], "TP-13w": ["Bertrouf", "CC BY-SA 1.0"], "TP-14w": ["MariusPakalniškis", "CC BY-SA 4.0"], "TP-15w": ["Frank Vincentz", "CC BY-SA 3.0"], "TP-16w": ["Torsten Bätge", "CC BY-SA 3.0"], "TP-19w": ["Armamenta", "CC BY 3.0"], "TP-20w": ["Markus Schweiß", "CC BY-SA 3.0"], "TP-21w": ["Bitjungle", "CC BY-SA 4.0"], "TP-22w": ["Markus Schweiß", "CC BY-SA 3.0"], "TP-23w": ["Palagiri", "CC BY-SA 4.0"], "TP-25w": ["Henna", "CC BY-SA 1.0"], "TP-28w": ["Ben Franske", "CC BY-SA 4.0"], "TP-29w": ["Donald Trung", "CC BY-SA 4.0"], "TP-30w": ["Tony Webster", "CC BY-SA 4.0"], "TP-31w": ["Alexander Blum", "CC BY-SA 3.0"], "TP-32w": ["NAVFAC", "CC BY 2.0"], "TP-33w": ["Derzsi Elekes Andor", "CC BY-SA 3.0"], "TP-34w": ["R. Castelnuovo", "CC BY-SA 3.0"], "TP-40w": ["Stonesynergyimages", "CC BY-SA 4.0"]};
function vsPic(vp){ if(!vp) return '';
  if(vp[0]==='foto'){ const f=VS_FOTO[vp[1]]||[]; return `<div class="vspic foto"><img src="${A_}vs/${vp[1]}.webp" alt=""><small>Foto: ${f[0]}, ${f[1]}, Wikimedia Commons</small></div>`; }
  if(vp[0]==='tzbfoto'){ const f=VS_TZBFOTO[vp[1]]||VS_TZBFOTO[vp[1]+'w']; // starší uložený úkol odkazuje na původní obrázek
    if(!f){ const n=vsOf(vp[1]); return n && n.vp && n.vp[0]!=='tzbfoto' ? vsPic(n.vp) : `<p><i>Obrázek byl z této otázky odebrán.</i></p>`; }
    return `<div class="vspic foto tzb"><img src="${A_}vs/tzb/${vp[1].replace(/w?$/,'w')}.webp" alt=""><small>Foto: ${f[0]}, ${f[1]}, Wikimedia Commons (výřez)</small></div>`; }
  return `<div class="vspic ${vp[0]}">${VI[vp[0]](...vp.slice(1))}</div>`; }
(function(){
  const add=o=>VS_Q.push(o);
  // skupina se stejnou otázkou: [parametry obrázku, správná odpověď, vysvětlení, [špatné]]; špatné odpovědi jsou jinak ostatní ze skupiny
  const grp=(code,t,q,fn,rows)=>rows.forEach(([p,a,x,w],i)=>add({k:code+(i+1), t, q, vp:[fn,...[].concat(p)], c:[a,...(w||[])], pool:w?null:rows.map(r=>r[1]).filter(y=>y!==a), x}));
  grp('A','mat','Který materiál znázorňuje tato šrafa?','srafa',[
    ['zdivo','zdivo','<b>Zdivo</b> se šrafuje plnými šikmými čarami ve stejných rozestupech.'],
    ['zb','železobeton','<b>Železobeton</b> má dvě plné čáry a jednu čerchovanou.'],
    ['beton','prostý beton','<b>Prostý beton</b> má střídavě jednu plnou a jednu čerchovanou čáru. Železobeton má plné čáry dvě.'],
    ['vata','tepelná izolace','Smyčky vedené tam a zpět značí <b>tepelnou izolaci</b>.'],
    ['zemina','rostlá zemina','<b>Rostlá (původní) zemina</b> má plné šikmé čáry po trojicích s mezerou.'],
    ['sterk','štěrk (kamenivo)','Nepravidelné oblázky značí <b>štěrk</b>.'],
    ['drevo','dřevo (příčný řez)','Oblouky jako letokruhy značí <b>dřevo v příčném řezu</b>.'],
    ['hydro','hydroizolace','Tlustý pás se střídajícími se tmavými a světlými poli je <b>hydroizolace</b>.']]);
  grp('B','mat','Jaký typ střechy je na obrázku?','strecha',[
    ['sedl','sedlová','Dvě šikmé plochy a dva svislé štíty: <b>sedlová</b> střecha.'],
    ['valb','valbová','Místo štítů jsou na koncích šikmé plochy (valby) až k okapu: <b>valbová</b> střecha.'],
    ['polo','polovalbová','Štít je nahoře zkosený jen malou valbou: <b>polovalbová</b> střecha.'],
    ['stan','stanová','Všechny plochy se sbíhají do jednoho vrcholu jako stan: <b>stanová</b> střecha.'],
    ['pult','pultová','Jediná šikmá plocha: <b>pultová</b> střecha.'],
    ['ploch','plochá','Střecha skoro bez sklonu, dokola s atikou: <b>plochá</b> střecha.'],
    ['mans','mansardová','Každá strana je zalomená, dole strmá a nahoře mírnější: <b>mansardová</b> střecha.']]);
  grp('C','mat','Jak se jmenuje červeně vyznačená část krovu?','krov',[
    ['krokev','krokev','Šikmý prvek ve spádu střechy je <b>krokev</b>.'],
    ['vaznice','vaznice','Vodorovný nosník podél střechy, který podpírá krokve, je <b>vaznice</b>. V řezu z ní vidíš jen čtvereček.'],
    ['pozed','pozednice','Trám ležící na obvodové zdi, na který dosedají paty krokví, je <b>pozednice</b> (po zdi).'],
    ['sloupek','sloupek','Svislý prvek, který podpírá vaznici, je <b>sloupek</b>.'],
    ['klestina','kleština','Vodorovný prvek, který svírá krokve jako kleště, je <b>kleština</b>.'],
    ['tram','vazný trám','Vodorovný trám dole, na kterém stojí sloupky, je <b>vazný trám</b>.']]);
  grp('D','mat','Jaký typ základu je na obrázku?','zaklad',[
    ['pas','základový pas','Dlouhý základ pod stěnou je <b>základový pas</b>.'],
    ['patka','základová patka','Samostatný základ pod sloupem je <b>základová patka</b>.'],
    ['deska','základová deska','Jedna souvislá plocha pod celou stavbou je <b>základová deska</b>.'],
    ['rost','základový rošt','Pasy ve dvou směrech, které se kříží, tvoří <b>základový rošt</b>.'],
    ['pilota','piloty (hlubinný základ)','Svislé sloupy, které přenášejí zatížení do hloubky, jsou <b>piloty</b>.']]);
  grp('E','kres','Jaké schodiště je v půdorysu?','schpud',[
    ['prime','jednoramenné přímé','Jedno rovné rameno od kroužku k šipce: <b>jednoramenné přímé</b>.'],
    ['dvou','dvouramenné s mezipodestou','Dvě ramena a mezi nimi plocha k otočení: <b>dvouramenné s mezipodestou</b>.'],
    ['tri','tříramenné','Spočítej rovné úseky se stupni – jsou tři: <b>tříramenné</b>.'],
    ['vret','vřetenové (točité)','Stupně se točí kolem sloupku uprostřed: <b>vřetenové</b>.'],
    ['smis','smíšenočaré','Část stupňů je rovná a část zakřivená: <b>smíšenočaré</b>.']]);
  const F=[[['schpud','dvou','mezi'],'mezipodesta','Plocha mezi dvěma rameny, kde se otočíš, je <b>mezipodesta</b>.'],[['schpud','dvou','zrc'],'zrcadlo','Volný prostor mezi rameny je <b>zrcadlo</b>.'],[['schpud','dvou','rameno'],'schodišťové rameno','Souvislá řada stupňů mezi podestami je <b>schodišťové rameno</b>.'],
    [['schrez','nastup'],'nástupní stupeň','První stupeň, na který dole vstoupíš, je <b>nástupní</b>.'],[['schrez','jalovy'],'jalový stupeň','Poslední stupeň, jehož plocha už patří k podestě, je <b>jalový</b>.'],
    [['schrez','podch'],'podchodná výška','Měří se <b>svisle</b> od hrany stupně ke konstrukci nad ním: <b>podchodná</b> výška.',['průchodná výška','konstrukční výška','světlá výška']],[['schrez','pruch'],'průchodná výška','Měří se <b>kolmo na sklon</b> schodiště: <b>průchodná</b> výška.',['podchodná výška','konstrukční výška','světlá výška']]];
  F.forEach(([vp,a,x,w],i)=>add({k:'F'+(i+1), t:'kres', q:'Co je na obrázku vyznačeno červeně?', vp, c:[a,...(w||[])], pool:w?null:F.slice(0,5).map(r=>r[1]).filter(y=>y!==a), x}));
  grp('G','kres','Která vrstva podlahy na terénu je označena otazníkem?','podlaha',[
    ['naslap','nášlapná vrstva','Úplně nahoře je vrstva, po které se chodí: <b>nášlapná</b>.'],
    ['roznas','roznášecí vrstva (mazanina)','Hned pod nášlapnou vrstvou je mazanina, která roznáší zatížení: <b>roznášecí vrstva</b>.'],
    ['pe','separační PE fólie','Tenká čárkovaná vrstva odděluje mazaninu od izolace: <b>separační PE fólie</b>.'],
    ['ti','tepelná izolace','Smyčky jsou šrafa <b>tepelné izolace</b>.'],
    ['hydro','hydroizolace','Tenký pás s tmavými poli na podkladním betonu je <b>hydroizolace</b>.'],
    ['podkl','podkladní beton','Beton pod hydroizolací je <b>podkladní beton</b>.'],
    ['podsyp','zhutněný štěrkový podsyp','Oblázky těsně nad zeminou jsou <b>zhutněný štěrkový podsyp</b>.']]);
  [['roznas','roznášecí vrstva',60,[40,80]],['ti','tepelná izolace',150,[80,200]],['hydro','hydroizolace',4,[3,10]],['podkl','podkladní beton',120,[100,150]]].forEach(([p,n,v,r],i)=>add({k:'H'+(i+1), t:'kres', q:`Jakou přibližnou tloušťku má ${n} v podlaze na terénu?`, vp:['podlaha',p], n:v, r, u:'mm', x:`Obvyklá tloušťka je <b>${r[0]} až ${r[1]} mm</b>. Stačí napsat číslo z tohoto rozsahu.`}));
  // stavby a architekti
  const VS_JX={eiffel:'Věž nese jméno Gustava Eiffela, jehož firma ji navrhla a postavila (konstrukci připravili jeho inženýři Koechlin a Nouguier).', karlstejn2:'Za stavitele Karlštejna pro Karla IV. se považuje <b>Matyáš z Arrasu</b>.'};
  const G='Gustave Eiffel',A='Antoni Gaudí',L='Le Corbusier',K='Jan Kotěra',J='Josef Gočár',Z='Zaha Hadid',M='Ludwig Mies van der Rohe',AL='Adolf Loos',H='Karel Hubáček',D='Vlado Milunić a Frank Gehry';
  [['eiffel','Eiffelovu věž','Eiffelova věž',G,[A,L,K],'Kdy byla dokončena Eiffelova věž?','1889',['1825','1925','1960'],'Postavila se pro světovou výstavu v roce'],
   ['sagradaB','chrám Sagrada Família','Sagrada Família',A,[Z,G,L],'Ve kterém roce začala stavba chrámu Sagrada Família?','1882',['1782','1832','1932'],'Staví se už od roku'],
   ['tugendhat','vilu Tugendhat v Brně','vila Tugendhat',M,['Frank Lloyd Wright','Henry van de Velde','Walter Gropius a Adolf Meyer'],'Kdy byla dokončena vila Tugendhat?','1930',['1890','1965','1990'],'Funkcionalistická vila byla hotová v roce'],
   ['jestedB','vysílač Ještěd','Ještěd',H,[J,D,Z],'Kdy byl dokončen vysílač Ještěd?','1973',['1905','1938','2005'],'Stavba trvala od roku 1966 do roku'],
   ['karlstejn2','hrad Karlštejn','Karlštejn','Matyáš z Arrasu',['Benedikt Ried','Kryštof Dientzenhofer','Jan Santini Aichel'],'Ve kterém roce byl založen hrad Karlštejn?','1348',['1148','1248','1526'],'Karel IV. ho založil ve stejném roce jako pražskou univerzitu, tedy'],
   ['tancici','Tančící dům v Praze','Tančící dům',D,['Zaha Hadid a Patrik Schumacher','Jean Nouvel a Josef Pleskot','Le Corbusier a Pierre Jeanneret'],'Kdy byl dokončen Tančící dům?','1996',['1936','1966','2016'],'Je to stavba z devadesátých let, hotová byla v roce'],
   ['muller','Müllerovu vilu v Praze','Müllerova vila',AL,[M,J,L],'Kdy byla dokončena Müllerova vila?','1930',['1890','1960','1990'],'Byla hotová ve stejném roce jako vila Tugendhat, tedy'],
   ['sydney','operu v Sydney','opera v Sydney','Jørn Utzon',[Z,L,G],'Kdy byla dokončena opera v Sydney?','1973',['1903','1938','2008'],'Otevřela se v roce']]
  .forEach(([f,kdo,,a,w,q2,y,yw,x],i)=>{ add({k:'J'+(2*i+1), t:'stav', q:`Kdo navrhl ${kdo}?`, vp:['foto',f], c:[a,...w], x:VS_JX[f]||`Navrhl ${/ a /.test(a)?'ji dvojice':'ji'} <b>${a}</b>.`.replace(/ ji/, /věž|vilu|operu/.test(kdo)?' ji':' ho').replace('Navrhl ho dvojice','Navrhla ho dvojice')});
    add({k:'J'+(2*i+2), t:'stav', q:q2, vp:['foto',f], c:[y,...yw], x:`${x} <b>${y}</b>.`}); });
  const R_=[['130 mm','min. šířka stupně u křivočarého schodiště','Je to nejmenší šířka stupně v nejužším místě zakřiveného schodiště.'],['800 mm','u běžných typů půd používaná nezámrzná hloubka','Do této hloubky se u běžných půd zakládá, aby základ nepromrzl.'],['300 mm','vytažení hydroizolace nad přilehlý terén','Tak vysoko se vytahuje hydroizolace kvůli odstřikující vodě a sněhu.'],['500 mm','min. výška základu pod nosnou stěnou','Je to nejmenší výška základu pod nosnou stěnou.'],['650 mm','výška komína nad šikmou střechou','Tak vysoko musí komín přečnívat nad šikmou střechu.']];
  R_.forEach(([n,a,x],i)=>add({k:'K'+(i+1), t:'stav', q:`Co odpovídá rozměru ${n}?`, c:[a], pool:R_.map(r=>r[1]).filter(y=>y!==a), x:x+` Správně je <b>${a}</b>.`}));
})();
// chyby v detailu: pokaždé jiné 3 chyby a 2 správná řešení
const VS_DET_BAD = ['Základ je založen příliš mělko','Minerální izolace je dotažena až k zemině','Chybí zateplení základu / soklu','Keramická tvarovka tl. 150 mm je na obvodovou nosnou stěnu málo','Tepelná izolace tl. 50 mm je málo','Podlaha na terénu nemá tepelnou izolaci','Podkladní beton končí u základu, měl by přes něj přesahovat','Základ je příliš široký oproti zdivu','Není zakreslen výkop (pracovní prostor) u základu','Hydroizolace není vytažena nahoru nad terén','Podlaha interiéru je téměř v úrovni terénu','Kóty vlevo a vpravo si neodpovídají (450 proti 80 + 420)','Chybí omítky (vnitřní i vnější)'];
const VS_DET_OK = ['Tepelná izolace je umístěna z vnější strany zdiva','Hydroizolace je vedena pod nosnou stěnou','Obývací pokoj je zakreslen bez nábytku','V detailu chybí komín','Základ je navržen z betonu'];
function vsDetail(){ const g=pickN(VS_DET_BAD,3), opts=shuffle([...g, ...pickN(VS_DET_OK,2)]), q='Co je na detailu špatně?';
  return {key:'vsd|'+g.slice().sort().join(), vs:'detail', type:'multi', small:true, wide:true, vp:['detail'], q:`<span class="vsq">${q}</span> <span class="vsmulti">Označ všechny chyby</span>`, say:q, options:opts.map(txt), a:g.map(x=>opts.indexOf(x)).sort((a,b)=>a-b),
    ex:`Projdi si postupně založení, izolace, tloušťky a podlahu. V nabídce jsou <b>tři chyby</b>. Chybou <b>není</b>: ${opts.filter(x=>VS_DET_OK.includes(x)).map(x=>x.charAt(0).toLowerCase()+x.slice(1)).join(' ani ')}.`}; }
{ const T3={mat:'Poznávačka: materiály, střechy, krov, základy', kres:'Poznávačka: schodiště a podlahy', stav:'Stavby, detaily a rozměry'};
  for(const t of Object.keys(T3)){ CATS['vs_'+t]={grade:6, subj:'vs', label:T3[t], gen(){ if(t==='stav' && R()<.15) return vsDetail(); const x=vsPick(t); return vsMake(x.pool?Object.assign({},x,{c:[x.c[0],...pickN(x.pool,3)]}):x); }}; VS_CATS.push('vs_'+t); } }
