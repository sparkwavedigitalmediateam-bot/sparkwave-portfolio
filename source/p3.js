/* ---------- Section 5: the digital command centre (process) ---------- */
const PN=['Discover','Strategise','Create','Execute','Optimise'],plab=$$('#plabel div');let lastAct=-2;
function stArt(i){const cv=document.createElement('canvas');cv.width=640;cv.height=400;const c=cv.getContext('2d');
 if(i===0){c.fillStyle='#0a1a1f';c.fillRect(0,0,640,400);donut(c,170,230,84,[.42,.33,.25],['#2fc7b0','#f0b84b','#6f8cff'],.24);[.8,.6,.45,.3].forEach((v,k)=>{rr(c,330,130+k*46,270,20,10,'rgba(255,255,255,.07)');rr(c,330,130+k*46,270*v,20,10,['#2fc7b0','#f0b84b','#6f8cff','#e0709a'][k])});tx(c,'Audience & market',28,100,22,'#cfeee8',600)}
 else if(i===1){c.fillStyle='#120f20';c.fillRect(0,0,640,400);for(let r=0;r<6;r++){tx(c,['Brand','Channels','Content','Ads','Web','Reporting'][r],28,114+r*44,15,'#a49bc8',600);rr(c,130+((r*71)%170),98+r*44,150+((r*53)%140),20,10,['#8d6bff','#f0a04b','#2fc7b0','#d4478f','#6f8cff','#8d6bff'][r])}[[310,80],[470,170],[560,300]].forEach(([x,y])=>{c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle='#fff';c.fillRect(-7,-7,14,14);c.restore()});tx(c,'Strategy roadmap',28,76,22,'#e7e0ff',600)}
 else ART[[8,2,11][i-2]](c);
 rr(c,16,10,190,32,16,'rgba(0,0,0,.6)');tx(c,`0${i+1}  ${PN[i].toUpperCase()}`,111,32,17,'#fff',700,'center');return cv}
function wallArt(){const cv=document.createElement('canvas');cv.width=1280;cv.height=480;const c=cv.getContext('2d');c.fillStyle=lg(c,0,0,1280,480,'#08111f','#150f24');c.fillRect(0,0,1280,480);
 for(let i=0;i<900;i++){const x=40+Math.random()*560,y=30+Math.random()*250;if(Math.hypot(x-320,y-150)<190+Math.sin(x*.05)*30){c.fillStyle=Math.random()<.08?'#f0b84b':'rgba(80,200,220,.55)';c.fillRect(x,y,3,3)}}
 rr(c,640,24,300,150,14,'rgba(255,255,255,.05)');lineChart(c,660,50,260,100,[.2,.3,.25,.5,.45,.7,.8],'#2fd0e8','rgba(47,208,232,.15)');rr(c,960,24,290,150,14,'rgba(255,255,255,.05)');barsC(c,976,44,258,110,[.5,.7,.4,.9,.6,.8,.5],['#8d6bff','#f0a04b']);
 rr(c,640,190,300,130,14,'rgba(255,255,255,.05)');donut(c,790,258,48,[.4,.35,.25],['#2fc7b0','#f0b84b','#8d6bff'],.22);rr(c,960,190,290,130,14,'rgba(255,255,255,.05)');lineChart(c,976,212,258,90,[.6,.5,.7,.62,.85,.8,.95],'#f0b84b');
 rr(c,40,300,560,150,14,'rgba(255,255,255,.05)');for(let k=0;k<5;k++){rr(c,60,318+k*26,300-k*34,12,6,['#2fd0e8','#8d6bff','#f0b84b','#2fc7b0','#e0709a'][k])}rr(c,640,336,610,114,14,'rgba(255,255,255,.05)');lineChart(c,660,356,570,76,[.3,.35,.5,.45,.7,.66,.9],'#6f8cff','rgba(111,140,255,.14)');
 c.strokeStyle='#000';c.lineWidth=6;for(let i=1;i<4;i++){c.beginPath();c.moveTo(i*320,0);c.lineTo(i*320,480);c.stroke()}c.beginPath();c.moveTo(0,240);c.lineTo(1280,240);c.stroke();return cv}
const procS=stage('c-proc',s=>{
 const sc=pscene(0x090b11,[16,38]),cam=new T.PerspectiveCamera(40,1,.1,80);floor(sc,0x0d1016,.2,.5,30);
 const room=new T.Mesh(new T.CylinderGeometry(15,15,14,48,1,true),mP(0x0a0d13,{roughness:.9,side:T.BackSide}));room.position.y=6;sc.add(room);
 const wall=screen(10.4,3.9,wallArt(),{depth:.12,bezel:.08});wall.position.set(0,3.2,-5.6);sc.add(wall);
 sc.add(ms(rbox(11.4,.22,.5,.05),steel(0x20242c,.4),0,1.15,-5.5));
 for(let k=-1;k<=1;k++)sc.add(ms(rbox(10,.1,.3,.03),new T.MeshBasicMaterial({color:new T.Color(1,.93,.82).multiplyScalar(3),toneMapped:false}),0,6.4,k*3-1.5));
 const st=[],ledM=[],gw=[0x8fe3d4,0xb59cff,0xffb25a,0x78a6ff,0x7fe0a4];
 PN.forEach((nm,i)=>{const x=-4.8+i*2.4,z=.5+Math.abs(x)*.1,g=new T.Group();g.position.set(x,0,z);g.rotation.y=-x*.035;
  const tp=rbox(2.1,1.05,.06,.03);tp.rotateX(-Math.PI/2);g.add(ms(tp,mP(0x1a1e26,{roughness:.3,metalness:.6}),0,.76,0),ms(rbox(2.0,.7,.05,.02),mP(0x12151b,{roughness:.5,metalness:.4}),0,.38,-.4),ms(rbox(.06,.76,.95,.015),steel(0x2a2e37,.4),-.98,.38,0),ms(rbox(.06,.76,.95,.015),steel(0x2a2e37,.4),.98,.38,0));
  const m=screen(1.5,.9,stArt(i),{depth:.05,bezel:.03});m.position.set(0,1.35,-.3);m.rotation.x=-.08;g.add(m);
  [-1,1].forEach(k=>{const sm2=screen(.78,.5,art([9,5,3,6,7][(i+(k>0?2:0))%5],400,250),{depth:.04,bezel:.025});sm2.position.set(k*1.18,1.22,-.15);sm2.rotation.y=-k*.5;g.add(sm2)});
  g.add(ms(new T.CylinderGeometry(.04,.06,.45,16),steel(0x333,.3),0,1.0,-.34));const kb=rbox(.8,.26,.022,.02);kb.rotateX(-Math.PI/2);g.add(ms(kb,mP(0x2a2d34,{metalness:.5,roughness:.45}),0,.8,.2));
  const led=ms(new T.SphereGeometry(.035,12,8),new T.MeshBasicMaterial({color:0xd23a2e,toneMapped:false}),.9,.81,.42);g.add(led);ledM.push(led.material);
  const ch=new T.Group();ch.position.set(0,0,1.15);ch.rotation.y=Math.PI+(Math.sin(i*2)*.15);const fab=mP(0x20252f,{roughness:.9}),sg=rbox(.56,.56,.1,.07);sg.rotateX(-Math.PI/2);ch.add(ms(sg,fab,0,.5,0),ms(rbox(.54,.66,.08,.07),fab,0,.9,.28),ms(new T.CylinderGeometry(.035,.035,.38),steel(0x666,.3),0,.28,0));for(let k=0;k<5;k++){const l=ms(rbox(.05,.04,.28,.01),blk(.4),Math.sin(k*1.257)*.14,.07,Math.cos(k*1.257)*.14);l.rotation.y=-k*1.257;ch.add(l)}g.add(ch);
  const gl=plight(sc,gw[i],0,x,1.6,z+.8,5);sc.add(g);st.push({m:m.userData.dm,sm:g.children.filter(o=>o.userData&&o.userData.dm).map(o=>o.userData.dm),gl,x,z})});
 sc.add(ms(rbox(15,.25,.08,.02).rotateX(-Math.PI/2),steel(0x1c1f26,.5),0,.04,-1.6));
 const cab=mP(0x08090c,{roughness:.55,metalness:.2});PN.forEach((n,i)=>{const x=st[i].x,z=st[i].z,cv=new T.CatmullRomCurve3([V3(x+.3,.03,z-.45),V3(x+.4,.03,z-1),V3(x+.1,.03,-1.5),V3(x,.05,-1.6)]);sc.add(ms(new T.TubeGeometry(cv,24,.02,6),cab))});
 [-1,1].forEach(k=>{sc.add(ms(new T.TubeGeometry(new T.CatmullRomCurve3([V3(k*6.4,.05,-1.6),V3(k*6.9,.05,-2.6),V3(k*7.1,.05,-3.6),V3(k*7.2,.2,-4.4)]),24,.035,6),cab));
  const rk=new T.Group();rk.position.set(k*7.2,1.7,-4.9);rk.add(ms(rbox(1.1,3.4,1,.04),mP(0x0c0d11,{metalness:.6,roughness:.35})));for(let r=0;r<12;r++){rk.add(ms(rbox(.9,.12,.04,.01),steel(0x23262e,.4),0,-1.5+r*.26,.5));for(let l=0;l<3;l++)rk.add(ms(new T.SphereGeometry(.018,8,6),new T.MeshBasicMaterial({color:[0x3cd08a,0xf0b84b,0x4c8dff][(r+l)%3],toneMapped:false}),-.3+l*.08,-1.5+r*.26,.53))}sc.add(rk)});
 spot(sc,0xfff0dc,2.2,-3,8,5,-2,.8,0,.8);spot(sc,0xd8e6ff,1.6,4,8,4,3,.8,0,.8,false);plight(sc,0x8d6bff,.8,0,4,-5,16);
 const poses=[[V3(0,3.9,9.8),V3(0,1.9,-2.6)]];st.forEach(o=>poses.push([V3(o.x*.85,2.15,o.z+3.5),V3(o.x,1.3,o.z)]));poses.push([V3(0,5.2,10.8),V3(0,1.8,-3)]);
 return{scene:sc,camera:cam,update(t,p){const u=clamp(p,0,.9999)*6,z=zm(s);let near=Math.round(u)-1;if(near<0||near>4||Math.abs(u-Math.round(u))>.45)near=-1;
  {const fk=fitK(s,3.8,3.7);camAt(cam,poses,u,fk,Math.min(fk,1.6))}cam.position.x+=Math.sin(t*.25)*.06;
  const w=.12+.88*seg(u,0,1.2);wall.userData.dm.color.setScalar(w);
  st.forEach((o,i)=>{const on=seg(u,i+.05,i+.85);o.m.color.setScalar(.05+.95*on);o.sm.forEach(d=>d.color.setScalar(.05+.95*on));o.gl.intensity=1.1*on;ledM[i].color.setHex(0xd23a2e).lerp(new T.Color(0x3cd08a),on)});
  if(near!==lastAct){lastAct=near;plab.forEach((d,i)=>{d.classList.toggle('on',near>=0&&i===near);if(near>=0&&i===near&&d.parentNode.scrollWidth>d.parentNode.clientWidth+2){const pn=d.parentNode;pn.scrollTo({left:d.offsetLeft-(pn.clientWidth-d.offsetWidth)/2,behavior:R?'auto':'smooth'})}})}}}},true);
bind(procS,$('#procPin'));
