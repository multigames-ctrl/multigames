/* Repartidor: ciudad al azar, camioneta, flecha guía y entregas */
const cv=document.getElementById('c'),g=cv.getContext('2d'),$=id=>document.getElementById(id);
let W,H;function rs(){const d=devicePixelRatio||1;W=cv.width=innerWidth*d;H=cv.height=innerHeight*d}
addEventListener('resize',rs);rs();
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];

/* 1. CIUDAD: NB x NB manzanas, cada una con 4 lotes (casas o plazas) */
const NB=6,BLOCK=300,ROAD=110,PITCH=BLOCK+ROAD,WS=NB*PITCH+ROAD,LOT=BLOCK/2;
const PAK=[{n:'Caja pequeña',c:'#d6a96a',p:40},{n:'Pizza',c:'#f59e0b',p:30},{n:'Sobre',c:'#e5e7eb',p:20},{n:'Caja grande',c:'#b9894d',p:60},{n:'Flores',c:'#ec4899',p:50},{n:'Compras',c:'#22c55e',p:45}];
const HC=['#ef4444','#3b82f6','#f59e0b','#a855f7','#14b8a6','#f97316','#84cc16','#ec4899'];
let houses=[],parks=[],van,pk,state='menu',money=0,count=0,toast='',toastT=0,cam={x:0,y:0,z:1};
const inp={};

function genCity(){houses=[];parks=[];
 for(let i=0;i<NB;i++)for(let j=0;j<NB;j++){const bx=ROAD+i*PITCH,by=ROAD+j*PITCH;
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){const x=bx+a*LOT,y=by+b*LOT;
   if(Math.random()<.14){parks.push({x:x+8,y:y+8,w:LOT-16,h:LOT-16,t:[0,1,2,3].map(()=>[x+rnd(30,LOT-30),y+rnd(30,LOT-30)])});continue}
   const h={x:x+8,y:y+8,w:LOT-16,h:LOT-16,c:pick(HC),no:10+Math.floor(Math.random()*90)};
   h.doors=[[a?bx+BLOCK+30:bx-30,y+LOT/2],[x+LOT/2,b?by+BLOCK+30:by-30]];houses.push(h)}}}

/* 2. PAQUETES: cada uno distinto (número, tipo y casa al azar) */
function newPak(){let h,d;
 do{h=pick(houses);d=pick(h.doors)}while(Math.hypot(d[0]-van.x,d[1]-van.y)<500);
 pk={h,x:d[0],y:d[1],id:1000+Math.floor(Math.random()*9000),t:pick(PAK),integ:100,time:Math.hypot(d[0]-van.x,d[1]-van.y)/70+12}}
function inZone(){return state=='play'&&Math.hypot(van.x-pk.x,van.y-pk.y)<46&&Math.abs(van.sp)<35}
function say(t){toast=t;toastT=3}
function deliver(){if(!inZone())return;
 const pay=Math.round((pk.t.p+Math.max(0,Math.round(pk.time))*2)*pk.integ/100);
 money+=pay;count++;say(`Entregaste el paquete #${pk.id} (+$${pay})`);newPak()}

/* 3. CAMIONETA: física arcade + choques con edificios */
function phys(c,dt,th,br,st){
 const fx=Math.cos(c.a),fy=Math.sin(c.a);
 let vf=c.vx*fx+c.vy*fy,vl=-c.vx*fy+c.vy*fx;
 vf+=th*135*dt;if(br)vf-=(vf>5?380:90)*dt;vf-=vf*.75*dt;
 vl*=Math.exp(-(br&&vf>90?3.2:6.2)*dt);
 c.st+=(st-c.st)*Math.min(1,dt*9);
 const w=c.st*2.3/(1+Math.pow(Math.abs(vf)/95,1.4))*(vf<0?-1:1);
 c.a+=w*dt*clamp(Math.abs(vf)/30,0,1);
 const nx=Math.cos(c.a),ny=Math.sin(c.a);
 c.vx=nx*vf-ny*vl;c.vy=ny*vf+nx*vl;c.x+=c.vx*dt;c.y+=c.vy*dt;c.sp=vf;c.sl=vl}

function collide(){let worst=0;
 for(const o of [-15,0,15]){const cx=van.x+Math.cos(van.a)*o,cy=van.y+Math.sin(van.a)*o,R=12;
  for(const h of houses){
   if(cx<h.x-R||cx>h.x+h.w+R||cy<h.y-R||cy>h.y+h.h+R)continue;
   const px=clamp(cx,h.x,h.x+h.w),py=clamp(cy,h.y,h.y+h.h);let dx=cx-px,dy=cy-py,d=Math.hypot(dx,dy);
   if(d<R){if(d<.01){dx=cx<h.x+h.w/2?-1:1;dy=0;d=1}
    dx/=d;dy/=d;van.x+=dx*(R-d);van.y+=dy*(R-d);
    const vn=van.vx*dx+van.vy*dy;if(vn<0){van.vx-=1.3*vn*dx;van.vy-=1.3*vn*dy;worst=Math.max(worst,-vn)}}}}
 if(van.x<14){van.x=14;if(van.vx<0){worst=Math.max(worst,-van.vx);van.vx*=-.3}}
 if(van.y<14){van.y=14;if(van.vy<0){worst=Math.max(worst,-van.vy);van.vy*=-.3}}
 if(van.x>WS-14){van.x=WS-14;if(van.vx>0){worst=Math.max(worst,van.vx);van.vx*=-.3}}
 if(van.y>WS-14){van.y=WS-14;if(van.vy>0){worst=Math.max(worst,van.vy);van.vy*=-.3}}
 if(worst>35){const dmg=(worst-35)*.14;van.hp-=dmg;pk.integ=Math.max(0,pk.integ-dmg*1.3)}}

/* 4. ESTADOS Y MENÚS */
function overlay(html){$('ov').innerHTML=html;$('ov').style.display=html?'block':'none'}
function menu(){state='menu';$('fin').style.display='none';
 overlay('<h1>🚚 Repartidor</h1><p>Sigue la flecha, llega a la casa, frena y toca ENTREGAR.</p><p>Cuidado con los choques: se rompe la camioneta y el paquete.</p><button id="go">Iniciar reparto</button>')}
function start(){genCity();money=0;count=0;
 van={x:3*PITCH+ROAD/2,y:3*PITCH+ROAD/2,a:0,vx:0,vy:0,sp:0,sl:0,st:0,hp:100};
 newPak();state='play';overlay('');$('fin').style.display='block';cam.x=van.x;cam.y=van.y}
function finish(over){state=over?'over':'end';$('fin').style.display='none';$('d').style.display='none';
 overlay(`<h1>${over?'💥 ¡Camioneta destruida!':'Reparto terminado'}</h1><p>Paquetes entregados: <b>${count}</b></p><p>Dinero ganado: <b>$${money}</b></p><button id="go">${over?'Reintentar':'Volver a empezar'}</button>`)}
$('ov').addEventListener('click',e=>{if(e.target.id=='go')start()});
$('fin').addEventListener('click',()=>finish(false));
$('d').addEventListener('click',deliver);

const keys={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'g',w:'g',ArrowDown:'b',s:'b',' ':'b'};
addEventListener('keydown',e=>{if(e.key=='e'||e.key=='Enter')deliver();const k=keys[e.key];if(k){inp[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=keys[e.key];if(k)inp[k]=0});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k,up=()=>{inp[k]=0};
 b.addEventListener('pointerdown',e=>{inp[k]=1;b.setPointerCapture(e.pointerId);e.preventDefault()});
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)});
document.addEventListener('contextmenu',e=>e.preventDefault());

function step(dt){if(state!='play')return;
 phys(van,dt,inp.g||0,inp.b||0,(inp.r||0)-(inp.l||0));collide();
 pk.time-=dt;toastT-=dt;$('d').style.display=inZone()?'block':'none';
 if(van.hp<=0)finish(true)}

/* 5. DIBUJO */
function drawVan(){g.save();g.translate(van.x,van.y);g.rotate(van.a);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-21,-9,46,24);
 g.fillStyle='#111';[[-14,-12],[-14,12],[13,-12],[13,12]].forEach(w=>g.fillRect(w[0]-5,w[1]-3,10,6));
 g.fillStyle='#f8fafc';g.fillRect(-23,-11,46,22);
 g.fillStyle='#ef4444';g.fillRect(-23,-3,34,6);
 g.fillStyle='#38bdf8';g.fillRect(12,-9,7,18);
 g.fillStyle='#facc15';g.fillRect(22,-9,2,4);g.fillRect(22,5,2,4);
 g.fillStyle='#b91c1c';g.fillRect(-24,-9,2,4);g.fillRect(-24,5,2,4);g.restore()}

function world(){
 const vx0=cam.x-W/2/cam.z-60,vx1=cam.x+W/2/cam.z+60,vy0=cam.y-H/2/cam.z-60,vy1=cam.y+H/2/cam.z+60;
 g.fillStyle='#2f6b3a';g.fillRect(vx0-100,vy0-100,vx1-vx0+200,vy1-vy0+200);
 g.fillStyle='#3a3f47';g.fillRect(0,0,WS,WS);
 g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;g.setLineDash([24,26]);g.beginPath();
 for(let i=0;i<=NB;i++){const p=i*PITCH+ROAD/2;g.moveTo(p,0);g.lineTo(p,WS);g.moveTo(0,p);g.lineTo(WS,p)}g.stroke();g.setLineDash([]);
 g.fillStyle='#9ca3af';
 for(let i=0;i<NB;i++)for(let j=0;j<NB;j++)g.fillRect(ROAD+i*PITCH,ROAD+j*PITCH,BLOCK,BLOCK);
 for(const p of parks){if(p.x>vx1||p.x+p.w<vx0||p.y>vy1||p.y+p.h<vy0)continue;
  g.fillStyle='#4ca65a';g.fillRect(p.x,p.y,p.w,p.h);g.fillStyle='#2f7d3b';p.t.forEach(t=>{g.beginPath();g.arc(t[0],t[1],14,0,TAU);g.fill()})}
 g.textAlign='center';g.textBaseline='middle';g.font='800 26px system-ui';
 for(const h of houses){if(h.x>vx1||h.x+h.w<vx0||h.y>vy1||h.y+h.h<vy0)continue;
  g.fillStyle='rgba(0,0,0,.22)';g.fillRect(h.x+6,h.y+6,h.w,h.h);
  g.fillStyle=h.c;g.fillRect(h.x,h.y,h.w,h.h);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(h.x+14,h.y+14,h.w-28,h.h-28);
  g.fillStyle='rgba(0,0,0,.45)';g.fillText(h.no,h.x+h.w/2,h.y+h.h/2)}
 const t=performance.now()/1000,pul=1+.12*Math.sin(t*5),ok=inZone();            // destino
 g.lineWidth=6;g.strokeStyle='#ef4444';g.strokeRect(pk.h.x,pk.h.y,pk.h.w,pk.h.h);
 g.fillStyle=ok?'rgba(34,197,94,.45)':'rgba(250,204,21,.4)';g.strokeStyle=ok?'#22c55e':'#facc15';
 g.beginPath();g.arc(pk.x,pk.y,46*pul,0,TAU);g.fill();g.stroke();
 g.font='34px system-ui';g.fillStyle='#fff';g.fillText('📦',pk.x,pk.y);
 drawVan();
 const d=Math.hypot(pk.x-van.x,pk.y-van.y);                                     // flecha guía
 if(d>80){const a=Math.atan2(pk.y-van.y,pk.x-van.x);g.save();g.translate(van.x+Math.cos(a)*62,van.y+Math.sin(a)*62);g.rotate(a);
  g.fillStyle='#ef4444';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(20,0);g.lineTo(-10,-15);g.lineTo(-3,0);g.lineTo(-10,15);g.closePath();g.fill();g.stroke();g.restore()}}

function bar(x,y,w,h,v,col,u){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x,y,w,h);g.fillStyle=v>35?col:'#ef4444';g.fillRect(x,y,w*clamp(v,0,100)/100,h)}
function hud(){const u=Math.min(W,H)/100;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=u;g.fillStyle='#fff';g.textBaseline='top';
 g.textAlign='left';g.font=`800 ${5.5*u}px system-ui`;g.fillText('$'+money,2*u,2*u);
 g.font=`700 ${3.6*u}px system-ui`;g.fillText('Entregas: '+count,2*u,8.5*u);g.shadowBlur=0;
 g.font=`700 ${3*u}px system-ui`;g.fillStyle='#fff';g.fillText('Camioneta',2*u,13.5*u);bar(2*u,17*u,22*u,2.4*u,van.hp,'#22c55e');
 g.fillText('Paquete',2*u,20.5*u);bar(2*u,24*u,22*u,2.4*u,pk.integ,'#38bdf8');
 g.textAlign='center';g.shadowBlur=u;g.fillStyle=pk.t.c;g.font=`800 ${4.2*u}px system-ui`;
 g.fillText(`Paquete #${pk.id} · ${pk.t.n}`,W/2,10*u);g.fillStyle='#fff';g.font=`700 ${3.4*u}px system-ui`;
 g.fillText(`${Math.round(Math.hypot(pk.x-van.x,pk.y-van.y)/10)} m · Casa ${pk.h.no} · bono ${Math.max(0,Math.round(pk.time))}s`,W/2,15*u);g.shadowBlur=0;
 const s=17*u,mx=W-s-2*u,my=2*u,k=s/WS;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(mx,my,s,s);g.fillStyle='rgba(255,255,255,.5)';
 for(let i=0;i<NB;i++)for(let j=0;j<NB;j++)g.fillRect(mx+(ROAD+i*PITCH)*k,my+(ROAD+j*PITCH)*k,BLOCK*k,BLOCK*k);
 g.fillStyle='#ef4444';g.beginPath();g.arc(mx+pk.x*k,my+pk.y*k,1.4*u,0,TAU);g.fill();
 g.fillStyle='#facc15';g.beginPath();g.arc(mx+van.x*k,my+van.y*k,1.2*u,0,TAU);g.fill();
 if(toastT>0){g.textBaseline='middle';g.textAlign='center';g.font=`800 ${4.6*u}px system-ui`;g.fillStyle='rgba(0,0,0,.6)';
  const tw=g.measureText(toast).width+6*u;g.fillRect(W/2-tw/2,H*.3-4*u,tw,8*u);g.fillStyle='#4ade80';g.fillText(toast,W/2,H*.3)}}

function draw(dt){const k=Math.min(1,dt*5);
 cam.x+=(van.x+van.vx*.25-cam.x)*k;cam.y+=(van.y+van.vy*.25-cam.y)*k;
 const zt=Math.min(W,H)/520*(1.1-clamp(Math.abs(van.sp)/180,0,1)*.3);cam.z+=(zt-cam.z)*Math.min(1,dt*3);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#2f6b3a';g.fillRect(0,0,W,H);
 g.setTransform(cam.z,0,0,cam.z,W/2-cam.x*cam.z,H/2-cam.y*cam.z);world();
 g.setTransform(1,0,0,1,0,0);hud()}

let last=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min((t-last)/1000||0,.033);last=t;
 step(dt/2);step(dt/2);if(houses.length)draw(dt)}
genCity();van={x:3*PITCH+ROAD/2,y:3*PITCH+ROAD/2,a:0,vx:0,vy:0,sp:0,sl:0,st:0,hp:100};newPak();menu();requestAnimationFrame(loop);
