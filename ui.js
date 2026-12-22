/* Свои выпадающие списки и выбор цвета вместо браузерных. Подключается до app.js, ничего в нём менять не нужно:
   все <select> и <input type=color> заменяются сами, в том числе созданные позже. Исходные элементы остаются в DOM,
   поэтому .value и события input/change работают как раньше. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let cur=null;
const closeAny=()=>{if(cur){const c=cur;cur=null;c.close()}};

const place=(pop,btn)=>{
  const r=btn.getBoundingClientRect();pop.style.minWidth=r.width+'px';
  const h=pop.offsetHeight,w=pop.offsetWidth;let top=r.bottom+6;
  if(top+h>innerHeight-8&&r.top-6-h>8)top=r.top-6-h;
  pop.style.top=Math.max(8,Math.min(top,innerHeight-h-8))+'px';
  pop.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';
};
const wire=(pop,btn,close)=>{
  const down=e=>{if(!pop.contains(e.target)&&!btn.contains(e.target))close()};
  const scr=e=>{if(!pop.contains(e.target))close()};
  const key=e=>{if(e.key==='Escape'){close();btn.focus()}};
  document.addEventListener('pointerdown',down,true);addEventListener('scroll',scr,true);addEventListener('resize',close);document.addEventListener('keydown',key,true);
  return()=>{document.removeEventListener('pointerdown',down,true);removeEventListener('scroll',scr,true);removeEventListener('resize',close);document.removeEventListener('keydown',key,true)};
};

/* ---------- select ---------- */
const dSel=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
function selectUI(s){
  if(s.dataset.cs||s.multiple)return;s.dataset.cs='1';
  const w=document.createElement('div');
  w.className=('cs '+[...s.classList].map(c=>'cs-'+c).join(' ')).trim(); // классы с префиксом, чтобы $('.lt') и $('.lg') находили сам select
  const b=document.createElement('button');b.type='button';b.className='cs-btn';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');
  if(s.getAttribute('aria-label'))b.setAttribute('aria-label',s.getAttribute('aria-label'));
  const lab=document.createElement('span');lab.className='cs-lab';b.append(lab);
  b.insertAdjacentHTML('beforeend','<svg class="cs-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
  s.before(w);w.append(s,b);s.style.display='none';
  const sync=()=>{const o=s.options[s.selectedIndex];lab.textContent=o?o.text:''};
  Object.defineProperty(s,'value',{get(){return dSel.get.call(s)},set(v){dSel.set.call(s,v);sync()},configurable:true});
  sync();
  let pop=null,off=null,hi=-1;
  const close=()=>{if(!pop)return;pop.remove();pop=null;if(off)off();b.setAttribute('aria-expanded','false');w.classList.remove('open');if(cur&&cur.b===b)cur=null};
  const mark=()=>{
    if(!pop)return;[...pop.children].forEach((it,i)=>it.classList.toggle('hi',i===hi));
    const it=pop.children[hi];if(!it)return;
    if(it.offsetTop<pop.scrollTop)pop.scrollTop=it.offsetTop;
    else if(it.offsetTop+it.offsetHeight>pop.scrollTop+pop.clientHeight)pop.scrollTop=it.offsetTop+it.offsetHeight-pop.clientHeight;
  };
  const pick=i=>{
    if(i<0||i>=s.options.length)return;const ch=i!==s.selectedIndex;
    s.selectedIndex=i;sync();close();b.focus();
    if(ch){s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}
  };
  const open=()=>{
    closeAny();pop=document.createElement('div');pop.className='cs-pop';pop.setAttribute('role','listbox');
    [...s.options].forEach((o,i)=>{const it=document.createElement('div');it.className='cs-it'+(i===s.selectedIndex?' on':'');it.setAttribute('role','option');it.dataset.i=i;it.textContent=o.text;pop.append(it)});
    document.body.append(pop);place(pop,b);hi=s.selectedIndex;
    const on=pop.children[hi];if(on)pop.scrollTop=on.offsetTop-pop.clientHeight/2+on.offsetHeight/2;
    pop.onpointerdown=e=>e.preventDefault();
    pop.onclick=e=>{const it=e.target.closest('.cs-it');if(it)pick(+it.dataset.i)};
    pop.onpointermove=e=>{const it=e.target.closest('.cs-it');if(it&&+it.dataset.i!==hi){hi=+it.dataset.i;mark()}};
    off=wire(pop,b,close);b.setAttribute('aria-expanded','true');w.classList.add('open');cur={b,close};mark();
  };
  b.onclick=()=>pop?close():open();
  b.onkeydown=e=>{
    const k=e.key;
    if(['ArrowDown','ArrowUp','Enter',' '].includes(k)){
      e.preventDefault();if(!pop)return open();
      if(k==='ArrowDown')hi=Math.min(s.options.length-1,hi+1);else if(k==='ArrowUp')hi=Math.max(0,hi-1);else return pick(hi);
      return mark();
    }
    if(k==='Home'||k==='End'){if(pop){e.preventDefault();hi=k==='Home'?0:s.options.length-1;mark()}return}
    if(k.length===1&&/\S/.test(k)){
      const i=[...s.options].findIndex(o=>o.text.toLowerCase().startsWith(k.toLowerCase()));
      if(i>=0){if(pop){hi=i;mark()}else pick(i)}
    }
  };
}

/* ---------- цвет ---------- */
const dIn=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
const h2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgb2hex=(r,g,b)=>'#'+[r,g,b].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
function rgb2hsv(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;
  if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}
  return[h,mx?d/mx:0,mx]}
function hsv2rgb(h,s,v){const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let r=0,g=0,b=0;
  if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
  return[(r+m)*255,(g+m)*255,(b+m)*255]}
const PRESETS=['#ffffff','#000000','#ff4d4d','#ff9f43','#ffd93d','#5fe08d','#4dd7f5','#5aa9ff','#a78bfa','#ff6b8a'];

function colorUI(inp){
  if(inp.dataset.cp)return;inp.dataset.cp='1';
  const w=document.createElement('div');w.className='cp';
  const b=document.createElement('button');b.type='button';b.className='cp-btn';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
  b.innerHTML='<i class="cp-sw"></i><span class="cp-hex"></span>';
  inp.before(w);w.append(inp,b);inp.style.display='none';
  const sw=$('.cp-sw',b),hx=$('.cp-hex',b);
  const sync=()=>{sw.style.background=inp.value;hx.textContent=inp.value.toUpperCase()};
  Object.defineProperty(inp,'value',{get(){return dIn.get.call(inp)},set(v){dIn.set.call(inp,v);sync()},configurable:true});
  sync();
  let pop=null,off=null,H=0,S=0,V=0,sv,svK,hK,hexIn;
  const emit=t=>inp.dispatchEvent(new Event(t,{bubbles:true}));
  const setHex=(hex,fin)=>{dIn.set.call(inp,hex);sync();emit('input');if(fin)emit('change')};
  const load=hex=>{const a=rgb2hsv(...h2rgb(hex));H=a[0];S=a[1];V=a[2]};
  const paint=()=>{
    if(!pop)return;const c=hsv2rgb(H,S,V),hex=rgb2hex(c[0],c[1],c[2]);
    sv.style.background=`linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${H} 100% 50%))`;
    svK.style.left=S*100+'%';svK.style.top=(1-V)*100+'%';svK.style.background=hex;
    hK.style.left=H/360*100+'%';hK.style.background=`hsl(${H} 100% 50%)`;
    if(document.activeElement!==hexIn)hexIn.value=hex.toUpperCase();
  };
  const commit=fin=>{const c=hsv2rgb(H,S,V);setHex(rgb2hex(c[0],c[1],c[2]),fin);paint()};
  const drag=(el,fn)=>{el.onpointerdown=e=>{
    e.preventDefault();el.setPointerCapture(e.pointerId);
    const mv=ev=>{const r=el.getBoundingClientRect();fn(Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height)))};
    mv(e);el.onpointermove=mv;el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;commit(true)};
  }};
  const close=()=>{if(!pop)return;pop.remove();pop=null;if(off)off();b.setAttribute('aria-expanded','false');if(cur&&cur.b===b)cur=null};
  const open=()=>{
    closeAny();load(inp.value);
    pop=document.createElement('div');pop.className='cp-pop';pop.setAttribute('role','dialog');
    pop.innerHTML='<div class="cp-sv"><i></i></div><div class="cp-h"><i></i></div><div class="cp-row"><input class="cp-in" maxlength="7" spellcheck="false" autocomplete="off" aria-label="HEX">'
      +(window.EyeDropper?'<button type="button" class="cp-eye" aria-label="Pipette"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l4 4M4 20l1-4 9-9 3 3-9 9zM15.5 4.5l1-1a2 2 0 013 3l-1 1"/></svg></button>':'')
      +'</div><div class="cp-pre">'+PRESETS.map(c=>`<button type="button" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')+'</div>';
    sv=$('.cp-sv',pop);svK=$('i',sv);const hh=$('.cp-h',pop);hK=$('i',hh);hexIn=$('.cp-in',pop);
    drag(sv,(x,y)=>{S=x;V=1-y;commit(false)});drag(hh,x=>{H=x*360;commit(false)});
    hexIn.oninput=()=>{let v=hexIn.value.trim();if(v[0]!=='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){load(v);setHex(v.toLowerCase(),true);paint()}};
    $$('.cp-pre button',pop).forEach(x=>x.onclick=()=>{load(x.dataset.c);setHex(x.dataset.c,true);paint()});
    const eye=$('.cp-eye',pop);
    if(eye)eye.onclick=async()=>{try{const r=await new EyeDropper().open(),v=r.sRGBHex.toLowerCase();load(v);setHex(v,true);paint()}catch(e){}};
    pop.onpointerdown=e=>{if(!e.target.closest('input'))e.preventDefault()};
    document.body.append(pop);place(pop,b);paint();off=wire(pop,b,close);b.setAttribute('aria-expanded','true');cur={b,close};
  };
  b.onclick=()=>pop?close():open();
}

/* ---------- автоматически для всех элементов, в том числе созданных позже ---------- */
const scan=n=>{
  if(n.nodeType!==1)return;
  if(n.matches('select'))selectUI(n);else if(n.matches('input[type=color]'))colorUI(n);
  $$('select',n).forEach(selectUI);$$('input[type=color]',n).forEach(colorUI);
};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scan))).observe(document.documentElement,{childList:true,subtree:true});
scan(document.documentElement);
})();
