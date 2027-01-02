/* ---------- Section 1 (reworked): atmospheric intro, then a dead plant revived by the spark ---------- */
const heroEl=$('#home'),hT=$('#heroTitle'),hL=$('#sideL'),hR=$('#sideR');
(function(){const cv=$('#c-dust');if(!cv)return;const c=cv.getContext('2d');let vis=true;const N=MOB?45:90,m=[...Array(N)].map(()=>({x:Math.random(),y:Math.random(),z:.3+Math.random()*.9,s:.5+Math.random()*1.5,p:Math.random()*6.28,w:Math.random()<.2}));
 if('IntersectionObserver' in window)new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 function draw(now){if(!R)requestAnimationFrame(draw);if(!vis)return;const t=now/1000,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}c.clearRect(0,0,w,h);
  for(const d of m){const y=(((d.y-(R?0:t)*.006*d.z)%1)+1)%1,x=d.x+Math.sin(t*.25+d.p)*.012,a=(.12+.4*Math.pow(Math.sin(t*.7+d.p),2))*d.z;c.beginPath();c.arc(x*w,y*h,d.s*d.z*1.3,0,6.283);c.fillStyle=d.w?`rgba(255,214,160,${a*.8})`:`rgba(150,225,255,${a})`;c.fill()}}
 requestAnimationFrame(draw)})();
const heroS=stage('c-hero',s=>{
 const sc=new T.Scene();sc.environment=ENV;const cam=new T.PerspectiveCamera(32,1,.1,100);
 const shd=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.55}));shd.rotation.x=-Math.PI/2;shd.receiveShadow=true;sc.add(shd);
 const bc=document.createElement('canvas');bc.width=bc.height=128;{const x=bc.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
 const blob=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.y=.003;sc.add(blob);
 const key=spot(sc,0xfff1dc,2.6,-4,9,6,0,2,0,.5);key.shadow.camera.near=3;plight(sc,0x58e6ff,1.1,3.5,4,-4,16);plight(sc,0xa58bff,.5,-4,2,-2,14);const fill=plight(sc,0x38d6b4,0,0,4.5,2.5,9);
 const root=new T.Group();root.scale.setScalar(.85);sc.add(root);
 const pot=lathe([[0,0],[.72,0],[.76,.05],[.9,.85],[1.03,.9],[1.05,1.02],[.98,1.08],[.88,1.01],[0,1.01]],mPh(0xa65f3d,{roughness:.66,clearcoat:.18,clearcoatRoughness:.5}),56);root.add(pot);
 const sg=new T.IcosahedronGeometry(.9,3),sp=sg.attributes.position;for(let i=0;i<sp.count;i++){const k=1+(Math.random()-.5)*.07;sp.setXYZ(i,sp.getX(i)*k,sp.getY(i)*k*.12,sp.getZ(i)*k)}sg.computeVertexNormals();root.add(ms(sg,mP(0x2a1b12,{roughness:1,metalness:0}),0,1.0,0));
 for(let i=0;i<16;i++){const a=Math.random()*6.28,r=.25+Math.random()*.6,pb=ms(new T.IcosahedronGeometry(.035+Math.random()*.04,1),mP(0x8b8478,{roughness:.9}),Math.cos(a)*r,1.03,Math.sin(a)*r);root.add(pb)}

/*PL-START*/
/* natural plant layout: pure maths (no THREE) so it can be unit-checked. One main stem, alternating spiral branches, one leaf per branch tip. */
const PL=(()=>{const D=Math.PI/180,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mu=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
 const crp=(P,u)=>{const n=P.length-1,f=Math.min(n-1e-6,Math.max(0,u*n)),i=Math.floor(f),t=f-i,p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n,i+2)];return p1.map((_,k)=>.5*(2*p1[k]+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t*t*t))};
 const S=[[0,1,0],[.1,2,.06],[-.09,3,-.04],[.06,3.7,.03],[-.05,4.2,0]],BASE=S[0],TOP=S[4],stem=[];for(let i=0;i<=30;i++)stem.push(crp(S,i/30));
 const atY=y=>{let b=stem[0],bd=9;for(let i=0;i<=300;i++){const p=crp(S,i/300),q=Math.abs(p[1]-y);if(q<bd){bd=q;b=p}}return b};
 const rot=(n,d,r)=>{const c=Math.cos(r),s=Math.sin(r);return nz(add(add(mu(n,c),mu(cx(d,n),s)),mu(d,dt(d,n)*(1-c))))};
 const frame=(d,roll)=>{d=nz(d);let n=nz(sub([0,1,0],mu(d,d[1])));if(Math.abs(d[1])>.97)n=[0,0,1];return rot(n,d,roll)};
 const dirAE=(az,el)=>[Math.cos(az*D)*Math.cos(el*D),Math.sin(el*D),Math.sin(az*D)*Math.cos(el*D)];
 /* height, azimuth, reach, rise, leaf size, leaf elevation, roll, dry-at-start */
 const defs=[[1.35,335,.85,.25,1.05,12,10,1],[1.8,205,1.45,.6,1.3,26,-8,1],[2.2,20,1.55,.6,1.4,30,10,1],[2.6,158,1.5,.6,1.4,28,-10,0],[3.0,-15,1.4,.6,1.35,34,8,0],[3.4,135,1.2,.55,1.25,40,-8,0],[3.75,40,1.0,.5,1.1,46,8,0]];
 const th=y=>Math.max(0,Math.min(1,(y-1)/(TOP[1]-1)));
 const br=defs.map(([y,az,reach,rise,size,el,roll,dry])=>{const B=atY(y),o=[Math.cos(az*D),0,Math.sin(az*D)],pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push([o[0]*reach*u,rise*(1-(1-u)*(1-u))-.14*reach*u*u*u,o[2]*reach*u])}
  const tip=pts[16],tt=nz(sub(tip,pts[14])),d1=dirAE(az,el),d0=dry?dirAE(az,-52):nz(add(tt,[0,.9,0]));
  return{B,pts,tip,size,dry,az,th:th(B[1]+tip[1]),d0,d1,n0:frame(d0,0),n1:frame(d1,roll*D)}});
 const tD1=dirAE(250,58),tD0=[0,1,0],term={B:TOP,pts:[[0,0,0]],tip:[0,0,0],size:1.0,dry:false,az:250,th:1,d0:tD0,d1:tD1,n0:frame([.0,1,.15],0),n1:frame(tD1,.15)};
 /* leaf surface (length 1 along +y, width along x, thickness/normal along +z): ovate, V-folded, drooping tip, rippled edge, true thickness */
 const leaf=()=>{const nu=14,nv=6,W=.27,tk=.014,P=[],UV=[],C=[],I=[],row=nv+1,half=(nu+1)*row;
  for(let s=0;s<2;s++)for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=-1+2*j/nv,w=W*Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.85)*(1-.12*u);P.push(v*w,u,Math.abs(v)*w*.45-.42*u*u+.016*Math.sin(u*11+v*2)*Math.abs(v)+(s?-tk:tk));UV.push(v*.5+.5,u);const k=.8+.2*Math.abs(v)+.08*u;C.push(k,k,k)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*row+j,b=a+1,c=a+row,d=c+1;I.push(a,b,c,b,d,c);I.push(half+a,half+c,half+b,half+b,half+c,half+d)}
  for(let i=0;i<nu;i++)for(const j of[0,nv]){const t0=i*row+j,t1=t0+row,b0=half+t0,b1=half+t1;j?I.push(t0,b0,t1,b0,b1,t1):I.push(t0,t1,b0,b0,t1,b1)}
  return{P,UV,C,I}};
 /* tapered tube along a polyline */
 const tube=(pts,r0,r1,rs=6)=>{const n=pts.length,P=[],N=[],I=[];let pn=null;for(let i=0;i<n;i++){const t=nz(sub(pts[Math.min(i+1,n-1)],pts[Math.max(i-1,0)]));let nn=pn?nz(sub(pn,mu(t,dt(pn,t)))):nz(cx(t,Math.abs(t[2])<.9?[0,0,1]:[1,0,0]));pn=nn;const bb=cx(t,nn),r=r0+(r1-r0)*Math.pow(i/(n-1),.85);for(let j=0;j<rs;j++){const a=6.2832*j/rs,dr=add(mu(nn,Math.cos(a)),mu(bb,Math.sin(a)));P.push(...add(pts[i],mu(dr,r)));N.push(...dr)}}
  for(let i=0;i<n-1;i++)for(let j=0;j<rs;j++){const a=i*rs+j,b=i*rs+(j+1)%rs,c=a+rs,d=b+rs;I.push(a,c,b,b,c,d)}return{P,N,I}};
 return{S,BASE,TOP,stem,br,term,leaf,tube,th}})();
/*PL-END*/

 const plant=new T.Group();root.add(plant);const stemMat=mP(0x5b4a3a,{roughness:.8,metalness:0,emissive:0x00E4ED,emissiveIntensity:0}),brown=new T.Color(0x5b4a3a),fresh=new T.Color(0x6f9448);
 const bg=(o,nrm)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.P,3));if(o.N)g.setAttribute('normal',new T.Float32BufferAttribute(o.N,3));if(o.UV)g.setAttribute('uv',new T.Float32BufferAttribute(o.UV,2));if(o.C)g.setAttribute('color',new T.Float32BufferAttribute(o.C,3));g.setIndex(o.I);if(!o.N)g.computeVertexNormals();return g};
 const base=V3(...PL.BASE),rel=(p,b)=>[p[0]-b[0],p[1]-b[1],p[2]-b[2]];
 const stemM=ms(bg(PL.tube(PL.stem.map(p=>rel(p,PL.BASE)),.085,.026,8)),stemMat);stemM.position.copy(base);plant.add(stemM);
 /* leaf: veined texture, vertex-colour edge falloff, one shared geometry */
 const vc=document.createElement('canvas');vc.width=128;vc.height=256;{const x=vc.getContext('2d');x.fillStyle='#d8d8d8';x.fillRect(0,0,128,256);const g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,'rgba(0,0,0,.14)');g.addColorStop(.5,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(0,0,0,.14)');x.fillStyle=g;x.fillRect(0,0,128,256);x.lineCap='round';x.strokeStyle='#ffffff';x.lineWidth=3.2;x.beginPath();x.moveTo(64,256);x.lineTo(64,6);x.stroke();x.lineWidth=1.4;x.strokeStyle='rgba(255,255,255,.85)';for(let k=0;k<9;k++){const y=236-k*24,w=40-k*2.6;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(64,y);x.quadraticCurveTo(64+sd*w*.5,y-14,64+sd*w,y-34);x.stroke()})}}
 const veinTex=new T.CanvasTexture(vc);veinTex.encoding=T.sRGBEncoding;veinTex.anisotropy=4;const leafG=bg(PL.leaf());
 const mkBranch=(b,i)=>{const m=ms(bg(PL.tube(b.pts,.042,.015,6)),stemMat);plant.add(m);return m};
 const all=[...PL.br,PL.term],V=a=>V3(...a),samples=[];
 samples.push(...PL.stem.map(p=>({p:V(p),th:PL.th(p[1])})));
 const L=all.map((b,i)=>{const o=ms(leafG,null);const m=new T.MeshStandardMaterial({map:veinTex,vertexColors:true,color:0xffffff,roughness:.46,metalness:0,side:T.DoubleSide,emissive:0x00E4ED,emissiveIntensity:0});o.material=m;o.receiveShadow=false;plant.add(o);
  const rd=(a,k)=>(Math.sin(i*12.9898+k*78.233)*43758.5453)%1,r1=Math.abs(rd(0,1)),r2=Math.abs(rd(0,2));
  const br=i<PL.br.length?mkBranch(b,i):null;if(br)b.pts.forEach(p=>samples.push({p:V(add3(p,b.B)),th:PL.th(p[1]+b.B[1])}));
  return{b,o,m,br,B:V(b.B),tip:V(b.tip),d0:V(b.d0),d1:V(b.d1),n0:V(b.n0),n1:V(b.n1),
   dc:new T.Color().setHSL(.075+r1*.02,.38,.17+r2*.06),ac:new T.Color().setHSL(.255+(1-b.th)*.03+r1*.035,.5+r2*.14,.33+b.th*.1+r2*.06),yc:new T.Color().setHSL(.19+r1*.03,.62,.55)}});
 function add3(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
 const ep=new Float32Array(samples.length*3),eg=new T.BufferGeometry();eg.setAttribute('position',new T.BufferAttribute(ep,3));const energy=new T.Points(eg,new T.PointsMaterial({color:0x9ffbff,size:.1,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));energy.frustumCulled=false;plant.add(energy);
 const bloom=halo(0x35d6b4,10,0);bloom.position.set(0,3,-.6);sc.add(bloom);
 const spark=makeSpark();spark.scale.setScalar(.075);sc.add(spark);const sl=plight(sc,0x58e6ff,0,0,5,1.2,9);
 const TN=26,tp=new Float32Array(TN*3),tcl=new Float32Array(TN*3),tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setAttribute('color',new T.BufferAttribute(tcl,3));
 const trail=new T.Points(tg,new T.PointsMaterial({size:.13,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));trail.frustumCulled=false;sc.add(trail);
 const P0=V3(-2.9,8.4,1),P1=V3(-1.3,6.4,1.4),P2=V3(0,4.35,.25),q3=V3(),up=V3(0,1,0),dd=V3(),qa=new T.Quaternion(),qb=new T.Quaternion(),bp=V3(),ax=V3(),nm=V3(),xx=V3(),m4=new T.Matrix4();
 const spos=p=>{const a=seg(p,0,.3),o=seg(p,.8,1);q3.copy(P0).multiplyScalar((1-a)*(1-a)).addScaledVector(P1,2*(1-a)*a).addScaledVector(P2,a*a);q3.y+=o*8;q3.x+=o*2.4;return q3};
 return{scene:sc,camera:cam,update(t,p){const rev=clamp((p-.3)/.45),touch=seg(p,0,.3);
  s.cv.style.opacity=seg(p,.015,.14);root.position.y=lerp(-.5,0,seg(p,.0,.16));
  const sp3=spos(p);spark.position.copy(sp3).y+=Math.sin(t*1.6)*.05*touch;spark.rotation.set(0,Math.sin(t*.7)*.5+(1-touch)*Math.PI*2.5,0);spark.userData.tick(t,1);sl.position.copy(spark.position);sl.intensity=2.2*(1-seg(p,.8,.9));
  const tv=1-seg(p,.3,.4)*(1-seg(p,.8,.86));for(let k=0;k<TN;k++){const v=spos(Math.max(0,p-k*.007));tp.set([v.x,v.y,v.z],k*3);const f=Math.pow(1-k/TN,1.6)*tv;tcl.set([.2*f,.85*f,.95*f],k*3)}spos(p);tg.attributes.position.needsUpdate=true;tg.attributes.color.needsUpdate=true;
  const sst=lerp(.62,1,sm(clamp(rev*1.25-.04)));stemM.scale.setScalar(sst);stemMat.color.copy(brown).lerp(fresh,sm(rev));stemMat.emissiveIntensity=.7*Math.sin(Math.PI*clamp(rev*1.1));plant.rotation.z=Math.sin(t*.7)*.01*rev;
  for(const l of L){const b=l.b,dry=b.dry,th=b.th,isT=!l.br,gb=sm(clamp((rev*1.25-th*.55-.12)/.3)),g=isT?1:lerp(dry?.5:0,1,gb),ee=dry?sm(clamp((rev*1.25-th*.5-.05)/.4)):sm(clamp((rev*1.25-th*.55-.30)/.3));
   bp.copy(l.B).sub(base).multiplyScalar(sst).add(base);
   if(l.br){l.br.position.copy(bp);l.br.scale.setScalar(Math.max(.0001,g));l.br.visible=g>.02}
   l.o.position.copy(bp);if(!isT)l.o.position.addScaledVector(l.tip,g);
   ax.lerpVectors(l.d0,l.d1,ee).normalize();nm.lerpVectors(l.n0,l.n1,ee);nm.addScaledVector(ax,-nm.dot(ax)).normalize();xx.crossVectors(ax,nm);m4.makeBasis(xx,ax,nm);l.o.quaternion.setFromRotationMatrix(m4);
   const vis=dry?1:sm(clamp((gb-.25)/.35)),sz=b.size*lerp(dry?.55:.22,1,ee)*vis,sx=lerp(dry?.75:.2,1,ee);l.o.scale.set(Math.max(.0001,sz*sx),Math.max(.0001,sz),Math.max(.0001,sz));l.o.visible=sz>.01;
   if(dry)l.m.color.copy(l.dc).lerp(l.ac,ee);else l.m.color.copy(l.yc).lerp(l.ac,sm(clamp(ee*1.25)));l.m.emissiveIntensity=.55*Math.sin(Math.PI*clamp(dry?ee:Math.min(ee,gb)))}
  let c=0;const f=rev*1.05;for(const q of samples){if(rev>0&&rev<1&&Math.abs(q.th-f)<.07){ep[c*3]=q.p.x+(Math.random()-.5)*.1;ep[c*3+1]=q.p.y+(Math.random()-.5)*.1;ep[c*3+2]=q.p.z+(Math.random()-.5)*.1;c++}}eg.setDrawRange(0,c);eg.attributes.position.needsUpdate=true;
  bloom.material.opacity=.34*sm(rev);fill.intensity=1.4*sm(rev);
  const z=zm(s);cam.position.set(Math.sin(p*1.1+t*.05)*1.6/z,3.0+p*.4,13.4*z);cam.lookAt(0,2.4+(z>1?.5:0),0);
  const h=s.cv.parentElement.clientHeight,e=sm(clamp(p/.22));hT.style.transform=`translate(-50%,${lerp(h*.36,6,e)}px) scale(${lerp(1,MOB?.74:.5,e)})`;hT.style.opacity=1-seg(p,.9,1)*.7;
  const a1=seg(p,.55,.68),a2=seg(p,.62,.75),f2=1-seg(p,.9,1);hL.style.opacity=a1*f2;hL.style.transform=`translate(${(1-a1)*-40}px,-50%)`;hR.style.opacity=a2*f2;hR.style.transform=`translate(${(1-a2)*40}px,-50%)`}}},true);
bind(heroS,heroEl);
