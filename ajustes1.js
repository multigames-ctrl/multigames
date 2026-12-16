const $=s=>document.querySelector(s);
addEventListener('error',e=>{const m=document.querySelector('#msg');if(m)m.textContent='Error: '+e.message+' (línea '+e.lineno+')'});
const R=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),t=a<0?0:255,p=Math.abs(a),m=c=>Math.round(c+(t-c)*p);return'#'+[n>>16,n>>8&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('')};
const wearWord=v=>v<10?'Nuevo':v<35?'Poco uso':v<65?'Gastado':v<90?'Muy gastado':'Destrozado';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WEAR={k:'wear',label:'Desgaste',t:'slider',min:0,max:100,def:0,fmt:wearWord,lo:'Nuevo',hi:'Destrozado'};
const QTY={k:'qty',label:'Cantidad',t:'step',min:1,max:24,def:3};
const P=[];
P.push({id:'paquete',name:'Paquete',sub:'Envíos',emoji:'📦',pack:1,page:'#a16207',onpage:'#fff',
td:1,build(s){const K=this.controls,g=k=>valText(K.find(x=>x.k==k),s[k]),c=new THREE.Color(K[0].opts[s.caja][1]),G=new THREE.Group(),W=8,D=5.6,H=4,t=.18,mt=col=>new THREE.MeshStandardMaterial({color:col,roughness:.8});
const box=(w,h,d,x,y,z,col,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt(col||c));m.position.set(x,y,z);(par||G).add(m);return m};
box(W,t,D,0,-H/2,0);box(W,H,t,0,0,-D/2);box(W,H,t,0,0,D/2);box(t,H,D,-W/2,0,0);box(t,H,D,W/2,0,0);
const fc=c.clone().multiplyScalar(.85),fl=(x,z,rx,rz,w,d,ox,oz)=>{const pv=new THREE.Group();pv.position.set(x,H/2,z);pv.rotation.set(rx,0,rz);box(w,t,d,ox,0,oz,fc,pv);G.add(pv)};
fl(0,-D/2,.9,0,W,2.4,0,-1.2);fl(0,D/2,-.9,0,W,2.4,0,1.2);fl(-W/2,0,0,-.9,2.4,D,-1.2,0);fl(W/2,0,0,.9,2.4,D,1.2,0);
const tex=dirt(0,0,x=>{x.fillStyle='#fffdf6';x.fillRect(20,40,230,240);x.fillStyle='#777';x.font='20px sans-serif';x.fillText('Para',36,78);x.fillStyle='#222';x.font='800 34px sans-serif';x.fillText((s.para||'—').slice(0,12),36,122);x.font='600 26px sans-serif';x.fillText(g('dest').slice(0,16),36,166);x.fillStyle='#777';x.font='20px sans-serif';x.fillText('Llega',36,210);x.fillStyle='#a16207';x.font='600 26px sans-serif';x.fillText(g('dia')+', '+g('hora'),36,248);
s.peg.slice(0,6).forEach((k,q)=>{const [em,...r]=K[3].opts[k].split(' '),px=270+(q%2)*118,py=30+Math.floor(q/2)*88;x.fillStyle='#fff';x.fillRect(px,py,106,76);x.textAlign='center';x.fillStyle='#000';x.font='34px sans-serif';x.fillText(em,px+53,py+42);x.fillStyle='#333';x.font='700 15px sans-serif';x.fillText(r.join(' '),px+53,py+66,98);x.textAlign='left'})},512,320);
const dc=new THREE.Mesh(new THREE.PlaneGeometry(6.4,4),new THREE.MeshBasicMaterial({map:tex,transparent:true}));dc.position.set(0,0,D/2+.11);G.add(dc);
cart.slice(0,6).forEach((e,k)=>{const p=P.find(x=>x.id==e.pid),it=p.build(e.s,k);it.scale.setScalar(.42);it.position.set((k%3-1)*2.5,1,(Math.floor(k/3)-.5)*2.4);G.add(it)});
return G},
controls:[
{k:'caja',label:'Tipo de caja',t:'chips',opts:[['Cartón','#c9a066'],['Kraft','#a67c52'],['Blanca','#f1ede4'],['Regalo','#d63a54'],['Negra','#2b2b2f']],def:0},
{k:'para',label:'Para',t:'text',ph:'Nombre del destinatario',def:''},
{k:'dest',label:'Destino',t:'chips',opts:['Mi casa','Oficina','Casa de la abuela','Buenos Aires','Madrid','Tokio','La Luna'],def:0},
{k:'peg',label:'Pegatinas',t:'multi',opts:['⚠️ Frágil','⬆️ Este lado arriba','⚡ Urgente','🎁 Regalo','❄️ Mantener frío','💌 Con cariño'],def:[0]},
{k:'dia',label:'Llega',t:'chips',opts:['Hoy','Mañana','En 3 días','En una semana'],def:1},
{k:'hora',label:'Hora de llegada',t:'slider',min:6,max:23,def:15,fmt:h=>h+':00',lo:'6:00',hi:'23:00'}]});
P.push({id:'cola',name:'Coca-Cola',emoji:'🥤',page:'#c8161d',onpage:'#fff',
td:1,build(s,i){const c=this.controls[0].opts[s.tipo][1],w=s.wear/100,rn=R(70+i),G=new THREE.Group(),btl=s.tam==2,H=s.tam==0?2.8:btl?5.3:4.2;
const tex=dirt(w,60+i,x=>{x.fillStyle=c;x.fillRect(0,0,512,256);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(60,0,14,256);x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();for(let px=0;px<=512;px+=8){const y=150+Math.sin(px/512*12.566)*22;px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke();x.fillStyle=s.tipo==3?'#7a1a1a':'#fff';x.font='italic 800 64px sans-serif';x.textAlign='center';x.fillText('Cola',128,115);x.fillText('Cola',384,115)},512,256);
const rb=btl?1.05:1.1,pr=btl?[[0,0],[.9,0],[1.05,.2]]:[[0,0],[.95,0],[1.1,.2]],top=btl?3:H-.25;for(let k=1;k<=8;k++)pr.push([rb,.2+(top-.2)*k/8]);
if(btl)pr.push([.85,3.8],[.4,4.4],[.38,5.3],[0,5.3]);else pr.push([.95,H-.05],[.7,H],[0,H]);
const body=new THREE.Mesh(new THREE.LatheGeometry(pr.map(p=>new THREE.Vector2(p[0],p[1])),40),new THREE.MeshStandardMaterial({map:tex,color:new THREE.Color(s.temp==2?'#dff0ff':'#ffffff').multiplyScalar(1-w*.2),roughness:.35,metalness:btl?0:.4,side:THREE.DoubleSide}));body.position.y=-H/2;G.add(body);
if(btl){const cap=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.35,24),new THREE.MeshStandardMaterial({color:0x222222}));cap.position.y=5.4-H/2;G.add(cap)}
const dm=new THREE.MeshStandardMaterial({color:0xcfeaff,transparent:true,opacity:.8,roughness:.1});for(let k=0,nd=[0,18,60][s.temp];k<nd;k++){const a=rn()*6.283,y=.4+rn()*(btl?2.5:H-1),m=new THREE.Mesh(new THREE.SphereGeometry(.05+rn()*.05,8,6),dm);m.position.set(Math.cos(a)*(rb+.03),y-H/2,Math.sin(a)*(rb+.03));G.add(m)}
return G},
controls:[
{k:'tipo',label:'Tipo',t:'chips',opts:[['Clásica','#d71920'],['Zero','#2a2a2a'],['Cherry','#8b0a1f'],['Vainilla','#e6cf9a']],def:0},
{k:'tam',label:'Envase',t:'chips',opts:['Mini','Lata','Botella'],def:1},
{k:'temp',label:'Temperatura',t:'chips',opts:['Ambiente','Fría','Helada'],def:1},
QTY,WEAR],
draw(s,i){const c=this.controls[0].opts[s.tipo][1],ink=s.tipo==3?'#7a1a1a':'#fff',rn=R(900+i);let body,clip,top='';
if(s.tam==2){const d='M50 14h20v30q30 18 30 48v86q0 14-14 14H34q-14 0-14-14V92q0-30 30-48z';clip=`<path d="${d}"/>`;top='<rect x="47" y="3" width="26" height="14" rx="3" fill="#222"/>';
body=`<path d="${d}" fill="${c}"/><rect x="20" y="96" width="80" height="62" fill="${sh(c,-.28)}"/><path d="M20 132q20-14 40 0t40 0" stroke="#fff" stroke-width="5" fill="none"/><text x="60" y="124" text-anchor="middle" font-size="19" font-weight="800" font-style="italic" fill="${ink}">Cola</text><rect x="28" y="70" width="7" height="100" rx="3" fill="#fff" opacity=".2"/>`}
else{const h=s.tam==0?100:160,y=190-h;clip=`<rect x="25" y="${y}" width="70" height="${h}" rx="12"/>`;
body=`<rect x="25" y="${y}" width="70" height="${h}" rx="12" fill="${c}"/><rect x="31" y="${y+8}" width="7" height="${h-16}" rx="3" fill="#fff" opacity=".22"/><path d="M25 ${y+h*.6}q17.5-14 35 0t35 0" stroke="#fff" stroke-width="5" fill="none"/><text x="60" y="${y+h*.5}" text-anchor="middle" font-size="${s.tam==0?15:18}" font-weight="800" font-style="italic" fill="${ink}">Cola</text><rect x="25" y="${y}" width="70" height="8" rx="4" fill="#fff" opacity=".35"/>`}
const nd=[0,6,16][s.temp];for(let k=0;k<nd;k++)body+=`<circle cx="${28+rn()*64}" cy="${50+rn()*130}" r="${1.4+rn()*2}" fill="#d6efff" opacity=".85"/>`;
if(s.temp==2)body+='<rect x="0" y="0" width="120" height="200" fill="#bfe6ff" opacity=".16"/>';
return{body,clip,top}}});
P.push({id:'papitas',name:'Papitas',emoji:'🥔',page:'#f5b21b',onpage:'#2a1c00',accent:'#b45309',
td:1,build(s,i){const c=this.controls[0].opts[s.sabor][1],nm=this.controls[0].opts[s.sabor][0],w=s.wear/100,rn=R(200+i),hh=[1.5,1.9,2.3][s.tam],hw=hh*.68,dp=s.inf?.9:.5,G=new THREE.Group();
const tex=dirt(w,120+i,x=>{x.fillStyle=c;x.fillRect(0,0,256,384);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(20,0,22,384);x.fillStyle='#fff';x.beginPath();x.ellipse(128,190,92,100,0,0,6.283);x.fill();x.fillStyle=sh(c,-.45);x.textAlign='center';x.font='800 36px sans-serif';x.fillText(nm,128,190);x.font='600 22px sans-serif';x.fillStyle='#555';x.fillText('papitas',128,222);if(s.hot){x.font='30px sans-serif';x.fillText('🔥'.repeat(s.hot),128,262)}if(s.sal){x.fillStyle='#fff';for(let k=0;k<70;k++)x.fillRect(rn()*256,rn()*384,4,4)}},256,384);
const g=new THREE.BoxGeometry(hw*2,hh*2,dp,14,18,1),ps=g.attributes.position;for(let k=0;k<ps.count;k++){const x=ps.getX(k),y=ps.getY(k),f=Math.max((1-(x/hw)**2)*Math.pow(Math.max(1-(y/hh)**2,0),.6),0);ps.setZ(k,ps.getZ(k)*f)}g.computeVertexNormals();
G.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tex,color:new THREE.Color(1,1,1).multiplyScalar(1-w*.2),roughness:.4,metalness:.3})));
const fm=new THREE.MeshStandardMaterial({color:sh(c,.35),metalness:.6,roughness:.35});[-1,1].forEach(q=>{const m=new THREE.Mesh(new THREE.BoxGeometry(hw*2,.28,.14),fm);m.position.y=q*hh;G.add(m)});
return G},
controls:[
{k:'sabor',label:'Sabor',t:'chips',opts:[['Clásicas','#f2b01e'],['Queso','#f08a1c'],['Barbacoa','#8d3b1d'],['Limón','#5aa72b'],['Crema','#2f7fb8']],def:0},
{k:'tam',label:'Tamaño',t:'chips',opts:['Snack','Familiar','Gigante'],def:1},
{k:'hot',label:'Picante',t:'step',min:0,max:5,def:0,fmt:v=>v?'🔥'.repeat(v):'Nada'},
{k:'inf',label:'Bolsa inflada',t:'toggle',def:true},
{k:'sal',label:'Extra sal',t:'toggle',def:false},
QTY,{...WEAR,label:'Desgaste de la bolsa'}],
draw(s,i){const c=this.controls[0].opts[s.sabor][1],nm=this.controls[0].opts[s.sabor][0],rn=R(500+i);
const w=s.inf?92:76,b=s.inf?8:0,x0=60-w/2,h=[120,158,184][s.tam],y0=194-h,n=8,st=w/n;
let d=`M${x0} ${y0}`;for(let k=0;k<n;k++)d+=`L${x0+st*k+st/2} ${y0-6}L${x0+st*(k+1)} ${y0}`;
d+=`Q${x0+w+b} ${y0+h/2} ${x0+w} ${y0+h}`;for(let k=n-1;k>=0;k--)d+=`L${x0+st*k+st/2} ${y0+h+6}L${x0+st*k} ${y0+h}`;d+=`Q${x0-b} ${y0+h/2} ${x0} ${y0}z`;
const cy=y0+h*.5;
let body=`<path d="${d}" fill="${c}"/><rect x="${x0-10}" y="${y0-8}" width="${w+20}" height="14" fill="#fff" opacity=".25"/><rect x="${x0-10}" y="${y0+h-6}" width="${w+20}" height="14" fill="#fff" opacity=".25"/><ellipse cx="60" cy="${cy}" rx="${w*.38}" ry="${h*.22}" fill="#fff"/><text x="60" y="${cy-2}" text-anchor="middle" font-size="${s.tam==0?11:13}" font-weight="800" fill="${sh(c,-.45)}">${nm}</text><text x="60" y="${cy+13}" text-anchor="middle" font-size="9" font-weight="600" fill="#555">papitas</text><rect x="${x0+6}" y="${y0+8}" width="6" height="${h-16}" rx="3" fill="#fff" opacity=".22"/>`;
if(s.hot)body+=`<text x="60" y="${cy+h*.22+18}" text-anchor="middle" font-size="12">${'🔥'.repeat(s.hot)}</text>`;
if(s.sal)for(let k=0;k<26;k++)body+=`<rect x="${x0+4+rn()*(w-8)}" y="${y0+4+rn()*(h-8)}" width="2.4" height="2.4" fill="#fff" opacity=".9"/>`;
return{body,clip:`<path d="${d}"/>`}}});
