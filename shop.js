/* Магазин: вторая страница /ник/shop из блоков. Подключается ДО app.js, использует его глобальные функции.
   Включает владелец сайта: select public.grant_shop('ник');  */
const SHL={
ru:{shop:'Магазин',locked:'Эта функция выдаётся владельцем сайта. Напиши ему, чтобы получить страницу-магазин.',s_title:'Заголовок страницы',s_sub:'Подзаголовок',s_btn:'Надпись кнопки на профиле',s_w:'Ширина страницы',
 add:'Добавить блок',save:'Сохранить',saved:'Сохранено',open:'Открыть страницу',empty:'Пока пусто. Добавь первый блок.',empty_pub:'Здесь пока пусто',
 b_text:'Текст',b_button:'Кнопка',b_image:'Картинка',b_product:'Товар',b_divider:'Линия',b_spacer:'Отступ',
 f_text:'Текст',f_s:'Размер',f_a:'Выравнивание',f_c:'Цвет',f_b:'Жирный',f_label:'Надпись',f_url:'Ссылка (https://…)',f_st:'Стиль',f_z:'Размер кнопки',f_full:'На всю ширину',f_src:'Картинка',f_w:'Ширина, %',f_r:'Скругление',f_title:'Название',f_price:'Цена',f_desc:'Описание',f_h:'Высота',
 upl:'Загрузить',uping:'Загрузка…',del:'Убрать',def:'По умолчанию',
 o_s:'Маленький',o_m:'Средний',o_l:'Большой',o_xl:'Огромный',o_left:'Слева',o_center:'По центру',o_right:'Справа',o_solid:'Залитая',o_glass:'Стекло',o_outline:'Контур',o_narrow:'Узкая',o_normal:'Средняя',o_wide:'Широкая',
 buy:'Купить',back:'←',big:'Файл слишком большой (до 3 МБ)',err:'Ошибка: ',up_bad:'Нужна картинка PNG, JPG, WebP или GIF',noacc:'Нет доступа к магазину'},
en:{shop:'Shop',locked:'This feature is granted by the site owner. Ask them to enable a shop page for you.',s_title:'Page title',s_sub:'Subtitle',s_btn:'Button text on profile',s_w:'Page width',
 add:'Add block',save:'Save',saved:'Saved',open:'Open page',empty:'Nothing yet. Add your first block.',empty_pub:'Nothing here yet',
 b_text:'Text',b_button:'Button',b_image:'Image',b_product:'Product',b_divider:'Line',b_spacer:'Spacer',
 f_text:'Text',f_s:'Size',f_a:'Alignment',f_c:'Color',f_b:'Bold',f_label:'Label',f_url:'Link (https://…)',f_st:'Style',f_z:'Button size',f_full:'Full width',f_src:'Image',f_w:'Width, %',f_r:'Rounding',f_title:'Name',f_price:'Price',f_desc:'Description',f_h:'Height',
 upl:'Upload',uping:'Uploading…',del:'Remove',def:'Default',
 o_s:'Small',o_m:'Medium',o_l:'Large',o_xl:'Huge',o_left:'Left',o_center:'Center',o_right:'Right',o_solid:'Filled',o_glass:'Glass',o_outline:'Outline',o_narrow:'Narrow',o_normal:'Medium',o_wide:'Wide',
 buy:'Buy',back:'←',big:'File is too large (max 3 MB)',err:'Error: ',up_bad:'Please use a PNG, JPG, WebP or GIF image',noacc:'No access to the shop'}
};
const ts=k=>{const d=SHL[lang]||SHL.en;return d[k]??SHL.en[k]??k};

const AL=['left','center','right'],SZ=['s','m','l','xl'],ST=['solid','glass','outline'],ZS=['m','l'],SWD=['narrow','normal','wide'];
const pick=(v,a,d)=>a.includes(v)?v:d,str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const num=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?Math.min(b,Math.max(a,Math.round(v))):d};
function cleanBlock(b){
  if(!b||typeof b!=='object')return null;const k=b.k;
  if(k==='text')return{k,text:str(b.text,1500),s:pick(b.s,SZ,'m'),a:pick(b.a,AL,'left'),c:colr(b.c,''),b:b.b?1:0};
  if(k==='button')return{k,label:str(b.label,60),url:safeUrl(str(b.url,500)),st:pick(b.st,ST,'solid'),a:pick(b.a,AL,'center'),z:pick(b.z,ZS,'m'),full:b.full?1:0,c:colr(b.c,'')};
  if(k==='image')return{k,src:mediaUrl(b.src),a:pick(b.a,AL,'center'),w:num(b.w,10,100,60),r:num(b.r,0,40,12),url:safeUrl(str(b.url,500))};
  if(k==='product')return{k,title:str(b.title,80),price:str(b.price,30),desc:str(b.desc,400),src:mediaUrl(b.src),label:str(b.label,30),url:safeUrl(str(b.url,500))};
  if(k==='divider')return{k};
  if(k==='spacer')return{k,h:num(b.h,4,200,24)};
  return null;
}
const cleanShop=raw=>{const r=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
  return{title:str(r.title,80),sub:str(r.sub,200),btn:str(r.btn,24),w:pick(r.w,SWD,'normal'),blocks:(Array.isArray(r.blocks)?r.blocks:[]).map(cleanBlock).filter(Boolean).slice(0,60)}};

/* ---------- отрисовка страницы ---------- */
const ink=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return(r*299+g*587+b*114)/1000>150?'#000':'#fff'};
const TSZ={s:'.9rem',m:'1.1rem',l:'1.7rem',xl:'clamp(2rem,6vw,3.4rem)'};
function shopBlock(b){
  const al=`text-align:${b.a}`;
  if(b.k==='text')return`<div class="sb" style="${al};font-size:${TSZ[b.s]};${b.c?'color:'+b.c+';':''}${b.b?'font-weight:800;':''}">${esc(b.text)}</div>`;
  if(b.k==='button'){
    if(!b.label||!b.url)return'';const c=b.c;
    const sty=c?(b.st==='solid'?`background:${c};border-color:${c};color:${ink(c)}`:b.st==='outline'?`border-color:${c};color:${c}`:`border-color:${c}`):'';
    return`<div class="sb" style="${al}"><a class="sbtn sbtn-${b.st} z-${b.z}${b.full?' full':''}" style="${sty}" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.label)}</a></div>`;
  }
  if(b.k==='image'){
    if(!b.src)return'';const im=`<img src="${esc(b.src)}" alt="" loading="lazy" style="width:${b.w}%;border-radius:${b.r}px">`;
    return`<div class="sb" style="${al}">${b.url?`<a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${im}</a>`:im}</div>`;
  }
  if(b.k==='divider')return'<hr class="sdiv">';
  if(b.k==='spacer')return`<div style="height:${b.h}px"></div>`;
  return'';
}
const shopProduct=b=>`<article class="sprod">${b.src?`<img src="${esc(b.src)}" alt="" loading="lazy">`:'<div class="noimg">🛍</div>'}<div class="spi"><b>${esc(b.title)}</b>${b.price?`<span class="spr">${esc(b.price)}</span>`:''}${b.desc?`<p>${esc(b.desc)}</p>`:''}${b.url?`<a class="sbtn sbtn-solid z-m full" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.label||ts('buy'))}</a>`:''}</div></article>`;
function shopHtml(d){
  let out='',grp='';const flush=()=>{if(grp){out+=`<div class="sgrid">${grp}</div>`;grp=''}};
  d.blocks.forEach(b=>{if(b.k==='product')grp+=shopProduct(b);else{flush();out+=shopBlock(b)}});flush();return out;
}
const shopNF=()=>{app.innerHTML=`<div class="center"><h1 class="logo">404</h1><p class="mute">${t('nf')} <a href="/">${t('mk')}</a></p></div>`};

async function shopPage(u){
  let {data:p}=await sb.from('profiles').select('*').eq('username',u).maybeSingle();
  if(!p){const {data:a}=await sb.from('aliases').select('profiles(*)').eq('username',u).maybeSingle();p=a&&a.profiles}
  if(!p||p.banned)return shopNF();
  const {data:row}=await sb.from('shops').select('enabled,data').eq('user_id',p.id).maybeSingle();
  if(!row||!row.enabled)return shopNF();
  const d=cleanShop(row.data),F=cleanFx(p.fx),name=String(p.display_name||p.username),R=document.documentElement.style;
  R.setProperty('--ac',hex(p.accent));R.setProperty('--acink',ink(hex(p.accent)));R.setProperty('--ff',FONTS[p.font]||FONTS.Syne);R.setProperty('--mw',WIDTH[d.w]||WIDTH.normal);
  R.setProperty('--bl',(+F.blur||0)+'px');R.setProperty('--br',Math.max(.05,1-(+F.dim||0)/100));
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','),po=F.opac/100,pbase=F.swap?F.tx:(F.bgc==='#000000'?'#0a0a0a':F.bgc),ptx=F.swap?F.bgc:F.tx;
  R.setProperty('--bg',F.bgc);R.setProperty('--bone',F.tx);R.setProperty('--ic',F.ic);R.setProperty('--fxc',F.fxc);
  R.setProperty('--mute',`color-mix(in srgb,${F.tx} 60%,transparent)`);R.setProperty('--ptx',ptx);R.setProperty('--pmute',`color-mix(in srgb,${ptx} 62%,transparent)`);
  R.setProperty('--pbg',F.grad?`linear-gradient(135deg,rgba(${rgb(F.g1)},${po}),rgba(${rgb(F.g2)},${po}))`:`rgba(${rgb(pbase)},${po})`);
  const bg=mediaUrl(p.bg_url),isVid=/\.(mp4|webm)(\?|#|$)/i.test(bg);
  document.title=(d.title||ts('shop'))+' · '+name;
  app.innerHTML=`<main class="prof ${F.swap?'sw':''}">
   ${bg?(isVid?`<video class="bgm" src="${esc(bg)}" autoplay muted loop playsinline></video>`:`<img class="bgm" src="${esc(bg)}" alt="">`):''}
   ${F.grain?'<div class="grain"></div>':''}
   <div class="wrap">
    <header class="hero shop-h"><a class="shop-back" href="/${esc(p.username)}">${ts('back')} ${esc(name)}</a>
     <h1>${esc(d.title||ts('shop'))}</h1>${d.sub?`<p class="b">${esc(d.sub)}</p>`:''}</header>
    <section class="panel sheet">${shopHtml(d)||`<p class="mute" style="text-align:center">${ts('empty_pub')}</p>`}</section>
    <p class="foot">© ${new Date().getFullYear()} ${esc(name)} · <a href="/">niceui</a></p>
   </div></main>`;
}

// кнопка «Магазин» на главной странице профиля
async function shopLink(p){
  try{
    const {data:r}=await sb.from('shops').select('enabled,data').eq('user_id',p.id).maybeSingle();
    if(!r||!r.enabled)return;const d=cleanShop(r.data);if(!d.blocks.length)return;
    const h=$('.hero');if(h)h.insertAdjacentHTML('beforeend',`<a class="shop-pill" href="/${esc(p.username)}/shop">🛍 ${esc(d.btn||ts('shop'))}</a>`);
  }catch(e){}
}

/* ---------- редактор (вкладка «Магазин» в кабинете) ---------- */
const SPEC={
  text:[['text','area'],['s','sel',SZ],['a','sel',AL],['c','col'],['b','chk']],
  button:[['label','txt',60],['url','txt',500],['st','sel',ST],['a','sel',AL],['z','sel',ZS],['full','chk'],['c','col']],
  image:[['src','img'],['a','sel',AL],['w','rng',[10,100]],['r','rng',[0,40]],['url','txt',500]],
  product:[['title','txt',80],['price','txt',30],['desc','area'],['src','img'],['label','txt',30],['url','txt',500]],
  divider:[],spacer:[['h','rng',[4,200]]]
};
const SICON={text:'T',button:'⏺',image:'🖼',product:'🛍',divider:'—',spacer:'↕'};

async function shopEditor(m,p,uid){
  if(!m)return;
  const {data:row}=await sb.from('shops').select('enabled,data').eq('user_id',uid).maybeSingle();
  if(!row||!row.enabled){m.innerHTML=`<div class="cd"><h3>🛍 ${ts('shop')}</h3><p class="mute">${ts('locked')}</p></div>`;return}
  let D=cleanShop(row.data);
  const say=x=>{const e=$('#shmsg',m);if(e)e.textContent=x};
  const opts=(arr,v)=>arr.map(o=>`<option value="${o}" ${o===v?'selected':''}>${esc(ts('o_'+o))}</option>`).join('');
  const field=(b,[k,ty,op])=>{
    const v=b[k],lb=ts('f_'+k);
    if(ty==='txt')return`<label class="fd">${lb}<input data-k="${k}" value="${esc(v)}" maxlength="${op||500}"></label>`;
    if(ty==='area')return`<label class="fd">${lb}<textarea data-k="${k}" rows="3">${esc(v)}</textarea></label>`;
    if(ty==='sel')return`<label class="fd">${lb}<select data-k="${k}">${opts(op,v)}</select></label>`;
    if(ty==='chk')return`<label class="row2"><span>${lb}</span><input type="checkbox" class="sw" data-k="${k}" ${v?'checked':''}></label>`;
    if(ty==='rng')return`<label class="rg"><span>${lb}<b>${v}</b></span><input type="range" data-k="${k}" min="${op[0]}" max="${op[1]}" value="${v}"></label>`;
    if(ty==='col')return`<div class="fd">${lb}<div class="row"><input type="color" data-k="${k}" value="${colr(v,'#ffffff')}"><button type="button" class="ghost sm" data-sdef="${k}">${ts('def')}${v?'':' ✓'}</button></div></div>`;
    if(ty==='img')return`<div class="fd">${lb}<div class="sh-img">${v?`<img src="${esc(v)}" alt="">`:''}<button type="button" class="sm" data-su="${k}">${ts('upl')}</button>${v?`<button type="button" class="ghost sm" data-sr="${k}">${ts('del')}</button>`:''}</div></div>`;
    return'';
  };
  const blk=(b,i)=>`<div class="cd blk" data-i="${i}"><div class="blk-h"><b>${SICON[b.k]} ${ts('b_'+b.k)}</b><button type="button" class="ghost sm" data-mv="-1" ${i?'':'disabled'}>↑</button><button type="button" class="ghost sm" data-mv="1" ${i<D.blocks.length-1?'':'disabled'}>↓</button><button type="button" class="ghost sm" data-sx>✕</button></div>${SPEC[b.k].map(f=>field(b,f)).join('')}</div>`;
  const render=()=>{
    m.innerHTML=`<div class="cd"><h3>🛍 ${ts('shop')}</h3><p class="mute sm">${esc(location.origin+'/'+p.username+'/shop')}</p>
     <label class="fd">${ts('s_title')}<input data-s="title" maxlength="80" value="${esc(D.title)}"></label>
     <label class="fd">${ts('s_sub')}<input data-s="sub" maxlength="200" value="${esc(D.sub)}"></label>
     <div class="row"><label class="fd">${ts('s_btn')}<input data-s="btn" maxlength="24" value="${esc(D.btn)}" placeholder="${esc(ts('shop'))}"></label>
     <label class="fd">${ts('s_w')}<select data-s="w">${opts(SWD,D.w)}</select></label></div></div>
     <div class="cd"><h3>${ts('add')}</h3><div class="sh-add">${Object.keys(SPEC).map(k=>`<button type="button" class="ghost sm" data-sadd="${k}">${SICON[k]} ${ts('b_'+k)}</button>`).join('')}</div></div>
     <div id="shl" class="grid">${D.blocks.length?D.blocks.map(blk).join(''):`<p class="mute">${ts('empty')}</p>`}</div>
     <div class="row"><button type="button" id="shsv">${ts('save')}</button><a class="btn ghost" target="_blank" rel="noopener" href="/${esc(p.username)}/shop">${ts('open')} ↗</a></div><p id="shmsg" class="mute" role="status"></p>`;
  };
  const upload=(b,k)=>{
    const f=document.createElement('input');f.type='file';f.accept='image/png,image/jpeg,image/webp,image/gif';
    f.onchange=async()=>{
      const file=f.files[0];if(!file)return;
      const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif'}[file.type];
      if(!ext)return say(ts('up_bad'));if(file.size>3e6)return say(ts('big'));
      say(ts('uping'));
      const key=`${uid}/tpl-shop-${Date.now()}.${ext}`;   // префикс tpl- спасает файл от автоочистки в кабинете
      const {error}=await sb.storage.from('media').upload(key,file,{contentType:file.type,cacheControl:'31536000'});
      if(error)return say(ts('err')+error.message);
      b[k]=sb.storage.from('media').getPublicUrl(key).data.publicUrl;render();
    };
    f.click();
  };
  const save=async()=>{
    D=cleanShop(D);const btn=$('#shsv',m);btn.disabled=true;
    const {data,error}=await sb.from('shops').update({data:D}).eq('user_id',uid).select('user_id');
    render();say(error?ts('err')+error.message:(data&&data.length?ts('saved'):ts('noacc')));
  };
  m.addEventListener('input',e=>{
    const el=e.target;
    if(el.dataset.s){D[el.dataset.s]=el.value;return}
    const k=el.dataset.k,bl=el.closest&&el.closest('.blk');if(!k||!bl)return;
    const b=D.blocks[+bl.dataset.i];if(!b)return;
    b[k]=el.type==='checkbox'?(el.checked?1:0):el.type==='range'?+el.value:el.value;
    if(el.type==='range'){const o=el.closest('.rg').querySelector('b');if(o)o.textContent=el.value}
  });
  m.addEventListener('click',e=>{
    const x=e.target.closest('button');if(!x)return;
    const bl=x.closest('.blk'),i=bl?+bl.dataset.i:-1,b=D.blocks[i];
    if(x.dataset.sadd){if(D.blocks.length>=60)return;D.blocks.push(cleanBlock({k:x.dataset.sadd}));render();const l=$('#shl',m).lastElementChild;if(l)l.scrollIntoView({behavior:'smooth',block:'center'})}
    else if(x.dataset.mv&&b){const j=i+ +x.dataset.mv;if(j>=0&&j<D.blocks.length){[D.blocks[i],D.blocks[j]]=[D.blocks[j],D.blocks[i]];render()}}
    else if(x.hasAttribute('data-sx')&&b){D.blocks.splice(i,1);render()}
    else if(x.dataset.sdef&&b){b[x.dataset.sdef]='';render()}
    else if(x.dataset.sr&&b){b[x.dataset.sr]='';render()}
    else if(x.dataset.su&&b)upload(b,x.dataset.su);
    else if(x.id==='shsv')save();
  });
  render();
}
