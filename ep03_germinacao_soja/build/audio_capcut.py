# Trilha, efeitos e mixagem do episódio 03 com a narração do CapCut (base: ep02_cabelo_milho/build/audio_capcut.py)
import numpy as np, soundfile as sf, json, os
from scipy.signal import butter, sosfilt, resample_poly
d=os.path.dirname(os.path.abspath(__file__)); R=f'{d}/..'
S=json.load(open(f'{d}/cenas.json')); BD=[7,10.6,11.8,11.05,10.75,12,7.2,4.6]
A=lambda i,u: S[i]+u*(S[i+1]-S[i])/BD[i]
SR=48000; T=S[8]; N=int(SR*T); rng=np.random.default_rng(1); t=np.arange(N)/SR
def env(n,a,r):
    e=np.ones(n); a_=min(int(a*SR),n); r_=min(int(r*SR),n); e[:a_]=np.linspace(0,1,a_); e[n-r_:]*=np.linspace(1,0,r_); return e
def add(buf,x,at,g=1.0):
    i=int(at*SR); j=min(N,i+len(x))
    if 0<=i<N: buf[i:j]+=x[:j-i]*g
def note(f,dur,bright=4,a=.8,r=1.2):
    n=int(dur*SR); tt=np.arange(n)/SR; y=np.zeros(n)
    for k in range(1,9):
        for dd in(-0.004,0.004): y+=np.sin(2*np.pi*f*k*(1+dd)*tt+k)*np.exp(-k/bright)/k
    return y*env(n,a,r)
def pluck(f,dur=.9):
    n=int(dur*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*f*tt)+.35*np.sin(4*np.pi*f*tt)+.1*np.sin(6*np.pi*f*tt))*np.exp(-tt*5)*env(n,.004,.05)
m2f=lambda m:440*2**((m-69)/12)
music=np.zeros(N); bar=2.5
CH={'D':[50,57,62,64,66],'Bm':[47,54,59,62,66],'G':[43,55,59,62,66],'A':[45,57,61,64,69],'Asus':[45,57,62,64,69],'Em':[40,55,59,62,67]}
prog=['D','Bm','G','Asus']*2+['D','Bm','G','A']*4+['Em','G','D','A']*2+['G','A','Bm','D','G','A','D','D']
pos=0.0;i=0
while pos<T:
    c=prog[i%len(prog)]
    for m in CH[c][1:]: add(music,note(m2f(m),bar+1.2,3.5),pos,.05)
    add(music,note(m2f(CH[c][0]-12 if CH[c][0]>45 else CH[c][0]),bar+1,1.5),pos,.12)
    if pos>=S[1]-.5:
        tones=[m+12 for m in CH[c][1:]]+[CH[c][2]+24]
        for s in range(8): add(music,pluck(m2f(tones[[0,1,2,3,4,3,2,1][s]])),pos+s*bar/8,.05 if pos<S[2] else .07)
    if S[2]-.5<=pos<S[7]:
        for s in range(2):
            n=int(.35*SR); tt=np.arange(n)/SR; k=np.sin(2*np.pi*(45+80*np.exp(-tt*25))*tt)*np.exp(-tt*9); add(music,k,pos+s*bar/2,.22)
        for s in range(8):
            n=int(.06*SR); nz=rng.standard_normal(n)*np.exp(-np.arange(n)/SR*60); add(music,sosfilt(butter(2,6000,'hp',fs=SR,output='sos'),nz),pos+s*bar/8+bar/16,.025)
    pos+=bar;i+=1
music*=env(N,1.0,2.5)
sfx=np.zeros(N)
def noise(dd): return rng.standard_normal(int(dd*SR))
def whoosh(at,dd=1.0,g=.25,f0=300,f1=3000):
    x=noise(dd); n=len(x); y=np.zeros(n); a=np.exp(-2*np.pi*np.geomspace(f0,f1,n)/SR); s=0.0
    for k in range(n): s=a[k]*s+(1-a[k])*x[k]; y[k]=s
    add(sfx,y*np.sin(np.pi*np.linspace(0,1,n))**2/np.abs(y).max(),at,g)
def boom(at,g=.5):
    n=int(1.6*SR); tt=np.arange(n)/SR; add(sfx,np.sin(2*np.pi*(38+70*np.exp(-tt*8))*tt)*np.exp(-tt*2.5),at,g)
def chime(at,g=.06,f=None):
    f=f or rng.choice([1568,1760,2093,2349]); n=int(1.0*SR); tt=np.arange(n)/SR
    add(sfx,(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*2.01*tt)+.2*np.sin(2*np.pi*f*3.02*tt))*np.exp(-tt*5),at,g)
def pop(at,g=.08):
    n=int(.06*SR); tt=np.arange(n)/SR; f=350+rng.random()*300; add(sfx,np.sin(2*np.pi*np.cumsum(f+f*2*tt/.06)/SR)*np.exp(-tt*50),at,g)
def drip(at,g=.06):
    n=int(.18*SR); tt=np.arange(n)/SR; f=np.geomspace(900,1900,n)+rng.random()*300; add(sfx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*28),at,g)
def chirp(at,g=.05):
    for q in range(3):
        n=int(.07*SR); tt=np.arange(n)/SR; f=np.linspace(4200,2600,n)+rng.random()*500; add(sfx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/.07),at+q*.11,g)
def crumble(at,dd=.8,g=.12):
    x=sosfilt(butter(2,[300,2500],'bp',fs=SR,output='sos'),noise(dd))*(rng.random(int(dd*SR))<.02).cumsum()%2; add(sfx,x*np.exp(-np.arange(len(x))/SR*3),at,g)
wind=sosfilt(butter(2,500,'lp',fs=SR,output='sos'),noise(T))*(.6+.4*np.sin(2*np.pi*.15*t))
m=((t<A(0,3.2))|((t>A(5,1))&(t<S[6]+.01))|(t>S[6])).astype(float); m=np.convolve(m,np.ones(SR)/SR,'same'); sfx+=wind*m*.1
for u in [.4,1.6,2.8]: chirp(A(0,u))
for k in range(5): chirp(A(6,.3+k*1.4),.04)
for u in [.8,2.4,3.4]: chirp(A(7,u))
whoosh(A(0,2.5),1.2,.3,300,4000); boom(A(0,3.35),.45)
for i in range(1,8): whoosh(S[i]-.5,1.0,.26); 
for i in (2,5,7): boom(S[i]+.02,.4)
for k in np.arange(A(1,1.2),A(1,9.5),.42): drip(k+rng.random()*.15,.045)
chime(A(1,8.7),.09,2093); chime(A(1,9.0),.08,2637)
for k in np.arange(A(2,1.8),A(2,8.6),.32): pop(k+rng.random()*.1,.035)
chime(A(2,9.0),.08,1760)
pop(A(3,.6),.14); pop(A(3,.68),.07)
crumble(A(5,.6),1.2,.14); chime(A(5,4.5),.08,1568); chime(A(5,10.1),.08,2349)
for u in (.5,1.5,2.6): pop(A(6,u),.08)
chime(A(7,1.75),.1,1760); chime(A(7,2.6),.08,2349)
lab=[(0,4.4),(1,.9),(1,4.8),(2,1.2),(2,3.6),(2,5.8),(2,8.8),(3,1.8),(3,5.0),(3,7.8),(4,1.8),(4,4.6),(4,7.4),(5,1.0),(5,5.4),(5,8.0),(5,10.0)]
for i,u in lab: chime(A(i,u))
for i,u in [(3,.3),(4,.3),(5,.3)]: chime(A(i,u),.08,2093)
O=[s+.15 for s in S[:8]]; nar=np.zeros(N)
for i,o in enumerate(O):
    x,sr=sf.read(f'{R}/tts_capcut/n{i}.wav'); x=resample_poly(x,2,1) if sr==24000 else x; add(nar,x,o)
nar=sosfilt(butter(2,80,'hp',fs=SR,output='sos'),nar); nar*=0.89/np.abs(nar).max()
e=np.convolve(np.abs(nar),np.ones(int(.3*SR))/(.3*SR),'same'); duck=1-0.55*np.clip(e/0.03,0,1)
music=music/np.abs(music).max()*0.32
mixd=nar+music*duck+sfx*duck**.5*0.9; mixd/=max(1,np.abs(mixd).max()/0.97)
sf.write(f'{d}/mix_capcut.wav',np.stack([mixd,mixd],1),SR); print('ok',T)
