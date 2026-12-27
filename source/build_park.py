import json,math,heapq,random
D=json.load(open('osm.json'));K=.917
def P(la,lo):return (lo*K, 2400-la)          # 公尺級平面座標（1 單位約 1.11 公尺）
def LL(la,lo):return P((la-23.5)*1e5,(lo-120.79)*1e5)
W=[]
for i,k,n,x,g in D['W']:
    pts=[P(g[j],g[j+1]) for j in range(0,len(g),2)]
    W.append(dict(i=i,k=k,n=n,x=x,p=pts))
CLOSED=lambda w:w['n'] in('祝山觀日步道','巨木群棧道(一)')
walk=[w for w in W if w['k'] not in('B','R','W','P','primary')]
rail=[w for w in W if w['k']=='R']
def seg(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];L=dx*dx+dy*dy;t=0 if L==0 else max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L))
    q=(a[0]+t*dx,a[1]+t*dy);return math.dist(p,q),q,t
def graph(ws,tol=2.6):
    G={};ins=[{} for _ in ws]
    ends=[(e,wi) for wi,w in enumerate(ws) for e in (w['p'][0],w['p'][-1])]
    for e,wi in ends:
        for j,w in enumerate(ws):
            if j==wi:continue
            best=min(((*seg(e,w['p'][s],w['p'][s+1]),s) for s in range(len(w['p'])-1)),key=lambda z:z[0])
            if best[0]<tol: ins[j].setdefault(best[3],[]).append((best[2],best[1],e))
    def add(a,b,c):G.setdefault(a,{})[b]=min(c,G.get(a,{}).get(b,1e9));G.setdefault(b,{})[a]=min(c,G.get(b,{}).get(a,1e9))
    for j,w in enumerate(ws):
        f=.92 if w['k'] in('service','unclassified','track') and w['i'] in ROAD else 1
        ch=[]
        for s in range(len(w['p'])-1):
            ch.append(w['p'][s])
            for t,q,e in sorted(ins[j].get(s,[]),key=lambda z:z[0]):
                ch.append(q);add(q,e,.01)
        ch.append(w['p'][-1])
        for a,b in zip(ch,ch[1:]):add(a,b,math.dist(a,b)*w.get('c',1))
    return G
ROAD=set()
def near(G,p):return min(G,key=lambda n:math.dist(n,p))
def path(G,a,b):
    a,b=near(G,a),near(G,b);Q=[(0,a)];d={a:0};pr={}
    while Q:
        c,u=heapq.heappop(Q)
        if u==b:break
        if c>d[u]:continue
        for v,w in G[u].items():
            if c+w<d.get(v,1e18):d[v]=c+w;pr[v]=u;heapq.heappush(Q,(c+w,v))
    if b not in d:return None
    o=[b]
    while o[-1]!=a:o.append(pr[o[-1]])
    return o[::-1]
def simp(p):
    o=[p[0]]
    for q in p[1:]:
        if math.dist(q,o[-1])>.6:o.append(q)
    return o
ln=lambda p:sum(math.dist(a,b) for a,b in zip(p,p[1:]))*1.109
Gw=graph([w for w in walk if not CLOSED(w)]+[dict(i=0,k='footway',n='',x='',p=[P(*a),P(*b)]) for a,b in (((1764,2063),(1795,2015)),((1795,2015),(1811,2025)),((1764,2063),(1764,2050)))],4.6)
Gr=graph(rail,6)
S={'gate':(23.50903,120.80213),'sta':(23.50996,120.80447),'zs':(23.51026,120.82345),'zst':(23.51018,120.823),'zp':(23.51437,120.8139),'pond':(23.51893,120.81400),'temple':(23.5177,120.81045),'xl':(23.51795,120.81015),'t28':(23.51915,120.80935),'smst':(23.51880,120.80800),'sm':(23.51735,120.80770),'three':(23.51640,120.80905),'shop':(23.51090,120.80385),'bus':(23.50995,120.80330)}
R={}
def multi(G,ks):
    o=[]
    for a,b in zip(ks,ks[1:]):
        p=path(G,LL(*S[a]),LL(*S[b]))
        if not p:print('沒有路',a,b);continue
        p=simp(p);print(a,'→',b,round(ln(p)),'m');o+=p if not o else p[1:]
    return o
S['ck1']=(23.51169,120.80559);S['ck2']=(23.51318,120.81267);S['west']=(23.51828,120.80655)
def I(p):return [round(v*2) for q in p for v in q]
def rdp(p,e):
    if len(p)<3:return p
    a,b=p[0],p[-1];m,k=max((seg(q,a,b)[0],i) for i,q in enumerate(p[1:-1],1))
    return rdp(p[:k+1],e)[:-1]+rdp(p[k:],e) if m>e else [a,b]
R['up']=multi(Gw,['gate','ck1','ck2','zs']);R['train']=multi(Gr,['zst','zp'])
R['walk']=multi(Gw,['zp','pond','temple','xl','t28','smst','west','sm','three','shop','bus'])
for k in R:print(k,round(ln(R[k])),'m')
def inr(w):return any(700<x<3700 and -420<y<2150 for x,y in w['p'])
cls={'service':'r','unclassified':'r','residential':'r','living_street':'r','primary':'h','track':'f','path':'f','footway':'f','pedestrian':'f','steps':'s','R':'t','W':'w','P':'p','B':'b'}
L={}
for w in W:
    if not inr(w) or w['k'] not in cls:continue
    c='x' if CLOSED(w) else cls[w['k']]
    if c=='t' and w['k']!='R':continue
    if c=='f' and 'b' in w['x']:c='d'
    L.setdefault(c,[]).append(I(rdp(w['p'],.5)))
wc=[[round(v,1) for v in LL(a,b)] for n,t,a,b in D['P'] if t=='toilets']
u=[]
for q in wc:
    if all(math.dist(q,z)>25 for z in u):u.append(q)
tr=[[round(v,1) for v in LL(a,b)] for n,t,a,b in D['P'] if n.startswith('巨木群no') and t=='tree']
json.dump(dict(L=L,R={k:I(rdp(v,.6)) for k,v in R.items()},wc=u,tr=tr),open('src/park.json','w'),separators=(',',':'))
import os;print(os.path.getsize('src/park.json')//1024,'KB',{k:len(v) for k,v in L.items()},len(u),len(tr))
