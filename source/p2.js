/* ---------- Section 3: holographic brain ---------- */
const brainS=stage('c-brain',s=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.1,100),N=300,pts=[];
 while(pts.length<N){const th=Math.random()*6.283,ph=Math.acos(2*Math.random()-1);let x=Math.sin(ph)*Math.cos(th),y=Math.cos(ph),z=Math.sin(ph)*Math.sin(th);
  const r=1+.1*Math.sin(5*x+3*y)*Math.cos(4*z);x=x*1.9*r;y=y*1.35*r;z=z*1.5*r;if(y<-.5)y=-.5+(y+.5)*.5;x+=Math.sign(x)*.1;pts.push(new T.Vector3(x,y,z))}
 pts.sort((a,b)=>a.length()-b.length());
 const ek=new Set(),E=[];pts.forEach((a,i)=>{pts.map((b,j)=>[a.distanceTo(b),j]).sort((u,v)=>u[0]-v[0]).slice(1,4).forEach(([d,j])=>{if(d<.8){const k=Math.min(i,j)+'_'+Math.max(i,j);if(!ek.has(k)){ek.add(k);E.push([Math.min(i,j),Math.max(i,j)])}}})});
 E.sort((a,b)=>a[1]-b[1]);
 const lp=new Float32Array(E.length*6),lc=new Float32Array(E.length*6),c1=new T.Color(0x00E4ED),c2=new T.Color(0x007CE8),cc=new T.Color();
 E.forEach(([a,b],i)=>{[a,b].forEach((n,k)=>{const p=pts[n];lp.set([p.x,p.y,p.z],i*6+k*3);cc.copy(c1).lerp(c2,clamp((p.y+1.4)/2.8));lc.set([cc.r,cc.g,cc.b],i*6+k*3)})});
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(lp,3));lg.setAttribute('color',new T.BufferAttribute(lc,3));
 const lines=new T.LineSegments(lg,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));
 const npos=new Float32Array(N*3);pts.forEach((p,i)=>p.toArray(npos,i*3));const ng=new T.BufferGeometry();ng.setAttribute('position',new T.BufferAttribute(npos,3));
 const nodes=new T.Points(ng,new T.PointsMaterial({color:0x7ff6ff,size:.09,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 const shell=mesh(new T.IcosahedronGeometry(1,3),new T.MeshBasicMaterial({color:0x007CE8,wireframe:true,transparent:true,opacity:.07}));shell.scale.set(2.1,1.5,1.65);
 const pu=[...Array(26)].map(()=>({e:Math.floor(Math.random()*E.length),t:Math.random(),v:.4+Math.random()*.8})),pp=new Float32Array(26*3),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));
 const pulses=new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.16,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pulses.frustumCulled=false;
 const g=new T.Group();g.add(lines,nodes,shell,pulses);scene.add(g);
 return{scene,camera,update(t,p,dt){const k=seg(p,0,.85),cnt=Math.max(2,Math.floor(k*N));let ec=0;while(ec<E.length&&E[ec][1]<cnt)ec++;
  lg.setDrawRange(0,ec*2);ng.setDrawRange(0,cnt);
  pu.forEach((u,i)=>{if(ec<1){pp.set([0,0,-99],i*3);return}u.t+=dt*u.v;if(u.t>1){u.t=0;u.e=Math.floor(Math.random()*ec)}if(u.e>=ec)u.e=Math.floor(Math.random()*ec);const[a,b]=E[u.e];pp.set(pts[a].clone().lerp(pts[b],u.t).toArray(),i*3)});pg.attributes.position.needsUpdate=true;
  g.rotation.y=R?.5:t*.22+p*1.5;g.rotation.x=.12;camera.position.set(0,.2,7.2*zm(s));camera.lookAt(0,0,0)}}});
bind(brainS,$('#c-brain'),'top 90%','center 40%');
/* ---------- Section 4: the studio (all 12 services, equal screens) ---------- */
const SCOL=['#e0709a','#9b7bff','#4c8dff','#f2b84b','#e5534b','#3fc6a8','#7f8cff','#f0a030','#ff8a65','#8d6bff','#e8a23a','#2fd0e8'];
const svcPin=$('#svcPin'),svcInfo=$('#svcInfo');let svcAct=-2;
const goSvc=i=>{const r=svcPin.getBoundingClientRect(),top=r.top+scrollY,span=svcPin.offsetHeight-innerHeight;scrollTo({top:top+(i+1)/13*span+2,behavior:R?'auto':'smooth'})};
$('#svcgrid').innerHTML=SVC.map((x,i)=>`<article class="svc rv" id="svc-${i}" style="--ac:${SCOL[i]}" tabindex="0" data-i="${i}"><canvas width="320" height="200" aria-hidden="true"></canvas><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join('');
$$('#svcgrid .svc').forEach((a,i)=>{const c=a.querySelector('canvas'),sc=svcArt(i,320,200);c.getContext('2d').drawImage(sc,0,0);sc._after=()=>c.getContext('2d').drawImage(sc,0,0);a.onclick=()=>goSvc(i)});
const svcS=stage('c-svc',s=>{
 const sc=pscene(0x090b10,[14,34]),cam=new T.PerspectiveCamera(40,1,.1,80);floor(sc,0x101319,.22,.4,30);
 const room=new T.Mesh(new T.CylinderGeometry(13,13,12,48,1,true),mP(0x0c0f15,{roughness:.9,side:T.BackSide}));room.position.y=5.5;sc.add(room);
 const Rr=5.6,sd=[],poses=[[V3(0,2.5,6.2),V3(0,1.9,-3.6)]],ang=k=>(k-2.5)*.38;
 SVC.forEach((x,i)=>{const row=i<6?0:1,k=i%6,a=ang(k),y=row?1.2:3.0,g=new T.Group();g.position.set(Math.sin(a)*Rr,y,-Math.cos(a)*Rr);g.rotation.y=-a;
  const scr=screen(2.3,1.44,svcArt(i),{depth:.07});g.add(scr);const hl=halo(new T.Color(SCOL[i]),6,.28);hl.position.z=-.5;g.add(hl);
  const len=8-y-.8;[-.9,.9].forEach(dx=>g.add(ms(new T.CylinderGeometry(.007,.007,len),steel(0x888d96,.4),dx,.8+len/2,-.03)));
  g.add(ms(rbox(2.0,.035,.05,.01),mP(new T.Color(SCOL[i]).multiplyScalar(.9),{emissive:new T.Color(SCOL[i]),emissiveIntensity:.9,roughness:.4}),0,-.84,.03));
  sc.add(g);sd.push(scr.userData.dm);const d=V3(-Math.sin(a),0,Math.cos(a));poses.push([g.position.clone().addScaledVector(d,3.1).add(V3(0,.05,0)),g.position.clone()])});
 poses.push(poses[0]);
 /* desk, workstation, camera tripod and chair */
 const dk=new T.Group();dk.position.set(0,0,1.3);sc.add(dk);const tp=rbox(4.8,1.3,.07,.04);tp.rotateX(-Math.PI/2);dk.add(ms(tp,wood(2,1),0,.78,0));
 [-2.2,2.2].forEach(x=>dk.add(ms(rbox(.08,.78,1.1,.02),steel(0x20232a,.4),x,.39,0)));
 const mon=screen(1.5,.9,art(12),{depth:.04,bezel:.03});mon.position.set(0,1.38,-.3);mon.rotation.x=-.05;dk.add(mon);dk.add(ms(new T.CylinderGeometry(.05,.07,.5,16),steel(0xb9bec8,.25),0,1.0,-.36),ms(new T.CylinderGeometry(.34,.36,.025,32),steel(0xb9bec8,.25),0,.83,-.3));
 const kb=rbox(.95,.3,.025,.02);kb.rotateX(-Math.PI/2);dk.add(ms(kb,mP(0xd9dce2,{metalness:.6,roughness:.4}),0,.83,.2),ms(new T.SphereGeometry(.07,20,12).scale(1,.45,1.5),mP(0xd9dce2,{metalness:.6,roughness:.35}),.75,.83,.22));
 dk.add(ms(new T.CylinderGeometry(.06,.05,.1,20),mPh(0xf1ece2,{roughness:.3}),-1.2,.86,.15));const hd=ms(new T.TorusGeometry(.03,.008,8,16),mPh(0xf1ece2),-1.14,.86,.15);dk.add(hd);
 const lp=new T.Group();lp.position.set(1.7,.82,-.1);lp.add(ms(new T.CylinderGeometry(.14,.16,.03,24),blk(.3),0,.015,0),ms(new T.CylinderGeometry(.012,.012,.6),steel(0x222,.3),0,.3,0));const ar=ms(new T.CylinderGeometry(.012,.012,.5),steel(0x222,.3),-.12,.78,0);ar.rotation.z=1;lp.add(ar);const sh=ms(new T.ConeGeometry(.16,.2,24,1,true),mP(0xd4a24a,{metalness:.8,roughness:.3,side:T.DoubleSide}),-.34,.78,0);sh.rotation.z=1.2;lp.add(sh);dk.add(lp);const lamp=plight(sc,0xffb865,1.1,1.3,2.2,1.1,6);
 const ch=new T.Group();ch.position.set(0,0,2.5);ch.rotation.y=.25;const fab=mP(0x1d2330,{roughness:.9});const stg=rbox(.6,.6,.1,.08);stg.rotateX(-Math.PI/2);ch.add(ms(stg,fab,0,.55,0),ms(rbox(.58,.7,.08,.08),fab,0,.95,.3),ms(new T.CylinderGeometry(.04,.04,.4),steel(0x777,.3),0,.3,0));for(let k=0;k<5;k++){const l=ms(rbox(.05,.04,.3,.01),blk(.4),Math.sin(k*1.257)*.15,.08,Math.cos(k*1.257)*.15);l.rotation.y=-k*1.257;ch.add(l)}sc.add(ch);
 const tr=new T.Group();tr.position.set(-3.1,0,1.1);for(let k=0;k<3;k++){const a=k*2.094,l=ms(new T.CylinderGeometry(.012,.018,1.6),steel(0x15171c,.4),Math.sin(a)*.32,.8,Math.cos(a)*.32);l.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2);tr.add(l)}tr.add(ms(new T.CylinderGeometry(.07,.07,.12),blk(.3),0,1.6,0),ms(rbox(.36,.3,.55,.04),blk(.4),0,1.82,0),ms(new T.CylinderGeometry(.11,.12,.32,24).rotateX(Math.PI/2),blk(.25),0,1.82,.42),ms(new T.CircleGeometry(.095,24),mP(0x2b4a8a,{metalness:.9,roughness:.05}),0,1.82,.585),ms(rbox(.04,.04,.1,.01),mP(0xd23a2e,{emissive:0xd23a2e,emissiveIntensity:.8}),.12,1.99,.1));sc.add(tr);
 spot(sc,0xffe2bd,2.6,2,9,6,0,1.5,-2,.7);plight(sc,0x6fe3ff,.8,-6,3,-1,22);plight(sc,0xa58bff,.8,6,3,-1,22);
 const dim=sd.map(()=>1);
 return{scene:sc,camera:cam,update(t,p){const u=clamp(p,0,.9999)*13,z=zm(s);let near=Math.round(u)-1;if(near<0||near>11||Math.abs(u-Math.round(u))>.42)near=-1;
  camAt(cam,poses,u,fitK(s,2.65,3.1));const dp=cam.position;cam.position.set(dp.x+Math.sin(t*.3)*.05,dp.y+Math.cos(t*.4)*.03,dp.z);
  sd.forEach((m,i)=>{const tgt=near<0||near===i?1:.3;dim[i]+=(tgt-dim[i])*.1;m.color.setScalar(dim[i])});
  if(near!==svcAct){svcAct=near;svcInfo.style.opacity=near<0?0:1;if(near>=0)svcInfo.innerHTML=`<small style="color:${SCOL[near]}">${near+1} of 12</small><h3 style="color:${SCOL[near]}">${SVC[near][0]}</h3><p>${SVC[near][1]}</p>`}}}},true);
bind(svcS,svcPin);
