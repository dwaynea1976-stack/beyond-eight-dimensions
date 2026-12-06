import json,sys,glob,numpy as np,os
TOL=0.002
def segd(px,py,sx,sy,ex,ey):
    dx,dy=ex-sx,ey-sy; l2=dx*dx+dy*dy; t=np.clip(np.where(l2>1e-18,((px-sx)*dx+(py-sy)*dy)/np.maximum(l2,1e-300),0),0,1); return np.hypot(sx+dx*t-px,sy+dy*t-py)
def run(f):
    d=json.load(open(f)); P=np.array(d['P']); X=P[:,2]; Y=-P[:,3]; P3=P[:,2:5]; R=np.array(d['R']); E=np.array(d['edges']); M=len(E); n=len(X)
    x1,y1,x2,y2=X[E[:,0]],Y[E[:,0]],X[E[:,1]],Y[E[:,1]]; L=np.hypot(x2-x1,y2-y1)
    c=dict(tested=0,overlap=0,collinear=0,cross=0,amb=0)
    for a in range(M-1):
        b=np.arange(a+1,M); sh=(E[b,0]==E[a,0])|(E[b,0]==E[a,1])|(E[b,1]==E[a,0])|(E[b,1]==E[a,1]); b=b[~sh]; c['tested']+=len(b)
        d1=(x2[b]-x1[b])*(y1[a]-y1[b])-(y2[b]-y1[b])*(x1[a]-x1[b]); d2=(x2[b]-x1[b])*(y2[a]-y1[b])-(y2[b]-y1[b])*(x2[a]-x1[b])
        d3=(x2[a]-x1[a])*(y1[b]-y1[a])-(y2[a]-y1[a])*(x1[b]-x1[a]); d4=(x2[a]-x1[a])*(y2[b]-y1[a])-(y2[a]-y1[a])*(x2[b]-x1[a])
        col=(L[a]>1e-9)&(L[b]>1e-9)&(abs(d1)<=TOL*L[b])&(abs(d2)<=TOL*L[b])&(abs(d3)<=TOL*L[a])&(abs(d4)<=TOL*L[a])
        useX=abs(x2[a]-x1[a])>=abs(y2[a]-y1[a])
        a0,a1,b0,b1=(x1[a],x2[a],x1[b],x2[b]) if useX else (y1[a],y2[a],y1[b],y2[b])
        ov=(np.minimum(max(a0,a1),np.maximum(b0,b1))-np.maximum(min(a0,a1),np.minimum(b0,b1)))>TOL
        c['overlap']+=int((col&ov).sum()); c['collinear']+=int((col&~ov).sum())
        cr=~col&(((d1>0)&(d2<0))|((d1<0)&(d2>0)))&(((d3>0)&(d4<0))|((d3<0)&(d4>0)))
        bb=b[cr]; c['cross']+=len(bb)
        if len(bb):
            amb=(segd(x1[a],y1[a],x1[bb],y1[bb],x2[bb],y2[bb])<=TOL)|(segd(x2[a],y2[a],x1[bb],y1[bb],x2[bb],y2[bb])<=TOL)|(segd(x1[bb],y1[bb],x1[a],y1[a],x2[a],y2[a])<=TOL)|(segd(x2[bb],y2[bb],x1[a],y1[a],x2[a],y2[a])<=TOL)
            c['amb']+=int(amb.sum())
    c['disjoint']=c['tested']-c['cross']-c['overlap']-c['collinear']
    ti=te=tz=0
    dx,dy=x2-x1,y2-y1; l2=dx*dx+dy*dy
    for v in range(n):
        m=(E[:,0]!=v)&(E[:,1]!=v)
        t=np.clip(np.where(l2>1e-12,((X[v]-x1)*dx+(Y[v]-y1)*dy)/np.maximum(l2,1e-300),0),0,1)
        hit=m&((x1+dx*t-X[v])**2+(y1+dy*t-Y[v])**2<=TOL*TOL)
        te+=int((hit&((t<=0)|(t>=1))).sum()); ti+=int((hit&(t>0)&(t<1)).sum()); tz+=int((hit&(l2<=1e-12)).sum())
    c.update(touch=ti+te,tInt=ti,tEnd=te,tZero=tz)
    c['collapsed']=int(np.all(P3[E[:,0]]==P3[E[:,1]],axis=1).sum())
    D3=np.sqrt(((P3[:,None]-P3[None])**2).sum(-1)); D8=((R[:,None]-R[None])**2).sum(-1)
    adj=np.zeros((n,n),bool); adj[E[:,0],E[:,1]]=True; adj[E[:,1],E[:,0]]=True
    iu=np.triu_indices(n,1); d3=D3[iu]; d8=D8[iu]
    c['near']=int(((d3<0.10)&~adj[iu]&((d3==0)|(d8>=100*d3*d3))).sum())
    return c
pg=json.load(open(sys.argv[1]))['out']
keys=['cross','amb','overlap','collinear','disjoint','tested','touch','tInt','tEnd','tZero','collapsed','near']
for f in sorted(glob.glob('dumps/*.json')):
    sid=os.path.basename(f)[:-5]; b=run(f); p=pg[sid]
    diff={k:(p[k],b[k]) for k in keys if k in b and p.get(k)!=b[k]}
    print(('MATCH ' if not diff else 'DIFF  ')+sid, 'cross',b['cross'],'amb',b['amb'],'ovl',b['overlap'],'col',b['collinear'],'touch',b['touch'],'tE',b['tEnd'],'coll',b['collapsed'],'near',b.get('near'), '' if not diff else diff, flush=True)
