# Vyrobí výbavu zvířátek na míru: pf_<zvíře>_<věc>.webp (průhledné vrstvy ve velikosti obrázku zvířátka)
import cv2, numpy as np, sys, os
from PIL import Image
from data import D
B=os.path.dirname(os.path.abspath(__file__)); A=B+'/../../../assets/'; OUT=A; K=3; Q=1.5
def load(n): return np.array(Image.open((B+'/src/' if n[:3]=='psh' else A)+n+'.webp').convert('RGBA')).astype(np.float32)
SRC={}
def src(n):
    if n not in SRC: SRC[n]=load(n)
    return SRC[n]
def smooth(p,n=10,closed=False):
    p=np.array(p,float); m=len(p); o=[]
    for i in range(m if closed else m-1):
        if closed: a,b,c,d=p[(i-1)%m],p[i],p[(i+1)%m],p[(i+2)%m]
        else: a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,m-1)]
        for t in np.arange(n)/n: o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    if not closed: o.append(p[-1])
    return np.array(o)
class Pet:
    def __init__(s,k,pad=0):
        s.k=k; s.d=D[k]; im=load('pet_'+k); s.h,s.w=im.shape[:2]
        if pad:
            n=round(s.w*pad); im=np.pad(im,((0,0),(n,n),(0,0))); w0=s.w; f=w0/(w0+2*n); X=lambda x:(x+100*n/w0)*f; d=dict(s.d); s.w+=2*n
            for q in ('chin','torso','bottom','right'): d[q]=[(X(x),y) for x,y in d[q]]
            for q in ('ex','holes','lines'): d[q]=[[(X(x),y) for x,y in r] for r in d[q]]
            for q in ('front','hind'): d[q]=[(X(c),b*f,y) for c,b,y in d[q]]
            d['neck']=(X(d['neck'][0]),X(d['neck'][1]),d['neck'][2]); s.d=d
        s.H,s.W=s.h*K,s.w*K
        b=cv2.resize(im,(s.W,s.H),interpolation=cv2.INTER_CUBIC).clip(0,255); s.rgb=b[...,:3]; s.a=(b[...,3]/255).clip(0,1)
        s.lum=s.rgb@np.array([.3,.59,.11]); s.head=s.fill(smooth(s.d['chin']).tolist()+[(103,-3),(-3,-3)])
        e=np.zeros((s.H,s.W),np.float32)
        for q in s.d['ex']: e=np.maximum(e,s.fill(q))
        s.ex=e; c=np.array(s.d['chin']); s.xc=c[c[:,1].argmax()][0] if s.k[:4]!='pony' else 41.3
        cc=smooth(s.d['chin']); j=np.abs(cc[:,0]-s.xc)+100*(cc[:,1]<s.d['neck'][2]-8); s.yc=cc[j.argmin()][1]
        n0=s.d['neck']; sag=max(s.yc-n0[2],.105*(n0[1]-n0[0])/100*s.w/s.h*100); s.d=dict(s.d,neck=(n0[0],n0[1],s.yc-sag))
        s.Y,s.X=np.mgrid[0:s.H,0:s.W].astype(np.float32); s.Xp=s.X/s.W*100; s.Yp=s.Y/s.H*100
        s.nk=np.clip(np.minimum(s.Xp-n0[0]+3.5,n0[1]+3.5-s.Xp)*2,0,1)
    def px(s,p): return np.array([[x/100*s.W,y/100*s.H] for x,y in p],np.float32)
    def fill(s,p):
        m=np.zeros((s.H,s.W),np.uint8); cv2.fillPoly(m,[np.round(s.px(p)*8).astype(np.int32)],255,cv2.LINE_AA,3); return m.astype(np.float32)/255
    def line(s,p,t):
        m=np.zeros((s.H,s.W),np.uint8); cv2.polylines(m,[np.round(s.px(p)*8).astype(np.int32)],False,255,max(1,round(t)),cv2.LINE_AA,3); return m.astype(np.float32)/255
    def dist(s,p):
        m=np.ones((s.H,s.W),np.uint8)*255; cv2.polylines(m,[np.round(s.px(p)).astype(np.int32)],False,0,1); return cv2.distanceTransform(m,cv2.DIST_L2,5)
    def new(s): return np.zeros((s.H,s.W,3),np.float32),np.zeros((s.H,s.W),np.float32)
    def arc(s,dy=0,ext=0):  # křivka krku pod bradou: y(x) v % výšky
        xl,xr,yl=s.d['neck']; x=np.linspace(xl-ext,xr+ext,60); hl,hr=s.xc-xl,xr-s.xc
        t=np.where(x<s.xc,(s.xc-x)/hl,(x-s.xc)/hr); return x,s.yc-(s.yc-yl)*t**2+dy
    def save(s,name,rgb,a,pad=0):
        W2=round((s.w*(1+2*pad))*Q); H2=round(s.h*Q); pm=np.dstack([rgb*a[...,None],a*255]); r=cv2.resize(pm,(W2,H2),interpolation=cv2.INTER_AREA)
        al=r[...,3:]/255; c=np.where(al>.003,r[...,:3]/np.maximum(al,.003),0); o=np.dstack([c,r[...,3]]).clip(0,255).round().astype(np.uint8)
        Image.fromarray(o,'RGBA').save(OUT+f'pf_{s.k}_{name}.webp',quality=86,alpha_quality=92,method=6)
def over(rgb,a,c,m):  # c přes rgb
    m3=m[...,None]; na=m+a*(1-m); out=np.where(na[...,None]>1e-4,(c*m3+rgb*(a*(1-m))[...,None])/np.maximum(na,1e-4)[...,None],0); return out,na
def samp(im,u,v): return cv2.remap(im,u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
def tri(x,p): x=np.mod(x,2*p); return np.where(x>p,2*p-x,x)

def collar(s,i):
    im=src(f'pa_collar{i}'); al=im[...,3]; h,w=al.shape
    n,lab,st,ce=cv2.connectedComponentsWithStats((al<100).astype(np.uint8),connectivity=4)
    b=[j for j in range(1,n) if st[j][0]>0 and st[j][1]>0 and st[j][0]+st[j][2]<w and st[j][1]+st[j][3]<h and st[j][4]>300]; j=max(b,key=lambda q:st[q][4])
    x0,x1=st[j][0],st[j][0]+st[j][2]; top=np.array([np.where(lab[:,x]==j)[0].max()+1 if x0<=x<x1 else -1 for x in range(w)],np.float32); xm=(x0+x1)/2
    r=(np.arange(w)>=x0)&(np.arange(w)<x1); top=np.interp(np.arange(w),np.arange(w)[r],np.convolve(np.pad(top[r],4,mode='edge'),np.ones(9)/9,'valid'))
    # tloušťka pásku vedle přezky
    cols=[int(xm+q) for q in (-52,-48,48,52)]; th=np.median([ (al[int(top[c]):,c]>128).sum() for c in cols])
    xl,xr,yl=s.d['neck']; nw=(xr-xl)/100*s.W; T=np.clip(.17*nw,.052*s.H,.07*s.H); sc=T/th
    dx=(s.Xp-s.xc)/100*s.W/sc; ad=np.abs(dx); inn=43; u=np.where(ad<=inn,ad,inn+tri(ad-inn,17)); u=xm+np.sign(dx)*u
    ax,ay=s.arc(-.6,6); yt=np.interp(s.Xp[0],ax,ay)/100*s.H; v=(s.Y-yt[None,:])/sc
    t2=np.interp(u.ravel(),np.arange(w),top).reshape(u.shape); pm=im.copy(); pm[...,:3]*=pm[...,3:]/255; o=samp(pm,u,v+t2); a=(o[...,3]/255)*(v>=0)
    c=np.where(a[...,None]>.01,o[...,:3]/np.maximum(a,.01)[...,None],0)
    half=np.where(dx<0,s.xc-xl,xr-s.xc)/100*s.W/sc; c*=(1-.38*np.clip(ad/half,0,1.1)**3)[...,None]
    sh=np.clip(1-v/(th*.45),0,1)*.28; c*=(1-sh)[...,None]
    pend=(ad<inn)&(v>th*.9); clip=np.where(pend,1,s.a)*(1-s.head); a=a*clip*s.nk
    return c,a

def torso(s):
    d=s.d; p=smooth(d['torso'],6).tolist()+smooth(d['bottom'],6).tolist()[1:]+smooth(d['right'],6).tolist()[1:]
    m=s.fill(p); 
    for h in d['holes']: m*=1-s.fill(smooth(h,6,True))
    return m*(1-s.head)*(1-s.ex)*np.where(s.a>.5,1,s.a), p
RIB={2:((100,172,84),(46,98,44)),4:((58,150,168),(24,84,104))}
def sweater(s,i):
    im=src(f'pa_outfit{i}'); m,p=torso(s); pa=np.array(p); x0,x1=pa[:,0].min(),pa[:,0].max(); y0,y1=s.yc-1,pa[:,1].max()
    bx={2:(47,153,34,147),4:(47,156,36,160)}[i]; xc=s.xc if s.k[:4]!='pony' else 41.3; hw=max(xc-x0,x1-xc)
    u=(bx[0]+bx[1])/2+(s.Xp-xc)/hw*(bx[1]-bx[0])/2*1.0; v=bx[2]+(s.Yp-y0)/(y1-y0)*(bx[3]-bx[2])
    u=bx[0]+tri(u-bx[0],bx[1]-bx[0]); v=np.clip(v,bx[2],bx[3]); c=samp(im[...,:3],u,v)
    rib,dark=[np.array(q,np.float32) for q in RIB[i]]
    def ribs(mask,per): 
        st=.5+.5*np.cos(s.X/K*2*np.pi/per); return rib[None,None]*(.78+.30*st[...,None])
    t=.040*s.H; db=s.dist(smooth(s.d['bottom'],6)); dn=s.dist(np.column_stack(s.arc(0,8)))
    band=np.clip(t-db+1,0,1); c=c*(1-band[...,None])+ribs(band,5)*band[...,None]
    nb=np.clip(t*1.05-dn+1,0,1); c=c*(1-nb[...,None])+ribs(nb,5)*nb[...,None]
    ln=np.maximum(np.clip(1.6-np.abs(db-t),0,1),np.clip(1.6-np.abs(dn-t*1.05),0,1))
    for h in s.d['holes']:
        hh=np.array(h); cx=hh[:,0].mean(); side=(s.Xp<cx-1) if cx<50 else (s.Xp>cx+1)
        if s.k[:5]=='panda': side=(s.Yp<hh[:,1].mean()+3)
        dh=s.dist(smooth(h,6,True).tolist()+[h[0]]); tt=t*.8; cb=np.clip(tt-dh+1,0,1)*side; c=c*(1-cb[...,None])+ribs(cb,5)*cb[...,None]; ln=np.maximum(ln,np.clip(1.6-np.abs(dh-tt),0,1)*side)
    # stínování: zaoblení k okrajům, stín pod hlavou, obrysy nohou a paží z obrázku
    full=(m>.5).astype(np.uint8); full=np.pad(full,1); de=cv2.distanceTransform(full,cv2.DIST_L2,5)[1:-1,1:-1]; R=.075*s.W
    c*=(.74+.26*np.clip(de/R,0,1)**.7)[...,None]; dc=np.clip(1-dn/(.06*s.H),0,1); c*=(1-.25*dc)[...,None]
    if s.k[:5]!='panda':
        lo=cv2.GaussianBlur(s.lum,(0,0),K*.5); th=88; o=np.clip((th-lo)/38,0,1)*(s.a>.6); o*=np.clip(3-0*lo,0,1)
        bl=cv2.GaussianBlur(s.lum,(0,0),K*9); o*=np.clip((bl-lo-8)/22,0,1); ln=np.maximum(ln,o*.92)
    for q in s.d['lines']: ln=np.maximum(ln,s.line(smooth(q),1.7*K))
    ol=s.line(p,1.9*K); 
    for h in s.d['holes']: ol=np.maximum(ol,s.line(smooth(h,6,True).tolist()+[h[0]],1.6*K))
    ln=np.maximum(ln,ol); e=np.clip(1.9*K-de,0,K)/K; ln=np.maximum(ln,np.where(m>.02,e,0)*(s.head<.5))
    c=c*(1-ln[...,None])+dark[None,None]*ln[...,None]
    return c,m

def paw(cx,cy,r,rot=0):
    def ell(x,y,a,b,t): 
        q=np.linspace(0,2*np.pi,20); X=x+a*np.cos(q)*np.cos(t)-b*np.sin(q)*np.sin(t); Y=y+a*np.cos(q)*np.sin(t)+b*np.sin(q)*np.cos(t); return np.column_stack([X,Y])
    o=[ell(0,.25,.52,.42,0)]+[ell(np.sin(t)*.82,-np.cos(t)*.72+.12,.2,.27,t) for t in (-1.0,-.36,.36,1.0)]
    R=np.array([[np.cos(rot),-np.sin(rot)],[np.sin(rot),np.cos(rot)]]); return [q@R.T*r+np.array([cx,cy]) for q in o]
def scarf(s):
    xl,xr,yl=s.d['neck']; nw=(xr-xl)/100*s.W; h=np.clip(.60*nw,.17*s.H,.245*s.H)/s.H*100; tip=(s.xc,s.yc+h); hl,hr=s.xc-xl,xr-s.xc
    bg=np.clip(.60-(xr-xl)/100,0,.34)/.34*.32
    L=[(xl-1,yl-1),(xl+hl*(.10-bg),yl+h*.22),(xl+hl*(.42-bg),s.yc+h*.40),(xl+hl*.80,s.yc+h*.86),tip]; Rr=[tip,(xr-hr*.80,s.yc+h*.86),(xr-hr*(.42-bg),s.yc+h*.40),(xr-hr*(.10-bg),yl+h*.22),(xr+1,yl-1)]
    sm=smooth(L,8).tolist()+smooth(Rr,8).tolist()[1:]; ax,ay=s.arc(-2.5,1); m=s.fill(sm+[(x,y) for x,y in zip(ax[::-1],ay[::-1])]); m=m*(1-s.head); edge=s.dist(sm)
    base=np.array((66,132,222),np.float32); c=np.ones((s.H,s.W,3),np.float32)*base; ty=np.clip((s.Yp-s.yc)/h,0,1); tx=np.clip(np.abs(s.Xp-s.xc)/max(hl,hr),0,1); c*=(1.06-.10*ty-.22*tx**2)[...,None]
    # ohnutý lem u krku se záhyby
    T=.036*s.H; ax2,ay2=s.arc(0,4); yt=np.interp(s.Xp[0],ax2,ay2)/100*s.H; v=s.Y-yt[None,:]; band=np.clip(T-v+1,0,1)
    fold=.5+.5*np.sin(v/T*2*np.pi*1.5+s.Xp*.22); c=c*(1-band[...,None])+(np.array((52,112,204),np.float32)*(.86+.24*fold)[...,None])*band[...,None]
    sh=np.clip(1-(v-T)/(T*.9),0,1)*(v>T); c*=(1-.24*sh)[...,None]
    # tlapky
    pm=np.zeros((s.H,s.W),np.uint8); r=np.clip(.075*nw,3.6*K,7*K); g=r*3.1; X0=s.xc/100*s.W; Y0=yt[int(X0)]+T+r*1.35
    for q in range(6):
        for z in range(-5,6):
            x=X0+(z+(.5 if q%2 else 0))*g; y=Y0+q*g*.80
            for e in paw(x,y,r,.25*((z+q)%3-1)): cv2.fillPoly(pm,[np.round(e*8).astype(np.int32)],255,cv2.LINE_AA,3)
    pw=pm.astype(np.float32)/255*np.clip((edge-r*.75)/K,0,1)*np.clip((v-T-1.5*K)/K,0,1); c=c*(1-.88*pw[...,None])+np.array((205,228,255),np.float32)*.88*pw[...,None]
    # prošití a obrys
    st=np.clip(1.0*K-np.abs(edge-4.2*K)*1.6,0,1)*(np.mod(s.X+s.Y*0,5*K)<3*K)*np.clip((v-T)/K,0,1); c=c*(1-.55*st[...,None])+np.array((190,215,250),np.float32)*.55*st[...,None]
    dk=np.array((26,54,118),np.float32); ln=np.maximum(np.clip(1.9*K-edge,0,K)/K,np.clip(.8*K-np.abs(v-T),0,K)/K*.8); c=c*(1-ln[...,None])+dk*ln[...,None]
    q=max(3,round((.007+.30*bg)*s.W))*2+1; da=cv2.dilate(s.a,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q)))
    return c,m*np.where(v<0,s.a,da)

OP={1:(55,17,37,10),2:(54.5,16,36,7.5),3:(80,18,35.5,9),4:(55.5,15,36.5,8),5:(57,21,31,9)}
def bootsrc(i):
    n=f'boot{i}'
    if n in SRC: return SRC[n]
    im=src(f'psh{i}').copy(); h,w=im.shape[:2]; F=4; Y,X=np.mgrid[0:h*F,0:w*F].astype(np.float32)/F; cx,cy,rx,ry=OP[i]
    t=np.clip(1-((X-cx)/rx)**2,0,1); cut=np.where(np.abs(X-cx)<rx,cy+ry*np.sqrt(t),cy-1-0*X); keep=(Y>=cut).astype(np.float32)
    if i==3: keep=np.where((X<44)|(X>116),1,keep)
    keep=cv2.resize(keep,(w,h),interpolation=cv2.INTER_AREA); im[...,3]*=keep; SRC[n]=im; return im
BF={1:1,2:1,3:.66,4:1,5:1}
def boots(s,i):
    im=bootsrc(i); h,w=im.shape[:2]; c,a=s.new(); pm=im.copy(); pm[...,:3]*=pm[...,3:]/255
    def put(c,a,cx,bw,by,hp,flip,cutx=()):
        W=bw/100*s.W*1.10/BF[i]; H=hp/100*s.H; x0=cx/100*s.W-W/2; y0=(by+.35)/100*s.H-H; u=(s.X-x0)/W*w; v=(s.Y-y0)/H*h
        if flip: u=w-u
        o=samp(pm,u-.5,v-.5); m=o[...,3]/255; col=np.where(m[...,None]>.01,o[...,:3]/np.maximum(m,.01)[...,None],0)
        for q0,q1 in cutx: m=m*(1-np.clip(np.minimum(s.Xp-q0,q1-s.Xp)*2,0,1))
        if i==3: side=(s.Xp-cx)*(1 if cx<s.xc else -1); m=m*np.clip((bw*.56-side)*2,0,1)
        m=m*(1-s.ex); return over(c,a,col,m)
    fr=s.d['front']; asp=lambda bw:bw*s.w/s.h*h/w*1.10/BF[i]
    legs=[(f[0]-f[1]*.46,f[0]+f[1]*.46) for f in fr] if s.d['hind'] else []
    for f in s.d['hind']: c,a=put(c,a,f[0],f[1]*1.04,f[2],asp(f[1])*.80,f[0]<50,legs)
    for f in fr: c,a=put(c,a,f[0],f[1],f[2],s.d['hh'] or asp(f[1])*.90,f[0]<50)
    return c,a

def capeback(s,royal):
    # vnitřní strana pláště za zády; plátno rozšířené o 25 % na každou stranu
    pad=.25; W=round(s.W*(1+2*pad)); H=s.H; X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); Xp=(X-pad*s.W)/s.W*100; Yp=Y/H*100
    row=s.a[int(H*.62):int(H*.90)]; xs=np.where((row>.5).mean(0)>.25)[0]; L,R=xs.min()/s.W*100,xs.max()/s.W*100
    pw=[f[0]-f[1]/2 for f in list(s.d['front'])+list(s.d['hind'])]+[f[0]+f[1]/2 for f in list(s.d['front'])+list(s.d['hind'])]; L=max(min(L,min(pw)+4),-1); R=min(max(max(pw)-4,s.xc+(s.xc-L)*.9),s.xc+(s.xc-L)*1.25,101)
    xl,xr,yl=s.d['neck']; e=9*300/s.w*.9; by=max(f[2] for f in s.d['front'])-1.5
    pts=[(xl+3,yl-1),(xl-2,yl+3),(L-e*.55,yl+(by-yl)*.42),(L-e*.95,yl+(by-yl)*.78),(L-e*1.1,by-1)]
    bot=[]; n=6; x0,x1=L-e*1.1,R+e*1.1
    for q in range(n*4+1): t=q/(n*4); bot.append((x0+(x1-x0)*t,by-1.1+1.3*np.sin(t*n*2*np.pi-1.2)))
    rp=[(x1,by-1),(R+e*.95,yl+(by-yl)*.78),(R+e*.55,yl+(by-yl)*.42),(xr+2,yl+3),(xr-3,yl-1)]
    P=smooth(pts,8).tolist()+bot[1:]+smooth(rp,8).tolist()[1:]
    q=np.array([[(x/100+pad)*s.W,y/100*H] for x,y in P],np.float32); m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.round(q*8).astype(np.int32)],255,cv2.LINE_AA,3); m=m.astype(np.float32)/255
    base=np.array((196,38,40) if not royal else (112,56,160),np.float32); dk=np.array((96,14,22) if not royal else (48,20,78),np.float32)
    t=(Xp-s.xc)/np.maximum(np.interp(Yp,[yl,by],[(xr-xl)/2,(x1-x0)/2]),1); f=.5+.5*np.cos(t*np.pi*7); c=base*(.80+.24*f)[...,None]; c*=(.72+.28*np.clip(np.abs(t),0,1)**1.5)[...,None]
    dm=np.ones((H,W),np.uint8)*255; cv2.polylines(dm,[np.round(q).astype(np.int32)],False,0,1); de=cv2.distanceTransform(dm,cv2.DIST_L2,5)
    if royal:
        T=.030*H; b=np.clip(T-de+1,0,1); er=np.array((250,246,238),np.float32)*(1-.12*(de/T).clip(0,1))[...,None]; g=9*K; sx=(X+(np.floor(Y/g)%2)*g/2)%g-g/2; sy=Y%g-g/2; sp=np.clip(1.5*K-np.hypot(sx*1.5,sy*.8),0,K)/K
        er=er*(1-.85*sp[...,None])+np.array((60,48,60),np.float32)*.85*sp[...,None]; c=c*(1-b[...,None])+er*b[...,None]; l=np.clip(.8*K-np.abs(de-T),0,K)/K; c=c*(1-l[...,None])+dk*l[...,None]
    ln=np.clip(1.9*K-de,0,K)/K; c=c*(1-ln[...,None])+dk*ln[...,None]; return c,m,pad
def capefront(s,royal):
    xl,xr,yl=s.d['neck']; T=(.075 if royal else .055)*s.H; ax,ay=s.arc(0,5); yt=np.interp(s.Xp[0],ax,ay)/100*s.H; v=s.Y-yt[None,:]; hl,hr=s.xc-xl,xr-s.xc; tx=np.where(s.Xp<s.xc,(s.xc-s.Xp)/hl,(s.Xp-s.xc)/hr)
    wav=.10*T*np.sin(s.Xp*1.15) if royal else .06*T*np.sin(s.Xp*.8); TT=T*(1.0-.12*np.clip(tx,0,1)**2)+wav; a=np.clip(TT-v,0,1)*np.clip(v+.05*s.H,0,1)*(1-s.head)*s.a*s.nk
    base=np.array((250,246,238) if royal else (214,42,42),np.float32); dk=np.array((92,78,84) if royal else (100,14,22),np.float32)
    c=np.ones((s.H,s.W,3),np.float32)*base; c*=(1-(.24 if royal else .34)*np.clip(tx,0,1)**3-.20*np.clip(1-v/(T*.5),0,1))[...,None]
    if royal:
        g=8.5*K; sx=(s.X+(np.floor(v/g)%2)*g/2)%g-g/2; sy=np.mod(v,g)-g/2; sp=np.clip(1.6*K-np.hypot(sx*1.6,sy*.8),0,K)/K; c=c*(1-.85*sp[...,None])+np.array((52,42,54),np.float32)*.85*sp[...,None]
    else:
        fo=.5+.5*np.sin(v/T*2*np.pi*1.3+s.Xp*.16); c*=(.88+.18*fo)[...,None]
    ln=np.clip(1.8*K-np.abs(TT-v-1.2*K),0,K)/K; c=c*(1-ln[...,None])+dk*ln[...,None]
    X0=s.xc/100*s.W; Y0=yt[int(X0)]+T*.62; r=np.clip(.030*s.H,.0,99*K); dd=np.hypot(s.X-X0,s.Y-Y0); b=np.clip(r-dd+.5,0,1); gc=np.array((246,196,66),np.float32)*(1.12-.30*np.clip(((s.Y-Y0)+(s.X-X0)*.5)/r*.5+.5,0,1))[...,None]
    hi=np.clip(r*.28-np.hypot(s.X-X0+r*.32,s.Y-Y0+r*.34),0,1); gc=gc*(1-.8*hi[...,None])+255*.8*hi[...,None]; ring=np.clip(1.3*K-np.abs(dd-r+1*K),0,K)/K; gc=gc*(1-ring[...,None])+np.array((120,76,18),np.float32)*ring[...,None]
    if royal:
        for sg in (-1,1):
            te=s.fill([((X0+sg*r*.25)/s.W*100,(Y0)/s.H*100),((X0+sg*r*.75)/s.W*100,(Y0+r*2.6)/s.H*100),((X0+sg*r*.05)/s.W*100,(Y0+r*2.7)/s.H*100)]); c,a=over(c,a,np.ones_like(c)*np.array((226,168,48),np.float32),te)
    return over(c,a,gc,b)

def bake(k,only=None):
    s=Pet(k)
    def do(n,fn):
        if only and n not in only: return
        r=fn(); s.save(n,r[0],r[1],r[2] if len(r)>2 else 0)
    for i in range(1,8): do(f'collar{i}',lambda:collar(s,i))
    do('outfit1',lambda:scarf(s)); do('outfit2',lambda:sweater(s,2)); do('outfit4',lambda:sweater(s,4))
    do('outfit3b',lambda:capeback(s,0)); do('outfit5b',lambda:capeback(s,1)); do('outfit3',lambda:capefront(s,0)); do('outfit5',lambda:capefront(s,1))
    s2=Pet(k,.25); s=s2
    for i in range(1,6): do(f'shoes{i}',lambda:boots(s2,i))
if __name__=='__main__':
    from multiprocessing import Pool
    ks=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else list(D); only=sys.argv[2].split(',') if len(sys.argv)>2 else None
    cv2.setNumThreads(1)
    with Pool(2) as p: p.starmap(bake,[(k,only) for k in ks])
