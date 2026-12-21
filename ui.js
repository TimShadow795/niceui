/* Свои выпадающие списки и выбор цвета вместо браузерных. Подключается до app.js, ничего больше менять не нужно. */
(()=>{
const $=(s,e=document)=>e.querySelector(s),clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
let open=null;
const closeAll=()=>{const o=open;open=null;if(o)o.close()};
addEventListener('mousedown',e=>{if(open&&!open.pop.contains(e.target)&&!open.btn.contains(e.target))closeAll()},true);
addEventListener('keydown',e=>{if(e.key==='Escape'){const b=open&&open.btn;closeAll();if(b)b.focus()}});
addEventListener('resize',closeAll);
addEventListener('scroll',e=>{if(open&&!open.pop.contains(e.target))closeAll()},true);

function place(btn,pop,maxH){
  const r=btn.getBoundingClientRect(),below=innerHeight-r.bottom-12,above=r.top-12;
  pop.style.minWidth=r.width+'px';pop.style.left=r.left+'px';
  const up=below<Math.min(maxH,pop.scrollHeight)&&above>below;
  pop.style.maxHeight=Math.min(maxH,up?above:below)+'px';
  if(up){pop.style.top='auto';pop.style.bottom=(innerHeight-r.top+6)+'px'}else{pop.style.bottom='auto';pop.style.top=(r.bottom+6)+'px'}
  const pr=pop.getBoundingClientRect();if(pr.right>innerWidth-8)pop.style.left=Math.max(8,innerWidth-8-pr.width)+'px';
}
// чтобы el.value = ... из кода тоже обновлял внешний вид
function hook(el,upd){
  const d=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value');
  Object.defineProperty(el,'value',{configurable:true,get(){return d.get.call(el)},set(v){d.set.call(el,v);upd()}});
  return{set:v=>d.set.call(el,v)};
}

/* ---------- select ---------- */
function selectUI(s){
  s.dataset.cs=1;
  const w=document.createElement('div');w.className='cs '+s.className;
  w.innerHTML='<button type="button" class="cs-b" aria-haspopup="listbox" aria-expanded="false"><span class="cs-t"></span><svg class="cs-c" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>';
  s.before(w);w.append(s);s.style.display='none';
  const btn=$('.cs-b',w),tx=$('.cs-t',w);
  const upd=()=>{const o=s.options[s.selectedIndex];tx.textContent=o?o.text:''};
  hook(s,upd);upd();btn.disabled=s.disabled;
  const al=s.getAttribute('aria-label');if(al)btn.setAttribute('aria-label',al);
  const openList=()=>{
    const pop=document.createElement('div');pop.className='cs-l';pop.setAttribute('role','listbox');
    [...s.options].forEach((o,i)=>{
      const b=document.createElement('button');b.type='button';b.className='cs-o';b.setAttribute('role','option');
      b.setAttribute('aria-selected',i===s.selectedIndex);b.textContent=o.text;
      b.onclick=()=>{s.selectedIndex=i;upd();closeAll();btn.focus();s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))};
      pop.append(b);
    });
    pop.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const it=[...pop.children],i=it.indexOf(document.activeElement);it[clamp(i+(e.key==='ArrowDown'?1:-1),0,it.length-1)].focus()}};
    document.body.append(pop);place(btn,pop,300);
    btn.setAttribute('aria-expanded','true');
    open={pop,btn,close:()=>{pop.remove();btn.setAttribute('aria-expanded','false')}};
    const cur=pop.children[s.selectedIndex];if(cur){cur.focus({preventScroll:true});pop.scrollTop=cur.offsetTop-pop.clientHeight/2+cur.offsetHeight/2}
  };
  btn.onclick=()=>{if(open&&open.btn===btn)return closeAll();closeAll();openList()};
  btn.onkeydown=e=>{if((e.key==='ArrowDown'||e.key==='ArrowUp')&&!(open&&open.btn===btn)){e.preventDefault();closeAll();openList()}};
}

/* ---------- цвет ---------- */
const h2r=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)].map(x=>Math.round(x*255))};
const r2h=a=>'#'+a.map(x=>x.toString(16).padStart(2,'0')).join('');
const hsv=hx=>{const[r,g,b]=[1,3,5].map(i=>parseInt(hx.slice(i,i+2),16)/255),mx=Math.max(r,g,b),d=mx-Math.min(r,g,b);let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]};
const PRESETS=['#ffffff','#f5f5f5','#9b9b9b','#000000','#ff4d6d','#ff8a3d','#ffd54a','#5fe08d','#3ddc97','#4dd7f5','#5aa9ff','#a78bfa','#ff5ad1','#f5b942','#ed4245','#7c5cff'];
const HEX=/^#[0-9a-f]{6}$/i;

function colorUI(inp){
  inp.dataset.cs=1;inp.style.display='none';
  const w=document.createElement('div');w.className='cp';
  w.innerHTML='<button type="button" class="cp-b"><i class="cp-s"></i><span class="cp-h"></span></button>';
  inp.before(w);
  const btn=$('.cp-b',w),sw=$('.cp-s',w),hx=$('.cp-h',w);
  const upd=()=>{sw.style.background=inp.value;hx.textContent=inp.value.toUpperCase()};
  const raw=hook(inp,upd);upd();
  const emit=f=>{inp.dispatchEvent(new Event('input',{bubbles:true}));if(f)inp.dispatchEvent(new Event('change',{bubbles:true}))};
  const openPicker=()=>{
    const pop=document.createElement('div');pop.className='cp-pop';
    pop.innerHTML='<div class="cp-sv"><i></i></div><div class="cp-hue"><i></i></div><div class="cp-row"><span class="cp-s2"></span><input class="cp-in" maxlength="7" spellcheck="false" aria-label="HEX"></div><div class="cp-pre">'+PRESETS.map(c=>`<button type="button" style="background:${c}" data-c="${c}" aria-label="${c}"></button>`).join('')+'</div>';
    document.body.append(pop);place(btn,pop,400);
    let[h,s,v]=hsv(HEX.test(inp.value)?inp.value:'#ffffff');
    const sv=$('.cp-sv',pop),hue=$('.cp-hue',pop),st=$('i',sv),ht=$('i',hue),inx=$('.cp-in',pop),s2=$('.cp-s2',pop);
    const paint=skip=>{const c=r2h(h2r(h,s,v));sv.style.setProperty('--h',h);st.style.left=s*100+'%';st.style.top=(1-v)*100+'%';ht.style.left=h/360*100+'%';s2.style.background=c;if(!skip)inx.value=c;return c};
    const push=f=>{raw.set(paint());upd();emit(f)};
    const drag=(el,fn)=>el.addEventListener('pointerdown',e=>{
      el.setPointerCapture(e.pointerId);
      const mv=ev=>{const r=el.getBoundingClientRect();fn(clamp((ev.clientX-r.left)/r.width,0,1),clamp((ev.clientY-r.top)/r.height,0,1));push(false)};
      mv(e);el.onpointermove=mv;el.onpointerup=()=>{el.onpointermove=el.onpointerup=null;push(true)};
    });
    drag(sv,(x,y)=>{s=x;v=1-y});drag(hue,x=>{h=x*359.99});
    const setHex=(c,f,skip)=>{if(!HEX.test(c))return;[h,s,v]=hsv(c);raw.set(c.toLowerCase());paint(skip);upd();emit(f)};
    inx.oninput=()=>setHex(inx.value,false,true);inx.onchange=()=>setHex(inx.value,true);
    pop.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>setHex(b.dataset.c,true));
    paint();
    open={pop,btn,close:()=>pop.remove()};
  };
  btn.onclick=()=>{if(open&&open.btn===btn)return closeAll();closeAll();openPicker()};
}

const enh=r=>{
  if(r.nodeType!==1)return;
  const f=n=>{if(!n.dataset.cs)n.tagName==='SELECT'?selectUI(n):colorUI(n)};
  if(r.matches('select,input[type=color]'))f(r);
  r.querySelectorAll('select:not([data-cs]),input[type=color]:not([data-cs])').forEach(f);
};
enh(document.body);
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(enh))).observe(document.body,{childList:true,subtree:true});
})();
