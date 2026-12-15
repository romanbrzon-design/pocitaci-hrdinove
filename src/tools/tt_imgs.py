# Schematické obrázky k otázkám z tepelné techniky (vlastní kresby, SVG 360×240)
import math
W,H=360,240
INK='#222'; RED='#c62828'; BLUE='#1565c0'; GRN='#2e7d32'; ORG='#ef6c00'; GRY='#9e9e9e'; LG='#eeeeee'
F='font-family="Arial, sans-serif"'

def svg(body,w=W,h=H):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#fff"/>{body}</svg>'
def sub(m,i,size=9):
    return f'{m}<tspan dy="4" font-size="{size}">{i}</tspan><tspan dy="-4"> </tspan>'
def t(x,y,s,size=12,c=INK,a='middle',b=False):
    return f'<text x="{x}" y="{y}" {F} font-size="{size}" fill="{c}" text-anchor="{a}"{" font-weight=\"bold\"" if b else ""}>{s}</text>'
def ln(x1,y1,x2,y2,c=INK,w=1.5,d=''):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def rc(x,y,w,h,f='none',c=INK,sw=1.5,extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" stroke="{c}" stroke-width="{sw}" {extra}/>'
def pl(pts,c=INK,w=2,f='none',d=''):
    return f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x,y in pts)}" fill="{f}" stroke="{c}" stroke-width="{w}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def pg(pts,f,c=INK,w=1.5):
    return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x,y in pts)}" fill="{f}" stroke="{c}" stroke-width="{w}"/>'
def arrow(x1,y1,x2,y2,c=INK,w=2,head=8):
    a=math.atan2(y2-y1,x2-x1); h1=(x2-head*math.cos(a-0.4),y2-head*math.sin(a-0.4)); h2=(x2-head*math.cos(a+0.4),y2-head*math.sin(a+0.4))
    return ln(x1,y1,x2,y2,c,w)+pg([(x2,y2),h1,h2],c,c,1)
def darrow(x1,y1,x2,y2,c=INK,w=1.5):
    return arrow((x1+x2)/2,(y1+y2)/2,x2,y2,c,w,7)+arrow((x1+x2)/2,(y1+y2)/2,x1,y1,c,w,7)
def hatch_ins(x,y,w,h):  # tepelná izolace – vlnovka
    s=rc(x,y,w,h,'#fff8e1'); n=int(h/10)
    pts=[]
    for i in range(n+1):
        yy=y+i*h/n; pts.append((x+(w*0.15 if i%2==0 else w*0.85),yy))
    return s+pl(pts,ORG,1.2)
def hatch_brick(x,y,w,h):
    s=rc(x,y,w,h,'#ffccbc'); k=0
    for i in range(int(-h),int(w),8): s+=ln(max(x,x+i),y+max(0,-i) if i<0 else y,min(x+w,x+i+h),min(y+h,y+(x+w-x-i))) if False else ''
    # jednoduché šikmé šrafy
    out=rc(x,y,w,h,'#ffccbc')
    step=9
    for d in range(-int(h),int(w),step):
        x1=x+max(d,0); y1=y+max(-d,0); L=min(w-max(d,0),h-max(-d,0))
        if L>0: out+=ln(x1,y1+L,x1+L,y1,'#bf360c',0.7)
    return out
def concrete(x,y,w,h):
    out=rc(x,y,w,h,'#e0e0e0')
    import random; r=random.Random(int(x*7+y*13+w))
    for _ in range(int(w*h/450)):
        cx=x+r.random()*w; cy=y+r.random()*h; out+=f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="1.2" fill="#757575"/>'
    return out

IM={}

# ---------- 1) neustálený stav: útlum / fázový posun ----------
def wave(mark):
    b=t(180,18,'Kolísání teplot během dne (perioda 24 h)',12,INK)
    x0,x1,ym=40,340,120
    b+=arrow(x0,215,x1+8,215)+arrow(x0,215,x0,30)+t(x1,232,'čas',11)+t(30,40,'θ',13)
    p1=[];p2=[]
    for i in range(0,301):
        x=x0+i; ph=2*math.pi*i/220
        p1.append((x,ym-70*math.sin(ph))); p2.append((x,ym-18*math.sin(ph-1.6)))
    b+=pl(p1,RED,2.2)+pl(p2,BLUE,2.2)
    b+=ln(x0,ym,x1,ym,GRY,1,'4,3')
    b+=t(300,48,'venkovní vzduch',11,RED,'end')+t(300,165,'vnitřní povrch',11,BLUE,'end')
    xm1=x0+55; xm2=x0+55+1.6*220/(2*math.pi)
    if mark=='psi':
        b+=ln(xm1,50,xm1,200,GRY,1,'3,3')+ln(xm2,102,xm2,200,GRY,1,'3,3')
        b+=darrow(xm1,195,xm2,195,INK,1.6)+t((xm1+xm2)/2,190,'?',15,INK,b=True)
    else:
        b+=darrow(28+xm1-28,ym,xm1,ym-70,INK,1.4)
        b+=darrow(xm2,ym,xm2,ym-18,INK,1.4)
        b+=t(xm1-12,ym-30,'A',13,RED,b=True)+t(xm1-12,ym-20,'e',9,RED)
        b+=t(xm2+14,ym-4,'A',13,BLUE,b=True)+t(xm2+22,ym+2,'si',9,BLUE)
        b+=t(170,212,'Poměr  '+sub('A','e',10)+'/ '+sub('A','si',10)+'= ?',13,INK,'start',True)
    return svg(b)
IM['utlum_psi']=wave('psi'); IM['utlum_nu']=wave('nu')

# ---------- 2) pokles dotykové teploty ----------
def podlahy():
    b=t(180,18,'Pokles teploty chodidla po došlápnutí na podlahu',12)
    x0,y0=50,40
    b+=arrow(x0,y0,x0,215)+arrow(x0,y0,335,y0)+t(330,32,'čas [min]',11,a='end')+t(46,36,'0',10,a='end')
    for i,m in enumerate([0,2,4,6,8,10]):
        x=x0+m*27; b+=ln(x,y0-3,x,y0+3)+t(x,y0-6,str(m),9)
    b+=f'<text x="22" y="130" {F} font-size="11" transform="rotate(-90 22 130)" text-anchor="middle">pokles teploty [K]</text>'
    A=[(x0,y0)]; B=[(x0,y0)]
    for i in range(1,271):
        tm=i/27
        a=-(6.5*(1-math.exp(-tm*4)))+ (2.8*(1-math.exp(-tm*0.5)))
        bb=-(6.8*(1-math.exp(-tm*3)))-0.45*tm
        A.append((x0+i,y0-a*16)); B.append((x0+i,y0-bb*16))
    b+=pl(A,GRN,2.4)+pl(B,BLUE,2.4)
    b+=t(330,y0+65,'A',16,GRN,'end',True)+t(330,205,'B',16,BLUE,'end',True)
    return svg(b)
IM['podlahy']=podlahy()

# ---------- 3) oblast kondenzace ----------
def kond(kind):
    b=t(180,18,'Průběh tlaků vodní páry v konstrukci',12)
    x0,x1,yb=50,320,210
    b+=arrow(x0,yb,x1+10,yb)+arrow(x0,yb,x0,30)+t(x1-2,230,sub('Z','p'),12,a='start')+t(40,42,'p',13)
    b+=ln(x0,40,x0,yb,INK,1)+ln(x1,40,x1,yb,INK,1)
    b+=t(x0+4,yb+14,'interiér',10,a='start')+t(x1-4,yb+14,'exteriér',10,a='end')
    # pv,sat křivka (konvexní, klesající)
    def sat(x):
        u=(x-x0)/(x1-x0)
        if kind=='none': return 60+ 105*u**1.6
        if kind=='plane': return 48+ 140*u**2.2
        return 40+ 150*u**2.6
    S=[(x,sat(x)) for x in range(x0,x1+1,2)]
    b+=pl(S,RED,2.2)+t(x0+40,S[20][1]-8 if kind!='none' else S[20][1]-8,'p',12,RED)+t(x0+48,S[20][1]-4,'v,sat',8,RED)
    pvi=(x0,82); pve=(x1,192)
    if kind=='none':
        b+=pl([pvi,pve],BLUE,2.2)
    elif kind=='plane':
        xa=x0+0.62*(x1-x0); ya=sat(xa)
        b+=pl([pvi,(xa,ya),pve],BLUE,2.2,d='6,4')+f'<circle cx="{xa:.1f}" cy="{ya:.1f}" r="4.5" fill="{INK}"/>'
        b+=pl([pvi,pve],BLUE,1,d='2,3')
    else:
        xa=x0+0.38*(x1-x0); xb=x0+0.78*(x1-x0); ya=sat(xa); yb2=sat(xb)
        b+=pg([(xa,40),(xb,40),(xb,yb),(xa,yb)],'#bbdefb','none',0)
        b+=pl(S,RED,2.2)
        b+=pl([pvi,(xa,ya)],BLUE,2.2,d='6,4')+pl([(xb,yb2),pve],BLUE,2.2,d='6,4')+pl([pvi,pve],BLUE,1,d='2,3')
        b+=f'<circle cx="{xa:.1f}" cy="{ya:.1f}" r="4" fill="{INK}"/><circle cx="{xb:.1f}" cy="{yb2:.1f}" r="4" fill="{INK}"/>'
    b+=t(x0+14,pvi[1]-6,'p',12,BLUE)+t(x0+22,pvi[1]-2,'vi',8,BLUE)+t(x1-18,pve[1]-8,'p',12,BLUE)+t(x1-10,pve[1]-4,'ve',8,BLUE)
    return svg(b)
IM['kond_none']=kond('none'); IM['kond_plane']=kond('plane'); IM['kond_area']=kond('area')

# ---------- 4) průběh teplot ve stěně ----------
def profil(izol):
    b=t(180,18,'Průběh teploty ve dvouvrstvé stěně (zima)',12)
    xs=[90,170,250] if izol=='out' else [90,170,250]
    # vrstvy: 1 = vnitřní (90–170), 2 = vnější (170–250)
    wid=[(90,80),(170,80)]
    for i,(x,w) in enumerate(wid):
        b+=rc(x,40,w,170,'#f5f5f5')+t(x+w/2,228,f'vrstva {i+1}',11,b=True)
    b+=t(55,120,'interiér',11)+t(305,120,'exteriér',11)+t(55,136,'+21 °C',10,RED)+t(305,136,'−15 °C',10,BLUE)
    if izol=='out': pts=[(30,58),(90,64),(170,74),(250,196),(330,200)]
    else: pts=[(30,58),(90,64),(170,186),(250,196),(330,200)]
    b+=pl(pts,RED,2.6)
    return svg(b)
IM['profil_out']=profil('out'); IM['profil_in']=profil('in')

# ---------- 5) směr tepelného toku a Rsi ----------
def rsi(dirn):
    b=t(180,18,'Vnitřní povrch konstrukce a směr tepelného toku',12)
    if dirn=='up':
        b+=concrete(60,60,240,34)+t(180,52,'exteriér',11)+t(180,150,'interiér (místnost pod střechou)',11)
        b+=arrow(180,200,180,104,RED,3,12)+t(196,180,'q',14,RED,'start',True)
    else:
        b+=concrete(60,140,240,34)+t(180,200,'nevytápěný prostor / exteriér',11)+t(180,70,'interiér (místnost nad stropem)',11)
        b+=arrow(180,84,180,134,RED,3,12)+t(196,112,'q',14,RED,'start',True)
    b+=t(262,232,sub('R','si',10)+'= ?',13,INK,'start',True)
    return svg(b)
IM['rsi_up']=rsi('up'); IM['rsi_down']=rsi('down')

# ---------- 6) vrstvy – větraná fasáda / zelená střecha ----------
def fasada():
    b=t(180,18,'Skladba obvodové stěny s větranou mezerou',12)
    x=60; y=36; h=170
    layers=[('1',12,'#fafafa','vnitřní omítka'),('2',70,'brick','zdivo'),('3',60,'ins','tepelná izolace'),('4',26,'air','větraná mezera'),('5',14,'#bcaaa4','obklad')]
    for n,w,f,_ in layers:
        if f=='brick': b+=hatch_brick(x,y,w,h)
        elif f=='ins': b+=hatch_ins(x,y,w,h)
        elif f=='air':
            b+=rc(x,y,w,h,'#e3f2fd')
            for yy in range(y+30,y+h,40): b+=arrow(x+w/2,yy+20,x+w/2,yy-6,BLUE,1.2,5)
        else: b+=rc(x,y,w,h,f)
        b+=t(x+w/2,y+h+16,n,13,b=True); x+=w
    b+=t(32,120,'int.',11)+t(x+22,120,'ext.',11)
    return svg(b)
IM['fasada']=fasada()
def strecha():
    b=t(180,16,'Skladba zelené (vegetační) střechy',12)
    rows=[('1','substrát s vegetací','#a1887f',30),('2','hydroizolace','#424242',8),('3','tepelná izolace','ins',46),('4','parozábrana','#90caf9',6),('5','železobetonová deska','conc',34)]
    y=30
    for n,name,f,h in rows:
        if f=='ins': b+=hatch_ins(60,y,170,h)
        elif f=='conc': b+=concrete(60,y,170,h)
        else: b+=rc(60,y,170,h,f)
        b+=t(42,y+h/2+5,n,13,b=True)+t(240,y+h/2+4,name,11,a='start'); y+=h+4
    b+=t(145,y+20,'interiér',11)+t(145,y-148-14 if False else 232,'',1)
    for xx in range(70,230,18): b+=ln(xx,30,xx-4,22,GRN,1.6)+ln(xx,30,xx+4,22,GRN,1.6)
    return svg(b)
IM['strecha']=strecha()

# ---------- 7) okno – lg, Af ----------
def okno(mark):
    b=t(180,16,'Pohled na okno zevnitř',12)
    x,y,w,h=100,30,160,200; fr=22
    b+=rc(x,y,w,h,'#d7ccc8' if mark!='af' else '#ef9a9a',INK,1.5)
    b+=rc(x+fr,y+fr,w-2*fr,h-2*fr,'#e1f5fe',INK,1.5)
    b+=ln(x+fr+10,y+fr+20,x+fr+40,y+fr+50,'#90caf9',2)+ln(x+fr+20,y+fr+60,x+fr+70,y+fr+110,'#90caf9',2)
    if mark=='lg': b+=rc(x+fr,y+fr,w-2*fr,h-2*fr,'none',RED,4)
    b+=t(300,130,'?',22,RED if mark else INK,b=True)
    return svg(b)
IM['okno_lg']=okno('lg'); IM['okno_af']=okno('af')

# ---------- 8) osazení okna ----------
def osazeni():
    b=t(180,16,'Svislý řez ostěním – tři polohy okna',12)
    for i,(lab,pos) in enumerate([('A','in'),('B','mid'),('C','ins')]):
        ox=20+i*115
        b+=hatch_brick(ox,40,60,160)+hatch_ins(ox+60,40,40,160)
        b+=t(ox+30,226,'zdivo',9)+t(ox+80,226,'izolace',9)
        fx={'in':ox+2,'mid':ox+22,'ins':ox+56}[pos]
        b+=rc(fx,95,16,50,'#fff',INK,1.5)+ln(fx+8,95,fx+8,145,'#4fc3f7',3)
        b+=t(ox+50,32,lab,15,b=True)
        b+=t(ox+8,212,'int.',8)+t(ox+92,212,'ext.',8)
    return svg(b)
IM['osazeni']=osazeni()

# ---------- 9) typy tepelných mostů ----------
def tm(kind):
    b=t(180,16,'Půdorysný / svislý řez – vyznač. místo',12)
    if kind=='mat':
        b=t(180,16,'Svislý řez zateplenou stěnou s konzolou balkonu',12)
        b+=hatch_brick(130,30,50,200)+hatch_ins(180,30,40,200)
        b+=rc(180,110,120,12,'#90a4ae',INK,1.5)+t(305,108,'ocelová konzola',10,a='end')
        b+=f'<circle cx="200" cy="116" r="24" fill="none" stroke="{RED}" stroke-width="3"/>'
        b+=t(100,120,'interiér',11)+t(260,60,'exteriér',11)
    elif kind=='geo':
        b=t(180,16,'Půdorys – roh dvou obvodových stěn',12)
        b+=pg([(80,60),(300,60),(300,100),(120,100),(120,220),(80,220)],'#ffccbc')
        b+=pg([(60,40),(300,40),(300,60),(80,60),(80,220),(60,220)],'#fff8e1',ORG)
        b+=f'<circle cx="120" cy="100" r="22" fill="none" stroke="{RED}" stroke-width="3"/>'
        b+=t(220,160,'interiér',12)+t(200,30,'exteriér',11)
    else:
        b=t(180,16,'Půdorys – ostění okna u zateplené stěny',12)
        b+=hatch_brick(40,120,120,60)+hatch_ins(40,180,120,40)
        b+=hatch_brick(220,120,120,60)+hatch_ins(220,180,120,40)
        b+=hatch_ins(160,180,10,40)
        b+=rc(170,140,50,18,'#fff')+ln(195,140,195,158,'#4fc3f7',3)
        b+=f'<circle cx="166" cy="190" r="22" fill="none" stroke="{RED}" stroke-width="3"/>'
        b+=t(190,100,'interiér',11)+t(60,236,'exteriér',11,a='start')+t(345,236,'ostění: jen 10 mm izolace',10,a='end')
    return svg(b)
IM['tm_mat']=tm('mat'); IM['tm_geo']=tm('geo'); IM['tm_tl']=tm('tl')

# ---------- 10) kout ----------
def kout():
    b=t(180,16,'Půdorys rohu dvou obvodových stěn (zima)',12)
    b+=pg([(60,50),(320,50),(320,100),(110,100),(110,225),(60,225)],'#ffccbc')
    b+=t(230,170,'interiér +21 °C',12)+t(200,40,'exteriér −15 °C',11)
    for lab,(x,y) in [('A',(117,108)),('B',(230,108)),('C',(54,44))]:
        b+=f'<circle cx="{x}" cy="{y}" r="5" fill="{RED}"/>'+t(x+14,y+16 if lab!='C' else y-4,lab,14,RED,b=True)
    return svg(b)
IM['kout']=kout()

# ---------- 11) dráha slunce ----------
def slunce():
    b=t(180,16,'Dráha slunce na obloze (pohled k jihu)',12)
    b+=ln(20,200,340,200,INK,2)+t(30,218,'V',12,b=True)+t(180,218,'J',12,b=True)+t(330,218,'Z',12,b=True)
    for lab,(r,yy,c) in [('1',(150,40,ORG)),('2',(115,95,GRN)),('3',(75,145,BLUE))]:
        pts=[]
        for i in range(0,181):
            a=math.pi*i/180; pts.append((180-r*math.cos(a), 200-(200-yy-0)*math.sin(a)* (1)))
        b+=pl(pts,c,2.4,d='')+t(180,yy-6,lab,14,c,b=True)
    b+=pg([(160,200),(160,178),(180,166),(200,178),(200,200)],'#fff',INK,1.5)
    return svg(b)
IM['slunce']=slunce()

# ---------- 12) A/V tvary ----------
def av():
    b=t(180,16,'Tři domy se stejným vytápěným objemem',12)
    def box(x,y,w,h,d,lab):
        s=pg([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],'#e3f2fd')+pg([(x,y),(x+d,y-d*0.6),(x+w+d,y-d*0.6),(x+w,y)],'#bbdefb')+pg([(x+w,y),(x+w+d,y-d*0.6),(x+w+d,y+h-d*0.6),(x+w,y+h)],'#90caf9')
        return s
    b+=box(25,110,70,70,35,'A')+t(70,215,'A',16,b=True)
    b+=box(130,150,110,30,25,'B')+t(195,215,'B',16,b=True)
    b+=box(265,120,30,60,20,'')+box(295,160,40,20,20,'')+t(305,215,'C',16,b=True)
    return svg(b)
IM['av']=av()

# ---------- 13) dispozice ----------
def dispozice():
    b=t(180,16,'Půdorys přízemí rodinného domu',12)
    b+=rc(70,40,220,180,'#fff',INK,3)
    b+=ln(70,120,290,120,INK,2)+ln(180,40,180,120,INK,2)+ln(150,120,150,220,INK,2)
    b+=t(125,85,'X',20,RED,b=True)+t(235,85,'Y',20,BLUE,b=True)+t(110,175,'Z',20,GRN,b=True)+t(220,175,'W',20,ORG,b=True)
    b+=arrow(330,120,330,60,INK,2.5)+t(330,52,'S',14,b=True)
    return svg(b)
IM['dispozice']=dispozice()

# ---------- 14) infiltrace ----------
def infiltrace():
    b=t(180,16,'Řez vícepodlažní budovou v zimě',12)
    b+=rc(110,30,140,190,'#fff8e1',INK,2.5)
    for yy in (68,106,144,182): b+=ln(110,yy,250,yy,INK,1)
    b+=ln(80,125,256,125,GRY,1,'5,4')+t(258,120,'neutrální rovina',9,GRY,'start')
    b+=t(180,50,'A',16,RED,b=True)+t(180,205,'B',16,BLUE,b=True)
    b+=t(80,230,'?',1)
    return svg(b)
IM['infiltrace']=infiltrace()

# ---------- 15) přesah XPS ----------
def xps():
    b=t(180,16,'Svislý řez – základová deska na XPS',12)
    b+=rc(0,150,360,90,'#d7ccc8','none',0)+t(330,232,'zemina',10,a='end')
    b+=hatch_brick(120,40,40,90)+hatch_ins(160,40,30,110)
    b+=concrete(80,130,220,28)
    b+=hatch_ins(80,158,280,30)+hatch_ins(300,130,20,28) if False else ''
    b+=hatch_ins(60,158,250,30)
    b+=f'<rect x="190" y="156" width="120" height="34" fill="none" stroke="{RED}" stroke-width="3"/>'
    b+=t(250,210,'?',18,RED,b=True)+t(80,60,'interiér',11)+t(270,80,'exteriér',11)
    return svg(b)
IM['xps']=xps()

# ---------- 16) pata zdiva ----------
def pata():
    b=t(180,16,'Svislý řez – napojení stěny na základ',12)
    b+=rc(0,170,360,70,'#d7ccc8','none',0)
    b+=concrete(130,150,110,90)
    b+=rc(150,132,60,18,'#ffee58',INK,1.5)
    b+=hatch_brick(150,30,60,102)+hatch_ins(210,30,30,150)
    b+=rc(100,132,50,10,'#cfd8dc')+t(70,128,'podlaha',10)
    b+=f'<circle cx="180" cy="141" r="26" fill="none" stroke="{RED}" stroke-width="3"/>'
    b+=t(280,100,'exteriér',11)+t(80,80,'interiér',11)
    return svg(b)
IM['pata']=pata()

# ---------- 17) trojsklo pozice ----------
def trojsklo():
    b=t(180,16,'Řez izolačním trojsklem – čísla povrchů skel',12)
    xs=[90,170,250]
    for x in xs: b+=rc(x,40,12,160,'#b3e5fc',INK,1.5)
    b+=rc(102,40,68,160,'#f1f8e9','none',0)+rc(182,40,68,160,'#f1f8e9','none',0)
    b+=t(136,125,'Ar/Kr',10,GRY)+t(216,125,'Ar/Kr',10,GRY)
    n=1
    for x in xs:
        b+=t(x-8,215,str(n),13,b=True)+t(x+20,215,str(n+1),13,b=True); n+=2
    b+=t(40,120,'exteriér',11)+t(318,120,'interiér',11)
    return svg(b)
IM['trojsklo']=trojsklo()

# ---------- 18) orosení zvenku ----------
def orosene():
    b=t(180,16,'Ráno po jasné noci – nové okno s trojsklem',12)
    b+=rc(90,30,180,190,'#d7ccc8')+rc(108,48,144,154,'#e1f5fe')
    import random; r=random.Random(3)
    for _ in range(90):
        x=110+r.random()*140; y=50+r.random()*150; b+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{1+r.random()*2:.1f}" fill="#90a4ae"/>'
    b+=t(180,236,'kapky jsou na VNĚJŠÍ straně skla',11,RED,b=True)
    b+=f'<circle cx="320" cy="50" r="16" fill="#fff59d" stroke="{INK}"/><circle cx="328" cy="44" r="14" fill="#fff"/>'
    return svg(b)
IM['orosene']=orosene()

# ---------- 19) balloon / platform ----------
def frame():
    b=t(180,16,'Dvě sloupkové dřevostavby (dvě podlaží)',12)
    # A: platform – sloupky po podlažích
    ox=30
    b+=rc(ox,200,120,8,'#a1887f')+rc(ox,115,120,8,'#a1887f')+rc(ox,30,120,8,'#a1887f')
    for x in range(ox,ox+121,30): b+=rc(x-3,123,6,77,'#d7a86e')+rc(x-3,38,6,77,'#d7a86e')
    b+=t(ox+60,228,'A',16,b=True)
    ox=210
    for x in range(ox,ox+121,30): b+=rc(x-3,30,6,178,'#d7a86e')
    b+=rc(ox+3,112,114,8,'#a1887f')+rc(ox,200,120,8,'#a1887f')+rc(ox,30,120,8,'#a1887f')
    b+=t(ox+60,228,'B',16,b=True)
    return svg(b)
IM['frame']=frame()

# ---------- 20) crawlspace ----------
def crawl():
    b=t(180,16,'Řez dřevostavbou založenou nad terénem',12)
    b+=rc(0,190,360,50,'#d7ccc8','none',0)
    b+=pg([(80,60),(180,20),(280,60)],'#bcaaa4')+rc(90,60,180,100,'#fff8e1',INK,2)
    b+=rc(90,160,180,10,'#a1887f')
    for x in (100,175,250): b+=concrete(x,170,14,30)
    b+=rc(90,170,180,20,'none',RED,3)+t(180,186,'?',15,RED,b=True)
    for x in (70,290): b+=arrow(x-20 if x<100 else x+20,182,x,182,BLUE,1.6,6)
    return svg(b)
IM['crawl']=crawl()

# ---------- 21) blower door ----------
def blower():
    b=t(180,16,'Zařízení osazené do vstupních dveří',12)
    b+=rc(110,30,140,200,'#ffffff',INK,3)+rc(118,38,124,184,'#ef5350',INK,1.5)
    b+=f'<circle cx="180" cy="150" r="40" fill="#424242"/><circle cx="180" cy="150" r="8" fill="#bdbdbd"/>'
    for a in range(0,360,60):
        r=math.radians(a); b+=ln(180,150,180+34*math.cos(r),150+34*math.sin(r),'#9e9e9e',5)
    b+=rc(150,60,60,30,'#eeeeee',INK,1)+t(180,80,'50 Pa',12,b=True)
    return svg(b)
IM['blower']=blower()

# ---------- 22) systémová hranice ----------
def hranice():
    b=t(180,16,'Řez RD – červeně vyznačená systémová hranice',12)
    b+=rc(0,140,360,100,'#d7ccc8','none',0)
    b+=rc(80,140,200,70,'#eeeeee',INK,2)+t(180,185,'suterén',11)
    b+=rc(80,60,200,80,'#fff8e1',INK,2)+t(180,105,'obytné podlaží',11)
    b+=pg([(70,60),(180,22),(290,60)],'#d7ccc8')
    b+=pl([(78,140),(78,58),(282,58),(282,140),(78,140)],RED,3.5)
    return svg(b)
IM['hranice']=hranice()

if __name__=='__main__':
    import cairosvg,os
    os.makedirs('/home/claude/work/img',exist_ok=True)
    for k,v in IM.items():
        open(f'/home/claude/work/img/{k}.svg','w').write(v)
        cairosvg.svg2png(bytestring=v.encode(),write_to=f'/home/claude/work/img/{k}.png',output_width=360)
    print(len(IM))
