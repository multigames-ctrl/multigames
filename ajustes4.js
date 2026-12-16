$('#controls').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rm!==undefined){cart.splice(+b.dataset.rm,1);tabs();controls();return}const c=cur.controls.find(x=>x.k==b.dataset.k),s=S[cur.id];
if(c.t=='multi'){const v=+b.dataset.v;s[c.k]=s[c.k].includes(v)?s[c.k].filter(x=>x!=v):[...s[c.k],v]}else if(c.t=='chips')s[c.k]=+b.dataset.v;else if(c.t=='step')s[c.k]=Math.max(c.min,Math.min(c.max,s[c.k]+ +b.dataset.d));else s[c.k]=!s[c.k];controls()};
$('#controls').oninput=e=>{const i=e.target;if(i.type=='text'){S[cur.id][i.dataset.k]=i.value;summary();scene();return}if(i.type!='range')return;const c=cur.controls.find(x=>x.k==i.dataset.k);S[cur.id][c.k]=+i.value;i.nextElementSibling.querySelector('b').textContent=c.fmt(+i.value);summary();scene()};
$('#reset').onclick=()=>{cur.controls.forEach(c=>S[cur.id][c.k]=c.def!==undefined?c.def:c.min);controls()};
$('#rand').onclick=()=>{const s=S[cur.id];cur.controls.forEach(c=>{if(c.t=='text')return;s[c.k]=c.t=='multi'?c.opts.map((_,i)=>i).filter(()=>Math.random()>.6):c.t=='chips'?Math.floor(Math.random()*c.opts.length):c.t=='toggle'?Math.random()>.5:c.min+Math.floor(Math.random()*(Math.min(c.max,c.k=='qty'?8:c.max)-c.min+1))});controls()};
addEventListener('hashchange',()=>pick(location.hash.slice(1)));
pick(location.hash.slice(1));
