# Legendas para a narração do CapCut (tts_capcut/): frases alinhadas pelas pausas da voz; cenas de cenas.json
import soundfile as sf, numpy as np, json, re, os
d=os.path.dirname(os.path.abspath(__file__)); R=f'{d}/..'
L=[l.strip() for l in open(f'{R}/narracao.txt') if l.strip()]
S=json.load(open(f'{d}/cenas.json')); O=[s+.15 for s in S[:8]]
out=[]
for i,t in enumerate(L):
    a,sr=sf.read(f'{R}/tts_capcut/n{i}.wav'); hop=int(sr*.02)
    r=np.array([np.sqrt(np.mean(a[j:j+hop]**2)) for j in range(0,len(a)-hop,hop)])
    sil=r<r.max()*0.03; gaps=[];j=0
    while j<len(sil):
        if sil[j]:
            k=j
            while k<len(sil) and sil[k]:k+=1
            if (k-j)>=6 and j>0 and k<len(sil): gaps.append(((j+k)/2*.02,(k-j)))
            j=k
        else:j+=1
    nz=np.where(~sil)[0]; st,en=nz[0]*.02,(nz[-1]+1)*.02
    sents=[s for s in re.split(r'(?<=[.?!])\s+',t) if s]
    # fronteira de cada frase: a pausa mais próxima da posição proporcional ao texto
    b=[st]; acc=0
    for s_ in sents[:-1]:
        acc+=len(s_)+1; ex=st+(en-st)*acc/len(t); near=[x[0] for x in gaps if abs(x[0]-ex)<1.2 and x[0]>b[-1]+.3]
        b.append(min(near,key=lambda x:abs(x-ex)) if near else ex)
    b.append(en)
    for si,s in enumerate(sents):
        ch=[];cur=[]
        for x in s.split():
            cur.append(x)
            if len(' '.join(cur))>=18 or x[-1] in ',.?!': ch.append(' '.join(cur)); cur=[]
        if cur: ch.append(' '.join(cur))
        m=[]
        for c in ch:
            if m and len(c)<7 and m[-1][-1] not in '.?!': m[-1]+=' '+c
            else: m.append(c)
        wt=[len(c)+(6 if c[-1] in ',.?!' else 0) for c in m]; tot=sum(wt); s0,s1=b[si],b[si+1]; acc=0
        for c,ww in zip(m,wt):
            out.append(dict(t0=round(O[i]+s0+(s1-s0)*acc/tot,2),t1=round(O[i]+s0+(s1-s0)*(acc+ww)/tot,2),text=c)); acc+=ww
for k in range(len(out)-1): out[k]['t1']=max(out[k]['t1'],min(out[k+1]['t0'],out[k]['t1']+0.4))
json.dump(out,open(f'{d}/subs.json','w'),ensure_ascii=False,indent=0)
print(len(out))
