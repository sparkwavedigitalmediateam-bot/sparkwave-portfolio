/* ===== CONTACT & SOCIAL CONFIG — edit only here =====
   whatsapp : phone number with country code (digits; +, spaces and dashes are ignored) -> opens https://wa.me/<number>
   instagram / facebook / linkedin / youtube / website : full profile URL (https://...)
   Leave a value '' and that icon stays visible but inactive. All links open in a new tab. */
const CONFIG={whatsapp:'+91 9123645335',instagram:'https://www.instagram.com/spark__wave/',facebook:'https://www.facebook.com/share/1KYtfTeeGB/',linkedin:'https://www.linkedin.com/company/sparkwavelinkedin/',youtube:'https://www.youtube.com/@SparkWaveDigitalMedia',website:'https://sparkwavedigitalmedia.com/',email:'',phone:'+91 9123645335',address:''};
const SOCIAL_ICONS={
WhatsApp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.48"/></svg>',
Instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.25" fill="currentColor"/></svg>',
Facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21.5v-8.2h2.8l.5-3.3h-3.3V7.9c0-.95.46-1.88 1.95-1.88h1.5V3.2s-1.37-.23-2.67-.23c-2.73 0-4.5 1.65-4.5 4.65V10H6.8v3.3h2.98v8.2z"/></svg>',
LinkedIn:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M3 9.75h3.96V21H3zM9.5 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-3.96v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21H9.5z"/></svg>',
Website:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="3.8" ry="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M4.4 7.5h15.2M4.4 16.5h15.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
YouTube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.77 2 12 2 12s0 3.23.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.4-4.8M10 15.1V8.9l5.2 3.1z"/></svg>'};
const socHref=k=>{const v=(CONFIG[k.toLowerCase()]||'').trim();if(!v)return '';if(k==='WhatsApp'){const d=v.replace(/\D/g,'');return d?'https://wa.me/'+d:''}return /^https?:\/\//i.test(v)?v:''};
const socHTML=cls=>['WhatsApp','Instagram','Facebook','LinkedIn','YouTube','Website'].map(k=>{const h=socHref(k);return h?`<a class="${cls}" href="${h}" target="_blank" rel="noopener noreferrer" aria-label="${k}" title="${k}">${SOCIAL_ICONS[k]}</a>`:`<span class="${cls} off" role="img" aria-label="${k} (link not set yet)" title="${k}: link not set yet">${SOCIAL_ICONS[k]}</span>`}).join('');
const SVC=[
['Social Media Management','Account management, content planning, posting, strategy and organic growth.'],
['Video Production & Editing','Reels, YouTube videos, podcasts, advertisements and long-form editing.'],
['Meta Advertising','Facebook and Instagram advertising campaigns.'],
['Google Advertising','Search, Display and other relevant Google Ads campaigns.'],
['YouTube Advertising','Video advertising and YouTube campaign management.'],
['SEO','Search engine optimisation and organic search visibility.'],
['Website Development','Professional, responsive and SEO-friendly websites.'],
['Lead Generation','Lead acquisition strategies, campaign management and optimisation.'],
['Graphic Design','Social media creatives, branding, thumbnails and advertising designs.'],
['Motion Graphics','2D/3D animation, visual effects and animated content.'],
['Content Strategy & Writing','Content planning, copywriting, scripts and SEO content.'],
['Digital Marketing Strategy & Analytics','Marketing strategy, tracking, reporting and performance optimisation.']];
const IND=[
['Real Estate & Property','Property walkthrough videos, listing creatives, lead-generation campaigns and local search visibility.'],
['Astrology & Spirituality','Content planning, short-form video, community growth and trust-building brand storytelling.'],
['Podcasters & Content Creators','Podcast and long-form editing, thumbnails, channel growth and audience strategy.'],
['Life Coaches & Consultants','Authority content, lead funnels, advertising and websites that turn enquiries into calls.'],
['Beauty, Salon & PMU','Before-and-after style creatives, reels, local advertising and booking-focused campaigns.'],
['Jewellery & Fashion','Product films, catalogue design, social commerce content and performance advertising.'],
['Education & Professional Services','Admissions and enquiry campaigns, explainer video, SEO content and reporting.']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=matchMedia('(max-width:700px)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const sm=x=>{x=clamp(x);return x*x*(3-2*x)};
const lerp=(a,b,t)=>a+(b-a)*t;
const seg=(p,a,b)=>sm((p-a)/(b-a));
const accent=i=>'#'+new THREE.Color(0x00E4ED).lerp(new THREE.Color(0x007CE8),i/11).getHexString();
/* ---------- DOM fill ---------- */
$('#bandChips').innerHTML=SVC.map((s,i)=>`<a class="chip" href="#svc-${i}">${s[0]}</a>`).join('');
$('#fsvc').innerHTML=SVC.map((s,i)=>`<li><a href="#svc-${i}">${s[0]}</a></li>`).join('');
$('#find').innerHTML=IND.map(s=>`<li><a href="#industries">${s[0]}</a></li>`).join('');
$('#fcon').innerHTML=['Phone','Email','Address'].filter(k=>CONFIG[k.toLowerCase()]).map(k=>`<li>${k}: ${k==='Phone'?`<a href="https://wa.me/${CONFIG.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener noreferrer">${CONFIG.phone}</a>`:CONFIG[k.toLowerCase()]}</li>`).join('')+`<li class="fsoc">${socHTML('soc')}</li>`;
$('#clinks').innerHTML=socHTML('soc big');
$('#f-svc').innerHTML='<option value="">Select a service</option>'+SVC.map(s=>`<option>${s[0]}</option>`).join('')+'<option>Not sure yet</option>';
$('#plabel').innerHTML=[['Discover','Understand the brand, audience and objectives.'],['Strategise','Develop the marketing direction.'],['Create','Develop creative assets and campaigns.'],['Execute','Implement marketing strategies.'],['Optimise','Analyse and improve performance.']].map((x,i)=>`<div><b>0${i+1} ${x[0]}</b><span>${x[1]}</span></div>`).join('');
$('#whylist').innerHTML=['Creative and performance marketing under one roof','Strategy before execution','Organic and paid marketing capabilities','Video and content expertise','Platform-specific marketing','Long-term brand-building approach'].map((x,i)=>`<li style="--c:${accent(i*2)}">${x}</li>`).join('');
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$('#nav').onclick=e=>{if(e.target.tagName==='A')$('#nav').classList.remove('open')};
$$('[data-blank]').forEach(a=>a.onclick=e=>e.preventDefault());
const igParse=v=>{v=(v||'').trim();if(!v)return '';let m=v.match(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:[?#].*)?$/i);if(!m)m=v.match(/^@?([A-Za-z0-9._]{1,30})$/);if(!m)return '';const u=m[1];if(/^\.|\.\.|\.$/.test(u)||/^(p|reel|reels|explore|stories|accounts|tv)$/i.test(u))return '';return u};
const igCheck=()=>{const f=$('#f-ig'),e=$('#ig-err'),u=igParse(f.value);const bad=!u;f.setAttribute('aria-invalid',bad);e.textContent=bad?(f.value.trim()?'Enter a valid Instagram handle (like @yourbrand) or profile link (instagram.com/yourbrand).':'Your Instagram handle or profile link is required.'):'';return bad?'':u};
$('#f-ig').addEventListener('input',()=>{if($('#f-ig').getAttribute('aria-invalid')==='true')igCheck()});
$('#cf').onsubmit=e=>{e.preventDefault();const n=$('#f-name').value.trim(),m=$('#f-mail').value.trim(),st=$('#cstat');st.textContent='';
 const ig=igCheck();
 if(!n||!/^\S+@\S+\.\S+$/.test(m)){st.textContent='Please enter your name and a valid email address.';if(!ig)$('#f-ig').focus();return}
 if(!ig){st.textContent='Please fix the Instagram field before sending.';$('#f-ig').focus();return}
 const txt=`Hi SparkWave, I'm ${n}${$('#f-biz').value?' from '+$('#f-biz').value:''}.\nService: ${$('#f-svc').value||'-'}\nBudget: ${$('#f-bud').value||'-'}\nWebsite or profile: ${$('#f-site').value||'-'}\nInstagram: @${ig}\nEmail: ${m}\nPhone: ${$('#f-tel').value||'-'}\n${$('#f-msg').value}`;
 if(CONFIG.whatsapp){window.open('https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(txt),'_blank');st.textContent='Opening WhatsApp with your message.'}
 else st.textContent='Demo mode: your details are checked but nothing is sent until a WhatsApp number or email is added to CONFIG.'};
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});$$('.rv').forEach(x=>io.observe(x))}else $$('.rv').forEach(x=>x.classList.add('in'));
/* ---------- 3D engine ---------- */
const T=THREE;
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const DPR=Math.min(devicePixelRatio||1,MOB?1:1.5);
const rendererP=new T.WebGLRenderer({antialias:!MOB,alpha:true});
rendererP.setClearColor(0x000000,0);rendererP.outputEncoding=T.sRGBEncoding;rendererP.toneMapping=T.ACESFilmicToneMapping;rendererP.toneMappingExposure=1.05;rendererP.shadowMap.enabled=true;rendererP.shadowMap.type=T.PCFSoftShadowMap;
const stages=[];
function stage(id,build,pbr){const cv=document.getElementById(id);if(!cv)return null;const s={cv,ctx:cv.getContext('2d'),vis:false,p:R?1:0,tp:R?1:0,hover:false};s.r=pbr?rendererP:renderer;Object.assign(s,build(s));
 if('IntersectionObserver' in window)new IntersectionObserver(e=>s.vis=e[0].isIntersecting,{rootMargin:'120px'}).observe(cv);else s.vis=true;
 cv.addEventListener('pointerenter',()=>s.hover=true);cv.addEventListener('pointerleave',()=>s.hover=false);stages.push(s);return s}
function bind(s,el,a='top top',b='bottom bottom'){if(!s||!el)return;if(window.ScrollTrigger){ScrollTrigger.create({trigger:el,start:a,end:b,onUpdate:x=>{s.tp=x.progress}});return}
 const pinned=a==='top top',f=()=>{const r=el.getBoundingClientRect(),h=innerHeight;s.tp=pinned?clamp(-r.top/Math.max(1,r.height-h)):clamp((h-r.top)/(h+r.height)*1.2)};addEventListener('scroll',f,{passive:true});f()}
const zm=s=>s.camera.aspect<1?Math.min(2.4,Math.pow(1/s.camera.aspect,.85)):1;
/* portrait fit: distance multiplier so a subject of width w seen from d0 fits the canvas; exactly 1 on landscape/desktop */
const fitK=(s,w,d0,fov=40,cap=2.6)=>{const a=s.camera.aspect;return Math.max(1,Math.min(cap,w/(2*Math.tan(fov*Math.PI/360)*a*d0)))};
let last=0;
function frame(now){requestAnimationFrame(frame);const t=now/1000,dt=Math.min(.05,t-last);last=t;
 for(const s of stages){if(!s.vis)continue;const w=s.cv.clientWidth,h=s.cv.clientHeight;if(!w||!h)continue;
  const W=Math.round(w*DPR),H=Math.round(h*DPR);
  if(s.cv.width!==W||s.cv.height!==H){s.cv.width=W;s.cv.height=H}
  if(s.camera.aspect!==w/h){s.camera.aspect=w/h;s.camera.updateProjectionMatrix()}
  s.p+=(s.tp-s.p)*(R?1:.12);s.update(t,s.p,dt);
  const r=s.r,rs=r.getSize(new T.Vector2());if(rs.x!==W||rs.y!==H)r.setSize(W,H,false);
  r.render(s.scene,s.camera);s.ctx.clearRect(0,0,W,H);s.ctx.drawImage(r.domElement,0,0)}}
function rig(sc,o={}){sc.add(new T.HemisphereLight(0x9fd8ff,0x0a1020,o.h??.75));const k=new T.DirectionalLight(0xffffff,o.k??.9);k.position.set(3,6,5);sc.add(k);
 const a=new T.PointLight(0x00E4ED,o.a??1.1,40);a.position.set(-4,2,4);sc.add(a);const b=new T.PointLight(0x007CE8,o.b??1.1,40);b.position.set(4,-1,4);sc.add(b);return k}
const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.45,roughness:.35},o));
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const glass=(c=0x00E4ED,op=.18)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide});
const edges=(g,c=0x00E4ED,op=.9)=>new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:c,transparent:true,opacity:op}));
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(160,255,255,1)');g.addColorStop(.3,'rgba(0,228,237,.45)');g.addColorStop(1,'rgba(0,124,232,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const textTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t};
/* ---------- SparkWave logo spark: traced from the official logo file (Dec 2026), extruded ---------- */
const SPK_N=[[[624.4, 438.5], [622.6, 438.2], [619.7, 440.0], [611.3, 449.1], [605.8, 453.5], [594.5, 464.8], [591.6, 467.0], [579.9, 478.6], [575.9, 481.9], [567.5, 490.7], [562.8, 494.3], [554.8, 502.7], [547.8, 508.5], [540.2, 516.6], [538.4, 517.7], [527.8, 528.6], [523.8, 531.5], [512.5, 542.8], [510.3, 544.3], [506.3, 548.6], [480.4, 572.7], [472.0, 581.4], [465.5, 586.9], [457.8, 595.3], [455.2, 596.8], [444.3, 607.7], [442.5, 608.8], [431.6, 619.7], [421.7, 628.5], [415.9, 634.7], [413.0, 636.9], [407.1, 642.7], [406.4, 644.5], [406.8, 645.2], [408.6, 646.3], [608.3, 646.3], [611.3, 645.6], [611.6, 644.1], [609.4, 642.7], [601.8, 639.8], [597.8, 639.0], [594.9, 637.2], [590.9, 636.1], [586.5, 633.6], [578.1, 627.4], [574.8, 624.1], [570.1, 617.9], [566.8, 612.4], [563.5, 601.1], [563.5, 592.0], [563.9, 588.7], [566.1, 583.6], [567.2, 578.5], [571.5, 569.8], [572.6, 565.4], [574.4, 562.5], [575.5, 558.5], [583.2, 541.0], [584.7, 535.9], [589.4, 525.7], [593.4, 514.7], [595.2, 511.5], [596.0, 507.8], [598.1, 504.5], [599.2, 500.2], [604.3, 489.9], [604.7, 487.8], [606.5, 484.8], [607.6, 480.5], [609.4, 477.6], [610.5, 473.5], [612.4, 470.6], [618.6, 453.9], [624.4, 440.7]], [[554.0, 541.0], [554.4, 542.4], [552.9, 545.4], [552.2, 548.6], [546.7, 561.0], [540.9, 576.7], [539.8, 585.1], [538.4, 590.9], [538.4, 602.2], [539.8, 607.0], [540.5, 614.3], [541.6, 616.4], [541.6, 618.3], [540.5, 619.7], [539.1, 620.4], [473.5, 620.4], [471.3, 619.0], [471.7, 616.8], [477.8, 610.6], [482.6, 607.0], [505.9, 584.0], [509.9, 580.7], [521.2, 569.4], [524.1, 567.2], [536.2, 555.2], [537.6, 554.5], [549.7, 542.4], [552.2, 540.6]]],SPK_C=[[[446.9, 881.5], [449.0, 881.5], [500.4, 832.2], [504.5, 829.3], [527.4, 806.4], [528.9, 805.6], [542.0, 792.9], [544.9, 790.7], [555.1, 780.1], [557.0, 779.0], [562.1, 773.6], [571.5, 765.2], [582.8, 753.9], [585.0, 752.4], [610.9, 727.3], [612.4, 726.5], [638.2, 701.0], [640.1, 699.9], [650.3, 689.7], [655.7, 685.3], [665.6, 675.1], [670.3, 671.5], [673.6, 667.8], [673.6, 666.4], [672.5, 665.7], [454.2, 666.0], [453.4, 667.1], [455.2, 668.6], [459.3, 669.3], [462.5, 671.1], [467.3, 672.2], [469.5, 673.7], [473.5, 674.4], [477.8, 676.6], [481.1, 677.3], [487.7, 680.6], [496.8, 686.8], [504.5, 695.5], [507.7, 701.4], [509.9, 709.8], [510.7, 718.5], [508.8, 728.7], [507.4, 733.5], [505.6, 736.7], [504.8, 740.0], [503.0, 742.9], [501.9, 746.9], [500.1, 749.9], [499.0, 753.9], [497.2, 756.8], [496.4, 760.4], [494.3, 763.7], [493.5, 767.4], [488.4, 777.6], [487.7, 780.8], [485.5, 784.5], [484.8, 787.8], [483.0, 791.0], [481.9, 795.1], [480.0, 798.0], [469.8, 824.6], [468.0, 827.5], [466.9, 831.9], [464.7, 835.5], [464.0, 838.8], [462.2, 841.7], [461.1, 846.1], [459.3, 849.0], [458.2, 853.0], [456.3, 855.6], [455.6, 859.2], [453.4, 862.5], [452.7, 865.8], [450.5, 869.8], [449.8, 872.7], [448.0, 875.6], [446.5, 880.7]], [[600.7, 695.5], [600.3, 697.4], [593.4, 703.6], [570.1, 726.5], [565.3, 730.2], [556.6, 739.3], [553.3, 741.8], [544.6, 751.0], [538.0, 756.4], [529.2, 765.2], [527.8, 765.9], [526.7, 765.9], [526.0, 765.2], [526.0, 762.3], [528.2, 759.0], [529.2, 754.6], [533.6, 745.8], [534.7, 741.1], [536.9, 736.7], [537.3, 732.4], [539.1, 725.4], [539.8, 713.0], [539.1, 707.2], [536.9, 698.5], [536.9, 696.6], [538.4, 694.4], [598.9, 694.1]]];
function makeSpark(){
 const m=q=>[(q[0]-540)/100,-(q[1]-660)/100];
 const mk=L=>{const sh=new T.Shape();L[0].forEach((q,i)=>i?sh.lineTo(...m(q)):sh.moveTo(...m(q)));sh.closePath();for(let k=1;k<L.length;k++){const h=new T.Path();L[k].forEach((q,i)=>i?h.lineTo(...m(q)):h.moveTo(...m(q)));h.closePath();sh.holes.push(h)}
  const g=new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:6});g.translate(0,0,-.17);return g};
 const g1=mk(SPK_N),g2=mk(SPK_C),pos=g2.attributes.position,col=new Float32Array(pos.count*3),c1=new T.Color(0x00EBEB),c2=new T.Color(0x00ABD9),c=new T.Color();
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);c.copy(c1).lerp(c2,clamp((x+1.3)/2.65*.5+(y+2.2)/2.2*.5));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 g2.setAttribute('color',new T.BufferAttribute(col,3));
 const mu=mat(0x1c1c52,{emissive:0x0a1f6a,emissiveIntensity:.7,metalness:.6,roughness:.28});
 const ml=new T.MeshStandardMaterial({vertexColors:true,emissive:0x00A8D8,emissiveIntensity:.5,metalness:.55,roughness:.25});
 const g=new T.Group(),up=mesh(g1,mu),lo=mesh(g2,ml);up.castShadow=lo.castShadow=true;g.add(up,lo);
 const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.8}));gl.scale.setScalar(7);g.add(gl);
 g.userData.tick=(t,e=1)=>{gl.material.opacity=.8*e;mu.emissiveIntensity=.5+.5*e;ml.emissiveIntensity=.4+.6*e};
 return g}
requestAnimationFrame(frame);
