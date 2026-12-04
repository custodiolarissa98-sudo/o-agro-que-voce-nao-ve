# Legendas provisórias (sem narração): distribui o texto de cada cena proporcionalmente na janela da cena
import json, re, os
d=os.path.dirname(os.path.abspath(__file__))
L=[l.strip() for l in open(f'{d}/../narracao.txt') if l.strip()]
S=json.load(open(f'{d}/cenas.json')) if os.path.exists(f'{d}/cenas.json') else [0,7,17.6,29.4,40.45,51.2,63.2,70.4,75]
out=[]
for i,t in enumerate(L):
    ch=[];cur=[]
    for x in t.split():
        cur.append(x)
        if len(' '.join(cur))>=18 or x[-1] in ',.?!': ch.append(' '.join(cur)); cur=[]
    if cur: ch.append(' '.join(cur))
    m=[]
    for c in ch:
        if m and len(c)<7 and m[-1][-1] not in '.?!': m[-1]+=' '+c
        else: m.append(c)
    wt=[len(c)+(6 if c[-1] in ',.?!' else 0) for c in m]; tot=sum(wt); s0,s1=S[i]+.2,S[i+1]-.3; acc=0
    for c,w in zip(m,wt): out.append(dict(t0=round(s0+(s1-s0)*acc/tot,2),t1=round(s0+(s1-s0)*(acc+w)/tot,2),text=c)); acc+=w
json.dump(out,open(f'{d}/subs.json','w'),ensure_ascii=False,indent=0)
