/* ================= Premium PBR toolkit (sections 3 and below) ================= */
const ENV=(()=>{const pm=new T.PMREMGenerator(rendererP),sc=new T.Scene(),hdr=(r,g,b,k)=>new T.MeshBasicMaterial({color:new T.Color(r,g,b).multiplyScalar(k),side:T.DoubleSide});
 sc.add(new T.Mesh(new T.BoxGeometry(40,22,40),new T.MeshBasicMaterial({color:0x07090e,side:T.BackSide})));
 const pl=(w,h,m,x,y,z,ry=0,rx=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);sc.add(o)};
 pl(14,8,hdr(1,.97,.92,5),0,10.5,0,0,Math.PI/2);pl(4,10,hdr(1,.62,.28,4),-14,4,2,Math.PI/2);pl(4,10,hdr(.25,.85,.9,3),14,4,-2,-Math.PI/2);pl(12,3,hdr(.62,.45,1,3),0,5,-16);pl(10,3,hdr(1,.9,.8,2),0,4,16,Math.PI);
 const t=pm.fromScene(sc,.035).texture;pm.dispose();return t})();
const V3=(x,y,z)=>new T.Vector3(x,y,z);
const mP=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.1,roughness:.5,envMapIntensity:1},o));
const mPh=(c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,metalness:.1,roughness:.4,clearcoat:.6,clearcoatRoughness:.2},o));
const steel=(c=0x9aa1ab,r=.32)=>mP(c,{metalness:1,roughness:r}),brass=()=>mP(0xc9a45c,{metalness:1,roughness:.28}),blk=(r=.45)=>mP(0x0b0c10,{metalness:.2,roughness:r}),gls=(c=0x9fd8ff,o=.18)=>mP(c,{metalness:.1,roughness:.04,transparent:true,opacity:o,depthWrite:false});
const ms=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
function rbox(w,h,d,r=.03,b=.01){w-=2*b;h-=2*b;d=Math.max(.004,d-2*b);r=Math.min(r,w/2-.001,h/2-.001);const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:5});g.translate(0,0,-d/2);return g}
const woodTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#5b3a24';x.fillRect(0,0,256,256);for(let i=0;i<170;i++){x.strokeStyle=`rgba(${Math.random()<.5?'30,16,8':'120,80,50'},${.08+Math.random()*.14})`;x.lineWidth=.6+Math.random()*2;x.beginPath();let y=Math.random()*256;x.moveTo(0,y);for(let k=1;k<=8;k++){y+=(Math.random()-.5)*3;x.lineTo(k*32,y)}x.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t})();
const wood=(rx=1,ry=1)=>{const t=woodTex.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return mP(0xffffff,{map:t,roughness:.5,metalness:.05})};
const sTex=c=>{const t=new T.CanvasTexture(c);c._tex=t;t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
function pscene(bg,fog=[16,44]){const sc=new T.Scene();sc.background=new T.Color(bg);sc.fog=new T.Fog(bg,fog[0],fog[1]);sc.environment=ENV;return sc}
function spot(sc,c,i,x,y,z,tx=0,ty=0,tz=0,ang=.6,shadow=true){const l=new T.SpotLight(c,i,60,ang,.85,1.4);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);sc.add(l,l.target);if(shadow&&!MOB){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0004;l.shadow.radius=4}return l}
function plight(sc,c,i,x,y,z,d=20){const l=new T.PointLight(c,i,d,1.6);l.position.set(x,y,z);sc.add(l);return l}
function floor(sc,c=0x0f1217,r=.28,m=.35,s=40){const f=ms(new T.CircleGeometry(s,64),mP(c,{roughness:r,metalness:m}));f.rotation.x=-Math.PI/2;f.castShadow=false;sc.add(f);return f}
function halo(c,s,o=.35){const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:o}));sp.scale.setScalar(s);return sp}
/* screen: bezel + display (emissive, not tone-mapped) + faint glass reflection */
function screen(w,h,cv,o={}){const g=new T.Group(),tex=sTex(cv),bz=o.bezel??.04,dm=new T.MeshBasicMaterial({map:tex,toneMapped:false});
 g.add(ms(rbox(w+bz*2,h+bz*2,o.depth??.06,.05,.012),o.frame||steel(0x1a1c22,.35)));const d=new T.Mesh(new T.PlaneGeometry(w,h),dm);d.position.z=(o.depth??.06)/2+.001;g.add(d);
 const gl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.05,roughness:.03,metalness:0,depthWrite:false}));gl.position.z=(o.depth??.06)/2+.003;g.add(gl);g.userData={dm,tex};return g}
function camAt(cam,poses,u,k=1,ke=k){const n=poses.length-1;u=clamp(u,0,n);const i=Math.min(n-1,Math.floor(u)),e=sm(clamp((u-i-.18)/.64)),a=poses[i],b=poses[i+1];cam.position.copy(a[0]).lerp(b[0],e);const t=a[1].clone().lerp(b[1],e);const ka=(i===0||i===n)?ke:k,kb=(i+1===0||i+1===n)?ke:k,kv=ka+(kb-ka)*e;if(kv!==1)cam.position.sub(t).multiplyScalar(kv).add(t);cam.lookAt(t)}
/* ---------- 2D screen artwork (what is shown on the displays) ---------- */
const F=(w,s)=>`${w} ${s}px Inter,Arial,sans-serif`;
function rr(c,x,y,w,h,r,f,st){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.stroke()}}
function lg(c,x0,y0,x1,y1,a,b){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function tx(c,s,x,y,sz,col,w=600,al='left'){c.font=F(w,sz);c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(s,x,y)}
function lineChart(c,x,y,w,h,v,col,fill){c.beginPath();v.forEach((a,i)=>{const px=x+i*w/(v.length-1),py=y+h-a*h;i?c.lineTo(px,py):c.moveTo(px,py)});c.strokeStyle=col;c.lineWidth=4;c.lineJoin='round';c.stroke();if(fill){c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fillStyle=fill;c.fill()}}
function barsC(c,x,y,w,h,v,cols){const bw=w/v.length;v.forEach((a,i)=>rr(c,x+i*bw+bw*.12,y+h-a*h,bw*.76,a*h,5,Array.isArray(cols)?cols[i%cols.length]:cols))}
function donut(c,cx,cy,r,parts,cols,th=.28){let a=-Math.PI/2;parts.forEach((p,i)=>{c.beginPath();c.arc(cx,cy,r,a,a+p*6.283);c.strokeStyle=cols[i];c.lineWidth=r*th*2;c.stroke();a+=p*6.283})}
function label(txt,w=640,h=400,sub,bg='#0d1118',fg='#fff'){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,w,h);tx(c,txt,w/2,h/2,56,fg,700,'center');if(sub)tx(c,sub,w/2,h/2+44,24,'#8e9bb0',500,'center');return cv}
