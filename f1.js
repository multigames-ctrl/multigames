/* F1 desde arriba: pista, físicas arcade y bots */
const cv=document.getElementById('c'),g=cv.getContext('2d'),$res=document.getElementById('res');
let W,H;function rs(){const d=devicePixelRatio||1;W=cv.width=innerWidth*d;H=cv.height=innerHeight*d}
addEventListener('resize',rs);rs();
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};

/* 1. PISTA: puntos de control -> curva suave -> N puntos parejos */
const CP=[[0,-400],[350,-420],[700,-300],[800,-50],[600,120],[300,60],[150,250],[300,450],[-100,520],[-450,420],[-600,150],[-500,-100],[-650,-300],[-350,-420]];
const TW=140,N=320,LAPS=3;
const TP=[],TT=[],CA=[];
(function(){const o=[],n=CP.length;
for(let i=0;i<n;i++){const a=CP[(i+n-1)%n],b=CP[i],c=CP[(i+1)%n],d=CP[(i+2)%n];
 for(let k=0;k<40;k++){const t=k/40,t2=t*t,t3=t2*t;
  o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}
const L=[0];for(let i=1;i<=o.length;i++){const p=o[i-1],q=o[i%o.length];L.push(L[i-1]+Math.hypot(q[0]-p[0],q[1]-p[1]))}
const tot=L[L.length-1];let j=0;
for(let i=0;i<N;i++){const s=tot*i/N;while(L[j+1]<s)j++;const p=o[j],q=o[(j+1)%o.length],u=(s-L[j])/(L[j+1]-L[j]);TP.push([p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u])}
for(let i=0;i<N;i++){const p=TP[(i+N-1)%N],q=TP[(i+1)%N];TT.push(Math.atan2(q[1]-p[1],q[0]-p[0]))}
for(let i=0;i<N;i++)CA.push(Math.abs(wrap(TT[(i+4)%N]-TT[i])))})();
const road=new Path2D();TP.forEach((p,i)=>i?road.lineTo(p[0],p[1]):road.moveTo(p[0],p[1]));road.closePath();
const BX=[Math.min(...TP.map(p=>p[0])),Math.max(...TP.map(p=>p[0]))],BY=[Math.min(...TP.map(p=>p[1])),Math.max(...TP.map(p=>p[1]))];

/* 2. CONTROLES: teclado y botones táctiles */
const inp={},keys={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'g',w:'g',ArrowDown:'b',s:'b',' ':'b'};
addEventListener('keydown',e=>{const k=keys[e.key];if(k){inp[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=keys[e.key];if(k)inp[k]=0});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k,up=()=>{inp[k]=0};
 b.addEventListener('pointerdown',e=>{inp[k]=1;b.setPointerCapture(e.pointerId);e.preventDefault()});
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)});
document.addEventListener('contextmenu',e=>e.preventDefault());

/* 3. AUTOS: física arcade (agarre lateral, deslizamiento, pasto) */
function phys(c,dt,th,br,st){
 const fx=Math.cos(c.a),fy=Math.sin(c.a),off=c.off>TW/2;
 let vf=c.vx*fx+c.vy*fy,vl=-c.vx*fy+c.vy*fx;          // vf: hacia adelante, vl: de costado
 vf+=th*(off?90:230)*dt;                                // acelerar
 if(br)vf-=(vf>5?560:140)*dt;                           // frenar / reversa
 vf-=vf*(off?2.2:.72)*dt;                               // resistencia (pasto = más)
 const grip=5.6-(br&&vf>120?2.6:0)-(Math.abs(st)>.5&&vf>210?1.4:0);
 vl*=Math.exp(-grip*dt);                                // el costado se frena: aquí se siente el derrape
 c.st+=(st-c.st)*Math.min(1,dt*9);                      // volante suave
 const w=c.st*2.5/(1+Math.pow(Math.abs(vf)/140,1.5))*(vf<0?-1:1);
 c.a+=w*dt*clamp(Math.abs(vf)/40,0,1);
 const nx=Math.cos(c.a),ny=Math.sin(c.a);
 c.vx=nx*vf-ny*vl;c.vy=ny*vf+nx*vl;c.x+=c.vx*dt;c.y+=c.vy*dt;c.sp=vf;c.sl=vl}

/* 4. BOTS: siguen la pista y frenan según qué tan cerrada es la curva */
function ai(c,dt){
 const i=c.idx,look=4+Math.floor(Math.max(0,c.sp)/22),t=(i+look)%N;
 const tx=TP[t][0]-Math.sin(TT[t])*c.lane,ty=TP[t][1]+Math.cos(TT[t])*c.lane;
 const st=clamp(wrap(Math.atan2(ty-c.y,tx-c.x)-c.a)*2.4,-1,1);
 let m=0;for(let k=2;k<8+Math.floor(Math.max(0,c.sp)/20);k++)m=Math.max(m,CA[(i+k)%N]);
 const vt=clamp(300-300*m,100,300)*c.skill;
 phys(c,dt,c.sp<vt?1:0,c.sp>vt+18?1:0,st)}

/* 5. CARRERA */
const COL=['#ef4444','#3b82f6','#22c55e','#f59e0b','#a855f7','#e5e7eb'];
let cars=[],me,state='count',tmr=4,gt=0,fxs=[],order=[],cam={x:0,y:0,z:1};
function reset(){cars=[];fxs=[];gt=0;
 for(let i=0;i<6;i++){const row=Math.floor(i/2),idx=(N-3-row*3+N)%N,side=i%2?1:-1;
  cars.push({x:TP[idx][0]-Math.sin(TT[idx])*side*24,y:TP[idx][1]+Math.cos(TT[idx])*side*24,a:TT[idx],vx:0,vy:0,sp:0,sl:0,st:0,
   lap:0,idx,off:0,prog:idx,fin:0,color:i==4?'#facc15':COL[i<4?i:4],bot:i!=4,skill:.8+Math.random()*.1,lane:(Math.random()-.5)*50,name:i==4?'Tú':'Bot '+(i<4?i+1:i)})}
 me=cars[4];state='count';tmr=4;cam.x=me.x;cam.y=me.y;$res.style.display='none'}
$res.addEventListener('click',e=>{if(e.target.id=='again')reset()});

function track(c){let best=1e18,bi=c.idx;
 for(let k=-8;k<=14;k++){const j=(c.idx+k+N)%N,dx=TP[j][0]-c.x,dy=TP[j][1]-c.y,d=dx*dx+dy*dy;if(d<best){best=d;bi=j}}
 if(c.idx>N*.75&&bi<N*.25)c.lap++;else if(c.idx<N*.25&&bi>N*.75)c.lap--;
 c.idx=bi;c.off=Math.sqrt(best);c.prog=c.lap*N+bi;if(!c.fin&&c.lap>LAPS)c.fin=gt}

function step(dt){
 if(state=='count'){tmr-=dt;if(tmr<=0){state='race';gt=0}}
 const racing=state!='count';
 for(const c of cars){track(c);if(!racing)continue;
  if(c===me&&!me.fin)phys(c,dt,inp.g||0,inp.b||0,(inp.r||0)-(inp.l||0));
  else{if(c===me){c.skill=.9;c.lane=0}ai(c,dt)}
  if(Math.abs(c.sl)>60&&fxs.length<160)fxs.push({x:c.x-Math.cos(c.a)*14,y:c.y-Math.sin(c.a)*14,l:.7})}
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){            // choques
  const a=cars[i],b=cars[j];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy);
  if(d<30&&d>.01){dx/=d;dy/=d;const o=(30-d)/2;a.x-=dx*o;a.y-=dy*o;b.x+=dx*o;b.y+=dy*o;
   const rv=(b.vx-a.vx)*dx+(b.vy-a.vy)*dy;
   if(rv<0){const q=-1.35*rv/2;a.vx-=q*dx;a.vy-=q*dy;b.vx+=q*dx;b.vy+=q*dy}}}
 fxs.forEach(p=>p.l-=dt);fxs=fxs.filter(p=>p.l>0);
 order=cars.slice().sort((a,b)=>(b.fin?1e9-b.fin:b.prog)-(a.fin?1e9-a.fin:a.prog));
 if(state=='race'&&me.fin&&gt-me.fin>1.2){state='done';
  $res.innerHTML='<h2>Carrera terminada</h2>'+order.map((c,i)=>`<p${c===me?' class="me"':''}>${i+1}. ${c.name}</p>`).join('')+'<button id="again">Correr otra vez</button><a href="index.html">Volver</a>';
  $res.style.display='block'}}

/* 6. DIBUJO */
function drawCar(c){g.save();g.translate(c.x,c.y);g.rotate(c.a);
 g.fillStyle='#111';[[-12,-10],[-12,10],[11,-9],[11,9]].forEach(w=>g.fillRect(w[0]-5,w[1]-3.5,10,7));
 g.fillStyle='#222';g.fillRect(19,-11,4,22);g.fillRect(-19,-10,4,20);
 g.fillStyle=c.color;g.beginPath();g.moveTo(23,0);g.lineTo(8,-4);g.lineTo(-15,-6);g.lineTo(-15,6);g.lineTo(8,4);g.closePath();g.fill();
 g.fillStyle='#fff';g.beginPath();g.arc(-3,0,3.2,0,TAU);g.fill();g.restore()}

function draw(dt){
 const tx=me.x+me.vx*.3,ty=me.y+me.vy*.3,k=Math.min(1,dt*6);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
 const zt=Math.min(W,H)/560*(1.15-clamp(Math.abs(me.sp)/300,0,1)*.4);cam.z+=(zt-cam.z)*Math.min(1,dt*3);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#2f7d3b';g.fillRect(0,0,W,H);
 g.setTransform(cam.z,0,0,cam.z,W/2-cam.x*cam.z,H/2-cam.y*cam.z);g.lineJoin='round';
 g.lineWidth=TW+22;g.strokeStyle='#e11d48';g.setLineDash([24,24]);g.stroke(road);
 g.strokeStyle='#fff';g.lineDashOffset=24;g.stroke(road);g.lineDashOffset=0;g.setLineDash([]);
 g.lineWidth=TW;g.strokeStyle='#3a3f47';g.stroke(road);
 g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.35)';g.setLineDash([22,34]);g.stroke(road);g.setLineDash([]);
 g.save();g.translate(TP[0][0],TP[0][1]);g.rotate(TT[0]);                    // línea de meta
 for(let q=0;q<7;q++){g.fillStyle=q%2?'#fff':'#111';g.fillRect(-5,-TW/2+q*TW/7,5,TW/7);g.fillStyle=q%2?'#111':'#fff';g.fillRect(0,-TW/2+q*TW/7,5,TW/7)}g.restore();
 fxs.forEach(p=>{g.fillStyle=`rgba(235,235,235,${p.l*.5})`;g.beginPath();g.arc(p.x,p.y,6+(.7-p.l)*14,0,TAU);g.fill()});
 cars.forEach(c=>{if(c!==me)drawCar(c)});drawCar(me);
 g.setTransform(1,0,0,1,0,0);hud()}

function hud(){const u=Math.min(W,H)/100;g.textBaseline='top';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=u;g.fillStyle='#fff';
 g.textAlign='left';g.font=`800 ${7*u}px system-ui`;g.fillText('P'+(order.indexOf(me)+1)+'/'+cars.length,2*u,2*u);
 g.font=`700 ${4*u}px system-ui`;g.fillText('Vuelta '+clamp(me.lap,1,LAPS)+'/'+LAPS,2*u,10*u);
 g.textAlign='center';g.font=`800 ${5*u}px system-ui`;g.fillText(Math.round(Math.abs(me.sp)*1.1)+' km/h',W/2,2*u);
 g.shadowBlur=0;const s=18*u,mx=W-s-2*u,my=2*u,sc=s/Math.max(BX[1]-BX[0],BY[1]-BY[0]);
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=u;g.beginPath();
 TP.forEach((p,i)=>{const x=mx+(p[0]-BX[0])*sc,y=my+(p[1]-BY[0])*sc;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.stroke();
 cars.forEach(c=>{g.fillStyle=c.color;g.beginPath();g.arc(mx+(c.x-BX[0])*sc,my+(c.y-BY[0])*sc,c===me?1.6*u:1.1*u,0,TAU);g.fill()});
 if(state=='count'){g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${22*u}px system-ui`;
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=2*u;g.fillText(tmr>3?'¿Listo?':tmr>0?String(Math.ceil(tmr)):'¡YA!',W/2,H*.4);g.shadowBlur=0}
 else if(gt<1){g.fillStyle='#4ade80';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${22*u}px system-ui`;g.fillText('¡YA!',W/2,H*.4)}}

let last=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min((t-last)/1000||0,.033);last=t;
 if(state!='count')gt+=dt;step(dt/2);step(dt/2);draw(dt)}
reset();requestAnimationFrame(loop);
