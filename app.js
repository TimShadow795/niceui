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
Object.assign(L.ru,{crop:'Обрезка аватарки',cropt:'Перетаскивай картинку и меняй масштаб — в профиле будет эта квадратная область.',zoom:'Масштаб',apply:'Применить',cancel:'Отмена',av_h:'Любая картинка — перед загрузкой ты обрежешь её в квадрат (анимация гифок не сохраняется)',
c_tx:'Цвет текста',c_bg:'Цвет фона',c_ic:'Цвет иконок',c_fx:'Цвет эффекта фона',c_grad:'Градиент профиля',c_g1:'Основной цвет',c_g2:'Дополнительный цвет',mono:'Монохромные иконки',anim:'Анимированный заголовок вкладки',swap:'Поменять цвета блоков',volc:'Регулятор громкости',dca:'Аватар из Discord',dcd:'Декорация аватара Discord',opac:'Прозрачность профиля',
loc:'Локация',pron:'Местоимения',occ:'Род занятий',cur_img:'Свой курсор (картинка)',cur_h:'PNG, WebP или GIF — уменьшится до 32×32',namefx:'Эффект имени',bgfx:'Эффект фона',fx_none:'Нет',fx_glitch:'Глитч',fx_neon:'Неон',fx_shimmer:'Блеск',fx_rainbow:'Радуга',fx_pulse:'Пульс',fx_flicker:'Мерцание',bf_rain:'Дождь',bf_snow:'Снег',bf_stars:'Звёзды',bf_particles:'Частицы',
glow:'Свечение',glow_n:'Имя',glow_s:'Ссылки',glow_b:'Бейджи',colors:'Цвета',other:'Прочее',general:'Общее',assets:'Файлы',curt:'Курсор-след за мышью',
t_tpl:'Шаблоны',tpl_pub:'Опубликовать текущий стиль',tpl_name:'Название шаблона',tpl_desc:'Описание',tpl_public:'Показывать в общей галерее',tpl_media:'Включить фон и курсор',tpl_mine:'Мои шаблоны',tpl_gal:'Галерея',tpl_use:'Использовать',tpl_uses:'исп.',tpl_by:'от',tpl_empty:'Пока пусто',tpl_ok:'Шаблон применён и сохранён',tpl_pubok:'Шаблон опубликован',tpl_limit:'Лимит: 10 шаблонов',tpl_noname:'Укажи название шаблона',tpl_err:'Стиль применён, но фон или курсор шаблона загрузить не удалось',tpl_load:'Загрузка…',tpl_hint:'Шаблон = цвета, эффекты, шрифт и оформление. Твои имя, ссылки, музыка и ID не передаются. Применение шаблона заменяет твоё оформление.',tpl_pri:'скрыт',tpl_pubd:'публичный'});
Object.assign(L.en,{crop:'Crop avatar',cropt:'Drag the image and change zoom — this square area will be shown on your profile.',zoom:'Zoom',apply:'Apply',cancel:'Cancel',av_h:'Any image — you will crop it to a square before upload (GIF animation is not kept)',
c_tx:'Text color',c_bg:'Background color',c_ic:'Icon color',c_fx:'Background effect color',c_grad:'Profile gradient',c_g1:'Primary color',c_g2:'Secondary color',mono:'Monochrome icons',anim:'Animated tab title',swap:'Swap box colors',volc:'Volume control',dca:'Use Discord avatar',dcd:'Discord avatar decoration',opac:'Profile opacity',
loc:'Location',pron:'Pronouns',occ:'Occupation',cur_img:'Custom cursor (image)',cur_h:'PNG, WebP or GIF — resized to 32×32',namefx:'Username effect',bgfx:'Background effect',fx_none:'None',fx_glitch:'Glitch',fx_neon:'Neon',fx_shimmer:'Shimmer',fx_rainbow:'Rainbow',fx_pulse:'Pulse',fx_flicker:'Flicker',bf_rain:'Rain',bf_snow:'Snow',bf_stars:'Stars',bf_particles:'Particles',
glow:'Glow',glow_n:'Username',glow_s:'Socials',glow_b:'Badges',colors:'Colors',other:'Other',general:'General',assets:'Assets',curt:'Cursor trail',
t_tpl:'Templates',tpl_pub:'Publish current style',tpl_name:'Template name',tpl_desc:'Description',tpl_public:'Show in public gallery',tpl_media:'Include background and cursor',tpl_mine:'My templates',tpl_gal:'Gallery',tpl_use:'Use',tpl_uses:'uses',tpl_by:'by',tpl_empty:'Nothing here yet',tpl_ok:'Template applied and saved',tpl_pubok:'Template published',tpl_limit:'Limit: 10 templates',tpl_noname:'Enter a template name',tpl_err:'Style applied, but the template background or cursor could not be copied',tpl_load:'Loading…',tpl_hint:'A template is colors, effects, font and layout. Your name, links, music and IDs are not shared. Using a template replaces your current look.',tpl_pri:'private',tpl_pubd:'public'});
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
const NAMEFX=['none','glitch','neon','shimmer','rainbow','pulse','flicker'];
const BGFX=['none','rain','snow','stars','particles'];
const DEF={glitch:1,grain:1,particles:0,cursor:0,tilt:0,blur:14,dim:55,shape:'circle',lstyle:'glass',width:'wide',type:'',track:'',vis:1,discord:'',clock:0,tz:'UTC',gh:'',rb:'',
  tx:'#ffffff',bgc:'#000000',ic:'#ffffff',fxc:'#ffffff',grad:0,g1:'#797979',g2:'#131313',mono:0,anim:0,swap:0,volc:1,dca:0,dcd:0,opac:60,glowN:1,glowS:0,glowB:0,loc:'',pron:'',occ:'',curl:''};
const STYLE_KEYS=['tx','bgc','ic','fxc','grad','g1','g2','mono','anim','swap','volc','dca','dcd','opac','blur','dim','shape','lstyle','width','namefx','bgfx','glowN','glowS','glowB','grain','cursor','tilt'];
const sane=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const colr=(c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c.toLowerCase():d;
const cleanFx=raw=>{const r=sane(raw),f={...DEF,...r};
  f.blur=Math.min(30,Math.max(0,+f.blur||0));f.dim=Math.min(90,Math.max(0,+f.dim||0));
  f.opac=isNaN(+f.opac)?DEF.opac:Math.min(100,Math.max(0,+f.opac));
  for(const k of ['type','track','discord','tz','gh','rb','shape','lstyle','width','loc','pron','occ','curl'])if(typeof f[k]!=='string')f[k]=DEF[k]??'';
  for(const k of ['tx','bgc','ic','fxc','g1','g2'])f[k]=colr(f[k],DEF[k]);
  for(const k of ['grad','mono','anim','swap','volc','dca','dcd','glowN','glowS','glowB','grain','cursor','tilt','vis','clock'])f[k]=!!f[k];
  f.namefx=NAMEFX.includes(r.namefx)?r.namefx:((r.glitch===undefined||r.glitch)?'glitch':'none');
  f.bgfx=BGFX.includes(r.bgfx)?r.bgfx:(r.particles?'particles':'none');
  f.type=f.type.slice(0,200);f.track=f.track.slice(0,60);f.loc=f.loc.slice(0,40);f.pron=f.pron.slice(0,30);f.occ=f.occ.slice(0,40);return f};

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

/* ---------- картинки: загрузка, кроп аватарки, курсор ---------- */
const loadImg=f=>new Promise(res=>{const r=new FileReader();r.onerror=()=>res(null);
  r.onload=()=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=r.result};r.readAsDataURL(f)});
const toBlob=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
async function encode(c){let b=await toBlob(c,'image/webp',.9);if(!b||b.type!=='image/webp')b=await toBlob(c,'image/png');return b}

/* окно обрезки: возвращает Blob 512×512 или null, если отменили */
async function cropper(file){
  const im=await loadImg(file);if(!im)return null;
  return new Promise(res=>{
    const S=320,OUT=512,k=OUT/S,base=S/Math.min(im.width,im.height);
    const m=document.createElement('div');m.className='cm';
    m.innerHTML=`<div class="cm-b" role="dialog" aria-modal="true"><h3>${t('crop')}</h3><p>${t('cropt')}</p><div class="cm-v"><canvas width="${S}" height="${S}"></canvas></div>
      <label>${t('zoom')}<input type="range" id="cz" min="100" max="400" value="100"></label>
      <div class="row"><button type="button" class="ghost" id="cx">${t('cancel')}</button><button type="button" id="co">${t('apply')}</button></div></div>`;
    document.body.append(m);
    const cv=$('canvas',m),g=cv.getContext('2d'),zr=$('#cz',m);
    let z=1,ox=(S-im.width*base)/2,oy=(S-im.height*base)/2,drag=null;
    const clamp=()=>{const w=im.width*base*z,h=im.height*base*z;ox=Math.min(0,Math.max(S-w,ox));oy=Math.min(0,Math.max(S-h,oy))};
    const draw=()=>{clamp();g.clearRect(0,0,S,S);g.drawImage(im,ox,oy,im.width*base*z,im.height*base*z)};
    const setZ=v=>{const cx=(S/2-ox)/z,cy=(S/2-oy)/z;z=Math.min(4,Math.max(1,v));zr.value=z*100;ox=S/2-cx*z;oy=S/2-cy*z;draw()};
    draw();
    zr.oninput=()=>setZ(zr.value/100);
    cv.onwheel=e=>{e.preventDefault();setZ(z*(e.deltaY<0?1.08:.92))};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,ox,oy}};
    cv.onpointermove=e=>{if(!drag)return;const r=S/cv.clientWidth;ox=drag.ox+(e.clientX-drag.x)*r;oy=drag.oy+(e.clientY-drag.y)*r;draw()};
    cv.onpointerup=cv.onpointercancel=()=>{drag=null};
    const done=v=>{document.removeEventListener('keydown',esc);m.remove();res(v)};
    const esc=e=>{if(e.key==='Escape')done(null)};document.addEventListener('keydown',esc);
    $('#cx',m).onclick=()=>done(null);
    $('#co',m).onclick=async()=>{const o=document.createElement('canvas');o.width=o.height=OUT;
      o.getContext('2d').drawImage(im,ox*k,oy*k,im.width*base*z*k,im.height*base*z*k);done(await encode(o))};
  });
}

/* курсор: приводим к 32×32 PNG (браузеры не любят большие) */
async function smallCursor(file){
  const im=await loadImg(file);if(!im)return null;
  const c=document.createElement('canvas');c.width=c.height=32;const s=Math.min(32/im.width,32/im.height);
  c.getContext('2d').drawImage(im,(32-im.width*s)/2,(32-im.height*s)/2,im.width*s,im.height*s);
  return toBlob(c,'image/png');
}

/* чистим шаблон перед применением или показом: чужие данные никогда не доверяем */
const cleanTpl=raw=>{const r=sane(raw),f=cleanFx(sane(r.fx)),fx={};STYLE_KEYS.forEach(k=>fx[k]=f[k]);
  const cu=mediaUrl(r.curl);
  return{v:1,accent:colr(r.accent,'#ffffff'),font:FONTS[r.font]?r.font:'Syne',fx,bg_url:mediaUrl(r.bg_url)||'',curl:/^[^"'()\\\s]+$/.test(cu)?cu:''}};

/* ---------- редактор ---------- */
async function dash(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return location.replace('/');
  const uid=session.user.id;
  let {data:p,error:pe}=await sb.from('profiles').select('*').eq('id',uid).maybeSingle();
  if(pe){app.innerHTML=`<div class="center"><h1 class="logo">:(</h1><p class="mute">${esc(pe.message)}</p><div class="row"><a class="btn ghost" href="/dashboard">↻</a><button class="ghost" id="lo">${t('out')}</button></div></div>`;
    $('#lo').onclick=async()=>{await sb.auth.signOut();location.replace('/')};return}
  if(!p){
    const u=(store.get('pend')||prompt('a–z, 0–9, _')||'').toLowerCase();
    const {data,error}=await sb.from('profiles').insert({id:uid,username:u,display_name:u}).select().single();
    if(error){alert(/rate_limit/.test(error.message)?t('rate'):t('err')+error.message);await sb.auth.signOut();return location.replace('/')}
    p=data;store.del('pend');
  }
  const F=cleanFx(p.fx),links=(Array.isArray(p.links)?p.links:[]).filter(l=>l&&typeof l==='object').slice(0,30);
  const {data:al}=await sb.from('aliases').select('username').eq('user_id',uid);
  const aliases=(al||[]).map(a=>a.username),max=p.max_usernames||1;
  const url=location.origin+'/'+p.username;
  const fld=(id,lb,v,h='',ph='')=>`<label>${lb}${h?`<small>${h}</small>`:''}<input id="${id}" value="${esc(v)}" placeholder="${ph}"></label>`;
  const fu=(id,lb,v,h,acc)=>`<div class="fl"><span>${lb}</span><small>${h}</small><input type="hidden" id="${id}" value="${esc(v)}"><div class="up"><button type="button" class="ghost" data-up="${id}" data-acc="${acc}">${t('upl')}</button><button type="button" class="ghost" data-rm="${id}" style="${v?'':'display:none'}">${t('del')}</button><span class="mute" id="${id}s">${v?'✓ '+t('has'):''}</span></div></div>`;
  const chk=(id,lb,v)=>`<label class="chk"><input type="checkbox" id="${id}" ${v?'checked':''}> ${lb}</label>`;
  const rng=(id,lb,v,max)=>`<label>${lb}: <b>${v}</b><input type="range" id="${id}" min="0" max="${max}" value="${v}"></label>`;
  const sel=(id,lb,opts,v)=>`<label>${lb}<select id="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`;
  const col=(id,lb,v)=>`<label class="colr">${lb}<input id="${id}" type="color" value="${colr(v,'#ffffff')}"></label>`;
  const TZ=['UTC',...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['Europe/Moscow'])];
  const tabs=[['prof','t_prof'],['look','t_look'],['fx','t_fx'],['wid','t_wid'],['links','t_links'],['tpl','t_tpl'],['nicks','t_nicks']];
  app.innerHTML=`<div class="dash">
   <div class="top"><h2>${t('your')}</h2><div class="row"><a class="btn ghost" href="/${esc(p.username)}" target="_blank" rel="noopener">${t('open')}</a><button class="ghost" id="out">${t('out')}</button></div></div>
   <p class="mute"><b id="cp" style="cursor:pointer">${esc(url)}</b> · ${t('views')}: ${Number(p.views)||0}</p>
   <div class="tabs">${tabs.map(([k,n],i)=>`<button type="button" data-tab="${k}" class="${i?'':'on'}">${t(n)}</button>`).join('')}</div>
   <section data-p="prof" class="on">
    <h4>${t('general')}</h4>
    ${fld('dn',t('name'),p.display_name)}
    <label>${t('bio')}<textarea id="bio" rows="3" maxlength="300">${esc(p.bio)}</textarea></label>
    <div class="row">${fld('loc',t('loc'),F.loc)}${fld('pron',t('pron'),F.pron,'','he/him, she/her')}</div>
    ${fld('occ',t('occ'),F.occ)}
    ${fld('tr',t('track'),F.track)}
    <h4>${t('assets')}</h4>
    ${fu('av',t('avatar'),p.avatar_url,t('av_h'),'image/png,image/jpeg,image/gif,image/webp')}
    ${fu('bg',t('bg'),p.bg_url,t('bg_h'),'image/png,image/jpeg,image/gif,image/webp,video/mp4,video/webm')}
    ${fu('mu',t('music'),p.music_url,t('music_h'),'audio/mpeg,audio/ogg,audio/wav,audio/mp4,audio/aac')}
    ${fu('cur',t('cur_img'),F.curl,t('cur_h'),'image/png,image/webp,image/gif')}
   </section>
   <section data-p="look">
    <h4>${t('colors')}</h4>
    <div class="row">${col('ac',t('accent'),p.accent)}${col('s_tx',t('c_tx'),F.tx)}</div>
    <div class="row">${col('s_bgc',t('c_bg'),F.bgc)}${col('s_ic',t('c_ic'),F.ic)}</div>
    ${col('s_fxc',t('c_fx'),F.fxc)}
    ${chk('s_grad',t('c_grad'),F.grad)}
    <div class="row">${col('s_g1',t('c_g1'),F.g1)}${col('s_g2',t('c_g2'),F.g2)}</div>
    <h4>${t('general')}</h4>
    ${rng('s_opac',t('opac'),F.opac,100)}${rng('s_blur',t('blur'),F.blur,30)}${rng('s_dim',t('dim'),F.dim,90)}
    <div class="row">${sel('ft',t('font'),Object.keys(FONTS).map(f=>[f,f]),p.font)}${sel('s_shape',t('shape'),[['circle',t('circle')],['round',t('round')],['square',t('square')]],F.shape)}</div>
    <div class="row">${sel('s_lstyle',t('lstyle'),[['glass',t('glass')],['solid',t('solid')],['outline',t('outline')]],F.lstyle)}${sel('s_width',t('width'),[['narrow',t('narrow')],['normal',t('normal')],['wide',t('wide')]],F.width)}</div>
    <h4>${t('other')}</h4>
    ${chk('s_mono',t('mono'),F.mono)}${chk('s_anim',t('anim'),F.anim)}${chk('s_swap',t('swap'),F.swap)}${chk('s_volc',t('volc'),F.volc)}${chk('s_dca',t('dca'),F.dca)}${chk('s_dcd',t('dcd'),F.dcd)}
   </section>
   <section data-p="fx">
    <div class="row">${sel('s_namefx',t('namefx'),NAMEFX.map(k=>[k,t('fx_'+k)]),F.namefx)}${sel('s_bgfx',t('bgfx'),BGFX.map(k=>[k,t(k==='none'?'fx_none':'bf_'+k)]),F.bgfx)}</div>
    <h4>${t('glow')}</h4>
    ${chk('s_glowN',t('glow_n'),F.glowN)}${chk('s_glowS',t('glow_s'),F.glowS)}${chk('s_glowB',t('glow_b'),F.glowB)}
    <h4>${t('t_fx')}</h4>
    ${chk('s_grain',t('grain'),F.grain)}${chk('s_cursor',t('curt'),F.cursor)}${chk('s_tilt',t('tilt'),F.tilt)}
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
   <section data-p="tpl">
    <p class="mute">${t('tpl_hint')}</p>
    <div class="cd"><h3>${t('tpl_pub')}</h3>
     <input id="tn" maxlength="40" placeholder="${t('tpl_name')}"><input id="td" maxlength="120" placeholder="${t('tpl_desc')}">
     ${chk('tp',t('tpl_public'),1)}${chk('tm',t('tpl_media'),1)}
     <button type="button" id="tpb">${t('tpl_pub')}</button></div>
    <h4>${t('tpl_mine')}</h4><div id="tmine" class="tg"></div>
    <h4>${t('tpl_gal')}</h4><div id="tgal" class="tg"></div>
   </section>
   <button class="save" id="sv">${t('save')}</button><p id="msg" role="status"></p></div>`;
  const msg=x=>$('#msg').textContent=x;
  $('#dn').maxLength=50;
  document.querySelectorAll('.dash input[type=range]').forEach(r=>r.oninput=()=>{r.previousElementSibling.textContent=r.value});
  let tplLoaded=0;
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));
    document.querySelectorAll('[data-p]').forEach(s=>s.classList.toggle('on',s.dataset.p===b.dataset.tab));
    if(b.dataset.tab==='tpl'&&!tplLoaded){tplLoaded=1;loadTpl()}
  });

  /* чтение и запись стиля из формы по общим id s_<ключ> */
  const val=id=>{const e=$('#'+id);return e.type==='checkbox'?e.checked:e.type==='range'?+e.value:e.value};
  const setv=(id,v)=>{const e=$('#'+id);if(!e)return;if(e.type==='checkbox')e.checked=!!v;else e.value=v;if(e.type==='range')e.dispatchEvent(new Event('input'))};
  const styleNow=()=>{const fx={};STYLE_KEYS.forEach(k=>fx[k]=val('s_'+k));return fx};
  const setStyle=d=>{setv('ac',d.accent);setv('ft',d.font);STYLE_KEYS.forEach(k=>setv('s_'+k,d.fx[k]))};

  const setU=(id,v)=>{$('#'+id).value=v;$('#'+id+'s').textContent=v?'✓ '+t('has'):'';$(`[data-rm=${id}]`).style.display=v?'':'none'};
  document.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>setU(b.dataset.rm,''));
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=e=>{
    e.preventDefault();const id=b.dataset.up,f=document.createElement('input');f.type='file';f.accept=b.dataset.acc;
    f.onchange=async()=>{
      let file=f.files[0];if(!file)return;
      if(id==='av'&&file.type.startsWith('image/')){
        if(file.size>20e6)return msg(t('big')+' (20 MB)');
        file=await cropper(file);if(!file)return;
      }else if(id==='cur'){
        if(file.size>1e6)return msg(t('big')+' (1 MB)');
        file=await smallCursor(file);if(!file)return msg(t('err')+'image');
      }
      const lim=file.type.startsWith('image/')?3e6:file.type.startsWith('audio/')?8e6:10e6;if(file.size>lim)return msg(t('big')+' ('+lim/1e6+' MB)');
      const ext=file.name?(file.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,''):(file.type==='image/webp'?'webp':'png');
      const key=`${uid}/${id}-${Date.now()}.${ext}`;
      b.textContent=t('uping');
      const {error}=await sb.storage.from('media').upload(key,file,{contentType:file.type,cacheControl:'31536000'});
      b.textContent=t('upl');
      if(error)return msg(t('err')+error.message);
      setU(id,sb.storage.from('media').getPublicUrl(key).data.publicUrl);msg(t('upok'));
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
    const {error}=await sb.from('aliases').insert({username:n,user_id:uid});
    if(error)return msg(/taken|duplicate/.test(error.message)?t('taken'):/limit/.test(error.message)?t('nicks_full'):t('err')+error.message);
    aliases.push(n);$('#nn').value='';renderN();msg(t('saved'));
  };
  renderN();

  $('#cp').onclick=()=>navigator.clipboard.writeText(url).then(()=>msg(t('copied')));
  $('#out').onclick=async()=>{await sb.auth.signOut();location.replace('/')};
  const cleanup=async()=>{try{
    const keep=new Set([$('#av').value,$('#bg').value,$('#mu').value,$('#cur').value].map(u=>mediaUrl(u).split('/').pop()).filter(Boolean));
    const {data:fl}=await sb.storage.from('media').list(uid,{limit:200});
    const old=(fl||[]).map(f=>f.name).filter(n=>!keep.has(n)&&!n.startsWith('tpl-')).map(n=>uid+'/'+n);
    if(old.length)await sb.storage.from('media').remove(old);
  }catch(e){}};
  const save=async()=>{
    const ls=[...document.querySelectorAll('.lrow')].map(r=>{const k=$('.lt',r).value,v=$('.lv',r).value.trim();
      const url=k==='site'?safeUrl(v):v?PRE[k][1].replace('{}',encodeURIComponent(v.replace(/^@/,''))):'';
      return{type:k,val:v,label:$('.ln',r).value.trim()||(k==='site'?'':PRE[k][0]),sub:$('.lb',r).value.trim(),url}}).filter(l=>l.label&&l.url);
    const fx={...styleNow(),type:$('#ty').value.trim(),track:$('#tr').value.trim(),vis:$('#vs').checked,
      discord:/^\d{15,21}$/.test($('#dc').value.trim())?$('#dc').value.trim():'',clock:$('#ck').checked,tz:$('#tz').value,
      gh:/^[a-z0-9-]{1,39}$/i.test($('#gh').value.trim())?$('#gh').value.trim():'',rb:/^\d{1,12}$/.test($('#rb').value.trim())?$('#rb').value.trim():'',
      loc:$('#loc').value.trim().slice(0,40),pron:$('#pron').value.trim().slice(0,30),occ:$('#occ').value.trim().slice(0,40),curl:mediaUrl($('#cur').value.trim())};
    const {error}=await sb.from('profiles').update({
      display_name:$('#dn').value.trim(),bio:$('#bio').value.trim(),
      avatar_url:mediaUrl($('#av').value.trim())||null,bg_url:mediaUrl($('#bg').value.trim())||null,music_url:mediaUrl($('#mu').value.trim())||null,
      accent:colr($('#ac').value,'#ffffff'),font:$('#ft').value,fx,links:ls
    }).eq('id',uid);
    msg(error?t('err')+error.message:t('saved'));
    if(!error)cleanup();
    return !error;
  };
  $('#sv').onclick=save;

  /* ---------- шаблоны ---------- */
  $('#tn').maxLength=40;$('#td').maxLength=120;
  const mediaPath=u=>{const m=mediaUrl(u);return m?m.split('/media/')[1]||'':''};
  // копируем файл в свою папку, чтобы шаблон не ломался, если автор поменяет или удалит файл
  const dup=async(src,name)=>{
    const r=await fetch(src);if(!r.ok)throw new Error('fetch');const b=await r.blob();
    const ext=(src.split('?')[0].split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'');
    const key=`${uid}/${name}.${ext}`;
    const {error}=await sb.storage.from('media').upload(key,b,{contentType:b.type,cacheControl:'31536000'});if(error)throw error;
    return sb.storage.from('media').getPublicUrl(key).data.publicUrl;
  };
  $('#tpb').onclick=async()=>{
    const name=$('#tn').value.trim().slice(0,40);if(!name)return msg(t('tpl_noname'));
    const btn=$('#tpb');btn.disabled=true;
    try{
      const d={v:1,accent:colr($('#ac').value,'#ffffff'),font:$('#ft').value,fx:styleNow(),bg_url:'',curl:''};
      if($('#tm').checked){
        const st=Date.now(),bg=mediaUrl($('#bg').value),cu=mediaUrl($('#cur').value);
        if(bg)d.bg_url=await dup(bg,`tpl-${st}-bg`);
        if(cu)d.curl=await dup(cu,`tpl-${st}-cur`);
      }
      const {error}=await sb.from('templates').insert({user_id:uid,name,description:$('#td').value.trim().slice(0,120),data:d,is_public:$('#tp').checked});
      if(error)return msg(/limit/.test(error.message)?t('tpl_limit'):t('err')+error.message);
      msg(t('tpl_pubok'));$('#tn').value='';$('#td').value='';loadTpl();
    }catch(e){msg(t('err')+((e&&e.message)||''))}finally{btn.disabled=false}
  };
  const useTpl=async tp=>{
    const d=cleanTpl(tp.data);setStyle(d);let bad=0;
    if(d.bg_url){try{setU('bg',await dup(d.bg_url,'bg-'+Date.now()))}catch(e){bad=1}}
    if(d.curl){try{setU('cur',await dup(d.curl,'cur-'+Date.now()))}catch(e){bad=1}}
    if(await save()){sb.rpc('use_template',{tid:tp.id});msg(bad?t('tpl_err'):t('tpl_ok'))}
  };
  const paint=(el,tp)=>{
    const d=cleanTpl(tp.data),f=d.fx,pv=$('.tpv',el),bg=d.bg_url&&!/\.(mp4|webm)(\?|#|$)/i.test(d.bg_url)&&/^[^"'()\\\s]+$/.test(d.bg_url)?d.bg_url:'';
    pv.style.backgroundColor=f.bgc;pv.style.color=f.tx;pv.style.borderColor=d.accent;pv.style.fontFamily=FONTS[d.font];
    if(bg)pv.style.backgroundImage=`linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url("${bg}")`;
    else if(f.grad)pv.style.backgroundImage=`linear-gradient(135deg,${f.g1},${f.g2})`;
    $('i',pv).style.background=d.accent;
  };
  const render=(host,arr,mine)=>{
    const h=$(host);
    if(!arr.length){h.innerHTML=`<p class="mute">${t('tpl_empty')}</p>`;return}
    h.innerHTML=arr.map(tp=>`<div class="tc" data-id="${esc(tp.id)}"><div class="tpv"><span>${esc(tp.name)}</span><i></i></div>
      <div class="tinfo"><b>${esc(tp.name)}</b>${tp.description?`<small>${esc(tp.description)}</small>`:''}<small>${t('tpl_by')} @${esc((tp.profiles&&tp.profiles.username)||'?')} · ${Number(tp.uses)||0} ${t('tpl_uses')}${mine?' · '+(tp.is_public?t('tpl_pubd'):t('tpl_pri')):''}</small></div>
      <div class="row"><button type="button" class="sm" data-use>${t('tpl_use')}</button>${mine?'<button type="button" class="ghost sm" data-vis>👁</button><button type="button" class="ghost sm" data-tdel>✕</button>':''}</div></div>`).join('');
    h.querySelectorAll('.tc').forEach(el=>{
      const tp=arr.find(x=>x.id===el.dataset.id);paint(el,tp);
      $('[data-use]',el).onclick=()=>useTpl(tp);
      if(mine){
        $('[data-vis]',el).onclick=async()=>{const {error}=await sb.from('templates').update({is_public:!tp.is_public}).eq('id',tp.id);if(error)return msg(t('err')+error.message);loadTpl()};
        $('[data-tdel]',el).onclick=async()=>{
          const {error}=await sb.from('templates').delete().eq('id',tp.id);if(error)return msg(t('err')+error.message);
          const d=sane(tp.data),own=[mediaPath(d.bg_url),mediaPath(d.curl)].filter(x=>x.startsWith(uid+'/tpl-'));
          if(own.length)sb.storage.from('media').remove(own).catch(()=>{});
          loadTpl();
        };
      }
    });
  };
  const loadTpl=async()=>{
    $('#tmine').textContent=t('tpl_load');$('#tgal').textContent=t('tpl_load');
    const cols='id,user_id,name,description,data,is_public,uses,profiles(username)';
    const [m,g]=await Promise.all([
      sb.from('templates').select(cols).eq('user_id',uid).order('created_at',{ascending:false}),
      sb.from('templates').select(cols).eq('is_public',true).order('uses',{ascending:false}).limit(30)]);
    render('#tmine',m.data||[],true);render('#tgal',g.data||[],false);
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
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','),po=F.opac/100,pbase=F.swap?F.tx:(F.bgc==='#000000'?'#0a0a0a':F.bgc),ptx=F.swap?F.bgc:F.tx;
  R.setProperty('--bg',F.bgc);R.setProperty('--bone',F.tx);R.setProperty('--ic',F.ic);R.setProperty('--fxc',F.fxc);
  R.setProperty('--mute',`color-mix(in srgb,${F.tx} 60%,transparent)`);R.setProperty('--ptx',ptx);R.setProperty('--pmute',`color-mix(in srgb,${ptx} 62%,transparent)`);
  R.setProperty('--pbg',F.grad?`linear-gradient(135deg,rgba(${rgb(F.g1)},${po}),rgba(${rgb(F.g2)},${po}))`:`rgba(${rgb(pbase)},${po})`);
  const bg=mediaUrl(p.bg_url),av=mediaUrl(p.avatar_url),mu=mediaUrl(p.music_url),lk=(Array.isArray(p.links)?p.links:[]).filter(l=>l&&typeof l==='object'&&safeUrl(l.url)).slice(0,30);
  const isVid=/\.(mp4|webm)(\?|#|$)/i.test(bg),dcOn=/^\d{15,21}$/.test(F.discord);
  const music=`<section class="panel" id="mp"><h2>${t('now')}</h2><div class="now"><div class="disc"></div><div><b id="trk"></b><small id="st">${t('pause')}</small></div></div>
    <canvas id="viz" width="600" height="64"></canvas><div class="ctrl"><button id="pp" aria-label="Play">▶</button><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Seek"><span class="time" id="tm">0:00</span>${F.volc?'<input type="range" id="vol" class="vol" min="0" max="100" value="70" aria-label="Volume">':''}</div></section>`;
  app.innerHTML=`<main class="prof ${F.swap?'sw':''}">
   ${bg?(isVid?`<video class="bgm" src="${esc(bg)}" autoplay muted loop playsinline></video>`:`<img class="bgm" src="${esc(bg)}" alt="">`):''}
   ${F.bgfx!=='none'?'<canvas id="fx"></canvas>':''}${F.grain?'<div class="grain"></div>':''}
   <div class="wrap">
    <header class="hero">
     <div class="avatar" style="border-radius:${SHAPE[F.shape]||'50%'}">${av?`<img src="${esc(av)}" alt="">`:esc(name.slice(0,1).toUpperCase())}${dcOn?'<i class="sd" id="hdot"></i>':''}</div>
     <h1 class="${F.namefx!=='none'?'nx-'+F.namefx:''} ${F.glowN?'glow-n':''}">${esc(name)}</h1>
     ${(Array.isArray(p.badges)?p.badges:[]).filter(k=>BADGES[k]).length?`<div class="badges ${F.glowB?'glow-b':''}">${p.badges.filter(k=>BADGES[k]).map(k=>`<span class="bd">${BADGES[k]} ${esc(t('b_'+k))}</span>`).join('')}</div>`:''}
     ${names.length?`<p class="aka">${t('aka')}: ${names.map(n=>`<a href="/${esc(n)}">${esc(n)}</a>`).join(' · ')}</p>`:''}
     ${F.type?'<p class="tw"></p>':''}
     ${p.bio?`<p class="b">${esc(p.bio)}</p>`:''}
     ${(F.loc||F.pron||F.occ)?`<p class="meta">${[F.loc&&'📍 '+esc(F.loc),F.pron&&esc(F.pron),F.occ&&esc(F.occ)].filter(Boolean).join(' · ')}</p>`:''}
    </header>
    <div class="grid">
     ${lk.length?`<section class="panel"><h2>${t('find')}</h2><nav class="links ls-${['solid','outline'].includes(F.lstyle)?F.lstyle:'glass'} ${F.mono?'mono':''} ${F.glowS?'glow-s':''}">${lk.map(l=>`<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span class="ic"><img src="https://www.google.com/s2/favicons?sz=64&domain=${esc(host(l.url))}" alt=""></span><span><b>${esc(l.label)}</b>${l.sub?`<em>${esc(l.sub)}</em>`:''}</span></a>`).join('')}</nav></section>`:''}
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
  if(F.bgfx!=='none'&&!calm)bgfx($('#fx'),F.bgfx,F.fxc);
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
  const cu=mediaUrl(F.curl);
  if(cu&&/^[^"'()\\\s]+$/.test(cu)){const st=document.createElement('style');st.textContent=`body,body *{cursor:url("${cu}") 16 16,auto!important}`;document.head.append(st)}
  if(F.anim&&!calm&&name.length){let n=1,dir=1;setInterval(()=>{document.title=name.slice(0,n)+'\u258f';n+=dir;if(n>name.length){dir=-1;n=name.length}else if(n<1){dir=1;n=1}},260)}
}

function player(F){
  const a=$('#aud'),pp=$('#pp'),seek=$('#seek'),vx=$('#viz').getContext('2d'),ac=getComputedStyle(document.documentElement).getPropertyValue('--ac')||'#fff';
  $('#trk').textContent=F.track||'music';a.volume=.7;
  const ui=on=>{pp.textContent=on?'❚❚':'▶';$('#st').textContent=on?t('play'):t('pause');$('#mp').classList.toggle('playing',on)};
  const go=()=>a.play().then(()=>ui(true)).catch(()=>ui(false));
  $('#enter').onclick=()=>{$('#gate').classList.add('gone');go()};
  pp.onclick=()=>a.paused?go():(a.pause(),ui(false));
  if($('#vol'))$('#vol').oninput=e=>a.volume=e.target.value/100;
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

/* фоновые эффекты: rain / snow / stars / particles */
function bgfx(c,kind,col){const x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
  const n={rain:150,snow:110,stars:130,particles:70}[kind]||0;
  const P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),t:Math.random()*6.28,vx:(Math.random()-.5)*.3,vy:Math.random()*.4+.1}));
  (function f(){x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=col;
    for(const p of P){
      if(kind==='rain'){p.y+=9+p.z*10;p.x-=1.5;if(p.y>H){p.y=-20;p.x=Math.random()*(W+40)}x.globalAlpha=.22+p.z*.4;x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+1.5,p.y-(10+p.z*14));x.stroke()}
      else if(kind==='snow'){p.y+=.6+p.z*1.4;p.t+=.02;p.x+=Math.sin(p.t)*.5;if(p.y>H){p.y=-5;p.x=Math.random()*W}x.globalAlpha=.45+p.z*.45;x.beginPath();x.arc(p.x,p.y,1+p.z*2.2,0,7);x.fill()}
      else if(kind==='stars'){p.t+=.03;x.globalAlpha=.2+.8*Math.abs(Math.sin(p.t));x.beginPath();x.arc(p.x,p.y,.4+p.z*1.4,0,7);x.fill()}
      else{p.x+=p.vx;p.y+=p.vy;if(p.y>H)p.y=-5;if(p.x<0||p.x>W)p.vx*=-1;x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,p.z*1.8+.4,0,7);x.fill()}
    }
    requestAnimationFrame(f)})()}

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
      const hav=$('.avatar');
      if(hav&&F.dca&&u.avatar&&/^\w+$/.test(u.avatar)){let ai=$('img:not(.deco)',hav);if(!ai){[...hav.childNodes].forEach(n=>n.nodeType===3&&n.remove());ai=document.createElement('img');ai.alt='';hav.prepend(ai)}ai.src='https://cdn.discordapp.com/avatars/'+u.id+'/'+u.avatar+'.png?size=256'}
      const dd=u.avatar_decoration_data;
      if(hav&&F.dcd&&dd&&/^\w+$/.test(dd.asset||'')&&!$('.deco',hav)){const di=document.createElement('img');di.className='deco';di.alt='';di.src='https://cdn.discordapp.com/avatar-decoration-presets/'+dd.asset+'.png?size=240&passthrough=true';hav.append(di)}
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
