const valText=(c,v)=>c.t=='chips'?optName(c.opts[v]):c.t=='toggle'?(v?'Sí':'No'):c.t=='multi'?(v.length?v.map(i=>c.opts[i].replace(/^\S+ /,'')).join(', '):'Ninguna'):c.t=='text'?(v||'—'):c.fmt?c.fmt(v):v;
function scene(){const g3=!!(cur.td&&GL);$('#svg').style.display=g3?'none':'';$('#gl').style.display=g3?'block':'none';$('#dh').style.display=g3?'':'none';if(g3&&!R3){try{glInit()}catch(e){GL=false;return scene()}}if(g3){try{return scene3()}catch(e){GL=false;$('#msg').textContent='3D no disponible: '+e.message;return scene()}}if(cur.pack)return packScene();const p=cur,s=S[p.id],n=Math.min(s.qty,6),cols=n==4?2:Math.min(n,3),rows=Math.ceil(n/cols),cw=360/cols,ch=330/rows,sc=Math.min(cw/124,ch/206)*.94,w=s.wear/100;
const d0=p.draw(s,0);let out=`<defs><clipPath id="clip">${d0.clip}</clipPath><filter id="wf"><feColorMatrix type="saturate" values="${(1-w*.65).toFixed(2)}"/></filter></defs>`;
for(let i=0;i<n;i++){const d=i?p.draw(s,i):d0,rn=R(77+i*13);
let ov=`<rect x="-10" y="-10" width="140" height="220" fill="#2b1a0a" opacity="${(w*.3).toFixed(2)}"/>`;
for(let k=0,m=Math.round(s.wear/4);k<m;k++){const x=rn()*120,y=rn()*200,a=rn()*6.28,l=8+rn()*22;ov+=`<line x1="${x}" y1="${y}" x2="${x+Math.cos(a)*l}" y2="${y+Math.sin(a)*l}" stroke="${rn()>.5?'#fff':'#2b1a0a'}" stroke-opacity=".55" stroke-width="${.7+rn()*.9}"/>`}
for(let k=0,m=Math.round(s.wear/9);k<m;k++)ov+=`<circle cx="${rn()*120}" cy="${rn()*200}" r="${3+rn()*8}" fill="#5b3a1e" opacity="${.12+rn()*.2}"/>`;
const tx=(i%cols)*cw+cw/2-60*sc,ty=Math.floor(i/cols)*ch+ch/2-100*sc+8;
const an=d.spin?`<animateTransform attributeName="transform" type="rotate" from="0 60 100" to="360 60 100" dur="${d.spin.toFixed(2)}s" repeatCount="indefinite"/>`:'';
out+=`<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${sc.toFixed(3)})"><ellipse cx="60" cy="199" rx="40" ry="5" fill="#000" opacity=".16"/><g>${an}${d.top||''}<g clip-path="url(#clip)"${s.wear?' filter="url(#wf)"':''}>${d.body}${ov}</g></g></g>`}
$('#svg').innerHTML=out;$('#badge').textContent='×'+s.qty}
function summary(){const s=S[cur.id];$('#sum').innerHTML=cur.controls.filter(c=>vis(cur,c)).map(c=>`<span>${c.label}</span><b>${esc(valText(c,s[c.k]))}</b>`).join('')}
function controls(){const s=S[cur.id];$('#controls').innerHTML=(cur.pack?contents():'')+cur.controls.filter(c=>vis(cur,c)).map(c=>{const v=s[c.k];let h='';
if(c.t=='chips')h=`<div class="chips">${c.opts.map((o,i)=>`<button class="chip" data-k="${c.k}" data-v="${i}" aria-pressed="${v==i}">${Array.isArray(o)?`<span class="dot" style="background:${o[1]}"></span>`:''}${optName(o)}</button>`).join('')}</div>`;
else if(c.t=='step')h=`<div class="step"><button data-k="${c.k}" data-d="-1" aria-label="Menos ${c.label}">−</button><output>${c.fmt?c.fmt(v):v}</output><button data-k="${c.k}" data-d="1" aria-label="Más ${c.label}">+</button></div>`;
else if(c.t=='slider')h=`<input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" value="${v}" aria-label="${c.label}"><div class="hint"><span>${c.lo}</span><b>${c.fmt(v)}</b><span>${c.hi}</span></div>`;
else if(c.t=='multi')h=`<div class='chips'>${c.opts.map((o,i)=>`<button class='chip' data-k='${c.k}' data-v='${i}' aria-pressed='${v.includes(i)}'>${o}</button>`).join('')}</div>`;else if(c.t=='text')h=`<input class='txt' type='text' data-k='${c.k}' maxlength='24' placeholder='${c.ph}' value='${esc(v)}' aria-label='${c.label}'>`;else h=`<button class="sw" role="switch" data-k="${c.k}" data-t="1" aria-checked="${!!v}"><i></i>${v?'Activado':'Desactivado'}</button>`;
return`<div class="row"><span class="lab">${c.label}</span>${h}</div>`}).join('');summary();scene()}
function setTheme(){const r=document.documentElement.style;r.setProperty('--page',cur.page);r.setProperty('--onpage',cur.onpage);r.setProperty('--accent',cur.accent||cur.page);$('#pname').textContent=cur.emoji+' '+cur.name;$('#psub').textContent=cur.sub||'';$('#add').hidden=!!cur.pack;$('#send').hidden=!cur.pack;$('#msg').textContent='';document.title='Ajustes: '+cur.name}
function pick(id,push){cur=P.find(p=>p.id==id)||P[1];if(push){try{history.replaceState(null,'','#'+cur.id)}catch(e){}}
tabs();setTheme();controls()}
const cart=[];
function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/'/g,'&#39;')}
let GL=typeof THREE!=='undefined',R3,SC3,CAM3,ROOT3;
const drag={x:0,y:.35,on:0,px:0,py:0};
function dirt(w,seed,base,W,H){const cv=document.createElement('canvas');cv.width=W||256;cv.height=H||256;const x=cv.getContext('2d'),rn=R(seed);W=cv.width;H=cv.height;if(base)base(x);else{x.fillStyle='#fff';x.fillRect(0,0,W,H)}
for(let k=0,m=Math.round(w*14);k<m;k++){x.fillStyle=`rgba(70,45,20,${.1+rn()*.25})`;x.beginPath();x.arc(rn()*W,rn()*H,4+rn()*22,0,6.3);x.fill()}
for(let k=0,m=Math.round(w*40);k<m;k++){x.strokeStyle=rn()>.5?'rgba(255,255,255,.6)':'rgba(30,20,10,.5)';x.lineWidth=.8+rn()*1.2;const a=rn()*6.3,px=rn()*W,py=rn()*H;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*(10+rn()*40),py+Math.sin(a)*(10+rn()*40));x.stroke()}
return new THREE.CanvasTexture(cv)}
function glInit(){const cv=$('#gl');R3=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R3.setPixelRatio(Math.min(devicePixelRatio,2));SC3=new THREE.Scene();CAM3=new THREE.PerspectiveCamera(35,1,.1,100);
SC3.add(new THREE.AmbientLight(0xffffff,.75));const d=new THREE.DirectionalLight(0xffffff,.9);d.position.set(4,8,6);SC3.add(d);const d2=new THREE.DirectionalLight(0xffffff,.35);d2.position.set(-5,2,-4);SC3.add(d2);
cv.onpointerdown=e=>{drag.on=1;drag.px=e.clientX;drag.py=e.clientY;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};
cv.onpointermove=e=>{if(!drag.on)return;drag.x+=(e.clientX-drag.px)*.01;drag.y=Math.max(-1.2,Math.min(1.2,drag.y+(e.clientY-drag.py)*.01));drag.px=e.clientX;drag.py=e.clientY};
cv.onpointerup=cv.onpointercancel=()=>{drag.on=0;cv.style.cursor='grab'};
(function loop(){requestAnimationFrame(loop);if(!GL||!ROOT3||cv.style.display=='none')return;try{tick()}catch(e){GL=false;ROOT3=null;$('#msg').textContent='3D no disponible: '+e.message;scene()}})();function tick(){const w=cv.clientWidth,h=cv.clientHeight,pr=R3.getPixelRatio();if(cv.width!==Math.round(w*pr)||cv.height!==Math.round(h*pr)){R3.setSize(w,h,false);CAM3.aspect=w/h;CAM3.updateProjectionMatrix()}
if(!reduce&&!drag.on)drag.x+=.008;ROOT3.children.forEach(it=>{it.rotation.y=drag.x;it.rotation.x=drag.y;const u=it.userData;if(u.rot)u.rot.rotation.y+=u.spd});R3.render(SC3,CAM3)}}
function scene3(){const p=cur,s=S[p.id],n=p.pack?1:Math.min(s.qty,6),cols=n==4?2:Math.min(n,3),rows=Math.ceil(n/cols),sp=p.pack?12:5.8;
if(ROOT3){SC3.remove(ROOT3);ROOT3.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}})}
ROOT3=new THREE.Group();for(let i=0;i<n;i++){const g=p.build(s,i);g.position.set((i%cols-(cols-1)/2)*sp,-(Math.floor(i/cols)-(rows-1)/2)*sp,0);ROOT3.add(g)}
SC3.add(ROOT3);const cv=$('#gl'),asp=cv.clientWidth/cv.clientHeight||1;CAM3.aspect=asp;CAM3.position.set(0,0,Math.max(rows*sp/2+.4,(cols*sp/2+.4)/asp)/.315);CAM3.lookAt(0,0,0);CAM3.updateProjectionMatrix();$('#badge').textContent=p.pack?cart.length+(cart.length==1?' objeto':' objetos'):'×'+s.qty}
const GRP={paquete:'Envíos',fidget:'Objetos',balon:'Objetos',papitas:'Comidas',pizza:'Comidas',cola:'Comidas'};
function tabs(){$('#tabs').innerHTML=['Envíos','Objetos','Comidas','Otros'].map(g=>`<div class='grp'><p class='gl'>${g}</p><div class='trow'>${P.filter(p=>(GRP[p.id]||'Otros')==g).map(p=>`<button role='tab' data-id='${p.id}' aria-selected='${p.id==cur.id}'>${p.emoji} ${p.name}${p.pack&&cart.length?' ('+cart.length+')':''}</button>`).join('')}</div></div>`).join('')}
function contents(){return`<div class='row'><span class='lab'>Contenido (${cart.length})</span>${cart.length?cart.map((e,i)=>{const p=P.find(x=>x.id==e.pid),det=p.controls.filter(c=>c.t=='chips').slice(0,3).map(c=>valText(c,e.s[c.k])).join(', ');return`<div class='item'><span>${p.emoji} ${p.name} ×${e.s.qty}<small>${det}</small></span><button data-rm='${i}' aria-label='Quitar ${p.name}'>Quitar</button></div>`}).join(''):`<span class='hint'>Todavía no hay nada. Configura un objeto en otra pestaña y toca “Añadir al paquete”.</span>`}</div>`}
function mini(e,i,n){const p=P.find(x=>x.id==e.pid),d=p.draw(e.s,0),sc=n>3?.5:.62,cx=60+(i+.5)*240/n;return`<g transform='translate(${(cx-60*sc).toFixed(1)} ${(190-sc*140).toFixed(1)}) scale(${sc})'><clipPath id='m${i}'>${d.clip}</clipPath>${d.top||''}<g clip-path='url(#m${i})'>${d.body}</g></g>`}
function packScene(){const s=S.paquete,K=P[0].controls,g=k=>valText(K.find(x=>x.k==k),s[k]),c=K[0].opts[s.caja][1],n=Math.min(cart.length,6),dk=sh(c,-.22);
let o=`<ellipse cx='180' cy='328' rx='140' ry='8' fill='#000' opacity='.15'/><path d='M50 190L28 128L118 118L130 190Z' fill='${dk}'/><path d='M310 190L332 128L242 118L230 190Z' fill='${dk}'/>`;
for(let i=0;i<n;i++)o+=mini(cart[i],i,n);
if(!n)o+=`<text x='180' y='160' text-anchor='middle' font-size='15' style='fill:var(--ink)' opacity='.6'>Caja vacía</text>`;else if(cart.length>6)o+=`<text x='180' y='108' text-anchor='middle' font-size='14' font-weight='700' style='fill:var(--ink)'>+${cart.length-6} más</text>`;
o+=`<rect x='50' y='190' width='260' height='134' rx='6' fill='${c}'/><rect x='50' y='190' width='260' height='14' fill='${sh(c,-.12)}'/><rect x='165' y='190' width='30' height='46' fill='#fff' opacity='.35'/><rect x='66' y='218' width='116' height='86' rx='5' fill='#fffdf6'/>`;
const T=(y,t,z,w,f)=>`<text x='74' y='${y}' font-size='${z}' font-weight='${w}' fill='${f}'>${esc(t)}</text>`;
o+=T(232,'Para',8,400,'#777')+T(246,(s.para||'—').slice(0,12),13,800,'#222')+T(262,g('dest').slice(0,18),10,600,'#222')+T(278,'Llega',8,400,'#777')+T(292,g('dia')+', '+g('hora'),10,600,'#a16207');
s.peg.slice(0,6).forEach((k,i)=>{const [em,...r]=K[3].opts[k].split(' '),l=r.join(' ');o+=`<g transform='translate(${192+(i%2)*54} ${214+Math.floor(i/2)*34}) rotate(${i%2?5:-5} 25 15)'><rect width='50' height='30' rx='8' fill='#fff' stroke='#0003'/><text x='25' y='15' text-anchor='middle' font-size='14'>${em}</text><text x='25' y='26' text-anchor='middle' font-size='7' font-weight='700' fill='#333'${l.length>9?` textLength='44' lengthAdjust='spacingAndGlyphs'`:''}>${l}</text></g>`});
$('#svg').innerHTML=o;$('#badge').textContent=cart.length+(cart.length==1?' objeto':' objetos')}
$('#add').onclick=()=>{cart.push({pid:cur.id,s:{...S[cur.id]}});tabs();$('#msg').textContent=`Añadido al paquete (${cart.length}). Míralo en la pestaña Paquete.`};
$('#send').onclick=()=>{const s=S.paquete,K=P[0].controls,g=k=>valText(K.find(x=>x.k==k),s[k]);$('#msg').textContent=cart.length?`📦 Enviado a ${s.para?s.para+', ':''}${g('dest')}. Llega ${g('dia').toLowerCase()} a las ${g('hora')}.`:'El paquete está vacío: añade al menos un objeto.'};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.id,1)};
