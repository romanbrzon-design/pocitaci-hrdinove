
/* ==== Učivo 4.–5. třídy (v36) – podle tematických plánů učebnic (Nová škola, Fraus) a RVP ZV;
   angličtina podle slovníků Cambridge Pre A1 Starters / A1 Movers. Otázky jsou vlastní. ==== */

/* ---------- PŘÍRODOVĚDA A VLASTIVĚDA ---------- řádek: [od, do, otázka, správně, [špatně], obrázek] */
const PR_TOPICS45 = {
  pr_spol: {label:'Společenstva – les, louka, pole, rybník', grade:4, icon:'🌲', bank:[
    [3,5,'Který strom je jehličnatý?','smrk',['dub','buk','bříza'],'🌲'],[3,5,'Který strom je listnatý?','dub',['smrk','borovice','jedle'],'🌳'],
    [4,5,'Který jehličnan na zimu shazuje jehličí?','modřín',['smrk','borovice','jedle'],'🌲'],
    [4,5,'Jaká patra má les (odspodu nahoru)?','mechové, bylinné, keřové, stromové',['stromové, keřové, mechové, bylinné','kořenové, listové, květové, plodové','travní, ovocné, keřové, korunové'],'🌲'],
    [4,5,'Ve kterém lesním patře roste líska?','v keřovém',['ve stromovém','v mechovém','v bylinném'],'🌿'],
    [4,5,'Co najdeš v mechovém patře lesa?','mech a houby',['smrk a buk','lísku a šípek','jmelí a šišky na stromech'],'🍄'],
    [4,5,'Co je to společenstvo?','rostliny a živočichové, kteří žijí spolu na jednom místě',['skupina stejných zvířat v ZOO','všichni lidé v jedné obci','zvířata, která žijí jen v noci'],'🌿'],
    [3,5,'Který pták žije u rybníka?','kachna divoká',['datel','sýkora koňadra','strakapoud'],'🦆'],
    [4,5,'Která rostlina roste ve vodě rybníka?','leknín',['pampeliška','jetel','vřes'],'🪷'],[4,5,'Která rostlina roste na břehu rybníka?','rákos',['vřes','jetel','borůvka'],'🌾'],
    [4,5,'Která ryba žije v našich rybnících a jíme ji o Vánocích?','kapr',['žralok','treska','tuňák'],'🐟'],
    [4,5,'Kde žije škeble?','na dně rybníka',['v koruně stromu','pod kůrou smrku','v obilí'],'🐚'],
    [3,5,'Která rostlina roste na louce?','pampeliška',['leknín','rákos','smrk'],'🌼'],[4,5,'Kdo opyluje květy na louce?','včely a čmeláci',['krtci','žížaly','slimáci'],'🐝'],
    [4,5,'Které zvíře žije na poli a dělá si v noře zásoby obilí?','křeček polní',['ježek','datel','vydra'],'🐹'],
    [4,5,'Ze kterého obilí se vyrábí slad na pivo?','z ječmene',['z ovsa','z kukuřice','z rýže'],'🌾'],
    [4,5,'Ze kterých obilnin se peče chléb?','ze žita a pšenice',['z rýže a kukuřice','z ječmene a ovsa','z máku a lnu'],'🍞'],
    [4,5,'Která plodina se pěstuje na poli kvůli cukru?','cukrová řepa',['brambory','řepka olejka','oves'],'🍬'],
    [4,5,'Ze které rostliny se lisuje olej? Na jaře kvete na polích žlutě.','řepka olejka',['pšenice','vojtěška','mák'],'🌼'],
    [4,5,'Který potravní řetězec je správně?','tráva → zajíc → liška',['liška → tráva → zajíc','zajíc → liška → tráva','tráva → liška → zajíc'],'🦊'],
    [4,5,'Který potravní řetězec je správně?','list → housenka → sýkora',['sýkora → list → housenka','housenka → list → sýkora','list → sýkora → housenka'],'🐛'],
    [4,5,'Který živočich je býložravec?','srna',['vlk','káně','rys'],'🦌'],[4,5,'Který živočich je masožravec?','vlk',['srna','zajíc','kráva'],'🐺'],
    [4,5,'Který živočich je všežravec?','divoké prase',['srna','vlk','zajíc'],'🐗'],
    [4,5,'Kdo v lese rozkládá spadané listí na hlínu?','žížaly, houby a bakterie',['jeleni a srnci','sovy','veverky'],'🪱'],
    [3,5,'Které zvíře spí v zimě zimním spánkem?','ježek',['zajíc','srna','liška'],'🦔'],
    [3,5,'Který pták na zimu odlétá do teplých krajin?','vlaštovka',['vrabec','sýkora','straka'],'🐦'],
    [4,5,'Proč nesmíme v lese rozdělávat oheň?','může vzniknout požár',['ruší to houby','zhasne slunce','je to jen pro hasiče'],'🔥'],
  ]},
  pr_zivoc: {label:'Živočichové – savci, ptáci, ryby, obojživelníci, plazi, hmyz', grade:4, icon:'🐾', bank:[
    [4,5,'Do které skupiny patří kočka?','savci',['ptáci','plazi','obojživelníci'],'🐱'],[4,5,'Do které skupiny patří žába?','obojživelníci',['plazi','ryby','savci'],'🐸'],
    [4,5,'Do které skupiny patří ještěrka?','plazi',['obojživelníci','hmyz','ptáci'],'🦎'],[4,5,'Do které skupiny patří velryba?','savci',['ryby','obojživelníci','plazi'],'🐳'],
    [4,5,'Do které skupiny patří netopýr?','savci',['ptáci','hmyz','plazi'],'🦇'],[4,5,'Do které skupiny patří tučňák?','ptáci',['savci','ryby','obojživelníci'],'🐧'],
    [4,5,'Do které skupiny patří mlok?','obojživelníci',['plazi','ryby','hmyz'],'🦎'],[4,5,'Do které skupiny patří užovka?','plazi',['obojživelníci','savci','ryby'],'🐍'],
    [4,5,'Do které skupiny patří pavouk?','pavoukovci',['hmyz','plazi','ryby'],'🕷️'],[4,5,'Do které skupiny patří želva?','plazi',['obojživelníci','savci','ryby'],'🐢'],
    [4,5,'Kolik nohou má hmyz?','6',['8','4','10'],'🐞'],[4,5,'Kolik nohou má pavouk?','8',['6','4','10'],'🕷️'],
    [4,5,'Čím dýchají ryby?','žábrami',['plícemi','kůží','průduchy'],'🐟'],[4,5,'Čím je pokryto tělo ptáků?','peřím',['šupinami','srstí','krunýřem'],'🪶'],
    [4,5,'Čím je pokryto tělo většiny savců?','srstí',['peřím','šupinami','slizem'],'🐻'],[4,5,'Čím je pokryto tělo plazů?','šupinami',['peřím','srstí','holou vlhkou kůží'],'🐍'],
    [4,5,'Která skupina živočichů krmí mláďata mlékem?','savci',['ptáci','plazi','ryby'],'🍼'],
    [4,5,'Kdo se líhne z vajíčka a jako pulec žije ve vodě?','žába',['ještěrka','kapr','kachna'],'🐸'],
    [4,5,'Jak se vyvíjí motýl? vajíčko → ? → kukla → motýl','housenka',['pulec','plůdek','larva čolka'],'🐛'],
    [4,5,'Který živočich je bezobratlý?','hlemýžď',['kapr','žába','vrabec'],'🐌'],[4,5,'Co mají všichni obratlovci?','páteř',['krunýř','šest nohou','tykadla'],'🦴'],
    [4,5,'Který živočich je hmyz?','mravenec',['pavouk','stonožka','žížala'],'🐜'],[4,5,'Který pták je dravec?','káně lesní',['kos','vrabec','holub'],'🦅'],
    [4,5,'Který pták loví v noci?','sova',['vlaštovka','čáp','labuť'],'🦉'],[4,5,'Která šelma žije v našich lesích?','liška obecná',['lev','tygr','lední medvěd'],'🦊'],
    [4,5,'Které zvíře je hlodavec?','veverka',['ježek','krtek','zajíc'],'🐿️'],[4,5,'Které zvíře je hmyzožravec?','ježek',['veverka','myš','bobr'],'🦔'],
    [4,5,'Který pták klepe zobákem do kmene a hledá hmyz?','datel',['kos','čáp','vrána'],'🪵'],
    [4,5,'Které zvíře staví na řece hráze z větví?','bobr',['vydra','ježek','jezevec'],'🦫'],
  ]},
  pr_rostl4: {label:'Rostliny a houby – části rostlin, byliny a dřeviny, jedlé a jedovaté', grade:4, icon:'🌱', bank:[
    [3,5,'Která část rostliny ji drží v zemi a saje vodu?','kořen',['květ','list','plod'],'🌱'],[3,5,'Z čeho se vyvíjí plod?','z květu',['z kořene','z listu','ze stonku'],'🌸'],
    [4,5,'Co rostlina potřebuje k životu?','vodu, světlo, vzduch a živiny',['jen tmu a sucho','jen cukr','sůl a písek'],'☀️'],
    [4,5,'Jaký plyn vyrábějí rostliny v listech na světle?','kyslík',['oxid uhličitý','kouř','helium'],'🍃'],
    [4,5,'Jak se jmenuje strom, který má jehlice?','jehličnan',['listnáč','keř','bylina'],'🌲'],[4,5,'Která rostlina je keř?','líska',['dub','pampeliška','pšenice'],'🌿'],
    [4,5,'Která rostlina je bylina?','sedmikráska',['buk','líska','smrk'],'🌼'],[4,5,'Jak se jmenuje dřevnatý stonek stromu?','kmen',['stéblo','lodyha','úponek'],'🌳'],
    [4,5,'Jak se jmenuje dutý stonek obilí s kolénky?','stéblo',['kmen','lodyha','kořen'],'🌾'],
    [4,5,'Která houba je smrtelně jedovatá?','muchomůrka zelená',['hřib smrkový','bedla vysoká','liška obecná'],'☠️'],
    [4,5,'Která houba je jedlá?','hřib smrkový',['muchomůrka zelená','muchomůrka tygrovaná','hřib satan'],'🍄'],
    [4,5,'Jak se jmenuje část houby, která roste pod zemí?','podhoubí',['kořen','hlíza','cibule'],'🍄'],
    [4,5,'Co uděláš, když houbu dobře neznáš?','nesbírám ji',['ochutnám ji','sním ji syrovou','dám ji psovi'],'⚠️'],
    [4,5,'Která rostlina je jedovatá?','konvalinka',['pampeliška','sedmikráska','jetel'],'☠️'],
    [4,5,'Z čeho se dělá čaj při nachlazení?','z lipového květu',['z konvalinky','z oměje','z rulíku'],'🍵'],
    [4,5,'Která rostlina pálí, když se jí dotkneš?','kopřiva',['jitrocel','heřmánek','máta'],'🌿'],
    [4,5,'Která plodina je hlíza a roste pod zemí?','brambora',['rajče','okurka','paprika'],'🥔'],[4,5,'Která ovocná rostlina je keř?','rybíz',['jabloň','třešeň','hrušeň'],'🍇'],
    [4,5,'Co roznáší semena pampelišky?','vítr',['voda','krtek','ryby'],'🌬️'],[4,5,'Jak se jmenuje plod buku?','bukvice',['žalud','šiška','kaštan'],'🌰'],
    [4,5,'Kterou částí rostlina přijímá vodu z půdy?','kořenem',['květem','plodem','listem'],'💧'],[4,5,'Kde rostlina vyrábí živiny pomocí světla?','v listech',['v kořenech','v semenech','v kůře'],'🍃'],
  ]},
  pr_cr: {label:'Vlastivěda – Česko: kraje, města, hory, řeky a mapa', grade:4, icon:'🇨🇿', bank:[
    [4,5,'Kolik krajů má Česká republika (i s Prahou)?','14',['10','8','20'],'🗺️'],[4,5,'Které je druhé největší město Česka?','Brno',['Ostrava','Plzeň','Olomouc'],'🏙️'],
    [4,5,'Ve kterém kraji leží Brno?','v Jihomoravském',['ve Zlínském','v Olomouckém','v Kraji Vysočina'],'🗺️'],
    [4,5,'Ve kterém kraji leží Ostrava?','v Moravskoslezském',['v Olomouckém','ve Zlínském','v Libereckém'],'🗺️'],
    [4,5,'Které je krajské město Jihočeského kraje?','České Budějovice',['Český Krumlov','Tábor','Písek'],'🗺️'],
    [4,5,'Které je krajské město Kraje Vysočina?','Jihlava',['Třebíč','Žďár nad Sázavou','Havlíčkův Brod'],'🗺️'],
    [4,5,'Které je krajské město Libereckého kraje?','Liberec',['Jablonec nad Nisou','Česká Lípa','Turnov'],'🗺️'],
    [4,5,'Které je krajské město Pardubického kraje?','Pardubice',['Chrudim','Svitavy','Ústí nad Orlicí'],'🗺️'],
    [4,5,'Které je krajské město Zlínského kraje?','Zlín',['Kroměříž','Uherské Hradiště','Vsetín'],'🗺️'],
    [4,5,'Které je krajské město Ústeckého kraje?','Ústí nad Labem',['Teplice','Most','Děčín'],'🗺️'],
    [4,5,'Které je krajské město Karlovarského kraje?','Karlovy Vary',['Cheb','Sokolov','Mariánské Lázně'],'🗺️'],
    [4,5,'Které je krajské město Královéhradeckého kraje?','Hradec Králové',['Trutnov','Náchod','Jičín'],'🗺️'],
    [4,5,'Ve kterých horách leží Sněžka?','v Krkonoších',['v Jeseníkách','na Šumavě','v Beskydech'],'⛰️'],
    [4,5,'Ve kterých horách je Praděd?','v Hrubém Jeseníku',['v Krkonoších','na Šumavě','v Beskydech'],'⛰️'],
    [4,5,'Ve kterých horách je Lysá hora?','v Beskydech',['v Krkonoších','v Orlických horách','na Šumavě'],'⛰️'],
    [4,5,'Do které řeky se vlévá Vltava?','do Labe',['do Moravy','do Odry','do Dunaje'],'🌊'],[4,5,'Která řeka protéká Brnem?','Svratka',['Vltava','Ohře','Jizera'],'🌊'],
    [4,5,'Do kterého moře nakonec teče voda z Labe?','do Severního moře',['do Černého moře','do Baltského moře','do Jaderského moře'],'🌊'],
    [4,5,'Do kterého moře nakonec teče voda z Moravy?','do Černého moře',['do Severního moře','do Baltského moře','do Středozemního moře'],'🌊'],
    [4,5,'Kde je na mapě sever?','nahoře',['dole','vlevo','vpravo'],'🧭'],[4,5,'Kam ukazuje střelka kompasu?','na sever',['na jih','na západ','na východ'],'🧭'],
    [4,5,'Se kterým státem Česko NEsousedí?','s Maďarskem',['s Německem','s Polskem','s Rakouskem'],'🗺️'],
    [4,5,'Se kterými státy sousedí Česko?','s Německem, Polskem, Slovenskem a Rakouskem',['s Německem, Francií, Itálií a Polskem','s Maďarskem, Slovenskem, Rumunskem a Polskem','s Rakouskem, Švýcarskem, Německem a Slovinskem'],'🗺️'],
    [4,5,'Jaké barvy má česká vlajka?','bílou, červenou a modrou',['červenou a bílou','modrou a žlutou','zelenou, bílou a červenou'],'🇨🇿'],
    [4,5,'Jak se jmenuje česká hymna?','Kde domov můj',['Ach, synku, synku','Hej, Slované','Ta naše písnička česká'],'🎵'],
    [4,5,'Kdo stojí v čele kraje?','hejtman',['starosta','prezident','ministr'],'🏛️'],[4,5,'Kdo stojí v čele obce?','starosta',['hejtman','prezident','ministr'],'🏛️'],
    [4,5,'Co znamená měřítko mapy 1 : 100 000?','1 cm na mapě je 1 km ve skutečnosti',['1 cm je 100 km','1 cm je 100 m','1 cm je 10 km'],'🗺️'],
    [4,5,'Jakou barvou se na mapě kreslí nížiny?','zelenou',['hnědou','modrou','fialovou'],'🗺️'],[4,5,'Jakou barvou se na mapě kreslí hory?','hnědou',['zelenou','modrou','žlutou'],'🗺️'],
    [4,5,'Která památka je v Praze?','Karlův most',['hrad Špilberk','zámek Lednice','propast Macocha'],'🌉'],
    [4,5,'Ve kterém kraji je propast Macocha?','v Jihomoravském',['v Olomouckém','v Jihočeském','v Plzeňském'],'🕳️'],
    [4,5,'Ve kterém městě je hrad Špilberk?','v Brně',['v Praze','v Olomouci','ve Zlíně'],'🏰'],
  ]},
  pr_dej4: {label:'Vlastivěda – dějiny od pravěku po Habsburky', grade:4, icon:'🏰', bank:[
    [4,5,'Jak se jmenuje období, kdy lidé lovili mamuty?','pravěk',['středověk','novověk','renesance'],'🦣'],
    [4,5,'Jak se jmenuje slavná pravěká soška z jižní Moravy?','Věstonická venuše',['Pražské Jezulátko','Libuše','Mona Lisa'],'🗿'],
    [4,5,'Na kterou horu podle pověsti vystoupil praotec Čech?','na Říp',['na Sněžku','na Blaník','na Radhošť'],'⛰️'],
    [4,5,'Kdo podle pověsti předpověděl slávu Prahy?','kněžna Libuše',['Karel IV.','praotec Čech','Bivoj'],'🏰'],[4,5,'Koho si podle pověsti vzala za muže kněžna Libuše?','Přemysla Oráče',['Bivoje','Kroka','Horymíra'],'👑'],
    [4,5,'Kteří věrozvěstové přišli na Velkou Moravu?','Cyril a Metoděj',['Václav a Ludmila','Petr a Pavel','Jan a Jakub'],'📜'],
    [4,5,'Jaké písmo vytvořil Konstantin (Cyril)?','hlaholici',['latinku','runy','hieroglyfy'],'✍️'],
    [4,5,'Který kníže je patronem české země?','svatý Václav',['Karel IV.','Jiří z Poděbrad','Boleslav I.'],'🛡️'],
    [4,5,'Jak se jmenoval první český panovnický rod?','Přemyslovci',['Lucemburkové','Habsburkové','Jagellonci'],'👑'],
    [4,5,'Kterému králi se říkalo „král železný a zlatý“?','Přemyslu Otakarovi II.',['Karlu IV.','Václavu IV.','Janu Lucemburskému'],'👑'],
    [4,5,'Ke kterému rodu patřil Karel IV.?','k Lucemburkům',['k Přemyslovcům','k Habsburkům','k Jagelloncům'],'👑'],
    [4,5,'Ve kterém roce založil Karel IV. univerzitu v Praze?','1348',['1415','1212','1620'],'🎓'],
    [4,5,'Který hrad dal Karel IV. postavit pro korunovační klenoty?','Karlštejn',['Křivoklát','Bouzov','Špilberk'],'🏰'],
    [4,5,'Kdo byl Mistr Jan Hus?','kněz a kazatel, který kritizoval církev',['král','malíř','kupec'],'📜'],
    [4,5,'Ve kterém roce byl upálen Jan Hus?','1415',['1348','1620','1918'],'🔥'],[4,5,'Ve kterém městě byl upálen Jan Hus?','v Kostnici',['v Praze','v Táboře','ve Vídni'],'🔥'],
    [4,5,'Kdo byl slavný jednooký vojevůdce husitů?','Jan Žižka',['Jan Hus','Karel IV.','Jiří z Poděbrad'],'⚔️'],[4,5,'Které město založili husité v jižních Čechách?','Tábor',['Brno','Plzeň','Kutná Hora'],'🏘️'],
    [4,5,'Kterému českému králi se říká „husitský král“?','Jiří z Poděbrad',['Karel IV.','Rudolf II.','Přemysl Otakar I.'],'👑'],
    [4,5,'Který rod vládl v našich zemích od roku 1526 skoro 400 let?','Habsburkové',['Přemyslovci','Lucemburkové','Jagellonci'],'👑'],
    [4,5,'Ve kterém roce byla bitva na Bílé hoře?','1620',['1415','1348','1918'],'⚔️'],[4,5,'Kdo je „učitel národů“?','Jan Amos Komenský',['Jan Hus','Karel IV.','Jan Žižka'],'📚'],
    [4,5,'Který císař sídlil v Praze, sbíral umění a podporoval vědu?','Rudolf II.',['Josef II.','Karel IV.','František Josef I.'],'🔭'],
    [4,5,'Ve kterém městě se razily stříbrné groše?','v Kutné Hoře',['v Ostravě','ve Zlíně','v Karlových Varech'],'🪙'],
  ]},
  pr_telo5: {label:'Lidské tělo – orgány a soustavy', grade:5, icon:'🫀', bank:[
    [4,5,'Který orgán pumpuje krev?','srdce',['plíce','žaludek','ledviny'],'❤️'],[4,5,'Kde se krev obohacuje o kyslík?','v plicích',['v žaludku','v ledvinách','v játrech'],'🫁'],
    [5,5,'Který orgán čistí krev a tvoří moč?','ledviny',['plíce','srdce','žaludek'],'🫘'],[5,5,'Který orgán vyrábí žluč, která pomáhá trávit tuky?','játra',['srdce','plíce','mozek'],'🫀'],
    [5,5,'Kde se živiny z jídla vstřebávají do krve?','v tenkém střevě',['v žaludku','v jícnu','v ústech'],'🍽️'],
    [5,5,'Kudy jde jídlo z úst do žaludku?','jícnem',['průdušnicí','močovodem','tepnou'],'🍽️'],[5,5,'Kudy jde vzduch do plic?','průdušnicí',['jícnem','tepnou','močovodem'],'🫁'],
    [5,5,'Které cévy vedou krev ze srdce?','tepny',['žíly','nervy','šlachy'],'🩸'],[5,5,'Které cévy vedou krev do srdce?','žíly',['tepny','nervy','šlachy'],'🩸'],
    [4,5,'Co řídí celé tělo?','mozek a nervy',['žaludek','kosti','kůže'],'🧠'],[4,5,'Co chrání srdce a plíce?','žebra (hrudní koš)',['lebka','pánev','lopatka'],'🦴'],
    [5,5,'Která kost je v těle nejdelší?','stehenní kost',['žebro','klíční kost','vřetenní kost'],'🦴'],[5,5,'Kolik kostí má dospělý člověk?','asi 200',['asi 20','asi 1000','asi 50'],'🦴'],
    [4,5,'Co spojuje kosti, aby se mohly ohýbat?','klouby',['nehty','vlasy','zuby'],'🦴'],
    [5,5,'Do které soustavy patří srdce a cévy?','oběhová',['trávicí','dýchací','vylučovací'],'❤️'],[5,5,'Do které soustavy patří žaludek a střeva?','trávicí',['oběhová','dýchací','nervová'],'🍽️'],
    [5,5,'Do které soustavy patří plíce?','dýchací',['trávicí','oběhová','vylučovací'],'🫁'],[5,5,'Do které soustavy patří ledviny a močový měchýř?','vylučovací',['trávicí','dýchací','oběhová'],'🫘'],
    [5,5,'Co v krvi bojuje s bacily?','bílé krvinky',['červené krvinky','krevní destičky','žluč'],'🩸'],[5,5,'Co roznášejí červené krvinky po těle?','kyslík',['moč','žluč','tuk'],'🩸'],
    [5,5,'Co pomáhá zastavit krvácení, když se řízneš?','krevní destičky',['bílé krvinky','žluč','sliny'],'🩹'],
    [4,5,'Jakou teplotu má zdravý člověk?','asi 36–37 °C',['asi 30 °C','asi 40 °C','asi 20 °C'],'🌡️'],
    [5,5,'Kolikrát za minutu přibližně bije srdce dospělého v klidu?','asi 70krát',['asi 10krát','asi 300krát','asi 1000krát'],'❤️'],
    [4,5,'Co je největší orgán na povrchu těla?','kůže',['srdce','oko','ucho'],'✋'],
  ]},
  pr_vesmir: {label:'Vesmír a Země', grade:5, icon:'🪐', bank:[
    [4,5,'Která hvězda je nejblíž Zemi?','Slunce',['Polárka','Měsíc','Mars'],'☀️'],[4,5,'Kolik planet obíhá kolem Slunce?','8',['9','7','12'],'🪐'],
    [5,5,'Která planeta je nejblíž Slunci?','Merkur',['Venuše','Země','Mars'],'🪐'],[5,5,'Která planeta je největší?','Jupiter',['Saturn','Země','Neptun'],'🪐'],
    [5,5,'Která planeta má výrazné prstence?','Saturn',['Mars','Merkur','Venuše'],'🪐'],[5,5,'Které planetě se říká Rudá planeta?','Mars',['Jupiter','Venuše','Neptun'],'🔴'],
    [4,5,'Kolikátá planeta od Slunce je Země?','třetí',['první','pátá','osmá'],'🌍'],[4,5,'Co je Měsíc?','přirozená družice Země',['hvězda','planeta','kometa'],'🌙'],
    [4,5,'Za jak dlouho se Země otočí kolem své osy?','za 1 den',['za 1 rok','za 1 měsíc','za 1 hodinu'],'🌍'],[4,5,'Za jak dlouho oběhne Země kolem Slunce?','za 1 rok',['za 1 den','za 1 týden','za 10 let'],'☀️'],
    [4,5,'Proč se střídá den a noc?','Země se otáčí kolem své osy',['Slunce v noci zhasíná','Měsíc zakryje Slunce','Země oběhne kolem Slunce'],'🌗'],
    [5,5,'Proč se střídají roční období?','Země obíhá kolem Slunce a má nakloněnou osu',['Slunce se v zimě zmenšuje','Měsíc zakrývá Slunce','Země se v zimě točí rychleji'],'🍂'],
    [4,5,'Na které světové straně Slunce vychází?','na východě',['na západě','na severu','na jihu'],'🌅'],[4,5,'Na které světové straně Slunce zapadá?','na západě',['na východě','na severu','na jihu'],'🌇'],
    [5,5,'Kdo byl první člověk ve vesmíru?','Jurij Gagarin',['Neil Armstrong','Vladimír Remek','Isaac Newton'],'🚀'],[5,5,'Kdo jako první stanul na Měsíci?','Neil Armstrong',['Jurij Gagarin','Vladimír Remek','Galileo Galilei'],'👨‍🚀'],
    [5,5,'Kdo byl první Čech ve vesmíru?','Vladimír Remek',['Jurij Gagarin','Jan Palach','Emil Zátopek'],'🚀'],[5,5,'Jak se jmenuje naše galaxie?','Mléčná dráha',['Andromeda','Velký vůz','Sluneční soustava'],'🌌'],
    [5,5,'Podle které hvězdy se dá v noci najít sever?','podle Polárky',['podle Siria','podle Slunce','podle Měsíce'],'⭐'],[4,5,'Čím pozorujeme hvězdy?','dalekohledem',['mikroskopem','teploměrem','kompasem'],'🔭'],
    [5,5,'Jak se nazývá vzduchový obal Země?','atmosféra',['jádro','zemská kůra','oceán'],'🌍'],[4,5,'Co je uprostřed Sluneční soustavy?','Slunce',['Země','Měsíc','Jupiter'],'☀️'],
    [5,5,'Kolik povrchu Země zhruba pokrývá voda?','asi 70 %',['asi 10 %','asi 30 %','asi 95 %'],'🌊'],[4,5,'Na kterém kontinentu leží Česko?','v Evropě',['v Asii','v Africe','v Americe'],'🌍'],
  ]},
  pr_latky: {label:'Látky, voda a vzduch, magnet, elektřina, energie', grade:5, icon:'⚡', bank:[
    [4,5,'Ve kterých skupenstvích může být voda?','v pevném, kapalném a plynném',['jen v kapalném','v tvrdém a měkkém','ve studeném a teplém'],'💧'],
    [4,5,'Jak se jmenuje voda v pevném skupenství?','led',['pára','rosa','mlha'],'🧊'],[4,5,'Při jaké teplotě voda vře?','100 °C',['0 °C','50 °C','37 °C'],'♨️'],
    [4,5,'Jak se jmenuje změna ledu na vodu?','tání',['tuhnutí','vypařování','var'],'🧊'],[4,5,'Jak se jmenuje změna vody na led?','tuhnutí (mrznutí)',['tání','vypařování','kapání'],'❄️'],
    [4,5,'Jak se jmenuje změna vody na páru?','vypařování',['tání','tuhnutí','zamrzání'],'♨️'],
    [4,5,'Který plyn ze vzduchu potřebujeme k dýchání?','kyslík',['oxid uhličitý','helium','kouř'],'💨'],
    [5,5,'Kterého plynu vydechujeme víc, než ho vdechujeme?','oxidu uhličitého',['kyslíku','helia','vodíku'],'💨'],
    [4,5,'Čím se měří teplota?','teploměrem',['váhou','metrem','hodinami'],'🌡️'],[4,5,'V jakých jednotkách měříme hmotnost?','v kilogramech',['v metrech','v litrech','ve stupních'],'⚖️'],
    [4,5,'V jakých jednotkách měříme objem mléka?','v litrech',['v kilometrech','v gramech','v hodinách'],'🥛'],
    [5,5,'Co přitahuje magnet?','železný hřebík',['dřevěnou tužku','skleněnou kuličku','papír'],'🧲'],[5,5,'Jak se jmenují konce magnetu?','severní a jižní pól',['plus a mínus','horní a dolní','levý a pravý'],'🧲'],
    [5,5,'Které materiály dobře vedou elektrický proud?','kovy, třeba měď',['dřevo','plast','guma'],'⚡'],[5,5,'Proč jsou kabely obalené plastem?','plast nevede proud a chrání nás',['aby byly barevné','aby byly těžší','aby svítily'],'🔌'],
    [5,5,'Která energie je obnovitelná?','ze slunečního záření',['z uhlí','z ropy','ze zemního plynu'],'☀️'],[5,5,'Která surovina se těží v dolech a pálí v elektrárnách?','uhlí',['písek','žula','sůl'],'⛏️'],
    [5,5,'Který nerost je nejtvrdší a brousí se na šperky?','diamant',['sůl kamenná','sádrovec','tuha'],'💎'],[5,5,'Která hornina se používá na dlažební kostky?','žula',['křída','sůl','uhlí'],'🪨'],
    [5,5,'Co udělá většina látek, když je zahřejeme?','zvětší svůj objem',['zmenší se','zmizí','ztěžkne'],'🌡️'],
    [4,5,'Co patří do žlutého kontejneru?','plasty',['sklo','papír','bioodpad'],'♻️'],[4,5,'Co patří do modrého kontejneru?','papír',['plasty','sklo','baterie'],'♻️'],
    [4,5,'Co patří do zeleného kontejneru?','sklo',['papír','plasty','oblečení'],'♻️'],[5,5,'Proč padají věci na zem?','přitahuje je Země (gravitace)',['tlačí je vítr','jsou unavené','táhne je Měsíc'],'🍎'],
  ]},
  pr_dej5: {label:'Vlastivěda – novější dějiny (od Marie Terezie po dnešek)', grade:5, icon:'📜', bank:[
    [5,5,'Která panovnice zavedla povinnou školní docházku?','Marie Terezie',['Eliška Přemyslovna','kněžna Libuše','svatá Ludmila'],'🏫'],
    [5,5,'Který panovník zrušil nevolnictví?','Josef II.',['Karel IV.','Rudolf II.','Jiří z Poděbrad'],'⛓️'],
    [5,5,'Komu se říká „Otec národa“?','Františku Palackému',['Janu Husovi','Karlu IV.','Janu Žižkovi'],'📖'],
    [5,5,'Kdo napsal knihu Babička?','Božena Němcová',['Karel Čapek','Josef Lada','Jan Neruda'],'👵'],[5,5,'Kdo složil cyklus Má vlast?','Bedřich Smetana',['Antonín Dvořák','Leoš Janáček','Josef Suk'],'🎼'],
    [5,5,'Kdo složil symfonii Z Nového světa?','Antonín Dvořák',['Bedřich Smetana','Wolfgang A. Mozart','Leoš Janáček'],'🎻'],
    [5,5,'Jaký nápis je nad oponou Národního divadla?','Národ sobě',['Kde domov můj','Pravda vítězí','Praha všem'],'🎭'],
    [5,5,'Kdo v Brně zkoumal hrách a objevil zákony dědičnosti?','Johann Gregor Mendel',['Isaac Newton','Josef Ressel','Jan Amos Komenský'],'🫛'],
    [5,5,'Kdo vynalezl lodní šroub?','Josef Ressel',['Prokop Diviš','Gregor Mendel','Karel Čapek'],'🚢'],
    [5,5,'Kdy vzniklo Československo?','28. října 1918',['1. ledna 1993','17. listopadu 1989','15. března 1939'],'🇨🇿'],
    [5,5,'Kdo byl prvním prezidentem Československa?','Tomáš Garrigue Masaryk',['Václav Havel','Edvard Beneš','Karel IV.'],'🎩'],
    [5,5,'Ve kterých letech byla druhá světová válka?','1939–1945',['1914–1918','1618–1648','1989–1993'],'🕊️'],
    [5,5,'Kdy začala sametová revoluce?','17. listopadu 1989',['28. října 1918','21. srpna 1968','1. ledna 1993'],'🔔'],
    [5,5,'Kdo se stal prezidentem po sametové revoluci?','Václav Havel',['T. G. Masaryk','Edvard Beneš','Karel Čapek'],'🎩'],
    [5,5,'Kdy vznikla samostatná Česká republika?','1. ledna 1993',['28. října 1918','17. listopadu 1989','1. května 2004'],'🇨🇿'],
    [5,5,'Od kterého roku je Česko v Evropské unii?','od roku 2004',['od roku 1993','od roku 1918','od roku 1989'],'🇪🇺'],
    [5,5,'Kdo vymyslel slovo robot?','Josef Čapek',['T. G. Masaryk','Jan Neruda','Josef Lada'],'🤖'],
    [5,5,'Co se stalo 21. srpna 1968?','do Československa vtrhla vojska Varšavské smlouvy',['vzniklo Československo','začala sametová revoluce','vstoupili jsme do EU'],'🪖'],
  ]},
};
const PR_CAPITALS = [['Německo','Berlín','🇩🇪','Německa'],['Polsko','Varšava','🇵🇱','Polska'],['Slovensko','Bratislava','🇸🇰','Slovenska'],['Rakousko','Vídeň','🇦🇹','Rakouska'],['Maďarsko','Budapešť','🇭🇺','Maďarska'],
  ['Francie','Paříž','🇫🇷','Francie'],['Itálie','Řím','🇮🇹','Itálie'],['Španělsko','Madrid','🇪🇸','Španělska'],['Velká Británie','Londýn','🇬🇧','Velké Británie'],['Chorvatsko','Záhřeb','🇭🇷','Chorvatska'],['Řecko','Atény','🇬🇷','Řecka'],
  ['Nizozemsko','Amsterdam','🇳🇱','Nizozemska'],['Belgie','Brusel','🇧🇪','Belgie'],['Švýcarsko','Bern','🇨🇭','Švýcarska'],['Portugalsko','Lisabon','🇵🇹','Portugalska'],['Švédsko','Stockholm','🇸🇪','Švédska'],['Norsko','Oslo','🇳🇴','Norska'],
  ['Dánsko','Kodaň','🇩🇰','Dánska'],['Finsko','Helsinky','🇫🇮','Finska'],['Ukrajina','Kyjev','🇺🇦','Ukrajiny'],['Irsko','Dublin','🇮🇪','Irska'],['Slovinsko','Lublaň','🇸🇮','Slovinska']];
PR_TOPICS45.pr_evropa = {label:'Evropa – státy, hlavní města a EU', grade:5, icon:'🇪🇺', bank:[
  [5,5,'Která řeka protéká Vídní, Bratislavou i Budapeští?','Dunaj',['Vltava','Rýn','Labe'],'🌊'],[5,5,'Ve kterém městě sídlí většina úřadů Evropské unie?','v Bruselu',['v Praze','v Paříži','v Římě'],'🇪🇺'],
  [5,5,'Jakou měnou se platí na Slovensku?','eurem',['korunou','zlotým','forintem'],'💶'],[5,5,'Jakou měnou se platí v Česku?','českou korunou',['eurem','zlotým','dolarem'],'🪙'],
  [5,5,'Ve kterých horách leží Mont Blanc?','v Alpách',['v Krkonoších','v Tatrách','v Pyrenejích'],'🏔️'],[5,5,'Které moře omývá Chorvatsko?','Jaderské',['Baltské','Severní','Černé'],'🏖️'],
  [5,5,'Ve kterém státě je Eiffelova věž?','ve Francii',['v Itálii','ve Španělsku','v Německu'],'🗼'],[5,5,'Ve kterém státě je šikmá věž v Pise?','v Itálii',['ve Francii','v Řecku','v Rakousku'],'🇮🇹'],
]};
(function(){
  const reg=(k,t,extra)=>{
    const all=t.bank;
    CATS[k]={grade:t.grade, subj:'pr', label:t.label, gen(){
      if(extra && R()<extra.p) return extra.gen();
      const g=CUR_GRADE; let p=all.filter(q=>q[0]<=g && q[1]>=g); if(p.length<6) p=all.filter(q=>q[0]<=Math.max(g,t.grade)); if(!p.length) p=all;
      const q=pick(p); const opts=shuffle([q[3], ...q[4]]);
      return choice(q[2], q[2], opts.map(o=>txt(o)), opts.indexOf(q[3]), em(q[5]||t.icon,60), k+'|'+q[2]+'|'+q[3]); }};
  };
  for(const [k,t] of Object.entries(PR_TOPICS45)) reg(k,t, k==='pr_evropa' ? {p:.7, gen(){
    const c=pick(PR_CAPITALS), dir=R()<.6, others=pickN(PR_CAPITALS.filter(x=>x!==c),3), opts=shuffle([c,...others]);
    if(dir) return choice(`Jaké je hlavní město <b>${c[3]}</b>?`, `Jaké je hlavní město ${c[3]}?`, opts.map(o=>txt(o[1])), opts.indexOf(c), em(c[2],60), 'cap|'+c[0]);
    return choice(`Ve kterém státě je hlavní město <b>${c[1]}</b>?`, `Ve kterém státě je hlavní město ${c[1]}?`, opts.map(o=>txt(o[0])), opts.indexOf(c), em('🗺️',60), 'cap2|'+c[1]); }} : null);
  // mix „pr_quiz“ dostane nové otázky taky
  const seen=new Set(PR_BANK.map(r=>r[2]+'|'+r[3])); for(const t of Object.values(PR_TOPICS45)) for(const r of t.bank){ const kk=r[2]+'|'+r[3]; if(!seen.has(kk)){ seen.add(kk); PR_BANK.push(r); } }
})();

/* ---------- ČEŠTINA 4.–5. TŘÍDA ---------- */
// stavba slova – [slovo, předpona, kořen] (kořen null = neptat se)
const CJ_STAVBA = [['vyletět','vy','let'],['přiletět','při','let'],['odletět','od','let'],['přeskočit','pře','skoč'],['podepsat','pode','ps'],['nadepsat','nade','ps'],
  ['rozbít','roz','bi'],['obejít','obe',null],['dopsat','do','ps'],['nakreslit','na','kresl'],['předložit','před','lož'],['probudit','pro','bud'],['zahrádka','za','hrad'],
  ['pobřeží','po','břeh'],['vylézt','vy',null],['ubrat','u',null],['zaběhnout','za','běh'],['přeběhnout','pře','běh'],['rozkvést','roz','kvést'],['nadzemní','nad','zem'],
  ['odjet','od',null],['přivézt','při','vez'],['vynést','vy','nes'],['podmořský','pod','moř'],['předškolák','před','škol'],['zalévat','za','lév']];
const CJ_KOREN = [['lesník','les'],['rybář','ryb'],['vodník','vod'],['domeček','dom'],['školák','škol'],['sněhulák','sněh'],['knihovna','knih'],['zahradník','hrad'],
  ['kamenný','kamen'],['přeletět','let'],['letadlo','let'],['podepsat','ps'],['písař','pís'],['dřevěný','dřev'],['horský','hor'],['zimní','zim'],['pekař','pek'],['lékař','lék']];
const CJ_PREFIX_OPTS = ['vy','při','od','pře','pod','nad','roz','ob','do','na','před','pro','za','po','u','s','z'];
// předložka (zvlášť) × předpona (dohromady): [správně, špatně]
const CJ_PREDL = [['pod stolem','podstolem'],['podepsat','pod epsat'],['za domem','zadomem'],['zaběhnout','za běhnout'],['do školy','doškoly'],['dopsat','do psat'],
  ['na stole','nastole'],['nakreslit','na kreslit'],['od babičky','odbabičky'],['odnést','od nést'],['před domem','předdomem'],['předložit','před ložit'],
  ['nad lesem','nadlesem'],['nadepsat','nad epsat'],['po obědě','poobědě'],['pobavit','po bavit'],['přes řeku','přesřeku'],['u okna','uokna'],['ubrat','u brat'],
  ['bez cukru','bezcukru'],['k babičce','kbabičce'],['v lese','vlese'],['s maminkou','smaminkou']];
// vzory podstatných jmen
const CJ_VZORY = {m:['pán','hrad','muž','stroj','předseda','soudce'], f:['žena','růže','píseň','kost'], n:['město','moře','kuře','stavení']};
const CJ_VZOR_W = [
  ['kluk','pán'],['kocour','pán'],['dědeček','pán'],['syn','pán'],['vlk','pán'],['lev','pán'],['sněhulák','pán'],['had','pán'],
  ['učitel','muž'],['lékař','muž'],['kovář','muž'],['malíř','muž'],['chlapec','muž'],['vrabec','muž'],['otec','muž'],['zajíc','muž'],
  ['stůl','hrad'],['les','hrad'],['dům','hrad'],['strom','hrad'],['most','hrad'],['vlak','hrad'],['hrnek','hrad'],['obraz','hrad'],
  ['pokoj','stroj'],['klíč','stroj'],['míč','stroj'],['koš','stroj'],['nůž','stroj'],['talíř','stroj'],['počítač','stroj'],['kopec','stroj'],
  ['hrdina','předseda'],['starosta','předseda'],['turista','předseda'],['kolega','předseda'],['cyklista','předseda'],
  ['vůdce','soudce'],['správce','soudce'],['zástupce','soudce'],['průvodce','soudce'],['dárce','soudce'],
  ['škola','žena'],['kniha','žena'],['voda','žena'],['ryba','žena'],['hora','žena'],['sestra','žena'],['kočka','žena'],['louka','žena'],
  ['ulice','růže'],['židle','růže'],['chvíle','růže'],['sukně','růže'],['lžíce','růže'],['země','růže'],['košile','růže'],
  ['báseň','píseň'],['dlaň','píseň'],['postel','píseň'],['skříň','píseň'],['labuť','píseň'],['daň','píseň'],
  ['sůl','kost'],['noc','kost'],['věc','kost'],['řeč','kost'],['paměť','kost'],['radost','kost'],['myš','kost'],
  ['okno','město'],['auto','město'],['kolo','město'],['jablko','město'],['slovo','město'],['pero','město'],['léto','město'],['mýdlo','město'],
  ['pole','moře'],['hřiště','moře'],['slunce','moře'],['srdce','moře'],['letiště','moře'],['vejce','moře'],
  ['kotě','kuře'],['štěně','kuře'],['house','kuře'],['tele','kuře'],['hříbě','kuře'],['sele','kuře'],
  ['náměstí','stavení'],['nádraží','stavení'],['období','stavení'],['cvičení','stavení'],['zelí','stavení'],['pondělí','stavení']];
const vzorRod = v => Object.keys(CJ_VZORY).find(r=>CJ_VZORY[r].includes(v));
// shoda přísudku s podmětem – [věta s _, i/y/a]
const CJ_SHODA = [['Kluci hrál_ fotbal.','i'],['Psi štěkal_ na pošťáka.','i'],['Ptáci zpíval_ na stromě.','i'],['Chlapci běhal_ po hřišti.','i'],['Učitelé chválil_ žáky.','i'],
  ['Koně se pásl_ na louce.','i'],['Vlci vyl_ na měsíc.','i'],['Lidé čekal_ na autobus.','i'],['Hasiči hasil_ požár.','i'],
  ['Stromy kvetl_.','y'],['Vlaky jezdil_ včas.','y'],['Míče se kutálel_ z kopce.','y'],['Domy stál_ v řadě.','y'],['Hrady se tyčil_ nad krajinou.','y'],['Mraky plul_ po nebi.','y'],
  ['Holky zpíval_ písničku.','y'],['Kočky spal_ na peci.','y'],['Vlaštovky odletěl_ na jih.','y'],['Maminky vařil_ oběd.','y'],['Ryby plaval_ v rybníce.','y'],['Žáby kvákal_.','y'],
  ['Děti si hrál_ na zahradě.','y'],
  ['Kuřata pípal_.','a'],['Města rostl_.','a'],['Auta jezdil_ po dálnici.','a'],['Koťata si hrál_ s klubíčkem.','a'],['Jablka spadl_ ze stromu.','a'],['Kola se točil_.','a'],['Okna byl_ otevřená.','a']];
// slovesný způsob
const CJ_ZPUSOB = [['čte','oznamovací'],['psal','oznamovací'],['budeme zpívat','oznamovací'],['jdu','oznamovací'],['kreslila','oznamovací'],['běží','oznamovací'],
  ['čti!','rozkazovací'],['pojď!','rozkazovací'],['napiš!','rozkazovací'],['zpívejte!','rozkazovací'],['ukliď!','rozkazovací'],['počkejme!','rozkazovací'],
  ['četl by','podmiňovací'],['šel bych','podmiňovací'],['zpívali bychom','podmiňovací'],['napsala by','podmiňovací'],['hrál bys','podmiňovací'],['jeli bychom','podmiňovací']];
// spisovné × nespisovné
const CJ_SPIS = [['okno','vokno'],['mléko','mlíko'],['dobrý','dobrej'],['polévka','polívka'],['výlet','vejlet'],['malé auto','malý auto'],['týden','tejden'],['mýt','mejt'],
  ['pěkný den','pěknej den'],['velké okno','velký okno'],['brambory','bambory'],['sýr','sejr'],['brýle','brejle'],['s kluky','s klukama'],['šli bychom','šli by jsme'],['nevím','nevim']];
// podmět a přísudek – [věta, podmět, přísudek, [další slova]]
const CJ_ZAKLAD = [['Malý pes štěká na kočku.','pes','štěká',['malý','kočku']],['Na zahradě kvetou krásné růže.','růže','kvetou',['zahradě','krásné']],
  ['Starý dědeček čte zajímavou knihu.','dědeček','čte',['starý','knihu','zajímavou']],['Rychlý vlak projel tunelem.','vlak','projel',['rychlý','tunelem']],
  ['Malá Eva maluje barevný obrázek.','Eva','maluje',['malá','barevný','obrázek']],['Ráno svítilo jasné slunce.','slunce','svítilo',['ráno','jasné']],
  ['Žáci píšou těžký diktát.','žáci','píšou',['těžký','diktát']],['Po obloze letí bílý ptáček.','ptáček','letí',['obloze','bílý']],
  ['Maminka uvařila výbornou polévku.','maminka','uvařila',['výbornou','polévku']],['V lese roste vysoký smrk.','smrk','roste',['lese','vysoký']],
  ['Náš tatínek opravuje staré auto.','tatínek','opravuje',['náš','staré','auto']],['Večer přiletěla na krmítko sýkora.','sýkora','přiletěla',['večer','krmítko']]];
// 5. třída – druhy přídavných jmen
const CJ_PRIDJ = [['mladý','tvrdé'],['zelený','tvrdé'],['veselý','tvrdé'],['dřevěný','tvrdé'],['rychlý','tvrdé'],['školní','měkké'],['jarní','měkké'],['zimní','měkké'],
  ['letní','měkké'],['ranní','měkké'],['cizí','měkké'],['otcův','přivlastňovací'],['matčin','přivlastňovací'],['Petrův','přivlastňovací'],['babiččin','přivlastňovací'],['bratrův','přivlastňovací']];
const twoOpt = (a,b)=>shuffle([a,b]);
Object.assign(CATS, {
  cj_stavba: {grade:4, subj:'cj', label:'Stavba slova – předpona a kořen', gen(){
    if(R()<.55){ const w=pick(CJ_STAVBA), opts=shuffle([w[1], ...pickN(CJ_PREFIX_OPTS.filter(x=>x!==w[1] && !w[0].startsWith(x)),3)]);
      return choice(`Jaká je <b>předpona</b> ve slově <b>${w[0]}</b>?`, `Jaká je předpona ve slově ${w[0]}?`, opts.map(letterOpt), opts.indexOf(w[1]), '', 'pfx|'+w[0]); }
    const w=pick(CJ_KOREN), others=pickN(CJ_KOREN.filter(x=>x[1]!==w[1]).map(x=>x[1]),3), opts=shuffle([w[1],...new Set(others)]);
    return choice(`Jaký je <b>kořen</b> slova <b>${w[0]}</b>?`, `Jaký je kořen slova ${w[0]}?`, opts.map(letterOpt), opts.indexOf(w[1]), '', 'kor|'+w[0]); }},
  cj_predl: {grade:4, subj:'cj', label:'Předložka, nebo předpona (zvlášť × dohromady)', gen(){
    const w=pick(CJ_PREDL), opts=twoOpt(w[0],w[1]);
    return choice('Co je napsáno <b>správně</b>?', 'Co je napsáno správně?', opts.map(o=>txt(o)), opts.indexOf(w[0]), '', 'predl|'+w[0]); }},
  cj_vzor: {grade:4, subj:'cj', label:'Vzory podstatných jmen', gen(){
    const w=pick(CJ_VZOR_W), rod=vzorRod(w[1]), pool=CJ_VZORY[rod], opts=pool.length>4 ? shuffle([w[1], ...pickN(pool.filter(x=>x!==w[1]),3)]) : pool.slice();
    return choice(`Podle jakého <b>vzoru</b> se skloňuje <b>${w[0]}</b>?`, `Podle jakého vzoru se skloňuje slovo ${w[0]}?`, opts.map(o=>txt(o)), opts.indexOf(w[1]), '', 'vzor|'+w[0]); }},
  cj_shoda: {grade:4, subj:'cj', label:'Shoda přísudku s podmětem (-i, -y, -a)', gen(){
    const s=pick(CJ_SHODA), opts=['i','y','a'];
    return choice(gapQ(s[0]), s[0].replace('_','…'), opts.map(letterOpt), opts.indexOf(s[1]), '', 'shoda|'+s[0]); }},
  cj_zpusob: {grade:4, subj:'cj', label:'Slovesný způsob (oznamovací, rozkazovací, podmiňovací)', gen(){
    const s=pick(CJ_ZPUSOB), opts=['oznamovací','rozkazovací','podmiňovací'];
    return choice(`Urči slovesný způsob: <b>${s[0]}</b>`, `Urči slovesný způsob: ${s[0].replace('!','')}`, opts.map(o=>txt(o)), opts.indexOf(s[1]), '', 'zpus|'+s[0]); }},
  cj_spis: {grade:4, subj:'cj', label:'Spisovná a nespisovná slova', gen(){
    const w=pick(CJ_SPIS), opts=twoOpt(w[0],w[1]);
    return choice('Které je <b>spisovně</b>?', 'Které je spisovně?', opts.map(o=>txt(o)), opts.indexOf(w[0]), '', 'spis|'+w[0]); }},
  cj_zaklad: {grade:4, subj:'cj', label:'Podmět a přísudek (základní skladební dvojice)', gen(){
    const s=pick(CJ_ZAKLAD), pm=R()<.5, right=pm?s[1]:s[2], opts=shuffle([s[1], s[2], ...s[3]].slice(0,4));
    if(!opts.includes(right)) opts[0]=right;
    return choice(`Co je <b>${pm?'podmět':'přísudek'}</b> ve větě:<br><b>${s[0]}</b>`, `Co je ${pm?'podmět':'přísudek'} ve větě: ${s[0]}`, opts.map(o=>txt(o)), opts.indexOf(right), '', 'zakl|'+(pm?'p':'r')+'|'+s[0]); }},
  cj_pridj: {grade:5, subj:'cj', label:'Druhy přídavných jmen (tvrdá, měkká, přivlastňovací)', gen(){
    const w=pick(CJ_PRIDJ), opts=['tvrdé','měkké','přivlastňovací'];
    return choice(`Jaké je přídavné jméno <b>${w[0]}</b>?`, `Jaké je přídavné jméno ${w[0]}?`, opts.map(o=>txt(o)), opts.indexOf(w[1]), '', 'pridj|'+w[0]); }},
});

/* ---------- ANGLIČTINA 3.–5. TŘÍDA ---------- */
const EN_DAYS = [['Monday','pondělí'],['Tuesday','úterý'],['Wednesday','středa'],['Thursday','čtvrtek'],['Friday','pátek'],['Saturday','sobota'],['Sunday','neděle']];
const EN_MONTHS = [['January','leden'],['February','únor'],['March','březen'],['April','duben'],['May','květen'],['June','červen'],['July','červenec'],['August','srpen'],
  ['September','září'],['October','říjen'],['November','listopad'],['December','prosinec']];
const EN_N1 = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const EN_T = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function enNum(n){ if(n===100) return 'one hundred'; if(n<20) return EN_N1[n]; return EN_T[Math.floor(n/10)]+(n%10?'-'+EN_N1[n%10]:''); }
const EN_CLOCK = ['','🕐','🕑','🕒','🕓','🕔','🕕','🕖','🕗','🕘','🕙','🕚','🕛'], EN_CLOCK_H = ['','🕜','🕝','🕞','🕟','🕠','🕡','🕢','🕣','🕤','🕥','🕦','🕧'];
const EN_WEATHER = [["It's sunny.",'☀️'],["It's rainy.",'🌧️'],["It's snowy.",'🌨️'],["It's windy.",'🌬️'],["It's cloudy.",'☁️'],["It's stormy.",'⛈️'],["It's foggy.",'🌫️'],["It's hot.",'🥵'],["It's cold.",'🥶']];
const EN_PREP = [['The cat is under the table.','Kočka je pod stolem.'],['The cat is on the table.','Kočka je na stole.'],['The cat is in the box.','Kočka je v krabici.'],
  ['The cat is next to the box.','Kočka je vedle krabice.'],['The cat is behind the box.','Kočka je za krabicí.'],['The cat is in front of the box.','Kočka je před krabicí.'],
  ['The ball is under the bed.','Míč je pod postelí.'],['The ball is on the bed.','Míč je na posteli.'],['The book is in the bag.','Kniha je v tašce.'],['The book is next to the bag.','Kniha je vedle tašky.'],
  ['The dog is behind the tree.','Pes je za stromem.'],['The dog is in front of the house.','Pes je před domem.'],['The bird is between the trees.','Pták je mezi stromy.']];
// gramatika: [věta s ___, správně, [špatně], od ročníku]
const EN_GRAM = [['I ___ a pupil.','am',['is','are'],3],['She ___ my sister.','is',['am','are'],3],['They ___ my friends.','are',['is','am'],3],['We ___ happy.','are',['is','am'],3],
  ['My dog ___ big.','is',['are','am'],3],['You ___ tall.','are',['is','am'],3],['It ___ cold today.','is',['are','am'],3],
  ["I ___ got a bike.",'have',['has','is'],3],["She ___ got a cat.",'has',['have','are'],3],["We ___ got a new car.",'have',['has','is'],4],["He ___ got blue eyes.",'has',['have','am'],4],
  ['There ___ a cat in the garden.','is',['are','am'],4],['There ___ three books on the table.','are',['is','am'],4],['There ___ two dogs in the park.','are',['is','has'],4],['There ___ an apple in the bag.','is',['are','have'],4],
  ['I ___ swim.','can',['cans','am'],3],['She ___ ride a bike.','can',['cans','is'],4],
  ['He ___ football every day.','plays',['play','playing'],4],['I ___ milk every morning.','drink',['drinks','drinking'],4],['My mum ___ in a hospital.','works',['work','working'],5],
  ['Look! The baby is ___.','sleeping',['sleep','sleeps'],5],['We are ___ a film now.','watching',['watch','watches'],5],
  ['This is ___ apple.','an',['a','two'],3],['This is ___ banana.','a',['an','two'],3],['I have two ___.','cats',['cat','cates'],3],['There are three ___ in the box.','mice',['mouses','mouse'],5]];
const EN_QW = [['___ is your name?','What',['Where','Who']],['___ do you live?','Where',['What','When']],['___ is that girl? – She is my sister.','Who',['What','Where']],
  ['___ old are you?','How',['What','Who']],['___ many pencils have you got?','How',['What','Where']],['___ is your birthday? – In May.','When',['Who','Where']],
  ['___ colour is your bag?','What',['Who','How']],['___ is my book? – On the table.','Where',['Who','When']]];
Object.assign(CATS, {
  en_time: {grade:3, subj:'en', label:'Dny, měsíce a hodiny', gen(){
    const k=R(), g=CUR_GRADE;
    if(k<.35){ const d=pick(EN_DAYS), opts=shuffle([d, ...pickN(EN_DAYS.filter(x=>x!==d),3)]);
      return Object.assign(choice(`🎧 <b>${d[0]}</b> – co to je?`, d[0], opts.map(o=>txt(o[1])), opts.indexOf(d), em('📅',52), 'day|'+d[0]), {lang:'en-GB'}); }
    if(k<.65 || g<4){ const m=pick(EN_MONTHS), opts=shuffle([m, ...pickN(EN_MONTHS.filter(x=>x!==m),3)]);
      if(R()<.5) return Object.assign(choice(`🎧 <b>${m[0]}</b> – který je to měsíc?`, m[0], opts.map(o=>txt(o[1])), opts.indexOf(m), em('🗓️',52), 'mon|'+m[0]), {lang:'en-GB'});
      return Object.assign(choice(`Jak se anglicky řekne <b>${m[1]}</b>?`, m[1], opts.map(o=>txt(o[0])), opts.indexOf(m), em('🗓️',52), 'mon2|'+m[1]), {}); }
    const h=ri(1,12), half=R()<.5, right=half?`It's half past ${enNum(h)}.`:`It's ${enNum(h)} o'clock.`;
    const h2=h===12?1:h+1, wrong=shuffle([half?`It's ${enNum(h)} o'clock.`:`It's half past ${enNum(h)}.`, half?`It's half past ${enNum(h2)}.`:`It's ${enNum(h2)} o'clock.`, `It's ${enNum(h===1?12:h-1)} o'clock.`]).slice(0,2);
    const opts=shuffle([right,...wrong]);
    return Object.assign(choice(`What time is it? (${h}:${half?'30':'00'})`, 'What time is it?', opts.map(o=>txt(o)), opts.indexOf(right), em(half?EN_CLOCK_H[h]:EN_CLOCK[h],60), 'clk|'+h+half), {lang:'en-GB'}); }},
  en_num100: {grade:3, subj:'en', label:'Čísla do 100', gen(){
    const n=ri(13,99), r=Math.floor(n/10), u=n%10; const cand=new Set([n]);
    if(u && r>=2 && u!==r && u>=2) cand.add(u*10+r); for(const d of [10,-10,1,-1,2]) if(cand.size<4 && n+d>=13 && n+d<=99) cand.add(n+d);
    const opts=shuffle([...cand].slice(0,4));
    if(R()<.5) return Object.assign(choice('🎧 Poslouchej a najdi číslo', enNum(n), opts.map(o=>`<span class="num0">${o}</span>`), opts.indexOf(n), '', 'n100|'+n), {lang:'en-GB'});
    return Object.assign(choice(`Jak se anglicky napíše <b>${n}</b>?`, '', opts.map(o=>txt(enNum(o))), opts.indexOf(n), '', 'n100w|'+n), {}); }},
  en_weather: {grade:2, subj:'en', label:'Počasí (It\'s sunny…)', gen(){
    const w=pick(EN_WEATHER), opts=shuffle([w, ...pickN(EN_WEATHER.filter(x=>x!==w && !(/hot|sunny/.test(x[0])&&/hot|sunny/.test(w[0])) && !(/cold|snowy/.test(x[0])&&/cold|snowy/.test(w[0]))),3)]);
    return Object.assign(choice('🎧 Poslouchej a najdi počasí', w[0], opts.map(o=>em(o[1],52)), opts.indexOf(w), '', 'wea|'+w[0]), {lang:'en-GB'}); }},
  en_prep: {grade:3, subj:'en', label:'Kde to je? (in, on, under, next to, behind…)', gen(){
    const s=pick(EN_PREP), opts=shuffle([s, ...pickN(EN_PREP.filter(x=>x!==s && x[0].split(' ')[1]===s[0].split(' ')[1]),3)]);
    if(opts.length<3) opts.push(...pickN(EN_PREP.filter(x=>!opts.includes(x)),3-opts.length));
    return Object.assign(choice(`🎧 <b>${s[0]}</b> – co to znamená?`, s[0], opts.map(o=>txt(o[1])), opts.indexOf(s), '', 'prep|'+s[0]), {lang:'en-GB'}); }},
  en_gram: {grade:3, subj:'en', label:'Gramatika (am/is/are, have/has got, there is/are, can)', gen(){
    const pool=EN_GRAM.filter(x=>x[3]<=Math.max(3,CUR_GRADE)), s=pick(pool), opts=shuffle([s[1],...s[2]]);
    return Object.assign(choice(`Doplň: <b>${s[0].replace('___','<u>&nbsp;?&nbsp;</u>')}</b>`, s[0].replace('___',' … '), opts.map(o=>txt(o)), opts.indexOf(s[1]), '', 'gram|'+s[0]), {lang:'en-GB', sayOnly:true}); }},
  en_qw: {grade:4, subj:'en', label:'Otázky (What, Where, Who, How, When)', gen(){
    const s=pick(EN_QW), opts=shuffle([s[1],...s[2]]);
    return Object.assign(choice(`Doplň otázku: <b>${s[0].replace('___','<u>&nbsp;?&nbsp;</u>')}</b>`, s[0].replace('___',' … '), opts.map(o=>txt(o)), opts.indexOf(s[1]), '', 'qw|'+s[0]), {lang:'en-GB', sayOnly:true}); }},
});

/* ---------- výchozí témata pro ročníky ---------- */
SUBJ_DEFAULTS.pr[3] = SUBJ_DEFAULTS.pr[3].concat(['pr_spol']);
SUBJ_DEFAULTS.pr[4] = ['pr_spol','pr_zivoc','pr_rostl4','pr_cr','pr_dej4','pr_telo','pr_neziva'];
SUBJ_DEFAULTS.pr[5] = ['pr_telo5','pr_vesmir','pr_latky','pr_evropa','pr_dej5','pr_cr','pr_zivoc'];
SUBJ_DEFAULTS.cj[4] = ['cj_vyj','cj_stavba','cj_predl','cj_vzor','cj_shoda','cj_zpusob','cj_spis','cj_zaklad','cj_pos','cj_gen'];
SUBJ_DEFAULTS.cj[5] = ['cj_vyj','cj_vzor','cj_shoda','cj_pridj','cj_zpusob','cj_zaklad','cj_stavba','cj_pos'];
SUBJ_DEFAULTS.en[2] = SUBJ_DEFAULTS.en[2].concat(['en_weather']);
SUBJ_DEFAULTS.en[3] = SUBJ_DEFAULTS.en[3].concat(['en_time','en_num100','en_prep','en_gram','en_weather']);
SUBJ_DEFAULTS.en[4] = ['en_z','en_j','en_s','en_t','en_d','en_read','en_write','en_phrase','en_sent','en_time','en_num100','en_prep','en_gram','en_qw'];
SUBJ_DEFAULTS.en[5] = ['en_read','en_write','en_phrase','en_sent','en_time','en_num100','en_prep','en_gram','en_qw'];
// 1. pololetí 4. třídy: shoda a podmět s přísudkem se berou až od února
HALF1_SKIP[4] = (HALF1_SKIP[4]||[]).concat(['cj_shoda','cj_zaklad','cj_zpusob','pr_dej4']);
HALF1_SKIP[5] = (HALF1_SKIP[5]||[]).concat(['pr_dej5']);
const NEW_CATS_V5 = {3:['pr_spol','en_time','en_num100','en_prep','en_gram','en_weather'], 2:['en_weather'],
  4:['pr_spol','pr_zivoc','pr_rostl4','pr_cr','pr_dej4','cj_stavba','cj_predl','cj_vzor','cj_shoda','cj_zpusob','cj_spis','cj_zaklad','en_time','en_num100','en_prep','en_gram','en_qw'],
  5:['pr_telo5','pr_vesmir','pr_latky','pr_evropa','pr_dej5','pr_cr','cj_stavba','cj_vzor','cj_shoda','cj_pridj','cj_zpusob','cj_zaklad','en_time','en_num100','en_prep','en_gram','en_qw']};
