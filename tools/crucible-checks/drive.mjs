import { chromium } from 'playwright-core'; import fs from 'fs';
const FILE = process.argv[2] || 'beyond-eight-dimensions-round3.html';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
const page = await browser.newPage({ viewport:{width:1400,height:1000} });
const errs=[]; page.on('pageerror', e=>errs.push('pageerror: '+e.message)); page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); });
await page.goto('file://'+fs.realpathSync(FILE)); await page.waitForTimeout(2500);
await page.evaluate(()=>{ window.__run = function(sc){
  state.paused = true;
  if (state.shapeId !== sc.shape || state.family !== (sc.family||'all')){ state.shapeId = sc.shape; state.family=sc.family||'all'; loadShape(); }
  state.viewDir = sc.view; state.method = sc.method||'ortho'; state.depth = 0.55; state.jitter = sc.jitter||0;
  state.angles.fill(0); (sc.angles||[]).forEach(([a,v])=>{ state.angles[a]=v; });
  state.yaw = sc.yaw||0; state.pitch = sc.pitch||0; state.zoom = sc.zoom||1;
  canvas.width = sc.W||848; canvas.height = sc.H||560;
  const sh=state.shape, W=canvas.width,H=canvas.height,cx=W/2,cy=H/2,unit=Math.min(W,H)*0.19*state.zoom;
  const cyaw=Math.cos(state.yaw),syaw=Math.sin(state.yaw),cpit=Math.cos(state.pitch),spit=Math.sin(state.pitch);
  const n=state.viewIdx.length, rot=new Array(n), p3=new Array(n);
  for (let vi=0;vi<n;vi++){ const src=sh.points[state.viewIdx[vi]], p=new Array(8);
    for (let k=0;k<8;k++) p[k]=src[k]*sh.scale + state.jitter*state.jitterVec[state.viewIdx[vi]][k];
    for (let a=0;a<28;a++){ const ang=state.angles[a]; if(ang===0) continue; const i1=PLANES[a][0],i2=PLANES[a][1],c=Math.cos(ang),s=Math.sin(ang),u=p[i1],v=p[i2]; p[i1]=u*c-v*s; p[i2]=u*s+v*c; }
    rot[vi]=p; const out=[0,0,0]; projectPoint(p,out);
    const x=out[0],y=out[1],z=out[2]; const X=x*cyaw-z*syaw; let Z=x*syaw+z*cyaw; const Y=y*cpit-Z*spit; Z=y*spit+Z*cpit;
    p3[vi]={x:cx+X*unit,y:cy-Y*unit,z:Z,inSlice:false,px:X,py:Y,pz:Z, _o:out}; }
  state.detect.sig=''; const t0=performance.now(); runDetection(p3,rot); const ms=performance.now()-t0;
  const d=state.detect;
  const res={ms:+ms.toFixed(1),cross:d.cross,clear:d.clear,amb:d.amb,overlap:d.overlap,collinear:d.collinear,disjoint:d.disjoint,tested:d.testedPairs,
    touch:d.touch,tInt:d.touchInt,tEnd:d.touchEnd,tZero:d.touchZero,collapsed:d.collapsed,near:d.near,
    ident:document.getElementById('coll-identity')?.textContent.slice(0,400), tsplit:document.getElementById('coll-touch-split')?.textContent.slice(0,300)};
  if (sc.dump) res.dumpData={P:p3.map(q=>[q.px,-q.py,q.px,q.py,q.pz]),R:rot,edges:state.viewEdges};
  return res; }; });
const sc = JSON.parse(fs.readFileSync(process.argv[3]||'scen.json','utf8'));
const out={};
for (const s of sc){ const r=await page.evaluate(s=>window.__run(s), s);
  if (r.dumpData){ fs.writeFileSync('dumps/'+s.id+'.json', JSON.stringify(r.dumpData)); delete r.dumpData; }
  out[s.id]=r; console.log(s.id, JSON.stringify(r).slice(0,700)); }
fs.writeFileSync(process.argv[4]||'drive-out.json', JSON.stringify({out,errs},null,1));
console.log('ERRS', JSON.stringify(errs));
await browser.close();
