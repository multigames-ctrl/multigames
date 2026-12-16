P.push({id:'fidget',name:'Fidget toys',emoji:'🌀',page:'#0f766e',onpage:'#fff',
td:1,build(s,i){const o=this.controls,c0=o[1].opts[s.col][1],m=s.mat,w=s.wear/100,col=new THREE.Color(c0).multiplyScalar(1-w*.3),T=dirt(w,40+i*7),M=(c,sd)=>new THREE.MeshStandardMaterial({color:c||col,map:T,roughness:m==1?.3:m==2?.85:.4,metalness:m==1?.55:0,side:sd||THREE.FrontSide}),G=new THREE.Group(),tl=new THREE.Group();tl.rotation.x=.85;
if(s.tipo==0){const rot=new THREE.Group(),A=M(),ext=(r,h)=>{const sp=new THREE.Shape();sp.absarc(0,0,r,0,6.283,false);const hp=new THREE.Path();hp.absarc(0,0,h,0,6.283,true);sp.holes.push(hp);const g=new THREE.ExtrudeGeometry(sp,{depth:.4,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,curveSegments:32});g.translate(0,0,-.2);return g};
for(let k=0;k<3;k++){const a=k*2.094,L=new THREE.Mesh(ext(1,.5),A);L.rotation.x=-Math.PI/2;L.position.set(Math.cos(a)*1.9,0,Math.sin(a)*1.9);rot.add(L);const B=new THREE.Mesh(new THREE.BoxGeometry(1.9,.4,1.3),A);B.position.set(Math.cos(a)*.95,0,Math.sin(a)*.95);B.rotation.y=-a;rot.add(B)}
rot.add(new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.25,.4,40),A));rot.add(new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.62,32),new THREE.MeshStandardMaterial({color:0xcfd3d8,metalness:.7,roughness:.3})));
tl.add(rot);G.add(tl);G.userData={rot,spd:reduce?0:.02+s.vel*.012}}
else if(s.tipo==1){tl.add(new THREE.Mesh(new THREE.BoxGeometry(5,.5,5),M()));
for(let k=0;k<16;k++){const p=k<s.pop,x=-1.5+k%4,z=-1.5+Math.floor(k/4);let b;if(p){b=new THREE.Mesh(new THREE.CircleGeometry(.42,24),M(col.clone().multiplyScalar(.6)));b.rotation.x=-Math.PI/2;b.position.set(x,.27,z)}else{b=new THREE.Mesh(new THREE.SphereGeometry(.42,24,12,0,6.283,0,1.5708),M(col.clone().multiplyScalar(1.15)));b.position.set(x,.25,z)}tl.add(b)}G.add(tl)}
else{for(let a=0;a<8;a++){const q=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.4,1.4),M());q.position.set(a&1?.75:-.75,a&2?.75:-.75,a&4?.75:-.75);G.add(q)}}
return G},
controls:[
{k:'tipo',label:'Juguete',t:'chips',opts:['Spinner','Pop it','Cubo'],def:0},
{k:'col',label:'Color',t:'chips',opts:[['Azul','#2f6fed'],['Rosa','#ec4899'],['Lima','#84cc16'],['Naranja','#f97316'],['Negro','#3a3a3f']],def:0},
{k:'mat',label:'Material',t:'chips',opts:['Plástico','Metal','Silicona'],def:0},
{k:'vel',label:'Velocidad de giro',t:'slider',min:1,max:10,def:5,fmt:v=>v<4?'Suave':v<8?'Rápido':'Turbo',lo:'Suave',hi:'Turbo',show:s=>s.tipo==0},
{k:'pop',label:'Burbujas pulsadas',t:'slider',min:0,max:16,def:4,fmt:v=>v+' de 16',lo:'0',hi:'16',show:s=>s.tipo==1},
QTY,WEAR],
draw(s,i){const o=this.controls,c0=o[1].opts[s.col][1],m=s.mat,c=m==1?sh(c0,.45):c0,sk=m==1?'#fff':'rgba(0,0,0,.28)',op=m==2?.88:1;let body,clip,spin;
if(s.tipo==0){const pts=[0,120,240].map(a=>{const r=(a-90)*Math.PI/180;return[60+38*Math.cos(r),100+38*Math.sin(r)]});
const cs=`<circle cx="60" cy="100" r="26"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="22"/>`).join('');clip=cs;
body=`<g fill="${c}" stroke="${sk}" stroke-width="3" opacity="${op}">${cs}</g><g fill="${c}" opacity="${op}">${cs}</g>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" style="fill:var(--stage)"/>`).join('')+`<circle cx="60" cy="100" r="11" fill="#d5d9de" stroke="#777"/><circle cx="60" cy="100" r="4" fill="#555"/>`;
spin=reduce?0:6/Math.pow(s.vel,1.25)}
else if(s.tipo==1){clip='<rect x="8" y="48" width="104" height="104" rx="16"/>';body=`<rect x="8" y="48" width="104" height="104" rx="16" fill="${c}" stroke="${sk}" stroke-width="3" opacity="${op}"/>`;
for(let k=0;k<16;k++){const cx=29+(k%4)*21.3,cy=69+Math.floor(k/4)*21.3,p=k<s.pop;body+=`<circle cx="${cx}" cy="${cy}" r="8.5" fill="${p?sh(c,-.3):sh(c,.3)}"/><circle cx="${cx-2}" cy="${cy-2}" r="${p?1.5:3}" fill="#fff" opacity="${p?.3:.6}"/>`}}
else{const T='60,50 105,75 60,100 15,75',L='15,75 60,100 60,155 15,130',Rr='60,100 105,75 105,130 60,155';clip=`<polygon points="${T}"/><polygon points="${L}"/><polygon points="${Rr}"/>`;
body=`<g stroke="${sk}" stroke-width="2" opacity="${op}"><polygon points="${T}" fill="${sh(c,.25)}"/><polygon points="${L}" fill="${c}"/><polygon points="${Rr}" fill="${sh(c,-.28)}"/></g><path d="M37 62l45 25M82 87v55M37 112l23 12" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>`}
return{body,clip,spin}}});
P.push({id:'pizza',name:'Pizza',emoji:'🍕',page:'#c2410c',onpage:'#fff',
td:1,build(s,i){const rn=R(300+i),w=s.wear/100,cr=[.12,.2,.32][s.masa],n=[4,6,8][s.por],G=new THREE.Group(),tl=new THREE.Group();tl.rotation.x=.85;
const crust=new THREE.Color('#d9a35b').lerp(new THREE.Color('#2a170b'),w*.75),cheese=new THREE.Color('#f6c950').lerp(new THREE.Color('#3a2210'),w*.7),T=dirt(w,150+i),mk=c=>new THREE.MeshStandardMaterial({color:c,map:T,roughness:.7});
tl.add(new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,.3,48),mk(crust)));
const rim=new THREE.Mesh(new THREE.TorusGeometry(2.7-cr,cr,16,48),mk(crust));rim.rotation.x=Math.PI/2;rim.position.y=.15;tl.add(rim);
const L=2.7-cr*2,ch=new THREE.Mesh(new THREE.CylinderGeometry(L,L,.14,48),mk(cheese));ch.position.y=.2;tl.add(ch);
for(let k=0;k<n;k++){const a=k*6.283/n,m=new THREE.Mesh(new THREE.BoxGeometry(L,.03,.04),mk(cheese.clone().multiplyScalar(.6)));m.position.set(Math.cos(a)*L/2,.28,Math.sin(a)*L/2);m.rotation.y=-a;tl.add(m)}
const R2=L-.35,put=(on,f)=>{if(on)for(let k=0;k<8;k++){const a=rn()*6.283,d=Math.sqrt(rn())*R2,m=f();m.position.set(Math.cos(a)*d,.34,Math.sin(a)*d);m.rotation.y=rn()*6;tl.add(m)}},dk=c=>new THREE.Color(c).lerp(new THREE.Color('#2a170b'),w*.5);
put(s.pep,()=>new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.09,20),mk(dk('#b3261e'))));
put(s.hon,()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),mk(dk('#efe4d0')));m.scale.set(1.2,.5,1);return m});
put(s.oli,()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.13,.05,8,16),mk(0x222222));m.rotation.x=Math.PI/2;return m});
put(s.pin,()=>new THREE.Mesh(new THREE.BoxGeometry(.28,.09,.28),mk(dk('#f7e27a'))));
G.add(tl);return G},
controls:[
{k:'masa',label:'Masa',t:'chips',opts:['Delgada','Clásica','Gruesa'],def:1},
{k:'por',label:'Porciones',t:'chips',opts:['4','6','8'],def:2},
{k:'pep',label:'Pepperoni',t:'toggle',def:true},
{k:'hon',label:'Champiñones',t:'toggle',def:false},
{k:'oli',label:'Aceitunas',t:'toggle',def:false},
{k:'pin',label:'Piña',t:'toggle',def:false},
{...QTY,label:'Pizzas',max:12,def:1},
{...WEAR,label:'Horneado',fmt:v=>v<10?'Recién hecha':v<40?'Dorada':v<70?'Muy tostada':'Quemada',lo:'Fresca',hi:'Quemada'}],
draw(s,i){const rn=R(300+i),cy=134,r=54,cr=[4,7,11][s.masa],n=[4,6,8][s.por],ri=r-cr;
let b=`<circle cx="60" cy="${cy}" r="${r}" fill="#d9a35b"/><circle cx="60" cy="${cy}" r="${ri}" fill="#c0392b"/><circle cx="60" cy="${cy}" r="${ri-3}" fill="#f6c950"/>`;
for(let k=0;k<n;k++){const a=k*6.283/n;b+=`<line x1="60" y1="${cy}" x2="${60+Math.cos(a)*r}" y2="${cy+Math.sin(a)*r}" stroke="#b8862f" stroke-opacity=".7" stroke-width="1.5"/>`}
const put=(on,f)=>{if(on)for(let k=0;k<8;k++){const a=rn()*6.283,d=Math.sqrt(rn())*(ri-10);b+=f(60+Math.cos(a)*d,cy+Math.sin(a)*d)}};
put(s.pep,(x,y)=>`<circle cx="${x}" cy="${y}" r="6" fill="#b3261e"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.3" fill="#e0675f"/>`);
put(s.hon,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" fill="#efe4d0" stroke="#a89476"/>`);
put(s.oli,(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="none" stroke="#222" stroke-width="2"/>`);
put(s.pin,(x,y)=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" rx="1" fill="#f7e27a"/>`);
return{body:b,clip:`<circle cx="60" cy="${cy}" r="${r}"/>`}}});
P.push({id:'balon',name:'Balones',emoji:'⚽',page:'#15803d',onpage:'#fff',
td:1,build(s,i){const t=s.tipo,e=s.ed,w=s.wear/100,F=c=>e==1?sh(c,.3):e==2?sh(c,-.45):c,k=s.inf/100,sx=1+(1-k)*.14,sy=.72+.28*k;
const tex=dirt(w,90+i,x=>{if(t==0){x.fillStyle=F('#f4f4f4');x.fillRect(0,0,512,256);x.fillStyle=F('#1b1b1b');[.25,.5,.75].forEach((v,r)=>{for(let j=0;j<5;j++){const cx=(j+(r==1?.5:0))/5*512+51,cy=v*256;x.beginPath();for(let q=0;q<5;q++){const a=q*1.2566-1.57,px=cx+Math.cos(a)*20,py=cy+Math.sin(a)*20;q?x.lineTo(px,py):x.moveTo(px,py)}x.fill()}})}
else if(t==1){x.fillStyle=F('#e8742a');x.fillRect(0,0,512,256);x.strokeStyle='#2a1608';x.lineWidth=5;x.beginPath();x.moveTo(0,128);x.lineTo(512,128);[0,256,512].forEach(c=>{x.moveTo(c,0);x.lineTo(c,256)});x.stroke();[128,384].forEach(c=>{x.beginPath();for(let y=0;y<=256;y+=8){const px=c+Math.sin(y/256*6.283)*50;y?x.lineTo(px,y):x.moveTo(px,y)}x.stroke()})}
else{x.fillStyle=F('#f6f6f6');x.fillRect(0,0,512,256);[[.35,'#2563eb'],[.5,'#facc15'],[.65,'#2563eb']].forEach(b=>{x.fillStyle=F(b[1]);x.beginPath();for(let px=0;px<=512;px+=8)x[px?'lineTo':'moveTo'](px,b[0]*256+Math.sin(px/512*12.566)*14-18);for(let px=512;px>=0;px-=8)x.lineTo(px,b[0]*256+Math.sin(px/512*12.566)*14+18);x.fill()})}},512,256);
const B=new THREE.Mesh(new THREE.SphereGeometry(2,48,32),new THREE.MeshStandardMaterial({map:tex,color:new THREE.Color(1,1,1).multiplyScalar(1-w*.25),roughness:.55}));B.scale.set(sx,sy,sx);const G=new THREE.Group();G.add(B);return G},
controls:[
{k:'tipo',label:'Deporte',t:'chips',opts:['Fútbol','Básquet','Voleibol'],def:0},
{k:'ed',label:'Edición',t:'chips',opts:['Clásica','Neón','Oscura'],def:0},
{k:'inf',label:'Inflado',t:'slider',min:0,max:100,def:90,fmt:v=>v<20?'Desinflado':v<60?'Blando':v<90?'Bien':'Duro',lo:'Desinflado',hi:'Duro'},
{...QTY,label:'Balones',max:12,def:2},WEAR],
draw(s,i){const k=s.inf/100,sx=1+(1-k)*.14,sy=.72+.28*k,t=s.tipo,e=s.ed,F=c=>e==1?sh(c,.3):e==2?sh(c,-.45):c,cy=190-52*sy;
const A=[0,1,2,3,4].map(j=>-1.57+j*1.2566);
const pent=(x,y,r,rot)=>`<polygon points="${[0,1,2,3,4].map(j=>{const a=rot+j*1.2566;return(x+Math.cos(a)*r).toFixed(1)+','+(y+Math.sin(a)*r).toFixed(1)}).join(' ')}"/>`;
let g;
if(t==0)g=`<circle r="52" fill="${F('#f4f4f4')}"/><g fill="${F('#1b1b1b')}">${pent(0,0,15,-1.57)}${A.map(a=>pent(Math.cos(a)*50,Math.sin(a)*50,14,a+3.14)).join('')}</g><g stroke="${F('#1b1b1b')}" stroke-width="2">${A.map(a=>`<line x1="${Math.cos(a)*15}" y1="${Math.sin(a)*15}" x2="${Math.cos(a)*36}" y2="${Math.sin(a)*36}"/>`).join('')}</g>`;
else if(t==1)g=`<circle r="52" fill="${F('#e8742a')}"/><path d="M-52 0H52M0 -52V52M-38 -36Q-14 0 -38 36M38 -36Q14 0 38 36" stroke="#2a1608" stroke-width="2.6" fill="none"/>`;
else g=`<circle r="52" fill="${F('#f6f6f6')}"/><g fill="${F('#2563eb')}"><path d="M-52 -30Q0 -55 52 -30L52 -12Q0 -37 -52 -12Z"/><path d="M-52 14Q0 -11 52 14L52 32Q0 7 -52 32Z"/></g><path fill="${F('#facc15')}" d="M-52 -8Q0 -33 52 -8L52 10Q0 -15 -52 10Z"/>`;
return{body:`<g transform="translate(60 ${cy}) scale(${sx} ${sy})">${g}<circle cx="10" cy="14" r="52" fill="#000" opacity=".1"/><circle cx="-18" cy="-20" r="16" fill="#fff" opacity=".22"/></g>`,clip:`<ellipse cx="60" cy="${cy}" rx="${52*sx}" ry="${52*sy}"/>`}}});
const S={};
P.forEach(p=>{S[p.id]={};p.controls.forEach(c=>S[p.id][c.k]=c.def!==undefined?c.def:c.min)});
let cur=P[0];
const vis=(p,c)=>!c.show||c.show(S[p.id]);
const optName=o=>Array.isArray(o)?o[0]:o;
