/* ---------- Section 6: production stage (creative studio) ---------- */
function lathe(pts,m,seg=32){const g=new T.LatheGeometry(pts.map(a=>new T.Vector2(a[0],a[1])),seg);return ms(g,m)}
function tripod(h=1.6,m){const g=new T.Group();for(let k=0;k<3;k++){const a=k*2.094,l=ms(new T.CylinderGeometry(.012,.018,h),m,Math.sin(a)*.32,h/2,Math.cos(a)*.32);l.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2);g.add(l)}return g}
function cineCam(){const g=new T.Group(),b=blk(.4),sm=steel(0x1b1d22,.35);g.add(tripod(1.5,sm),ms(new T.CylinderGeometry(.07,.07,.12),b,0,1.5,0));const bd=new T.Group();bd.position.y=1.72;
 bd.add(ms(rbox(.36,.3,.55,.04),b),ms(rbox(.3,.04,.3,.01),sm,0,.17,0),ms(rbox(.4,.3,.22,.03),mP(0x15171c,{metalness:.5,roughness:.4}),0,0,.38),ms(new T.CylinderGeometry(.12,.13,.3,32).rotateX(Math.PI/2),blk(.22),0,0,.6),ms(new T.CircleGeometry(.105,32),mP(0x24418a,{metalness:.9,roughness:.03,envMapIntensity:2.4}),0,0,.755),ms(rbox(.05,.2,.16,.01),steel(0x7b808a,.3),.22,0,-.05),ms(rbox(.04,.04,.1,.01),mP(0xd23a2e,{emissive:0xd23a2e,emissiveIntensity:.8}),.1,.19,.1));g.add(bd);return g}
function softbox(c){const g=new T.Group(),f=blk(.5);g.add(ms(rbox(1.5,2.0,.3,.05),f,0,2.1,0),ms(new T.PlaneGeometry(1.3,1.8),new T.MeshBasicMaterial({color:new T.Color(...c).multiplyScalar(3.2),toneMapped:false}),0,2.1,.16),ms(new T.CylinderGeometry(.02,.02,2.2),steel(0x333,.4),0,1.1,-.1));for(let k=0;k<3;k++){const a=k*2.094+.5,l=ms(new T.CylinderGeometry(.015,.015,.7),steel(0x333,.4),Math.sin(a)*.3,.08,Math.cos(a)*.3-.1);l.rotation.set(Math.cos(a)*1.2,0,-Math.sin(a)*1.2);g.add(l)}return g}
const studS=stage('c-studio',s=>{
 const sc=pscene(0x120a18,[12,30]),cam=new T.PerspectiveCamera(38,1,.1,60);floor(sc,0x1c1124,.22,.45,14);
 const cyc=new T.Mesh(new T.CylinderGeometry(9,9,9,48,1,true,Math.PI*.2,Math.PI*1.6),mP(0x3a2147,{roughness:.85,side:T.BackSide}));cyc.position.y=4.4;cyc.receiveShadow=true;sc.add(cyc);
 const led=screen(4.4,2.45,label('Your work, in motion',1280,712,'Add your best project here','#120d1c'),{depth:.12,bezel:.07});led.position.set(0,2.15,-4.6);sc.add(led);
 const cc=cineCam();cc.position.set(-1.7,0,.8);cc.rotation.y=.55;sc.add(cc);
 const s1=softbox([1,.88,.7]);s1.position.set(3.4,0,-.6);s1.rotation.y=-.9;sc.add(s1);const s2=softbox([.8,.85,1]);s2.position.set(-4,0,-2);s2.rotation.y=.8;sc.add(s2);
 const ab=ms(rbox(.7,.5,.5,.03),wood(1,1),1.3,.25,1.3);ab.rotation.y=.4;sc.add(ab);const cl=new T.Group();cl.position.set(1.3,.56,1.3);cl.rotation.y=.4;const stp=document.createElement('canvas');stp.width=128;stp.height=32;const sx=stp.getContext('2d');for(let i=0;i<8;i++){sx.fillStyle=i%2?'#f3f3f3':'#111';sx.fillRect(i*16,0,16,32)}
 cl.add(ms(rbox(.56,.4,.03,.01),blk(.5),0,.2,0));const top=ms(rbox(.56,.08,.03,.01),mP(0xffffff,{map:sTex(stp),roughness:.5}),0,.44,0);top.rotation.z=.18;top.position.x=-.03;cl.add(top);sc.add(cl);
 const mp=new T.Group();mp.position.set(-.5,0,2);mp.add(ms(new T.CylinderGeometry(.02,.02,1.3),steel(0x333,.4),0,.65,0),ms(new T.CylinderGeometry(.22,.26,.04,24),steel(0x222,.4),0,.02,0));const mo=screen(.95,.6,art(1),{depth:.04,bezel:.03});mo.position.set(0,1.45,0);mo.rotation.y=-.4;mp.add(mo);sc.add(mp);
 const bm=new T.Group();bm.position.set(.4,2.9,.4);const po=ms(new T.CylinderGeometry(.012,.012,3),steel(0x222,.3),0,0,0);po.rotation.z=1.15;po.position.set(-.8,.5,0);bm.add(po,ms(new T.SphereGeometry(.09,20,16).scale(1,1.6,1),mP(0x4a4d55,{roughness:1}),.35,-.25,0));sc.add(bm);
 spot(sc,0xffd9ad,2.8,4.2,6,3,0,1,-.5,.55);spot(sc,0xc8d8ff,1.8,-4.6,5.5,-1,0,1,0,.6,false);plight(sc,0xa58bff,1,0,3,-3.5,12);plight(sc,0x56e0d0,.6,2.5,1,2,9);
 return{scene:sc,camera:cam,update(t,p){const a=-.55+p*1.1,z=zm(s);cam.position.set(Math.sin(a)*7.4,2.3,Math.cos(a)*7.4*z);cam.lookAt(0,1.4,-.6);bm.rotation.y=Math.sin(t*.3)*.08}}},true);
bind(studS,$('#c-studio'),'top 90%','bottom 20%');
/* ---------- Section 7: portfolio gallery with floating displays ---------- */
function phoneArt(i,tag){const cv=document.createElement('canvas');cv.width=360;cv.height=720;const c=cv.getContext('2d');c.fillStyle=lg(c,0,0,0,720,'#14121c','#251a30');c.fillRect(0,0,360,720);tx(c,tag,180,78,30,'#fff',700,'center');c.drawImage(art(i),0,0,640,400,20,130,320,200);c.drawImage(art((i+4)%12),0,0,640,400,20,350,320,200);rr(c,20,570,320,50,25,'rgba(255,255,255,.1)');tx(c,'Your project here',180,602,20,'#cfd6e6',600,'center');return cv}
const galS=stage('c-gallery',s=>{
 const sc=pscene(0x0b0b0f,[12,32]),cam=new T.PerspectiveCamera(38,1,.1,60);floor(sc,0x14151a,.18,.5,16);
 for(let k=-14;k<=14;k++)sc.add(ms(rbox(.28,7,.2,.02),wood(.3,3),k*.34,3.5,-4.2));
 const items=[],mk=(sg,x,y,z,ry,fl)=>{sg.position.set(x,y,z);sg.rotation.y=ry;sc.add(sg);items.push({g:sg,y,fl});return sg};
 mk(screen(3.6,2.25,art(1),{depth:.09,bezel:.05,frame:steel(0xb8bdc7,.28)}),0,2.3,-1.8,0,0);
 mk(screen(1.6,1.0,art(2),{depth:.05,bezel:.04,frame:steel(0xc9ccd4,.25)}),-3.3,1.9,-.9,.5,1);mk(screen(1.6,1.0,art(9),{depth:.05,bezel:.04,frame:steel(0xc9ccd4,.25)}),3.3,1.9,-.9,-.5,2);
 mk(screen(.7,1.4,phoneArt(0,'Social'),{depth:.05,bezel:.035,frame:steel(0x2a2c33,.3)}),-1.9,1.2,1.1,.25,3);mk(screen(.7,1.4,phoneArt(3,'Campaign'),{depth:.05,bezel:.035,frame:steel(0x2a2c33,.3)}),1.9,1.2,1.1,-.25,4);
 spot(sc,0xffe2bd,2.6,0,8,5,0,1.8,-1,.6);spot(sc,0xb8ccff,1.4,-6,5,2,-2,1.8,-1,.5,false);plight(sc,0xf0a050,.6,3,2,-3,10);plight(sc,0x8d6bff,.6,-4,3,-3,10);
 return{scene:sc,camera:cam,update(t,p){items.forEach(o=>{o.g.position.y=o.y+Math.sin(t*.8+o.fl)*.07*(R?0:1);o.g.rotation.x=Math.sin(t*.5+o.fl)*.015});const z=zm(s);cam.position.set(Math.sin(t*.15)*.8+(p-.5)*2,2.2,8.2*z);cam.lookAt(0,1.8,-1)}}},true);
bind(galS,$('#c-gallery'),'top 90%','bottom 20%');
