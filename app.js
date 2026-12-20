const sb=supabase.createClient('https://ayhmsmkotmjkdishixrb.supabase.co','sb_publishable_a2jwK1usWCx2MQHkVmAjyw_C8glzoBs');
const $=(s,e=document)=>e.querySelector(s),app=$('#app');

const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const seen={has(k){try{return !!sessionStorage.getItem(k)}catch(e){return false}},add(k){try{sessionStorage.setItem(k,'1')}catch(e){}}};
const fail=e=>{console.error(e);app.innerHTML='<div class="center"><h1 class="logo">:(</h1><p class="mute"><a href="/">Reload</a></p></div>'};

/* ---------- языки: чтобы добавить язык, скопируй блок и переведи ---------- */
const L={
ru:{name:'Русский',tag:'Своя страница с музыкой, ссылками, Discord-статусом и виджетами. Бесплатно.',nick:'Ник для новой страницы',email:'Email',pass:'Пароль, минимум 8 символов',create:'Создать страницу',login:'Войти',
err_nick:'Ник: 1–20 символов, только a–z, 0–9 и _ (и не служебное слово).',taken:'Этот ник уже занят.',bad:'Неверный email или пароль.',mail:'Мы отправили письмо. Подтверди почту и нажми «Войти».',
your:'Твоя страница',open:'Открыть',out:'Выйти',views:'просмотров',name:'Имя',bio:'Описание',avatar:'Аватар',bg:'Фон',bg_h:'Картинка, gif или видео mp4/webm',music:'Музыка',music_h:'Файл mp3/ogg/wav. Играет после нажатия «Войти» на странице',track:'Название трека',
upl:'Загрузить',uping:'Загрузка…',big:'Файл слишком большой',upok:'Загружено. Нажми «Сохранить»',link_h:'Картинка до 3 МБ, музыка до 8 МБ, видео до 10 МБ',del:'Удалить',has:'Файл загружен',site:'Свой сайт',
t_prof:'Профиль',t_look:'Внешний вид',t_fx:'Эффекты',t_wid:'Виджеты',t_links:'Ссылки',
accent:'Цвет акцента',font:'Шрифт',shape:'Форма аватара',circle:'Круг',round:'Скругление',square:'Квадрат',lstyle:'Стиль ссылок',glass:'Стекло',solid:'Залитые',outline:'Контур',blur:'Размытие панелей',dim:'Затемнение фона',width:'Ширина страницы',narrow:'Узкая',normal:'Средняя',wide:'Широкая',
glitch:'Глитч на имени',grain:'Плёночное зерно',particles:'Частицы',cursor:'Свой курсор',tilt:'Наклон панелей за мышью',type:'Печатающийся текст',type_h:'Каждая строка с новой строки',
dc:'Discord ID',dc_h:'Статус покажется, если ты зашёл на сервер discord.gg/lanyard. ID: настройки → Расширенные → режим разработчика → ПКМ по себе → Копировать ID',dc_off:'Статус выключен: зайди на discord.gg/lanyard',
clock:'Часы',tz:'Часовой пояс',gh:'GitHub ник',rb:'Roblox ID',vis:'Счётчик просмотров',add:'Добавить ссылку',lname:'Название',lsub:'Подпись',save:'Сохранить',saved:'Сохранено',err:'Ошибка: ',copied:'Ссылка скопирована',enter:'Войти',
nf:'Такой страницы нет.',mk:'Создай свою',online:'В сети',idle:'Неактивен',dnd:'Не беспокоить',offline:'Не в сети',playing:'Играет',repos:'репозиториев',fol:'подписчиков',fing:'подписок',fri:'друзей',
find:'Мои ссылки',now:'Сейчас играет',dcs:'Статус Discord',time:'Время',vish:'просмотров страницы',play:'Играет',pause:'Пауза',vrb:'Профиль Roblox',joined:'с',b_owner:'Владелец',b_verified:'Подтверждён',b_dev:'Разработчик',b_early:'Ранний',b_premium:'Премиум',b_bug:'Багхантер',b_og:'OG',b_mod:'Модератор',
t_nicks:'Ники',nicks_used:'Использовано ников',nicks_full:'Лимит ников исчерпан. Напиши владельцу, чтобы увеличить.',nick_ph:'новый ник',aka:'А также',cap:'Пройди проверку, что ты не бот.',rate:'С вашего адреса уже создавали страницу. Попробуйте через 24 часа.',e_warp:'Cloudflare WARP / VPN этого типа запрещён. Отключи его и попробуй снова.',e_rate_hwid:'С этого устройства уже создавали страницу. Попробуйте через 24 часа.',e_rate_ip:'С вашей сети создано слишком много страниц. Попробуйте через 24 часа.',e_email_used:'Эта почта уже использовалась.',e_banned:'Регистрация с этого устройства недоступна.',e_rate_domain:'С этого почтового домена создано слишком много страниц. Используй другую почту.',e_too_many:'Слишком много попыток. Подожди час.',e_cap:'Проверка на бота не пройдена, попробуй ещё раз.',e_server:'Ошибка сервера, попробуй позже.',e_bad:'Проверь email.',e_closed:'Регистрация недоступна. Обнови страницу.'},
en:{name:'English',tag:'Your own page with music, links, Discord status and widgets. Free.',nick:'Username for your new page',email:'Email',pass:'Password, 8+ characters',create:'Create page',login:'Log in',
err_nick:'Username: 1–20 characters, only a–z, 0–9 and _ (and not a reserved word).',taken:'This username is taken.',bad:'Wrong email or password.',mail:'We sent you an email. Confirm it, then press “Log in”.',
your:'Your page',open:'Open',out:'Log out',views:'views',name:'Name',bio:'Bio',avatar:'Avatar',bg:'Background',bg_h:'Image, gif or mp4/webm video',music:'Music',music_h:'An mp3/ogg/wav file. Plays after the visitor presses “Enter”',track:'Track title',
upl:'Upload',uping:'Uploading…',big:'File is too large',upok:'Uploaded. Press “Save”',link_h:'Images up to 3 MB, music up to 8 MB, video up to 10 MB',del:'Remove',has:'File uploaded',site:'Website',
t_prof:'Profile',t_look:'Look',t_fx:'Effects',t_wid:'Widgets',t_links:'Links',
accent:'Accent color',font:'Font',shape:'Avatar shape',circle:'Circle',round:'Rounded',square:'Square',lstyle:'Link style',glass:'Glass',solid:'Filled',outline:'Outline',blur:'Panel blur',dim:'Background dimming',width:'Page width',narrow:'Narrow',normal:'Medium',wide:'Wide',
glitch:'Glitch on name',grain:'Film grain',particles:'Particles',cursor:'Custom cursor',tilt:'Panels tilt with the mouse',type:'Typing text',type_h:'One line per row',
dc:'Discord ID',dc_h:'Status shows if you joined the discord.gg/lanyard server. ID: settings → Advanced → developer mode → right-click yourself → Copy ID',dc_off:'Status is off: join discord.gg/lanyard',
clock:'Clock',tz:'Time zone',gh:'GitHub username',rb:'Roblox ID',vis:'Views counter',add:'Add link',lname:'Title',lsub:'Subtitle',save:'Save',saved:'Saved',err:'Error: ',copied:'Link copied',enter:'Enter',
nf:'This page does not exist.',mk:'Create yours',online:'Online',idle:'Idle',dnd:'Do not disturb',offline:'Offline',playing:'Playing',repos:'repos',fol:'followers',fing:'following',fri:'friends',
find:'Find me',now:'Now playing',dcs:'Discord status',time:'Time',vish:'page views',play:'Playing',pause:'Paused',vrb:'View Roblox profile',joined:'joined',b_owner:'Owner',b_verified:'Verified',b_dev:'Developer',b_early:'Early',b_premium:'Premium',b_bug:'Bug hunter',b_og:'OG',b_mod:'Moderator',
t_nicks:'Usernames',nicks_used:'Usernames used',nicks_full:'Username limit reached. Ask the owner to raise it.',nick_ph:'new username',aka:'Also known as',cap:'Complete the human check first.',rate:'A page was already created from your network. Try again in 24 hours.',e_warp:'Cloudflare WARP is not allowed. Turn it off and try again.',e_rate_hwid:'A page was already created from this device. Try again in 24 hours.',e_rate_ip:'Too many pages were created from your network. Try again in 24 hours.',e_email_used:'This email was already used.',e_banned:'Sign-up from this device is not available.',e_rate_domain:'Too many pages from this email domain. Use another email.',e_too_many:'Too many attempts. Wait an hour.',e_cap:'Human check failed, try again.',e_server:'Server error, try later.',e_bad:'Check your email.',e_closed:'Sign-up unavailable. Reload the page.'}
};
let lang=store.get('lang')||(navigator.language||'en').slice(0,2);if(!L[lang])lang='en';
document.documentElement.lang=lang;
const t=k=>L[lang][k]??L.en[k]??k;

/* отпечаток устройства: в браузере настоящего HWID нет, собираем максимум стабильных признаков железа */
async function getFp(){
  const p=[navigator.platform,navigator.hardwareConcurrency,navigator.deviceMemory,navigator.maxTouchPoints,
    screen.width+'x'+screen.height+'x'+screen.colorDepth,devicePixelRatio,
    Intl.DateTimeFormat().resolvedOptions().timeZone,(navigator.languages||[navigator.language]).join(',')];
  try{
    const c=document.createElement('canvas');c.width=240;c.height=60;const x=c.getContext('2d');
    x.textBaseline='top';x.font='16px Arial';x.fillStyle='#f60';x.fillRect(10,5,100,30);
    x.fillStyle='#069';x.fillText('niceui,\u{1F311}\u00e9\u00df',4,18);p.push(c.toDataURL());
  }catch(e){p.push('nc')}
  try{
    const g=document.createElement('canvas').getContext('webgl'),d=g.getExtension('WEBGL_debug_renderer_info');
    p.push(d?g.getParameter(d.UNMASKED_VENDOR_WEBGL)+'|'+g.getParameter(d.UNMASKED_RENDERER_WEBGL):'nw');
    p.push(g.getParameter(g.MAX_TEXTURE_SIZE),g.getParameter(g.MAX_VIEWPORT_DIMS));
  }catch(e){p.push('nw')}
  const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(p.join('|')));
  return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
document.body.insertAdjacentHTML('beforeend',`<select class="lg" aria-label="Language">${Object.keys(L).map(k=>`<option value="${k}" ${k===lang?'selected':''}>${({ru:'Русский',en:'English'})[k]||k}</option>`).join('')}</select>`);
$('.lg').onchange=e=>{store.set('lang',e.target.value);location.reload()};

const FONTS={Syne:'Syne,sans-serif',Manrope:'Manrope,sans-serif',Mono:"'JetBrains Mono',monospace"};
// вставь сюда Site Key из Cloudflare Turnstile (после этого включи капчу в Supabase)
const TURNSTILE_SITEKEY='0x4AAAAAAG5OajNrcTepC-d1';
const RESERVED=['dashboard','login','admin','api','index','assets'];
const WIDTH={narrow:'520px',normal:'760px',wide:'1040px'};
const SHAPE={circle:'50%',round:'24%',square:'8px'};
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
const mediaUrl=u=>typeof u==='string'&&u.startsWith('https://ayhmsmkotmjkdishixrb.supabase.co/storage/v1/object/public/media/')?u:'';
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#ffffff';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const host=u=>{try{return new URL(u).hostname}catch(e){return ''}};
const DEF={glitch:1,grain:1,particles:0,cursor:0,tilt:0,blur:14,dim:55,shape:'circle',lstyle:'glass',width:'wide',type:'',track:'',vis:1,discord:'',clock:0,tz:'UTC',gh:'',rb:''};
const sane=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const cleanFx=raw=>{const f={...DEF,...sane(raw)};
  f.blur=Math.min(30,Math.max(0,+f.blur||0));f.dim=Math.min(90,Math.max(0,+f.dim||0));
  for(const k of ['type','track','discord','tz','gh','rb','shape','lstyle','width'])if(typeof f[k]!=='string')f[k]=DEF[k]??'';
  f.type=f.type.slice(0,200);f.track=f.track.slice(0,60);return f};

const PRE={discord:['Discord','https://discord.com/users/{}','ID'],telegram:['Telegram','https://t.me/{}','username'],github:['GitHub','https://github.com/{}','username'],roblox:['Roblox','https://www.roblox.com/users/{}/profile','ID'],youtube:['YouTube','https://youtube.com/@{}','channel'],tiktok:['TikTok','https://tiktok.com/@{}','username'],instagram:['Instagram','https://instagram.com/{}','username'],x:['X','https://x.com/{}','username'],twitch:['Twitch','https://twitch.tv/{}','username'],steam:['Steam','https://steamcommunity.com/id/{}','id'],spotify:['Spotify','https://open.spotify.com/user/{}','user id'],vk:['VK','https://vk.com/{}','id']};
const BADGES={owner:'👑',verified:'✔️',dev:'🛠',early:'🌱',premium:'💎',bug:'🐞',og:'🔥',mod:'🛡'};
const path=decodeURIComponent(location.pathname).replace(/^\/|\/$/g,'').toLowerCase();
if(!path)home().catch(fail);else if(path==='dashboard')dash().catch(fail);else profile(path).catch(fail);

/* ---------- главная ---------- */
async function home(){
  const {data:{session}}=await sb.auth.getSession();
  if(session)return location.replace('/dashboard');
  app.innerHTML=`<div class="center"><h1 class="logo">niceui</h1><p class="mute">${t('tag')}</p>
  <form id="f" class="card">
    <input id="u" placeholder="${t('nick')}" autocomplete="username" maxlength="20">
    <input id="e" type="email" placeholder="${t('email')}" autocomplete="email" required>
    <input id="p" type="password" placeholder="${t('pass')}" minlength="8" autocomplete="current-password" required>
    <div id="cf"></div>
    <div class="row"><button type="submit">${t('create')}</button><button type="button" id="log" class="ghost">${t('login')}</button></div>
    <p id="msg" role="status"></p></form></div>`;
  const msg=x=>$('#msg').textContent=x;
  let tok='',wid=null;
  const resetCap=()=>{tok='';if(window.turnstile&&wid!==null)turnstile.reset(wid)};
  if(TURNSTILE_SITEKEY){
    const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.async=true;
    sc.onload=()=>{wid=turnstile.render('#cf',{sitekey:TURNSTILE_SITEKEY,theme:'dark',callback:x=>{tok=x},'expired-callback':()=>{tok=''}})};
    document.head.append(sc);
  }
  $('#f').onsubmit=async e=>{
    e.preventDefault();
    if(!tok)return msg(t('cap'));
    const u=$('#u').value.trim().toLowerCase();
    if(!/^[a-z0-9_]{1,20}$/.test(u)||RESERVED.includes(u))return msg(t('err_nick'));
    const [{data:ex},{data:ex2}]=await Promise.all([
      sb.from('profiles').select('id').eq('username',u).maybeSingle(),
      sb.from('aliases').select('username').eq('username',u).maybeSingle()]);
    if(ex||ex2)return msg(t('taken'));
    // 1) билет от нашего Worker: проверка WARP, Turnstile и лимитов 24ч по устройству/IP
    let r,tk={};
    try{
      r=await fetch('/api/ticket',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},
        body:JSON.stringify({email:$('#e').value.trim(),fp:await getFp(),token:tok})});
      tk=await r.json().catch(()=>({}));
    }catch(err){resetCap();return msg(t('e_server'))}
    resetCap();
    if(!r.ok||!tk.ticket){const k='e_'+(tk.error||'server');return msg(t(k)===k?t('e_server'):t(k))}
    // 2) обычный signUp, но Supabase пропустит его только с валидным билетом (Auth Hook)
    store.set('pend',u);
    const {data,error}=await sb.auth.signUp({email:$('#e').value.trim(),password:$('#p').value,options:{data:{ticket:tk.ticket}}});
    if(error)return msg(/rate_limit/.test(error.message)?t('rate'):/signup_closed/.test(error.message)?t('e_closed'):error.message);
    if(data.session)location.href='/dashboard';else msg(t('mail'));
  };
  $('#log').onclick=async()=>{
    const {error}=await sb.auth.signInWithPassword({email:$('#e').value,password:$('#p').value});
    if(error)return msg(t('bad'));
    location.href='/dashboard';
  };
}

/* ---------- редактор ---------- */
async function dash(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return location.replace('/');
  let {data:p,error:pe}=await sb.from('profiles').select('*').eq('id',session.user.id).maybeSingle();
  if(pe){app.innerHTML=`<div class="center"><h1 class="logo">:(</h1><p class="mute">${esc(pe.message)}</p><div class="row"><a class="btn ghost" href="/dashboard">↻</a><button class="ghost" id="lo">${t('out')}</button></div></div>`;
    $('#lo').onclick=async()=>{await sb.auth.signOut();location.replace('/')};return}
  if(!p){
    const u=(store.get('pend')||prompt('a–z, 0–9, _')||'').toLowerCase();
    const {data,error}=await sb.from('profiles').insert({id:session.user.id,username:u,display_name:u}).select().single();
    if(error){alert(/rate_limit/.test(error.message)?t('rate'):t('err')+error.message);await sb.auth.signOut();return location.replace('/')}
    p=data;store.del('pend');
  }
  const F=cleanFx(p.fx),links=(Array.isArray(p.links)?p.links:[]).filter(l=>l&&typeof l==='object').slice(0,30);
  const {data:al}=await sb.from('aliases').select('username').eq('user_id',session.user.id);
  const aliases=(al||[]).map(a=>a.username),max=p.max_usernames||1;
  const url=location.origin+'/'+p.username;
  const fld=(id,lb,v,h='',ph='')=>`<label>${lb}${h?`<small>${h}</small>`:''}<input id="${id}" value="${esc(v)}" placeholder="${ph}"></label>`;
  const fu=(id,lb,v,h,acc)=>`<div class="fl"><span>${lb}</span><small>${h}</small><input type="hidden" id="${id}" value="${esc(v)}"><div class="up"><button type="button" class="ghost" data-up="${id}" data-acc="${acc}">${t('upl')}</button><button type="button" class="ghost" data-rm="${id}" style="${v?'':'display:none'}">${t('del')}</button><span class="mute" id="${id}s">${v?'✓ '+t('has'):''}</span></div></div>`;
  const chk=(id,lb,v)=>`<label class="chk"><input type="checkbox" id="${id}" ${v?'checked':''}> ${lb}</label>`;
  const rng=(id,lb,v,max)=>`<label>${lb}: <b>${v}</b><input type="range" id="${id}" min="0" max="${max}" value="${v}"></label>`;
  const sel=(id,lb,opts,v)=>`<label>${lb}<select id="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`;
  const TZ=['UTC',...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['Europe/Moscow'])];
  const tabs=[['prof','t_prof'],['look','t_look'],['fx','t_fx'],['wid','t_wid'],['links','t_links'],['nicks','t_nicks']];
  app.innerHTML=`<div class="dash">
   <div class="top"><h2>${t('your')}</h2><div class="row"><a class="btn ghost" href="/${esc(p.username)}" target="_blank" rel="noopener">${t('open')}</a><button class="ghost" id="out">${t('out')}</button></div></div>
   <p class="mute"><b id="cp" style="cursor:pointer">${esc(url)}</b> · ${t('views')}: ${Number(p.views)||0}</p>
   <div class="tabs">${tabs.map(([k,n],i)=>`<button type="button" data-tab="${k}" class="${i?'':'on'}">${t(n)}</button>`).join('')}</div>
   <section data-p="prof" class="on">
    ${fld('dn',t('name'),p.display_name)}
    <label>${t('bio')}<textarea id="bio" rows="3" maxlength="300">${esc(p.bio)}</textarea></label>
    ${fu('av',t('avatar'),p.avatar_url,t('link_h'),'image/png,image/jpeg,image/gif,image/webp')}
    ${fu('bg',t('bg'),p.bg_url,t('bg_h'),'image/png,image/jpeg,image/gif,image/webp,video/mp4,video/webm')}
    ${fu('mu',t('music'),p.music_url,t('music_h'),'audio/mpeg,audio/ogg,audio/wav,audio/mp4,audio/aac')}
    ${fld('tr',t('track'),F.track)}
   </section>
   <section data-p="look">
    <div class="row"><label>${t('accent')}<input id="ac" type="color" value="${hex(p.accent)}"></label>${sel('ft',t('font'),Object.keys(FONTS).map(f=>[f,f]),p.font)}</div>
    <div class="row">${sel('sh',t('shape'),[['circle',t('circle')],['round',t('round')],['square',t('square')]],F.shape)}
    ${sel('ls',t('lstyle'),[['glass',t('glass')],['solid',t('solid')],['outline',t('outline')]],F.lstyle)}</div>
    ${sel('wd',t('width'),[['narrow',t('narrow')],['normal',t('normal')],['wide',t('wide')]],F.width)}
    ${rng('bl',t('blur'),F.blur,30)}${rng('dm',t('dim'),F.dim,90)}
   </section>
   <section data-p="fx">
    ${chk('gl',t('glitch'),F.glitch)}${chk('gr',t('grain'),F.grain)}${chk('pa',t('particles'),F.particles)}${chk('cu',t('cursor'),F.cursor)}${chk('ti',t('tilt'),F.tilt)}
    <label>${t('type')}<small>${t('type_h')}</small><textarea id="ty" rows="3" maxlength="200">${esc(F.type)}</textarea></label>
   </section>
   <section data-p="wid">
    ${chk('vs',t('vis'),F.vis)}
    ${fld('dc',t('dc'),F.discord,t('dc_h'),'123456789012345678')}
    ${chk('ck',t('clock'),F.clock)}${sel('tz',t('tz'),TZ.map(z=>[z,z]),F.tz)}
    ${fld('gh',t('gh'),F.gh)}${fld('rb',t('rb'),F.rb,'','7041264196')}
   </section>
   <section data-p="nicks">
    <p class="mute">${t('nicks_used')}: <b id="ncnt"></b> / ${max}</p>
    <div id="nl" class="grid"></div>
    <div class="up" id="nadd"><input id="nn" maxlength="20" placeholder="${t('nick_ph')}"><button type="button" id="na">${t('add')}</button></div>
   </section>
   <section data-p="links"><div id="ls2"></div><button class="ghost" id="add" type="button">${t('add')}</button></section>
   <button class="save" id="sv">${t('save')}</button><p id="msg" role="status"></p></div>`;
  const msg=x=>$('#msg').textContent=x;
  $('#dn').maxLength=50;
  ['bl','dm'].forEach(id=>{const r=$('#'+id);r.oninput=()=>{r.previousElementSibling.textContent=r.value}});
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));
    document.querySelectorAll('[data-p]').forEach(s=>s.classList.toggle('on',s.dataset.p===b.dataset.tab));
  });
  const setU=(id,v)=>{$('#'+id).value=v;$('#'+id+'s').textContent=v?'✓ '+t('has'):'';$(`[data-rm=${id}]`).style.display=v?'':'none'};
  document.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>setU(b.dataset.rm,''));
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=e=>{
    e.preventDefault();const f=document.createElement('input');f.type='file';f.accept=b.dataset.acc;
    f.onchange=async()=>{
      const file=f.files[0];if(!file)return;const lim=file.type.startsWith('image/')?3e6:file.type.startsWith('audio/')?8e6:10e6;if(file.size>lim)return msg(t('big')+' ('+lim/1e6+' MB)');
      const ext=(file.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'');
      const key=`${session.user.id}/${b.dataset.up}-${Date.now()}.${ext}`;
      b.textContent=t('uping');
      const {error}=await sb.storage.from('media').upload(key,file,{contentType:file.type,cacheControl:'31536000'});
      b.textContent=t('upl');
      if(error)return msg(t('err')+error.message);
      setU(b.dataset.up,sb.storage.from('media').getPublicUrl(key).data.publicUrl);msg(t('upok'));
    };f.click();
  });
  const addRow=(l={})=>{
    const r=document.createElement('div');r.className='lrow';
    r.innerHTML=`<select class="lt"><option value="site">${t('site')}</option>${Object.entries(PRE).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select><input class="lv"><button type="button" class="ghost up1" aria-label="up">↑</button><button type="button" class="ghost rm" aria-label="x">✕</button><div class="l2"><input class="ln" maxlength="30"><input class="lb" placeholder="${t('lsub')}" maxlength="40"></div>`;
    const k0=PRE[l.type]?l.type:'site';
    $('.lt',r).value=k0;$('.lv',r).value=k0==='site'?(l.url||''):(l.val||'');$('.ln',r).value=l.label||'';$('.lb',r).value=l.sub||'';
    const sync=()=>{const k=$('.lt',r).value;$('.lv',r).placeholder=k==='site'?'https://…':PRE[k][2];$('.ln',r).placeholder=k==='site'?t('lname'):PRE[k][0]};
    $('.lt',r).onchange=sync;sync();
    $('.rm',r).onclick=()=>r.remove();$('.up1',r).onclick=()=>r.previousElementSibling&&r.previousElementSibling.before(r);
    $('#ls2').append(r);
  };
  links.forEach(addRow);$('#add').onclick=()=>addRow();

  /* ники */
  const renderN=()=>{
    $('#ncnt').textContent=aliases.length+1;
    $('#nl').innerHTML=aliases.map(a=>`<div class="up"><input value="${esc(a)}" readonly><button type="button" class="ghost" data-dn="${esc(a)}">✕</button></div>`).join('');
    $('#nadd').style.display=aliases.length+1>=max?'none':'flex';
    document.querySelectorAll('[data-dn]').forEach(b=>b.onclick=async()=>{
      const {error}=await sb.from('aliases').delete().eq('username',b.dataset.dn);
      if(error)return msg(t('err')+error.message);
      aliases.splice(aliases.indexOf(b.dataset.dn),1);renderN();
    });
  };
  $('#na').onclick=async()=>{
    const n=$('#nn').value.trim().toLowerCase();
    if(!/^[a-z0-9_]{1,20}$/.test(n)||RESERVED.includes(n))return msg(t('err_nick'));
    const {error}=await sb.from('aliases').insert({username:n,user_id:session.user.id});
    if(error)return msg(/taken|duplicate/.test(error.message)?t('taken'):/limit/.test(error.message)?t('nicks_full'):t('err')+error.message);
    aliases.push(n);$('#nn').value='';renderN();msg(t('saved'));
  };
  renderN();

  $('#cp').onclick=()=>navigator.clipboard.writeText(url).then(()=>msg(t('copied')));
  $('#out').onclick=async()=>{await sb.auth.signOut();location.replace('/')};
  const cleanup=async()=>{try{
    const keep=new Set([$('#av').value,$('#bg').value,$('#mu').value].map(u=>mediaUrl(u).split('/').pop()).filter(Boolean));
    const {data:fl}=await sb.storage.from('media').list(session.user.id,{limit:200});
    const old=(fl||[]).map(f=>f.name).filter(n=>!keep.has(n)).map(n=>session.user.id+'/'+n);
    if(old.length)await sb.storage.from('media').remove(old);
  }catch(e){}};
  $('#sv').onclick=async()=>{
    const ls=[...document.querySelectorAll('.lrow')].map(r=>{const k=$('.lt',r).value,v=$('.lv',r).value.trim();
      const url=k==='site'?safeUrl(v):v?PRE[k][1].replace('{}',encodeURIComponent(v.replace(/^@/,''))):'';
      return{type:k,val:v,label:$('.ln',r).value.trim()||(k==='site'?'':PRE[k][0]),sub:$('.lb',r).value.trim(),url}}).filter(l=>l.label&&l.url);
    const fx={glitch:$('#gl').checked,grain:$('#gr').checked,particles:$('#pa').checked,cursor:$('#cu').checked,tilt:$('#ti').checked,
      blur:+$('#bl').value,dim:+$('#dm').value,shape:$('#sh').value,lstyle:$('#ls').value,width:$('#wd').value,type:$('#ty').value.trim(),track:$('#tr').value.trim(),vis:$('#vs').checked,
      discord:/^\d{15,21}$/.test($('#dc').value.trim())?$('#dc').value.trim():'',clock:$('#ck').checked,tz:$('#tz').value,
      gh:/^[a-z0-9-]{1,39}$/i.test($('#gh').value.trim())?$('#gh').value.trim():'',rb:/^\d{1,12}$/.test($('#rb').value.trim())?$('#rb').value.trim():''};
    const {error}=await sb.from('profiles').update({
      display_name:$('#dn').value.trim(),bio:$('#bio').value.trim(),
      avatar_url:mediaUrl($('#av').value.trim())||null,bg_url:mediaUrl($('#bg').value.trim())||null,music_url:mediaUrl($('#mu').value.trim())||null,
      accent:hex($('#ac').value),font:$('#ft').value,fx,links:ls
    }).eq('id',session.user.id);
    msg(error?t('err')+error.message:t('saved'));
    if(!error)cleanup();
  };
}

/* ---------- публичная страница ---------- */
async function profile(u){
  let {data:p}=await sb.from('profiles').select('*').eq('username',u).maybeSingle();
  if(!p){
    const {data:a}=await sb.from('aliases').select('profiles(*)').eq('username',u).maybeSingle();
    p=a&&a.profiles;
  }
  if(!p||p.banned){app.innerHTML=`<div class="center"><h1 class="logo">404</h1><p class="mute">${t('nf')} <a href="/">${t('mk')}</a></p></div>`;return}
  const {data:als}=await sb.from('aliases').select('username').eq('user_id',p.id).order('created_at');
  const names=[p.username,...(als||[]).map(a=>a.username)].filter(n=>n!==u);
  let views=Number(p.views)||0;
  if(!seen.has('v_'+p.username)){seen.add('v_'+p.username);sb.rpc('bump_views',{uname:p.username});views++}
  const F=cleanFx(p.fx),name=p.display_name||p.username;
  document.title=name;
  const R=document.documentElement.style;
  R.setProperty('--ac',hex(p.accent));R.setProperty('--ff',FONTS[p.font]||FONTS.Syne);R.setProperty('--mw',WIDTH[F.width]||WIDTH.wide);
  R.setProperty('--bl',(+F.blur||0)+'px');R.setProperty('--br',Math.max(.05,1-(+F.dim||0)/100));
  const bg=mediaUrl(p.bg_url),av=mediaUrl(p.avatar_url),mu=mediaUrl(p.music_url),lk=(Array.isArray(p.links)?p.links:[]).filter(l=>l&&typeof l==='object'&&safeUrl(l.url)).slice(0,30);
  const isVid=/\.(mp4|webm)(\?|#|$)/i.test(bg),dcOn=/^\d{15,21}$/.test(F.discord);
  const music=`<section class="panel" id="mp"><h2>${t('now')}</h2><div class="now"><div class="disc"></div><div><b id="trk"></b><small id="st">${t('pause')}</small></div></div>
    <canvas id="viz" width="600" height="64"></canvas><div class="ctrl"><button id="pp" aria-label="Play">▶</button><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Seek"><span class="time" id="tm">0:00</span><input type="range" id="vol" class="vol" min="0" max="100" value="70" aria-label="Volume"></div></section>`;
  app.innerHTML=`<main class="prof">
   ${bg?(isVid?`<video class="bgm" src="${esc(bg)}" autoplay muted loop playsinline></video>`:`<img class="bgm" src="${esc(bg)}" alt="">`):''}
   ${F.particles?'<canvas id="fx"></canvas>':''}${F.grain?'<div class="grain"></div>':''}
   <div class="wrap">
    <header class="hero">
     <div class="avatar" style="border-radius:${SHAPE[F.shape]||'50%'}">${av?`<img src="${esc(av)}" alt="">`:esc(name.slice(0,1).toUpperCase())}${dcOn?'<i class="sd" id="hdot"></i>':''}</div>
     <h1 class="${F.glitch?'glitch':''}">${esc(name)}</h1>
     ${(Array.isArray(p.badges)?p.badges:[]).filter(k=>BADGES[k]).length?`<div class="badges">${p.badges.filter(k=>BADGES[k]).map(k=>`<span class="bd">${BADGES[k]} ${esc(t('b_'+k))}</span>`).join('')}</div>`:''}
     ${names.length?`<p class="aka">${t('aka')}: ${names.map(n=>`<a href="/${esc(n)}">${esc(n)}</a>`).join(' · ')}</p>`:''}
     ${F.type?'<p class="tw"></p>':''}
     ${p.bio?`<p class="b">${esc(p.bio)}</p>`:''}
    </header>
    <div class="grid">
     ${lk.length?`<section class="panel"><h2>${t('find')}</h2><nav class="links ls-${['solid','outline'].includes(F.lstyle)?F.lstyle:'glass'}">${lk.map(l=>`<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span class="ic"><img src="https://www.google.com/s2/favicons?sz=64&domain=${esc(host(l.url))}" alt=""></span><span><b>${esc(l.label)}</b>${l.sub?`<em>${esc(l.sub)}</em>`:''}</span></a>`).join('')}</nav></section>`:''}
     <div class="g2" id="g2">${mu?music:''}</div>
     <div id="rbbox"></div>
     <div class="g3" id="g3"></div>
    </div>
    <p class="foot">© ${new Date().getFullYear()} ${esc(name)} · <a href="/">niceui</a></p>
   </div></main>
   ${mu?`<div id="gate"><button id="enter">${t('enter')}</button></div><audio id="aud" src="${esc(mu)}" loop></audio>`:''}`;
  if(mu)player(F);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(F.type)typer($('.tw'),F.type.split(/\n|\|/).map(s=>s.trim()).filter(Boolean).slice(0,6));
  if(F.particles&&!calm)parts($('#fx'));
  if(F.cursor)cursor();
  let cur=null;
  document.addEventListener('mousemove',e=>{
    R.setProperty('--mx',(e.clientX/innerWidth-.5)*2);R.setProperty('--my',(e.clientY/innerHeight-.5)*2);
    const pn=e.target.closest&&e.target.closest('.panel');
    if(cur&&cur!==pn)cur.style.transform='';
    cur=pn;if(!pn)return;
    const r=pn.getBoundingClientRect();pn.style.setProperty('--sx',e.clientX-r.left+'px');pn.style.setProperty('--sy',e.clientY-r.top+'px');
    if(F.tilt&&!calm)pn.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*6}deg)`;
  });
  widgets(F,views);
}

function player(F){
  const a=$('#aud'),pp=$('#pp'),seek=$('#seek'),vx=$('#viz').getContext('2d'),ac=getComputedStyle(document.documentElement).getPropertyValue('--ac')||'#fff';
  $('#trk').textContent=F.track||'music';a.volume=.7;
  const ui=on=>{pp.textContent=on?'❚❚':'▶';$('#st').textContent=on?t('play'):t('pause');$('#mp').classList.toggle('playing',on)};
  const go=()=>a.play().then(()=>ui(true)).catch(()=>ui(false));
  $('#enter').onclick=()=>{$('#gate').classList.add('gone');go()};
  pp.onclick=()=>a.paused?go():(a.pause(),ui(false));
  $('#vol').oninput=e=>a.volume=e.target.value/100;
  seek.oninput=()=>{if(a.duration)a.currentTime=seek.value/1000*a.duration};
  const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
  a.ontimeupdate=()=>{if(a.duration)seek.value=a.currentTime/a.duration*1000;$('#tm').textContent=fmt(a.currentTime)};
  let ph=0;(function v(){vx.clearRect(0,0,600,64);vx.fillStyle=ac;const on=!a.paused;
    for(let i=0;i<48;i++){const h=on?Math.max(3,(.3+.25*Math.sin(ph+i*.5)+.2*Math.sin(ph*1.7+i))*60):3;vx.globalAlpha=.35+.65*h/60;vx.fillRect(i*12.5+2,64-h,8.5,h)}
    ph+=.12;requestAnimationFrame(v)})();
}

function typer(el,lines){if(!el||!lines.length)return;let i=0,j=0,d=0;const s=()=>{const w=lines[i];el.textContent=w.slice(0,j);
  if(!d&&j===w.length){d=1;return setTimeout(s,1400)}
  if(d&&j===0){d=0;i=(i+1)%lines.length}
  j+=d?-1:1;setTimeout(s,d?35:70)};s()}

function parts(c){const x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
  const col=getComputedStyle(document.documentElement).getPropertyValue('--ac');
  const P=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,vx:(Math.random()-.5)*.3,vy:Math.random()*.4+.1}));
  (function f(){x.clearRect(0,0,W,H);x.fillStyle=col;x.globalAlpha=.6;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y>H)p.y=-5;if(p.x<0||p.x>W)p.vx*=-1;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()}

function cursor(){document.body.classList.add('cc');const a=document.createElement('i'),b=document.createElement('i');a.id='c1';b.id='c2';document.body.append(a,b);
  let X=0,Y=0,x=0,y=0;addEventListener('mousemove',e=>{X=e.clientX;Y=e.clientY;a.style.transform=`translate(${X}px,${Y}px)`});
  (function f(){x+=(X-x)*.18;y+=(Y-y)*.18;b.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(f)})()}

/* ---------- виджеты ---------- */
function widgets(F,views){
  const P=(host,title,h)=>{const s=document.createElement('section');s.className='panel';s.innerHTML=`<h2>${title}</h2>${h}`;$(host).append(s);return s};
  const stat=(n,l)=>`<div class="stat"><b>${n}</b><small>${l}</small></div>`;
  const nf=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':n;
  if(/^\d{15,21}$/.test(F.discord)){
    const w=P('#g2',t('dcs'),'<div class="who"><div class="dav"><img alt=""><i class="dot"></i></div><div><b>Discord</b><small></small></div></div>'),im=$('img',w),dt=$('.dot',w),nm=$('b',w),st=$('small',w);
    const go=()=>fetch('https://api.lanyard.rest/v1/users/'+F.discord).then(r=>r.json()).then(j=>{
      if(!j.success){st.textContent=t('dc_off');return}
      const d=j.data,u=d.discord_user,acts=d.activities||[],game=acts.find(a=>a.type===0),cs=acts.find(a=>a.type===4);
      nm.textContent=u.global_name||u.username;
      if(u.avatar)im.src='https://cdn.discordapp.com/avatars/'+u.id+'/'+u.avatar+'.png?size=128';else im.style.display='none';
      dt.className='dot '+d.discord_status;const hd=$('#hdot');if(hd)hd.className='sd '+d.discord_status;
      const ex=d.listening_to_spotify&&d.spotify?'♪ '+d.spotify.song+' — '+d.spotify.artist:game?t('playing')+' '+game.name:cs&&cs.state?cs.state:'';
      st.textContent=t(d.discord_status)+(ex?' · '+ex:'');
    }).catch(()=>{});
    go();setInterval(go,30000);
  }
  if(/^\d{1,12}$/.test(F.rb)){
    const j=p=>fetch('https://'+p).then(r=>r.json());
    Promise.all([j('users.roproxy.com/v1/users/'+F.rb),j('friends.roproxy.com/v1/users/'+F.rb+'/friends/count'),j('friends.roproxy.com/v1/users/'+F.rb+'/followers/count'),j('friends.roproxy.com/v1/users/'+F.rb+'/followings/count'),
      j('thumbnails.roproxy.com/v1/users/avatar?userIds='+F.rb+'&size=420x420&format=Png&isCircular=false')]).then(([u,fr,fo,fi,th])=>{
      if(!u||!u.name)return;
      const w=P('#rbbox','Roblox',`<div class="rb"><img class="big" alt=""><div><h3></h3><p class="sub"></p><div class="stats">${stat(nf(fr.count||0),t('fri'))}${stat(nf(fo.count||0),t('fol'))}${stat(nf(fi.count||0),t('fing'))}</div><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.roblox.com/users/${F.rb}/profile">${t('vrb')}</a></div></div>`);
      const i=th&&th.data&&th.data[0]&&safeUrl(th.data[0].imageUrl);if(i)$('.big',w).src=i;else $('.big',w).style.display='none';
      $('h3',w).textContent=u.displayName||u.name;$('.sub',w).textContent='@'+u.name+' · '+t('joined')+' '+new Date(u.created).getFullYear();
    }).catch(()=>{});
  }
  if(F.clock){
    const w=P('#g3',t('time'),'<div class="clock"><span></span><small></small></div><p class="sub"></p>'),a=$('.clock span',w),s=$('.clock small',w),d=$('.sub',w);
    const tick=()=>{try{const n=new Date(),o={timeZone:F.tz},[h,m,sec]=new Intl.DateTimeFormat('en-GB',{...o,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(n).split(':');
      a.textContent=h+':'+m;s.textContent=sec;d.textContent=new Intl.DateTimeFormat(lang,{...o,weekday:'long',day:'numeric',month:'long'}).format(n)+' · '+F.tz.replace('_',' ')}catch(e){w.remove();clearInterval(iv)}};
    const iv=setInterval(tick,1000);tick();
  }
  if(/^[a-z0-9-]{1,39}$/i.test(F.gh))fetch('https://api.github.com/users/'+F.gh).then(r=>r.json()).then(u=>{
    if(!u.login)return;
    const w=P('#g3','GitHub',`<div class="who"><img alt=""><div><b></b><small></small></div></div><div class="stats">${stat(u.public_repos,t('repos'))}${stat(u.followers,t('fol'))}${stat(u.following,t('fing'))}</div>`);
    $('img',w).src=safeUrl(u.avatar_url);$('b',w).textContent=u.login;$('small',w).textContent=u.bio||'';
  }).catch(()=>{});
  if(F.vis)P('#g3',t('time')==='Time'?'Visitors':'Посетители',`<div class="clock"><span>${views}</span></div><p class="sub">${t('vish')}</p>`);
}
