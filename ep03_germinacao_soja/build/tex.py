# Textura procedural do episódio 03: solo úmido com palhada (vista de cima), repetível 1024x1024
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import cKDTree
N=1024; rng=np.random.default_rng(5)
def pnoise(scale,seed):
    r=np.random.default_rng(seed); f=np.fft.fft2(r.standard_normal((N,N)))
    k=np.hypot(np.fft.fftfreq(N)[:,None],np.fft.fftfreq(N)[None,:]); n=np.real(np.fft.ifft2(f*np.exp(-(k*scale)**2))); return (n-n.mean())/n.std()
base=.6*pnoise(60,1)+.3*pnoise(14,2)+.2*pnoise(3,3)
pts=rng.random((1400,2))*N; P=np.concatenate([pts+[dx,dy] for dx in(-N,0,N) for dy in(-N,0,N)])
yy,xx=np.mgrid[0:N,0:N]; d,idx=cKDTree(P).query(np.stack([xx.ravel(),yy.ravel()],1),k=2)
edge=np.clip((d[:,1]-d[:,0]).reshape(N,N)/7,0,1); cid=(idx[:,0]%len(pts)).reshape(N,N)
lum=rng.random(len(pts))[cid]
v=(1+.16*base)*(.62+.38*edge**.6)*(.85+.3*lum)
img=np.stack([88*v,62*v,40*v],-1)
im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)); dr=ImageDraw.Draw(im)
for i in range(70):
    x,y=rng.random(2)*N; a=rng.random()*np.pi; L=50+rng.random()*170; w=int(3+rng.random()*5)
    c=tuple(int(v) for v in (np.array([214,186,118])*(.75+.35*rng.random())))
    for dx in(-N,0,N):
        for dy in(-N,0,N):
            p=[(x+dx,y+dy),(x+dx+np.cos(a)*L,y+dy+np.sin(a)*L)]
            dr.line([(p[0][0]+2,p[0][1]+3),(p[1][0]+2,p[1][1]+3)],fill=(40,28,16),width=w)
            dr.line(p,fill=c,width=w)
im.filter(ImageFilter.GaussianBlur(.6)).save('soil.jpg',quality=90)
