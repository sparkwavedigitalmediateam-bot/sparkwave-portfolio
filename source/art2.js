/* ---------- Screen interfaces: visual recreations inspired by real software. Placeholder data only (X / XX). No live accounts. ---------- */
const fr=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
const rf=(c,x,y,w,h,r,k,st,lw=1)=>{c.lineWidth=lw;rr(c,x,y,w,h,r,k,st)};
const ci=(c,x,y,r,k,st,lw=1)=>{c.beginPath();c.arc(x,y,r,0,6.2832);if(k){c.fillStyle=k;c.fill()}if(st){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}};
const ln=(c,x1,y1,x2,y2,k,lw=1)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=k;c.lineWidth=lw;c.stroke()};
const tt=(c,s,x,y,sz,k,w=500,al='left')=>tx(c,s,x,y,sz,k,w,al);
const lc=(c,x,y,w,h,v,k,lw=2,fill)=>{c.beginPath();v.forEach((a,i)=>{const px=x+i*w/(v.length-1),py=y+h-a*h;i?c.lineTo(px,py):c.moveTo(px,py)});c.strokeStyle=k;c.lineWidth=lw;c.lineJoin='round';c.stroke();if(fill){c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fillStyle=fill;c.fill()}};
const bars=(c,x,y,w,h,v,k,gap=.3)=>{const bw=w/v.length;v.forEach((a,i)=>{c.fillStyle=Array.isArray(k)?k[i%k.length]:k;c.fillRect(x+i*bw+bw*gap/2,y+h-a*h,bw*(1-gap),a*h)})};
const ring=(c,cx,cy,r,parts,cols,lw)=>{let a=-Math.PI/2;parts.forEach((p,i)=>{c.beginPath();c.arc(cx,cy,r,a,a+p*6.2832-.03);c.strokeStyle=cols[i];c.lineWidth=lw;c.stroke();a+=p*6.2832})};
const wave=(c,x,y,w,h,k,sd)=>{c.strokeStyle=k;c.lineWidth=1;c.beginPath();for(let i=0;i<w;i+=2){const a=(Math.abs(Math.sin(i*.31+sd))*.6+Math.abs(Math.sin(i*.07+sd*2))*.4)*h/2;c.moveTo(x+i,y+h/2-a);c.lineTo(x+i,y+h/2+a)}c.stroke()};
const tri=(c,a,b,d,k)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...d);c.closePath();c.fillStyle=k;c.fill()};
const chip=(c,s,x,y,sz,fg,bg,px=6,h=sz+7)=>{c.font=F(600,sz);const w=c.measureText(s).width+px*2;rf(c,x,y,w,h,h/2,bg);tt(c,s,x+px,y+h-(h-sz)/2-1.5,sz,fg,600);return w};
const stat=(c,x,y,n,l,sz,a,b)=>{tt(c,n,x,y,sz,a,700);c.font=F(700,sz);const w=c.measureText(n).width;tt(c,l,x+w+3,y,sz,b,400);return w+3+(c.font=F(400,sz),c.measureText(l).width)};
/* generic photo-like thumbnail (variants 0-5) */
function tile(c,x,y,w,h,k){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const P=[['#ff9a5a','#d4478f'],['#1f9aa0','#0f4f6b'],['#7b5cff','#e15ca8'],['#5aa9ff','#2a3f9c'],['#f6c453','#e8567a'],['#31c7b0','#3b6fe0']][k%6];c.fillStyle=lg(c,x,y,x+w,y+h,P[0],P[1]);c.fillRect(x,y,w,h);
 if(k%3===0){ci(c,x+w*.68,y+h*.36,h*.16,'rgba(255,240,210,.9)');c.fillStyle='rgba(30,10,40,.55)';c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+h*.72);c.quadraticCurveTo(x+w*.3,y+h*.5,x+w*.55,y+h*.78);c.quadraticCurveTo(x+w*.8,y+h*.6,x+w,y+h*.75);c.lineTo(x+w,y+h);c.fill()}
 else if(k%3===1){rf(c,x+w*.3,y+h*.34,w*.4,h*.46,h*.05,'rgba(255,255,255,.92)');c.beginPath();c.arc(x+w*.5,y+h*.34,w*.1,Math.PI,0);c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=Math.max(2,h*.025);c.stroke();tt(c,'NEW',x+w*.5,y+h*.62,h*.1,P[1],800,'center')}
 else{tt(c,'SALE',x+w*.5,y+h*.5,h*.2,'#fff',800,'center');tt(c,'UP TO 50%',x+w*.5,y+h*.66,h*.085,'rgba(255,255,255,.85)',600,'center');ci(c,x+w*.82,y+h*.2,h*.1,'rgba(255,255,255,.25)')}c.restore()}
function art(i,w=MOB?640:960,h=MOB?400:600){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.scale(w/640,h/400);ART[i](c);return cv}
const ART=[
/* 0 Social media management: Instagram-style profile */
(c)=>{fr(c,0,0,640,400,'#ffffff');ln(c,0,34,640,34,'#dbdbdb');tt(c,'Instagram',22,25,21,'#262626',700);rf(c,236,8,168,20,10,'#efefef');ci(c,252,18,4,null,'#8e8e8e',1.4);tt(c,'Search',264,22,10,'#8e8e8e',400);
 [0,1,2,3].forEach(i=>rf(c,462+i*28,11,14,14,i===2?7:3,null,'#262626',1.4));ci(c,616,18,9,lg(c,607,9,625,27,'#ff9a5a','#d4478f'));
 const g=c.createLinearGradient(110,60,190,140);g.addColorStop(0,'#feda75');g.addColorStop(.35,'#fa7e1e');g.addColorStop(.65,'#d62976');g.addColorStop(1,'#962fbf');ci(c,150,102,41,null,g,3);ci(c,150,102,37,'#fff');ci(c,150,102,34,lg(c,116,68,184,136,'#00E4ED','#007CE8'));tt(c,'YB',150,110,22,'#fff',800,'center');
 tt(c,'yourbrand',216,82,18,'#262626',500);ci(c,317,77,5.5,'#0095f6');tt(c,'✓',317,80.5,8,'#fff',800,'center');rf(c,340,66,66,26,6,'#0095f6');tt(c,'Follow',373,83,11,'#fff',600,'center');rf(c,412,66,70,26,6,'#efefef');tt(c,'Message',447,83,11,'#262626',600,'center');rf(c,488,66,28,26,6,'#efefef');[0,1,2].forEach(i=>ci(c,495+i*6.5,79,1.5,'#262626'));
 let x=216;[['X','posts'],['XX','followers'],['X','following']].forEach(([n,l])=>{x+=stat(c,x,118,n,l,12,'#262626','#262626')+16});
 tt(c,'Your Brand',216,138,12,'#262626',700);tt(c,'Digital marketing agency',216,152,11,'#737373',400);tt(c,'We turn ideas into growth.',216,166,11,'#262626',400);tt(c,'Strategy  ·  Creative  ·  Ads',216,179,11,'#262626',400);tt(c,'yourbrand.com',216,193,11,'#00376b',600);
 ['Offers','Reviews','Team','Tips','Events'].forEach((s,i)=>{const cx=124+i*66;ci(c,cx,226,22,null,'#dbdbdb',1.5);ci(c,cx,226,18,lg(c,cx-18,208,cx+18,244,['#ff9a5a','#7b5cff','#31c7b0','#f6c453','#e15ca8'][i],['#d4478f','#3b6fe0','#3b6fe0','#e8567a','#7b5cff'][i]));tt(c,s,cx,264,9,'#262626',500,'center')});
 ln(c,92,276,548,276,'#dbdbdb');ln(c,228,276,292,276,'#262626',1.5);tt(c,'POSTS',260,291,9.5,'#262626',600,'center');tt(c,'REELS',330,291,9.5,'#8e8e8e',600,'center');tt(c,'TAGGED',400,291,9.5,'#8e8e8e',600,'center');
 [0,1,2].forEach(i=>tile(c,92+i*153,300,150,150,[0,1,2][i]))},
/* 1 Video production & editing: Premiere Pro style workspace */
(c)=>{fr(c,0,0,640,400,'#1e1e1e');fr(c,0,0,640,16,'#232323');tt(c,'File   Edit   Clip   Sequence   Markers   Graphics   View   Window   Help',8,11,8,'#b4b4b4',400);
 fr(c,0,16,640,18,'#262626');['Learning','Assembly','Editing','Color','Effects','Audio','Graphics'].forEach((s,i)=>{tt(c,s,14+i*46,28,8.5,i===2?'#fff':'#8a8a8a',i===2?600:400);if(i===2)ln(c,60,31,96,31,'#9999ff',1.5)});
 /* effect controls */
 rf(c,4,38,196,168,2,'#232323','#333');tt(c,'Source: (no clips)   Effect Controls ≡',10,50,8.5,'#d0d0d0',500);ln(c,4,54,200,54,'#333');
 [['Motion',64],['Position','960.0   540.0'],['Scale','100.0'],['Rotation','0.0°'],['Opacity',''],['Opacity','100.0 %'],['Time Remapping','']].forEach((r,i)=>{const y=70+i*18;tt(c,i===0||i===4||i===6?'▾ fx  '+r[0]:r[0],i===0||i===4||i===6?10:24,y,8.5,'#d0d0d0',i===0||i===4||i===6?600:400);if(r[1])tt(c,String(r[1]),i===1?118:150,y,8.5,'#5b9bff',500)});
 /* program monitor */
 rf(c,206,38,226,168,2,'#232323','#333');tt(c,'Program: Sequence 01  ≡',212,50,8.5,'#d0d0d0',500);ln(c,206,54,432,54,'#333');const mg=lg(c,214,58,424,150,'#244a6e','#e59a4b');c.fillStyle=mg;c.fillRect(214,58,210,92);ci(c,352,100,16,'rgba(255,236,190,.9)');c.fillStyle='rgba(14,20,34,.8)';c.beginPath();c.moveTo(214,150);c.lineTo(214,118);c.quadraticCurveTo(260,92,300,122);c.quadraticCurveTo(350,100,424,126);c.lineTo(424,150);c.fill();
 tt(c,'00:00:12:08',214,164,11,'#5b9bff',600);tt(c,'Fit  ▾',380,164,8.5,'#b4b4b4',400);tt(c,'1/2',410,164,8.5,'#b4b4b4',400);ln(c,214,170,424,170,'#444');fr(c,214,168,92,3,'#5b9bff');[0,1,2,3,4].forEach(i=>{rf(c,262+i*26,180,18,14,3,'#3a3a3a');if(i===2)tri(c,[336,183],[336,191],[342,187],'#eee')});
 /* project panel */
 rf(c,438,38,198,168,2,'#232323','#333');tt(c,'Project: Untitled   Media Browser',444,50,8.5,'#d0d0d0',500);ln(c,438,54,636,54,'#333');[['Intro_B-Roll.mp4','0:12'],['Interview_A.mov','2:40'],['Product_Shots.mp4','1:05'],['Music_Bed.wav','3:00'],['Logo_Sting.mov','0:05']].forEach(([n,d],i)=>{const y=60+i*28;tile(c,444,y,36,22,i);tt(c,n,488,y+10,8.5,'#d0d0d0',500);tt(c,d,488,y+21,7.5,'#8a8a8a',400);tt(c,'00:00:00:00',596,y+14,7.5,'#7d7d7d',400)});
 /* timeline */
 rf(c,4,212,632,184,2,'#232323','#333');tt(c,'Sequence 01  ≡',10,224,8.5,'#d0d0d0',500);tt(c,'00:00:12:08',104,224,11,'#5b9bff',600);ln(c,4,230,636,230,'#333');
 for(let i=0;i<10;i++){const x=88+i*54;ln(c,x,232,x,240,'#6a6a6a');tt(c,'00:00:'+(i*5<10?'0':'')+i*5+':00',x+3,240,7,'#8a8a8a',400)}
 const tr=[['V3',.0,['#5f7ad8',[100,120],'#5f7ad8',[290,70]]],['V2'],['V1'],['A1'],['A2'],['A3']];
 const rows=['V3','V2','V1','A1','A2','A3'];rows.forEach((n,i)=>{const y=246+i*24,v=i<3;fr(c,4,y,80,22,'#2a2a2a');rf(c,8,y+5,12,12,2,v?'#3b3b3b':'#3b3b3b');tt(c,n,24,y+15,8.5,'#cfcfcf',600);tt(c,'M  S',58,y+15,7.5,'#8a8a8a',500);ln(c,84,y+23,636,y+23,'#2c2c2c')});
 const clips=[[0,2,60,150,'#4f6fd8','Intro_B-Roll'],[0,150,200,120,'#8f5fd8','Title_Card'],[1,40,130,100,'#3fa7b8','Interview_A'],[1,200,80,150,'#4f6fd8','Product_Shots'],[2,0,92,170,'#3fa7b8','Interview_A.mov'],[2,172,200,100,'#8f5fd8','B-Roll_02'],[2,380,90,130,'#4f6fd8','Logo_Sting']];
 const cl=[[0,60,110,'#8f5fd8','Title_Card'],[0,200,140,'#4f6fd8','Lower_Third'],[1,110,130,'#3fa7b8','B-Roll_01'],[1,300,140,'#8f5fd8','Product_Shots'],[2,88,170,'#3fa7b8','Interview_A'],[2,262,130,'#4f6fd8','B-Roll_02'],[2,396,130,'#3fa7b8','Interview_B']];
 cl.forEach(([r,x,w,k,n])=>{const y=246+r*24;rf(c,x+2,y+1,w,20,2,k);tt(c,n,x+7,y+14,8,'#fff',500)});
 [[3,88,260],[3,352,170],[4,88,200],[4,300,220],[5,88,430]].forEach(([r,x,w],i)=>{const y=246+r*24;rf(c,x,y+1,w,20,2,'#2e6a3e');wave(c,x+2,y+2,w-4,18,'#7fe39a',i*3+1)});
 ln(c,304,230,304,394,'#5b9bff',1.4);tri(c,[298,230],[310,230],[304,240],'#5b9bff');
 fr(c,4,392,632,4,'#1a1a1a')},
/* 2 Meta advertising: Ads Manager style campaign table */
(c)=>{fr(c,0,0,640,400,'#f0f2f5');fr(c,0,0,640,34,'#ffffff');ln(c,0,34,640,34,'#dadde1');ci(c,22,17,9,'#0866ff');tt(c,'f',22,22,13,'#fff',800,'center');tt(c,'Ads Manager',40,22,13,'#1c1e21',700);rf(c,150,8,150,19,5,'#f0f2f5');tt(c,'Your Brand  ▾   ID: XXXX',156,21,9,'#65676b',500);rf(c,560,8,70,19,5,'#0866ff');tt(c,'+ Create',595,21,9.5,'#fff',700,'center');
 fr(c,0,34,38,366,'#ffffff');ln(c,38,34,38,400,'#dadde1');[0,1,2,3,4,5].forEach(i=>{rf(c,11,50+i*40,16,16,4,i===1?'#0866ff':null,i===1?null:'#8a8d91',1.5)});
 ['Campaigns','Ad sets','Ads'].forEach((s,i)=>{const x=50+i*80;rf(c,x,40,74,26,4,i===0?'#e7f3ff':'#ffffff');tt(c,s,x+37,57,10.5,i===0?'#0866ff':'#65676b',600,'center');if(i===0)ln(c,x,66,x+74,66,'#0866ff',2)});
 rf(c,470,42,160,22,5,'#ffffff','#ccd0d5');tt(c,'Last 30 days: X – X  ▾',478,56,9,'#1c1e21',500);
 const cards=[['Results','X','#0866ff'],['Reach','X','#7a4cd8'],['Impressions','X','#e0902b'],['Amount spent','₹X','#31a88f']];cards.forEach(([n,v,k],i)=>{const x=50+i*146;rf(c,x,74,138,74,8,'#fff','#dadde1');tt(c,n,x+10,92,9.5,'#65676b',500);tt(c,v,x+10,118,22,'#1c1e21',700);lc(c,x+62,108,66,26,[.3,.45,.38,.6,.55,.75,.7,.9].map(a=>a*(i%2?1:.9)),k,1.8,k+'22')});
 fr(c,50,156,580,20,'#e4e6eb');['','Off / On','Campaign','Delivery','Results','Reach','Impressions','Amount spent'].forEach((s,i)=>{const xs=[56,76,126,252,330,390,456,540];tt(c,s,xs[i],169,8.5,'#4b4f56',700)});
 const rows=[['Awareness – Brand','Active','#31a24c'],['Traffic – Website','Active','#31a24c'],['Leads – Instant Form','In review','#e0902b'],['Retargeting – Visitors','Inactive','#8a8d91']];
 rows.forEach((r,i)=>{const y=178+i*38;fr(c,50,y,580,36,'#fff');ln(c,50,y+36,630,y+36,'#e4e6eb');rf(c,56,y+13,10,10,2,null,'#8a8d91');rf(c,76,y+11,26,14,7,r[1]==='Inactive'?'#bcc0c4':'#0866ff');ci(c,r[1]==='Inactive'?83:95,y+18,5,'#fff');tt(c,'Campaign '+(i+1)+' – '+r[0].split(' – ')[0],126,y+16,9.5,'#0866ff',600);tt(c,r[0].split(' – ')[1]||'',126,y+28,8,'#65676b',400);ci(c,256,y+18,3.5,r[2]);tt(c,r[1],264,y+21,9,'#1c1e21',500);tt(c,'X',330,y+21,10,'#1c1e21',600);tt(c,'X',390,y+21,10,'#1c1e21',600);tt(c,'X',456,y+21,10,'#1c1e21',600);tt(c,'₹X',540,y+21,10,'#1c1e21',600)});
 fr(c,50,330,580,22,'#f7f8fa');tt(c,'Results from 4 campaigns',126,345,9,'#4b4f56',700);['X','X','X','₹X'].forEach((s,i)=>tt(c,s,[330,390,456,540][i],345,10,'#1c1e21',700));
 rf(c,50,360,580,34,8,'#fff','#dadde1');tt(c,'Performance over time',60,376,9.5,'#1c1e21',700);lc(c,190,366,420,22,[.3,.4,.35,.55,.5,.62,.58,.8,.75,.9],'#0866ff',1.8,'#0866ff22');lc(c,190,366,420,22,[.2,.25,.3,.28,.4,.38,.5,.48,.6,.62],'#7a4cd8',1.4)}
];

/* ============ SINGLE SOURCE OF TRUTH FOR SERVICE SCREEN IMAGES ============
   One service = one image. Both the top 3D showcase screens and the "All twelve services" cards
   call svcArt(i), so they always show the same picture. To add or replace a service image,
   change ONLY its line here (service index -> image path). A service with no entry uses its
   built-in drawn interface. Index = position in the SVC list in c.js (0 Social Media Management,
   1 Video Production & Editing, 2 Meta Advertising ... 11 Digital Marketing Strategy & Analytics). */
const SERVICE_IMAGES={
  0:'assets/screens/social-insights.jpg',
  1:'assets/screens/video-editing.jpg',
  2:'assets/screens/meta-ads.jpg',
  3:'assets/screens/google-ads.jpg',
  4:'assets/screens/youtube-ads.jpg',
  5:'assets/screens/seo.jpg',
  6:'assets/screens/website-dev.jpg',
  7:'assets/screens/lead-generation.jpg',
  8:'assets/screens/graphic-design.jpg',
  9:'assets/screens/motion-graphics.jpg',
  10:'assets/screens/content-strategy.jpg',
  11:'assets/screens/strategy-analytics.jpg'
};
const SVC_IMG_CACHE={},SVC_IMG_USERS={};
function svcImg(i){const p=SERVICE_IMAGES[i];if(!p||typeof Image==='undefined')return null;if(SVC_IMG_CACHE[i])return SVC_IMG_CACHE[i];const m=new Image();m.decoding='async';SVC_IMG_USERS[i]=[];
 m.onload=()=>SVC_IMG_USERS[i].forEach(o=>{svcPaint(o,m);if(o.cv._tex)o.cv._tex.needsUpdate=true;if(o.cv._after)o.cv._after()});m.src=p;return SVC_IMG_CACHE[i]=m}
function svcPaint(o,m){const c=o.cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#0c0f14';c.fillRect(0,0,o.w,o.h);if(!(m&&m.complete&&m.naturalWidth))return;const s=Math.min(o.w/m.naturalWidth,o.h/m.naturalHeight),w=m.naturalWidth*s,h=m.naturalHeight*s;c.imageSmoothingQuality='high';c.drawImage(m,(o.w-w)/2,(o.h-h)/2,w,h)}
function svcArt(i,w=MOB?640:960,h=MOB?400:600){const m=svcImg(i);if(!m)return art(i,w,h);const cv=document.createElement('canvas');cv.width=w;cv.height=h;const o={cv,w,h};svcPaint(o,m);SVC_IMG_USERS[i].push(o);return cv}
