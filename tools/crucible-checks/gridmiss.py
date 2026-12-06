import json,sys,numpy as np,math
TOL=0.002
d=json.load(open(sys.argv[1])); P=np.array(d['P']); X=P[:,2]; Y=-P[:,3]; E=np.array(d['edges']); M=len(E)
x1,y1,x2,y2=X[E[:,0]],Y[E[:,0]],X[E[:,1]],Y[E[:,1]]; L=np.hypot(x2-x1,y2-y1)
mnx,mxx,mny=x1.min(),x1.max(),y1.min()   # page: from ex1/ey1 only
CELL=max(0.02,(mxx-mnx)/16)
cell=lambda v,o: np.floor((v-o)/CELL)
gx0,gx1=cell(np.minimum(x1,x2),mnx),cell(np.maximum(x1,x2),mnx); gy0,gy1=cell(np.minimum(y1,y2),mny),cell(np.maximum(y1,y2),mny)
miss=0; ovl=0; ex=None
for a in range(M-1):
    b=np.arange(a+1,M); sh=(E[b,0]==E[a,0])|(E[b,0]==E[a,1])|(E[b,1]==E[a,0])|(E[b,1]==E[a,1]); b=b[~sh]
    d1=(x2[b]-x1[b])*(y1[a]-y1[b])-(y2[b]-y1[b])*(x1[a]-x1[b]); d2=(x2[b]-x1[b])*(y2[a]-y1[b])-(y2[b]-y1[b])*(x2[a]-x1[b])
    d3=(x2[a]-x1[a])*(y1[b]-y1[a])-(y2[a]-y1[a])*(x1[b]-x1[a]); d4=(x2[a]-x1[a])*(y2[b]-y1[a])-(y2[a]-y1[a])*(x2[b]-x1[a])
    col=(L[a]>1e-9)&(L[b]>1e-9)&(abs(d1)<=TOL*L[b])&(abs(d2)<=TOL*L[b])&(abs(d3)<=TOL*L[a])&(abs(d4)<=TOL*L[a])
    useX=abs(x2[a]-x1[a])>=abs(y2[a]-y1[a])
    a0,a1,b0,b1=(x1[a],x2[a],x1[b],x2[b]) if useX else (y1[a],y2[a],y1[b],y2[b])
    ov=col&((np.minimum(max(a0,a1),np.maximum(b0,b1))-np.maximum(min(a0,a1),np.minimum(b0,b1)))>TOL)
    bb=b[ov]; ovl+=len(bb)
    share=(np.maximum(gx0[a],gx0[bb])<=np.minimum(gx1[a],gx1[bb]))&(np.maximum(gy0[a],gy0[bb])<=np.minimum(gy1[a],gy1[bb]))
    miss+=int((~share).sum())
    if ex is None and (~share).any():
        k=bb[~share][0]; ex=(a,int(k),[x1[a],y1[a],x2[a],y2[a]],[x1[k],y1[k],x2[k],y2[k]])
print(sys.argv[1],'overlaps',ovl,'in no shared grid cell',miss,'page would count',ovl-miss); print('example',ex)
