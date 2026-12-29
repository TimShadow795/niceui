const sb=supabase.createClient('https://ayhmsmkotmjkdishixrb.supabase.co','sb_publishable_a2jwK1usWCx2MQHkVmAjyw_C8glzoBs');
const $=(s,e=document)=>e.querySelector(s),app=$('#app');

const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const seen={has(k){try{return !!sessionStorage.getItem(k)}catch(e){return false}},add(k){try{sessionStorage.setItem(k,'1')}catch(e){}}};
const fail=e=>{console.error(e);app.innerHTML='<div class="center"><h1 class="logo">:(</h1><p class="mute"><a href="/">Reload</a></p></div>'};

// всё, что запускает страница (анимации, таймеры, слушатели), регистрируется здесь и гасится при перерисовке (нужно для живого превью)
const tasks=[];const later=f=>{if(typeof f==='function')tasks.push(f)};
const teardown=()=>{while(tasks.length){try{tasks.pop()()}catch(e){}}};
let renderGen=0;
// запросы к чужим API кэшируем, чтобы превью не засыпало их при каждой правке
const memo=new Map();
const jget=(u,ttl=60000)=>{const m=memo.get(u);if(m&&Date.now()-m.t<ttl)return m.p;const p=fetch(u).then(r=>r.json());memo.set(u,{t:Date.now(),p});p.catch(()=>memo.delete(u));return p};

/* ---------- языки: чтобы добавить язык, скопируй блок и переведи ---------- */
const L={
ru:{name:'Русский',tag:'Своя страница с музыкой, ссылками, Discord-статусом и виджетами. Бесплатно.',nick:'Ник для новой страницы',email:'Email',pass:'Пароль, минимум 8 символов',create:'Создать страницу',login:'Войти',
err_nick:'Ник: 1–20 символов, только a–z, 0–9 и _ (и не служебное слово).',taken:'Этот ник уже занят.',bad:'Неверный email или пароль.',mail:'Мы отправили письмо. Подтверди почту и нажми «Войти».',
your:'Твоя страница',open:'Открыть',out:'Выйти',views:'просмотров',name:'Имя',bio:'Описание',avatar:'Аватар',bg:'Фон',bg_h:'Картинка, gif или видео mp4/webm',music:'Музыка',music_h:'Файл mp3/m4a/ogg/wav. Играет после нажатия «Войти» на странице',track:'Название трека',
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
your:'Your page',open:'Open',out:'Log out',views:'views',name:'Name',bio:'Bio',avatar:'Avatar',bg:'Background',bg_h:'Image, gif or mp4/webm video',music:'Music',music_h:'An mp3/m4a/ogg/wav file. Plays after the visitor presses “Enter”',track:'Track title',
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
Object.assign(L.ru,{n_media:'Медиа',n_badges:'Значки',st_views:'просмотров',st_links:'ссылок',st_badges:'значков',
  badges_h:'Значки выдаёт владелец сайта. Наведи на значок, чтобы увидеть его название. Нажми, чтобы скрыть или показать его на своей странице.',
  b_locked:'не получен',b_pv:'Так значки выглядят на странице',v_real:'Считаются только реальные просмотры: один человек — один просмотр в час.',
  vtitle:'Посетители',pv:'Предпросмотр',pv_m:'Телефон',pv_d:'ПК'});
Object.assign(L.en,{n_media:'Media',n_badges:'Badges',st_views:'views',st_links:'links',st_badges:'badges',
  badges_h:'Badges are given by the site owner. Hover a badge to see its name. Click to hide or show it on your page.',
  b_locked:'not earned',b_pv:'How badges look on your page',v_real:'Only real views are counted: one person = one view per hour.',
  vtitle:'Visitors',pv:'Live preview',pv_m:'Phone',pv_d:'Desktop'});
const DC_INVITE='https://discord.gg/vzRgShy2qN';
Object.assign(L.ru,{dc_connect:'Подключить Discord',dc_disc:'Отключить',dc_in:'ты на нашем сервере',dc_out:'на сервер добавить не получилось',dc_srv:'Наш сервер',
  dc_h3:'Нажми кнопку, войди в Discord и разреши доступ. Мы подтвердим аккаунт, добавим тебя на наш сервер и включим виджет Discord. Вводить ID вручную не нужно.',
  dc_h2:'Аватар и статус берутся из Discord. Чтобы статус показывался в реальном времени, зайди ещё и на сервер discord.gg/lanyard.',
  dc_ok:'Discord подключён, ты добавлен на сервер',dc_okp:'Discord подключён, но добавить тебя на сервер не получилось. Зайди по ссылке «Наш сервер»',
  dc_taken:'Этот Discord-аккаунт уже привязан к другому профилю',dc_unverified:'У этого Discord-аккаунта не подтверждена почта',
  dc_young:'Этот Discord-аккаунт слишком новый',dc_cancel:'Подключение отменено',dc_fail:'Не получилось подключить Discord. Попробуй ещё раз'});
Object.assign(L.en,{dc_connect:'Connect Discord',dc_disc:'Disconnect',dc_in:'you are on our server',dc_out:'could not add you to the server',dc_srv:'Our server',
  dc_h3:'Press the button, sign in to Discord and allow access. We verify the account, add you to our server and enable the Discord widget. No need to type an ID.',
  dc_h2:'Avatar and status come from Discord. For live status to show, also join the discord.gg/lanyard server.',
  dc_ok:'Discord connected and you were added to the server',dc_okp:'Discord connected, but we could not add you to the server. Use the “Our server” link',
  dc_taken:'This Discord account is already linked to another profile',dc_unverified:'This Discord account has no verified email',
  dc_young:'This Discord account is too new',dc_cancel:'Connection cancelled',dc_fail:'Could not connect Discord. Try again'});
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

const FONTS={Syne:"'Syne',sans-serif",Manrope:"'Manrope',sans-serif",Mono:"'JetBrains Mono',monospace",Inter:"'Inter',sans-serif",Montserrat:"'Montserrat',sans-serif",Raleway:"'Raleway',sans-serif",Nunito:"'Nunito',sans-serif",Rubik:"'Rubik',sans-serif",'Open Sans':"'Open Sans',sans-serif",Ubuntu:"'Ubuntu',sans-serif",Oswald:"'Oswald',sans-serif",'Exo 2':"'Exo 2',sans-serif",Jura:"'Jura',sans-serif",Comfortaa:"'Comfortaa',sans-serif",Unbounded:"'Unbounded',sans-serif",'Russo One':"'Russo One',sans-serif",'Dela Gothic One':"'Dela Gothic One',sans-serif",'Playfair Display':"'Playfair Display',serif",Lora:"'Lora',serif",Merriweather:"'Merriweather',serif",'Roboto Mono':"'Roboto Mono',monospace",'IBM Plex Mono':"'IBM Plex Mono',monospace",VT323:"'VT323',monospace",'Press Start 2P':"'Press Start 2P',monospace",Pacifico:"'Pacifico',cursive",Lobster:"'Lobster',cursive",Caveat:"'Caveat',cursive",'Marck Script':"'Marck Script',cursive",'Bad Script':"'Bad Script',cursive",'Permanent Marker':"'Permanent Marker',cursive"};
/* шрифт Shuffle: имя (.shf) меняет все шрифты каждый кадр. Быстрее экран показать не может. */
const SHUFFLE=Object.values(FONTS);FONTS.Shuffle=FONTS.Syne;
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const x=document.createElement('canvas').getContext('2d'),loaded=new Set();let i=0;
  const tick=()=>{
    requestAnimationFrame(tick);
    const els=document.querySelectorAll('.shf');if(!els.length)return;
    i=(i+1)%SHUFFLE.length;const f=SHUFFLE[i];
    els.forEach(el=>{
      const text=el.textContent;
      if(!loaded.has(text)){loaded.add(text);SHUFFLE.forEach(n=>document.fonts.load('700 40px '+n,text).catch(()=>{}))}
      el.style.fontFamily=f;
      if(el.tagName!=='H1')return;
      // подгоняем размер, чтобы широкие шрифты не вылезали и страница не прыгала
      const base=Math.min(96,Math.max(35,innerWidth*.1));x.font='800 '+base+'px '+f;
      const w=x.measureText(text).width,max=el.parentElement.clientWidth*.92;
      el.style.fontSize=(w>max?base*max/w:base)+'px';
    });
  };
  requestAnimationFrame(tick);
})();
/* кнопка «включить всё» и подсветка под курсором */
addEventListener('click',e=>{
  if(!e.target.closest('#wowall'))return;
  ['lux','aura','trail','tilt','glowN','glowS','glowB'].forEach(k=>{const c=document.getElementById('s_'+k);if(c&&!c.checked)c.click()});
});
addEventListener('pointermove',e=>{
  const el=e.target.closest?.('.prof.lux :is(.panel,.link)');if(!el)return;
  const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px');
},{passive:true});
/* искры за курсором */
let sparkAt=0;
addEventListener('pointermove',e=>{
  if(!document.querySelector('.prof.trail')||Date.now()-sparkAt<30||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  sparkAt=Date.now();const i=document.createElement('i');i.className='spark';i.textContent='·';
  i.style.left=e.clientX+'px';i.style.top=e.clientY+'px';
  document.body.append(i);setTimeout(()=>i.remove(),700);
},{passive:true});
// вставь сюда Site Key из Cloudflare Turnstile (после этого включи капчу в Supabase)
const TURNSTILE_SITEKEY='0x4AAAAAAG5OajNrcTepC-d1';
const RESERVED=['dashboard','login','admin','api','index','assets','preview','leaderboard'];
const WIDTH={narrow:'520px',normal:'760px',wide:'1040px'};
const SHAPE={circle:'50%',round:'24%',square:'8px'};
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
const mediaUrl=u=>typeof u==='string'&&u.startsWith('https://ayhmsmkotmjkdishixrb.supabase.co/storage/v1/object/public/media/')?u:'';
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#ffffff';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const host=u=>{try{return new URL(u).hostname}catch(e){return ''}};
const NAMEFX=['none','glitch','neon','shimmer','rainbow','pulse','flicker'];
const BGFX=['none','rain','snow','stars','particles'];
const DEF={glitch:1,grain:1,particles:0,cursor:0,tilt:0,blur:14,dim:55,shape:'circle',lstyle:'glass',width:'wide',type:'',track:'',vis:1,discord:'',clock:0,tz:'UTC',gh:'',rb:'',oct:'',
  tx:'#ffffff',bgc:'#000000',ic:'#ffffff',fxc:'#ffffff',grad:0,g1:'#797979',g2:'#131313',mono:0,anim:0,swap:0,volc:1,dca:0,dcd:0,opac:60,glowN:1,glowS:0,glowB:0,loc:'',pron:'',occ:'',curl:'',bhide:[],aura:0,trail:0,lux:0,dcc:0,ico:0,stickers:'',layout:'classic',say:'',avfx:'ring',games:'',itu:'',gb:1,dsv:'',lrc:''};
const AVFX=[['ring','Кольцо','Ring'],['rainbow','Радуга','Rainbow'],['pulse','Пульс','Pulse'],['orbit','Орбита','Orbit'],['none','Без эффекта','None']];
const ituUrl=u=>typeof u==='string'&&/^https:\/\/[a-z0-9-]+\.itunes\.apple\.com\/[^\s"'<>]+$/i.test(u)?u:'';
const STYLE_KEYS=['tx','bgc','ic','fxc','grad','g1','g2','mono','anim','swap','volc','dca','dcd','opac','blur','dim','shape','lstyle','width','namefx','bgfx','glowN','glowS','glowB','grain','cursor','tilt','aura','trail','lux','dcc','ico','stickers','layout','say','avfx'];
const sane=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const colr=(c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c.toLowerCase():d;
const cleanFx=raw=>{const r=sane(raw),f={...DEF,...r};
  f.blur=Math.min(30,Math.max(0,+f.blur||0));f.dim=Math.min(90,Math.max(0,+f.dim||0));
  f.opac=isNaN(+f.opac)?DEF.opac:Math.min(100,Math.max(0,+f.opac));
  for(const k of ['type','track','discord','tz','gh','rb','oct','shape','lstyle','width','loc','pron','occ','curl','stickers','layout','say','games','itu','dsv','lrc'])if(typeof f[k]!=='string')f[k]=DEF[k]??'';
  for(const k of ['tx','bgc','ic','fxc','g1','g2'])f[k]=colr(f[k],DEF[k]);
  for(const k of ['grad','mono','anim','swap','volc','dca','dcd','glowN','glowS','glowB','grain','cursor','tilt','aura','trail','lux','dcc','ico','vis','clock','gb'])f[k]=!!f[k];
  f.avfx=AVFX.some(a=>a[0]===f.avfx)?f.avfx:'ring';f.games=f.games.slice(0,600);f.itu=ituUrl(f.itu);
  f.namefx=NAMEFX.includes(r.namefx)?r.namefx:((r.glitch===undefined||r.glitch)?'glitch':'none');
  f.bgfx=BGFX.includes(r.bgfx)?r.bgfx:(r.particles?'particles':'none');
  f.bhide=Array.isArray(r.bhide)?[...new Set(r.bhide.filter(k=>typeof k==='string'&&BADGE_META[k]))].slice(0,20):[];
  f.lrc=f.lrc.slice(0,8000);f.type=f.type.slice(0,200);f.track=f.track.slice(0,60);f.loc=f.loc.slice(0,40);f.pron=f.pron.slice(0,30);f.occ=f.occ.slice(0,40);return f};

const PRE={discord:['Discord','https://discord.com/users/{}','ID'],telegram:['Telegram','https://t.me/{}','username'],github:['GitHub','https://github.com/{}','username'],roblox:['Roblox','https://www.roblox.com/users/{}/profile','ID'],youtube:['YouTube','https://youtube.com/@{}','channel'],tiktok:['TikTok','https://tiktok.com/@{}','username'],instagram:['Instagram','https://instagram.com/{}','username'],x:['X','https://x.com/{}','username'],twitch:['Twitch','https://twitch.tv/{}','username'],steam:['Steam','https://steamcommunity.com/id/{}','id'],spotify:['Spotify','https://open.spotify.com/user/{}','user id'],vk:['VK','https://vk.com/{}','id']};
Object.assign(L.ru,{b_new:'Новый пользователь',b_staff:'Команда',b_partner:'Партнёр',b_donor:'Донатер',b_helper:'Помощник',b_creator:'Создатель',b_vip:'VIP',b_winner:'Победитель',b_gifter:'Даритель'});
Object.assign(L.en,{b_new:'New User',b_staff:'Staff',b_partner:'Partner',b_donor:'Donor',b_helper:'Helper',b_creator:'Creator',b_vip:'VIP',b_winner:'Winner',b_gifter:'Gifter'});
Object.assign(L.ru,{uid:'UID',uid_h:'Номер аккаунта по порядку регистрации',dc_user:'Username',dc_disp:'Отображаемое имя',dc_created:'Аккаунт создан',dc_plat:'Сидит с',dc_desk:'Компьютер',dc_mob:'Телефон',dc_web:'Браузер',dc_cs:'Свой статус',dc_act:'Занят',dc_spo:'Слушает'});
Object.assign(L.en,{uid:'UID',uid_h:'Account number in order of sign-up',dc_user:'Username',dc_disp:'Display name',dc_created:'Account created',dc_plat:'Active on',dc_desk:'Desktop',dc_mob:'Mobile',dc_web:'Web',dc_cs:'Custom status',dc_act:'Activity',dc_spo:'Listening to'});
Object.assign(L.ru,{n_sec:'Безопасность',sec_email:'Почта',sec_verified:'подтверждена',sec_unverified:'не подтверждена',sec_resend:'Отправить письмо ещё раз',sec_sent:'Письмо отправлено',sec_2fa:'Двухфакторная защита (2FA)',sec_2fa_h:'Кроме пароля, при входе нужен код из приложения-аутентификатора (Google Authenticator, Authy, 1Password и т.д.). Если кто-то узнает твой пароль, без кода он не сможет ни войти, ни что-либо изменить в профиле.',sec_on:'2FA включена',sec_off:'2FA выключена',sec_enable:'Включить 2FA',sec_disable:'Выключить 2FA',sec_scan:'Отсканируй QR-код в приложении-аутентификаторе или введи ключ вручную.',sec_key:'Ключ',sec_code:'Код из приложения (6 цифр)',sec_confirm:'Подтвердить',sec_cancel:'Отмена',sec_warn:'Сохрани ключ в надёжном месте. Если потеряешь телефон и ключ, зайти в аккаунт будет нельзя: обратись к владельцу сайта.',sec_done:'2FA включена',sec_bad:'Неверный код',sec_off_q:'Выключить 2FA?',sec_offd:'2FA выключена',mfa_title:'Код подтверждения',mfa_h:'Введи 6-значный код из приложения-аутентификатора',mfa_ok:'Войти'});
Object.assign(L.en,{n_sec:'Security',sec_email:'Email',sec_verified:'verified',sec_unverified:'not verified',sec_resend:'Resend the email',sec_sent:'Email sent',sec_2fa:'Two-factor authentication (2FA)',sec_2fa_h:'Besides your password, sign-in needs a code from an authenticator app (Google Authenticator, Authy, 1Password, etc.). If someone learns your password, they still cannot sign in or change anything in your profile without the code.',sec_on:'2FA is on',sec_off:'2FA is off',sec_enable:'Turn on 2FA',sec_disable:'Turn off 2FA',sec_scan:'Scan the QR code in your authenticator app or enter the key manually.',sec_key:'Key',sec_code:'Code from the app (6 digits)',sec_confirm:'Confirm',sec_cancel:'Cancel',sec_warn:'Keep the key somewhere safe. If you lose your phone and the key, you cannot sign in: contact the site owner.',sec_done:'2FA is on',sec_bad:'Wrong code',sec_off_q:'Turn off 2FA?',sec_offd:'2FA is off',mfa_title:'Verification code',mfa_h:'Enter the 6-digit code from your authenticator app',mfa_ok:'Sign in'});
Object.assign(L.ru,{em_t:'Код на почту при входе',em_h:'После пароля сайт пришлёт код на почту, и без него нельзя изменить профиль. Учти: тот, у кого есть доступ к твоей почте, сможет войти по коду.',em_on:'Включено',em_off:'Выключено',em_enable:'Включить',em_disable:'Выключить',em_sent:'Код отправлен на',em_code:'Код из письма',em_resend:'Отправить ещё раз',em_bad:'Неверный или просроченный код',em_done:'Вход по коду из почты включён',em_offd:'Выключено',em_totp:'Аккаунт уже защищён приложением-аутентификатором, код на почту не нужен.'});
Object.assign(L.en,{em_t:'Email code at sign-in',em_h:'After your password the site emails you a code, and nothing can be changed without it. Note: anyone with access to your mailbox can sign in with a code.',em_on:'On',em_off:'Off',em_enable:'Turn on',em_disable:'Turn off',em_sent:'Code sent to',em_code:'Code from the email',em_resend:'Send again',em_bad:'Wrong or expired code',em_done:'Email code is on',em_offd:'Turned off',em_totp:'Your account is already protected by an authenticator app, no email code needed.'});
const BADGE_META={
  owner:{c:'#f5b942',i:'<path d="M3.5 8.5l4.2 3.6L12 5.5l4.3 6.6 4.2-3.6-1.7 9.5H5.2z"/>'},
  verified:{c:'#5aa9ff',i:'<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.4l2.6 2.6 5-5.4"/>'},
  dev:{c:'#a78bfa',i:'<path d="M8 8l-4.5 4L8 16M16 8l4.5 4L16 16M13.6 5.5l-3.2 13"/>'},
  early:{c:'#5fe08d',i:'<path d="M12 20.5v-8"/><path d="M12 12.5c0-4 3-6.2 7.5-6.2 0 4-3 6.2-7.5 6.2z"/><path d="M12 15c0-3.2-2.2-5-6-5 0 3 2.2 5 6 5z"/>'},
  premium:{c:'#4dd7f5',i:'<path d="M6.5 4h11l3.3 5L12 20.2 3.2 9z"/><path d="M3.2 9h17.6M9.2 4L7.6 9 12 20.2M14.8 4L16.4 9 12 20.2"/>'},
  bug:{c:'#ff6b8a',i:'<ellipse cx="12" cy="14" rx="4.5" ry="6"/><path d="M9.6 8.6C9.6 5.8 14.4 5.8 14.4 8.6M12 8.3V20M3.5 11.5h4.2M16.3 11.5h4.2M4.5 19l3.4-2.2M19.5 19l-3.4-2.2M5 5.5L8.4 8M19 5.5L15.6 8"/>'},
  og:{c:'#ff8a3d',i:'<path d="M12 3.2c.9 3.8 5.2 5.3 5.2 9.9a5.2 5.2 0 01-10.4 0c0-2 .9-3.3 2.1-4.3.2 1.5 1 2.3 2 2.5-.4-3-.4-5.6 1.1-8.1z"/>'},
  mod:{c:'#3ddc97',i:'<path d="M12 3l7.8 2.9v5.9c0 4.8-3.3 8-7.8 9.2-4.5-1.2-7.8-4.4-7.8-9.2V5.9z"/><path d="M8.6 12l2.5 2.5 4.4-4.6"/>'},
  new:{c:'#7ee787',i:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16v4.5M16.25 18.25h4.5"/>'},
  staff:{c:'#ff9f43',i:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'},
  partner:{c:'#38bdf8',i:'<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>'},
  donor:{c:'#f472b6',i:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.2 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>'},
  helper:{c:'#2dd4bf',i:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M6.3 6.3l3.4 3.4M14.3 14.3l3.4 3.4M17.7 6.3l-3.4 3.4M9.7 14.3l-3.4 3.4"/>'},
  creator:{c:'#e879f9',i:'<path d="M4 20l4-1L19.5 7.5a2.1 2.1 0 00-3-3L5 16z"/><path d="M14.5 6.5l3 3"/>'},
  vip:{c:'#fde047',i:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>'},
  winner:{c:'#fbbf24',i:'<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8.5 20h7"/>'},
  gifter:{c:'#fb923c',i:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M12 9v11M3.5 9h17M12 9c-2.5 0-4.5-1-4.5-2.8S10 3.8 12 9zM12 9c2.5 0 4.5-1 4.5-2.8S14 3.8 12 9z"/>'}
};
Object.assign(L.ru,{n_shop:'Магазин'});Object.assign(L.en,{n_shop:'Shop'});
Object.assign(BADGE_META,{
  v100:{c:'#93c5fd',i:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'},
  v1000:{c:'#c4b5fd',i:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'},
  fans:{c:'#86efac',i:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M16 5a3.5 3.5 0 010 6.5M18 14.5c2 .8 3 2.700 3 5.500"/>'},
  loved:{c:'#fda4af',i:'<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0112 7.200 4.300 4.300 0 0119.500 10c0 5.400-7.500 10-7.500 10z"/><path d="M9 12h6"/>'},
  streak:{c:'#fdba74',i:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>'}
});
Object.assign(L.ru,{b_v100:'100 просмотров',b_v1000:'1000 просмотров',b_fans:'10 подписчиков',b_loved:'25 лайков',b_streak:'7 дней подряд',n_subs:'Подписки',n_tasks:'Задания'});
Object.assign(L.en,{b_v100:'100 views',b_v1000:'1000 views',b_fans:'10 followers',b_loved:'25 likes',b_streak:'7-day streak',n_subs:'Following',n_tasks:'Tasks'});
const badgeSvg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${BADGE_META[k].i}</svg>`;
// значок: серый кружок с цветной иконкой; название показывается сверху при наведении (data-tip)
const badgeHtml=k=>{const nm=t('b_'+k);return `<span class="bdg" tabindex="0" role="img" aria-label="${esc(nm)}" data-tip="${esc(nm)}" style="--bc:${BADGE_META[k].c}">${badgeSvg(k)}</span>`};
const path=decodeURIComponent(location.pathname).replace(/^\/|\/$/g,'').toLowerCase();

/* ---------- главная ---------- */
async function home(){
  const {data:{session}}=await sb.auth.getSession();
  // /?home: посмотреть главную, не выходя из аккаунта
  const look=new URLSearchParams(location.search).has('home');
  if(session&&!look&&(location.hash||location.search))return location.replace('/dashboard'+location.search+location.hash);
  app.innerHTML=`<div class="center"><h1 class="logo">niceui</h1><p class="mute">${t('tag')}</p>
  <form id="f" class="card">
    <input id="u" placeholder="${t('nick')}" autocomplete="username" maxlength="20">
    <input id="e" type="email" placeholder="${t('email')}" autocomplete="email" required>
    <input id="p" type="password" placeholder="${t('pass')}" minlength="8" autocomplete="current-password" required>
    <div id="cf"></div>
    <div class="row"><button type="submit">${t('create')}</button><button type="button" id="log" class="ghost">${t('login')}</button></div>
    <button type="button" id="forgot">${lang==='ru'?'Забыли пароль?':'Forgot password?'}</button>
    <p id="msg" role="status"></p></form></div>`;
  $('.center',app).classList.add('auth');landing();authUI();showcase().catch(console.error);
  const msg=x=>$('#msg').textContent=x;
  let tok='',wid=null;
  const resetCap=()=>{tok='';if(window.turnstile&&wid!==null)turnstile.reset(wid)};
  if(TURNSTILE_SITEKEY){
    const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.async=true;
    sc.onload=()=>{wid=turnstile.render('#cf',{sitekey:TURNSTILE_SITEKEY,theme:'dark',size:'flexible',callback:x=>{tok=x},'expired-callback':()=>{tok=''}})};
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
    const {data,error}=await sb.auth.signUp({email:$('#e').value.trim(),password:$('#p').value,options:{data:{ticket:tk.ticket},emailRedirectTo:location.origin+'/dashboard'}});
    if(error)return msg(/rate_limit/.test(error.message)?t('rate'):/signup_closed/.test(error.message)?t('e_closed'):error.message);
    // почта уже занята: Supabase не даёт ошибку и письмо не шлёт, а возвращает пользователя без identities
    if(data.user&&data.user.identities&&!data.user.identities.length)return msg(lang==='ru'?'Эта почта уже зарегистрирована. Нажми «Вход».':'This email is already registered. Use Log in.');
    if(data.session)location.href='/dashboard';else askCode($('#e').value.trim());
  };
  $('#forgot').onclick=async()=>{
    const email=$('#e').value.trim();
    if(!email||!$('#e').checkValidity())return msg(t('e_bad'));
    const b=$('#forgot');b.disabled=true;
    const {error}=await sb.auth.resetPasswordForEmail(email,{captchaToken:tok||undefined});
    b.disabled=false;resetCap();
    if(error)return msg(error.message);
    msg('');askReset(email);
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

/* ---------- редактор v10: меню слева, живое превью справа, карточки эффектов ---------- */
/* ---------- безопасность: подтверждение почты и 2FA (TOTP) ---------- */
// Если у аккаунта включена 2FA, а сессия получена только по паролю, просим код. Возвращает true, когда можно продолжать.
// код на почту. Способ входа записан в самой сессии, и база его проверяет (email_code.sql)
const BY_MAIL=['otp','magiclink','email/signup','recovery'];
const sendCode=email=>sb.auth.signInWithOtp({email,options:{shouldCreateUser:false}});
const checkCode=(email,code)=>sb.auth.verifyOtp({email,token:code.replace(/\D/g,''),type:'email'});
async function emailGate(a){
  if((a.currentAuthenticationMethods||[]).some(m=>BY_MAIL.includes(m.method||m)))return true;
  const {data:{session}}=await sb.auth.getSession();
  const {data:row}=await sb.from('email_2fa').select('user_id').eq('user_id',session.user.id).maybeSingle();
  if(!row)return true;
  const email=session.user.email;
  return new Promise(res=>{
    app.innerHTML=`<div class="center auth"><h1 class="logo">niceui</h1><form id="mf" class="card"><h3>${t('mfa_title')}</h3><p class="mute">${t('em_sent')} ${esc(email)}</p>
      <input id="mc" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="${t('em_code')}" required>
      <div class="row"><button type="submit">${t('mfa_ok')}</button><button type="button" class="ghost" id="mx">${t('out')}</button></div>
      <button type="button" class="ghost sm" id="mr">${t('em_resend')}</button><p id="msg" role="status"></p></form></div>`;
    const say=x=>$('#msg').textContent=x,send=async()=>{const {error}=await sendCode(email);say(error?error.message:'')};
    send();
    $('#mr').onclick=send;
    $('#mx').onclick=async()=>{await sb.auth.signOut();location.replace('/')};
    $('#mf').onsubmit=async e=>{e.preventDefault();const {error}=await checkCode(email,$('#mc').value);if(error)return say(t('em_bad'));res(true)};
  });
}

async function mfaGate(){
  const {data:a}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
  if(a&&a.nextLevel!=='aal2')return emailGate(a); // приложения-аутентификатора нет: проверяем, включён ли код на почту
  if(!a||a.currentLevel==='aal2')return true;
  const {data:fs}=await sb.auth.mfa.listFactors();
  const f=((fs&&fs.totp)||[])[0];if(!f)return true;
  return new Promise(res=>{
    app.innerHTML=`<div class="center auth"><h1 class="logo">niceui</h1><form id="mf" class="card"><h3>${t('mfa_title')}</h3><p class="mute">${t('mfa_h')}</p>
      <input id="mc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" required>
      <div class="row"><button type="submit">${t('mfa_ok')}</button><button type="button" class="ghost" id="mx">${t('out')}</button></div><p id="msg" role="status"></p></form></div>`;
    $('#mc').focus();
    $('#mx').onclick=async()=>{await sb.auth.signOut();location.replace('/')};
    $('#mf').onsubmit=async e=>{
      e.preventDefault();const say=x=>$('#msg').textContent=x;
      const ch=await sb.auth.mfa.challenge({factorId:f.id});if(ch.error)return say(ch.error.message);
      const v=await sb.auth.mfa.verify({factorId:f.id,challengeId:ch.data.id,code:$('#mc').value.replace(/\D/g,'')});
      if(v.error)return say(t('sec_bad'));
      res(true);
    };
  });
}

async function securityPane(host,user,msg){
  const draw=async()=>{
    const {data:fs}=await sb.auth.mfa.listFactors();
    const on=((fs&&fs.totp)||[])[0],ok=!!user.email_confirmed_at;
    host.innerHTML=`<div class="cd"><h3>${t('sec_email')}</h3>
      <p class="sc-row"><b>${esc(user.email||'')}</b><span class="sc-chip ${ok?'ok':'bad'}">${ok?t('sec_verified'):t('sec_unverified')}</span></p>
      ${ok?'':`<button type="button" class="ghost sm" id="scrs">${t('sec_resend')}</button>`}</div>
     <div class="cd"><h3>${t('sec_2fa')}</h3><p class="mute sm">${t('sec_2fa_h')}</p>
      <p class="sc-row"><span class="sc-chip ${on?'ok':'bad'}">${on?t('sec_on'):t('sec_off')}</span></p>
      <div id="scen"></div>
      ${on?`<button type="button" class="ghost" id="scdis">${t('sec_disable')}</button>`:`<button type="button" id="scena">${t('sec_enable')}</button>`}</div>`;
    const {data:em,error:emErr}=await sb.from('email_2fa').select('user_id').eq('user_id',user.id).maybeSingle();
    if(!emErr){
      host.insertAdjacentHTML('beforeend',`<div class="cd"><h3>${t('em_t')}</h3><p class="mute sm">${on&&!em?t('em_totp'):t('em_h')}</p>
        ${on&&!em?'':`<p class="sc-row"><span class="sc-chip ${em?'ok':'bad'}">${em?t('em_on'):t('em_off')}</span></p><div id="scm"></div>
        <button type="button" class="${em?'ghost':''}" id="scmb">${em?t('em_disable'):t('em_enable')}</button>`}</div>`);
      const mb=$('#scmb',host);
      if(mb)mb.onclick=async()=>{
        if(em){const {error}=await sb.from('email_2fa').delete().eq('user_id',user.id);if(error)return msg(t('err')+error.message);msg(t('em_offd'));return draw()}
        // сначала проверяем, что письмо доходит, и только потом включаем: так нельзя запереть самого себя
        const {error}=await sendCode(user.email);if(error)return msg(t('err')+error.message);
        mb.style.display='none';
        $('#scm',host).innerHTML=`<p class="mute sm">${t('em_sent')} ${esc(user.email)}</p><input id="scmc" inputmode="numeric" maxlength="10" placeholder="${t('em_code')}" autocomplete="one-time-code"><button type="button" id="scmok">${t('sec_confirm')}</button>`;
        $('#scmok',host).onclick=async()=>{
          const v=await checkCode(user.email,$('#scmc',host).value);if(v.error)return msg(t('em_bad'));
          const {error}=await sb.from('email_2fa').insert({user_id:user.id});if(error)return msg(t('err')+error.message);
          msg(t('em_done'));draw();
        };
      };
    }
    const rs=$('#scrs',host);
    if(rs)rs.onclick=async()=>{const {error}=await sb.auth.resend({type:'signup',email:user.email,options:{emailRedirectTo:location.origin+'/dashboard'}});msg(error?t('err')+error.message:t('sec_sent'))};
    const dis=$('#scdis',host);
    if(dis)dis.onclick=async()=>{
      if(!confirm(t('sec_off_q')))return;
      const {error}=await sb.auth.mfa.unenroll({factorId:on.id});
      if(error)return msg(t('err')+error.message);
      msg(t('sec_offd'));draw();
    };
    const ena=$('#scena',host);
    if(ena)ena.onclick=async()=>{
      ena.disabled=true;
      // убираем брошенные попытки включения
      const {data:all}=await sb.auth.mfa.listFactors();
      for(const f of ((all&&all.all)||[]).filter(f=>f.status==='unverified'))await sb.auth.mfa.unenroll({factorId:f.id});
      const {data,error}=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'niceui '+new Date().toISOString().slice(0,10)});
      if(error){ena.disabled=false;return msg(t('err')+error.message)}
      ena.style.display='none';
      $('#scen',host).innerHTML=`<p class="mute sm">${t('sec_scan')}</p><img class="sc-qr" alt="QR" src="${esc(data.totp.qr_code)}">
        <p class="sm">${t('sec_key')}: <code class="sc-key">${esc(data.totp.secret)}</code></p><p class="mute sm">${t('sec_warn')}</p>
        <input id="scc" inputmode="numeric" maxlength="6" placeholder="${t('sec_code')}" autocomplete="one-time-code">
        <div class="row"><button type="button" id="scok">${t('sec_confirm')}</button><button type="button" class="ghost" id="scno">${t('sec_cancel')}</button></div>`;
      $('#scno',host).onclick=async()=>{await sb.auth.mfa.unenroll({factorId:data.id});draw()};
      $('#scok',host).onclick=async()=>{
        const ch=await sb.auth.mfa.challenge({factorId:data.id});if(ch.error)return msg(t('err')+ch.error.message);
        const v=await sb.auth.mfa.verify({factorId:data.id,challengeId:ch.data.id,code:$('#scc',host).value.replace(/\D/g,'')});
        if(v.error)return msg(t('sec_bad'));
        msg(t('sec_done'));draw();
      };
    };
  };
  await draw();
}

async function dash(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return location.replace('/');
  if(!await mfaGate())return;
  const uid=session.user.id;
  const rewards=(await sb.rpc('claim_rewards')).data; // до загрузки профиля, чтобы новые значки сразу были видны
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
  const {data:dl}=await sb.from('discord_links').select('discord_id,username,joined').eq('user_id',uid).maybeSingle();
  let dcLink=dl&&/^\d{15,21}$/.test(dl.discord_id||'')?dl:null;
  const url=location.origin+'/'+p.username;
  const owned=(Array.isArray(p.badges)?p.badges:[]).filter(k=>BADGE_META[k]);
  const hid=new Set(F.bhide);
  const nm0=(p.display_name||p.username||'').slice(0,16);
  let views=Number(p.views)||0,dirty=false,boot=true;

  /* ----- маленькие конструкторы разметки ----- */
  const fld=(id,lb,v,h='',ph='')=>`<label class="fd">${lb}${h?`<small>${h}</small>`:''}<input id="${id}" value="${esc(v)}" placeholder="${esc(ph)}"></label>`;
  const sw=(id,lb,v)=>`<label class="row2"><span>${lb}</span><input type="checkbox" class="sw" id="${id}" ${v?'checked':''}></label>`;
  const rg=(id,lb,v,mx)=>`<label class="rg"><span>${lb}<b>${v}</b></span><input type="range" id="${id}" min="0" max="${mx}" value="${v}"></label>`;
  const col=(id,lb,v)=>`<label class="fd colr">${lb}<input id="${id}" type="color" value="${colr(v,'#ffffff')}"></label>`;
  const sel=(id,lb,arr,v)=>`<label class="fd">${lb}<select id="${id}">${arr.map(([k,n])=>`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`;
  // группа карточек с превью вместо select/чекбоксов: значение хранится в скрытом input
  const og=(id,items,cur,card)=>`<input type="hidden" id="${id}" value="${esc(cur)}"><div class="opts" data-og="${id}">${items.map(([k,n])=>`<button type="button" class="opt" data-v="${esc(k)}" aria-pressed="false">${card(k)}<span>${esc(n)}</span></button>`).join('')}</div>`;
  const ICONS={av:'👤',bg:'🖼️',mu:'🎵',cur:'🖱️'};
  const up=(id,lb,v,h,acc)=>`<div class="cd"><div class="up2"><div class="thumb" id="${id}t">${ICONS[id]}</div><div class="upi"><b>${lb}</b><small>${h}</small><div class="up"><button type="button" class="sm" data-up="${id}" data-acc="${acc}">${t('upl')}</button><button type="button" class="ghost sm" data-rm="${id}" style="display:none">${t('del')}</button></div></div></div><input type="hidden" id="${id}" value="${esc(v)}"></div>`;
  const TZ=['UTC',...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['Europe/Moscow'])];
  const noneCard='<div class="pv"><i class="none">—</i></div>';
  const NAV=[['prof','👤','t_prof'],['media','🖼️','n_media'],['look','🎨','t_look'],['fx','✨','t_fx'],['badges','🏅','n_badges'],['wid','🧩','t_wid'],['links','🔗','t_links'],['shop','🛍️','n_shop'],['tpl','📋','t_tpl'],['nicks','🪪','t_nicks'],['sec','🔒','n_sec']];
NAV.splice(1,0,['an','📈','n_an'],['stats','🔳','n_stats']);L.ru.n_an='Аналитика';L.en.n_an='Analytics';L.ru.n_stats='Ссылка';L.en.n_stats='Link';
NAV.splice(3,0,['subs','🔔','n_subs'],['tasks','🏅','n_tasks']);

  app.innerHTML=`<div class="ds">
   <aside class="ds-side"><div class="ds-logo">niceui</div>
    <nav>${NAV.map(([k,ic,n],i)=>`<button type="button" data-nav="${k}" class="${i?'':'on'}"><i>${ic}</i><span>${t(n)}</span></button>`).join('')}</nav>
    <div class="ds-foot"><a class="btn ghost sm" href="/${esc(p.username)}" target="_blank" rel="noopener">${t('open')} ↗</a>
     <select id="dl" class="sm" aria-label="Language">${Object.keys(L).map(k=>`<option value="${k}" ${k===lang?'selected':''}>${({ru:'Русский',en:'English'})[k]||k}</option>`).join('')}</select>
     <button type="button" class="ghost sm" id="out">${t('out')}</button></div></aside>

   <main class="ds-main">
    <div class="ds-head"><div><h1 id="dtitle"></h1><button type="button" class="chip" id="cp" title="${t('copied')}">${esc(url)}</button></div>
     <div class="stats2"><div><b id="st_v">${views.toLocaleString(lang)}</b><small>${t('st_views')}</small></div><div><b id="st_l">0</b><small>${t('st_links')}</small></div><div><b>${owned.length}</b><small>${t('st_badges')}</small></div></div></div>

    <section class="pane on" data-pane="prof">
     <div class="cd"><h3>${t('general')}</h3>${fld('dn',t('name'),p.display_name)}
      <label class="fd">${t('bio')}<textarea id="bio" rows="3" maxlength="300">${esc(p.bio)}</textarea></label>
      <div class="row">${fld('loc',t('loc'),F.loc)}${fld('pron',t('pron'),F.pron,'','he/him, she/her')}</div>${fld('occ',t('occ'),F.occ)}</div>
     <div class="cd"><h3>${t('type')}</h3><label class="fd"><small>${t('type_h')}</small><textarea id="ty" rows="3" maxlength="200">${esc(F.type)}</textarea></label>${fld('tr',t('track'),F.track)}</div>
    </section>

    <section class="pane" data-pane="media">
     ${up('av',t('avatar'),p.avatar_url,t('av_h'),'image/png,image/jpeg,image/gif,image/webp')}
     ${up('bg',t('bg'),p.bg_url,t('bg_h'),'image/png,image/jpeg,image/gif,image/webp,video/mp4,video/webm')}
     <input type="hidden" id="itu" value="${esc(F.itu)}"><div class="cd" data-nd><h3>${lang==='ru'?'Найти песню (отрывок 30 сек)':'Find a song (30s preview)'}</h3><div class="mylink"><input id="mq" maxlength="80" placeholder="${lang==='ru'?'Исполнитель или название':'Artist or title'}"><button type="button" class="sm" id="mgo">${lang==='ru'?'Искать':'Search'}</button></div><div id="mres" class="mres"></div><button type="button" class="ghost sm" id="moff">${lang==='ru'?'Убрать выбранную песню':'Remove selected song'}</button></div>
     ${up('mu',t('music'),p.music_url,t('music_h'),'audio/mpeg,audio/ogg,audio/wav,audio/mp4,audio/aac,audio/x-m4a,.m4a')}
     <div class="cd" id="lrcbox"><h3>${lang==='ru'?'Текст песни (караоке)':'Lyrics (karaoke)'}</h3><div data-nd><div class="mylink"><input id="lrcq" maxlength="100" placeholder="${lang==='ru'?'Исполнитель и название':'Artist and title'}"><button type="button" class="sm" id="lrcgo">${lang==='ru'?'Найти текст':'Find'}</button></div><div id="lrcres" class="mres"></div><button type="button" class="ghost sm" id="lrcai">${lang==='ru'?'Распознать нейросетью из моего файла':'Recognize from my file'}</button><p><small id="lrcst"></small></p></div><label class="fd"><small>${lang==='ru'?'Можно править или вставить свой. Формат строки: [00:12.50] слова':'Editable. Line format: [00:12.50] words'}</small><textarea id="lrc" rows="8" maxlength="8000">${esc(F.lrc)}</textarea></label></div>
     ${up('cur',t('cur_img'),F.curl,t('cur_h'),'image/png,image/webp,image/gif')}
    </section>

    <section class="pane" data-pane="look">
     <div class="cd"><h3>${lang==='ru'?'Макет':'Layout'}</h3><input type="hidden" id="s_layout" value="${esc(F.layout)}"><div class="lys">${LAYOUTS.map(([k,ru,en])=>`<button type="button" class="ly ly-${k} ${F.layout===k?'on':''}" data-ly="${k}"><i><b></b><b></b><b></b><b></b></i><span>${lang==='ru'?ru:en}</span></button>`).join('')}</div></div>
     <div class="cd"><h3>${t('colors')}</h3>
      <div class="row">${col('ac',t('accent'),p.accent)}${col('s_tx',t('c_tx'),F.tx)}</div>
      <div class="row">${col('s_bgc',t('c_bg'),F.bgc)}${col('s_ic',t('c_ic'),F.ic)}</div>
      ${sw('s_grad',t('c_grad'),F.grad)}
      <div class="row">${col('s_g1',t('c_g1'),F.g1)}${col('s_g2',t('c_g2'),F.g2)}</div></div>
     <div class="cd"><h3>${t('general')}</h3>${rg('s_opac',t('opac'),F.opac,100)}${rg('s_blur',t('blur'),F.blur,30)}${rg('s_dim',t('dim'),F.dim,90)}</div>
     <div class="cd"><h3>${t('font')}</h3>${og('ft',Object.keys(FONTS).map(k=>[k,k]),FONTS[p.font]?p.font:'Syne',k=>`<div class="pv"><span class="nm ${k==='Shuffle'?'shf':''}" style="font-family:${FONTS[k]}">Aa ${esc(nm0)}</span></div>`)}</div>
     <div class="cd"><h3>${t('shape')}</h3>${og('s_shape',[['circle',t('circle')],['round',t('round')],['square',t('square')]],F.shape,k=>`<div class="pv"><i class="shp" style="border-radius:${SHAPE[k]}"></i></div>`)}</div>
     <div class="cd"><h3>${t('lstyle')}</h3>${og('s_lstyle',[['glass',t('glass')],['solid',t('solid')],['outline',t('outline')]],F.lstyle,k=>`<div class="pv"><div class="pl ${k==='glass'?'':'pl-'+k}"><u></u><s></s></div></div>`)}</div>
     <div class="cd"><h3>${t('width')}</h3>${og('s_width',[['narrow',t('narrow')],['normal',t('normal')],['wide',t('wide')]],F.width,k=>`<div class="pv"><i class="wd" style="width:${k==='narrow'?'38%':k==='normal'?'64%':'90%'}"></i></div>`)}</div>
     <div class="cd"><h3>${t('other')}</h3>${sw('s_mono',t('mono'),F.mono)}${sw('s_swap',t('swap'),F.swap)}${sw('s_anim',t('anim'),F.anim)}${sw('s_volc',t('volc'),F.volc)}${sw('s_dcc',lang==='ru'?'Компактная карточка Discord':'Compact Discord card',F.dcc)}${sw('s_ico',lang==='ru'?'Ссылки только значками':'Icon-only links',F.ico)}${sw('s_dca',t('dca'),F.dca)}${sw('s_dcd',t('dcd'),F.dcd)}</div>
    </section>

    <section class="pane" data-pane="fx">
     <div class="cd"><h3>${lang==='ru'?'Эффект аватарки':'Avatar effect'}</h3>${og('s_avfx',AVFX.map(([k,ru,en])=>[k,lang==='ru'?ru:en]),F.avfx,k=>`<div class="pv"><i class="shp avatar-pv av-${k}"></i></div>`)}</div>
     <div class="cd"><h3>${t('namefx')}</h3>${og('s_namefx',NAMEFX.map(k=>[k,t('fx_'+k)]),F.namefx,k=>k==='none'?noneCard:`<div class="pv"><span class="nm nx-${k}">${esc(nm0)}</span></div>`)}</div>
     <div class="cd"><h3>${t('bgfx')}</h3>${og('s_bgfx',BGFX.map(k=>[k,t(k==='none'?'fx_none':'bf_'+k)]),F.bgfx,k=>k==='none'?noneCard:`<div class="pv"><canvas data-fx="${k}"></canvas></div>`)}${col('s_fxc',t('c_fx'),F.fxc)}</div>
     <div class="cd"><h3>${t('glow')}</h3>${sw('s_glowN',t('glow_n'),F.glowN)}${sw('s_glowS',t('glow_s'),F.glowS)}${sw('s_glowB',t('glow_b'),F.glowB)}</div>
     <div class="cd"><h3>${t('other')}</h3>${sw('s_grain',t('grain'),F.grain)}${sw('s_cursor',t('curt'),F.cursor)}${sw('s_tilt',t('tilt'),F.tilt)}</div>
<div class="cd"><h3>Wow</h3><button type="button" id="wowall" class="wowbtn">${lang==='ru'?'✨ Включить всё':'✨ Enable all'}</button>${sw('s_lux',lang==='ru'?'Премиум-вид (стекло и анимации)':'Premium look',F.lux)}<label class="row2"><span>${lang==='ru'?'Стикеры: эмодзи или ссылки на гифки через пробел':'Stickers: emoji or GIF links, space separated'}</span></label><input id="s_stickers" maxlength="600" value="${esc(F.stickers)}" placeholder="https://…gif"><label class="row2"><span>${lang==='ru'?'Мысль в облачке над аватаркой':'Thought bubble'}</span></label><input id="s_say" maxlength="60" value="${esc(F.say)}">${sw('s_aura',lang==='ru'?'Мягкий свет на фоне':'Soft light',F.aura)}${sw('s_trail',lang==='ru'?'Искры за курсором':'Sparkle trail',F.trail)}</div>
    </section>

    <section class="pane" data-pane="badges">
     <div class="cd"><h3>${t('n_badges')}</h3><p class="mute sm">${t('badges_h')}</p>
      <div class="bgrid" id="bgrid">${Object.keys(BADGE_META).map(k=>{const own=owned.includes(k);
        return `<button type="button" class="bdg big ${own?'':'lock'}" data-b="${k}" ${own?'':'disabled'} data-tip="${esc(t('b_'+k)+(own?'':' · '+t('b_locked')))}" style="--bc:${BADGE_META[k].c}" aria-label="${esc(t('b_'+k))}">${badgeSvg(k)}</button>`}).join('')}</div></div>
     <div class="cd"><h3>${t('b_pv')}</h3><div><div class="bpanel" id="bprev"></div></div></div>
    </section>

    <section class="pane" data-pane="wid">
     <div class="cd"><h3>${lang==='ru'?'Игры':'Games'}</h3><label class="fd"><small>${lang==='ru'?'По игре на строку: игра | ник | звание или описание | ссылка (не обязательно)':'One per line: game | nickname | rank | link (optional)'}</small><textarea id="gms" rows="4" maxlength="600" placeholder="War Thunder | MyNick | 100 уровень&#10;STALCRAFT | MyNick | клан, ранг&#10;CS2 | MyNick | Faceit 10">${esc(F.games)}</textarea></label></div>
     <div class="cd"><h3>${t('vis')}</h3>${sw('vs',t('vis'),F.vis)}<p class="mute sm">${t('v_real')}</p></div>
     <div class="cd"><h3>${lang==='ru'?'Гостевая книга':'Guestbook'}</h3>${sw('gbs',lang==='ru'?'Показывать на странице':'Show on my page',F.gb)}</div>
     <div class="cd" id="dccard" data-nd></div>
     <div class="cd"><h3>${lang==='ru'?'Мой Discord-сервер':'My Discord server'}</h3>${fld('dsv',lang==='ru'?'Ссылка-приглашение (лучше бессрочная)':'Invite link (a permanent one is best)',F.dsv?'discord.gg/'+F.dsv:'','','discord.gg/...')}<p class="mute sm" id="dsvst" role="status"></p></div>
     <div class="cd"><h3>${t('clock')}</h3>${sw('ck',t('clock'),F.clock)}${sel('tz',t('tz'),TZ.map(z=>[z,z]),F.tz)}</div>
     <div class="cd"><h3>GitHub · Roblox · Octane</h3>${fld('gh',t('gh'),F.gh)}${fld('rb',t('rb'),F.rb,'','7041264196')}${fld('oct','Octane ID',F.oct,'','1')}</div>
    </section>

    <section class="pane" data-pane="links"><div class="cd"><div id="ls2" class="grid"></div><button class="ghost" id="add" type="button">${t('add')}</button></div></section>

    <section class="pane" data-pane="subs" data-nd><div id="subsmount" class="pgbox"></div></section>
    <section class="pane" data-pane="tasks" data-nd><div id="tasksmount" class="pgbox"></div></section>
    <section class="pane" data-pane="an" data-nd><div id="anmount" class="pgbox"></div></section>
    <section class="pane" data-pane="stats" data-nd><div id="statsmount"></div></section>
    <section class="pane" data-pane="shop" data-nd><div id="shopmount"></div></section>

    <section class="pane" data-pane="tpl" data-nd>
     <p class="mute sm">${t('tpl_hint')}</p>
     <div class="cd"><h3>${t('tpl_pub')}</h3>
      <input id="tn" maxlength="40" placeholder="${esc(t('tpl_name'))}"><input id="td" maxlength="120" placeholder="${esc(t('tpl_desc'))}">
      ${sw('tp',t('tpl_public'),1)}${sw('tm',t('tpl_media'),1)}
      <button type="button" id="tpb">${t('tpl_pub')}</button></div>
     <div class="cd"><h3>${t('tpl_mine')}</h3><div id="tmine" class="tg"></div></div>
     <div class="cd"><h3>${t('tpl_gal')}</h3><div id="tgal" class="tg"></div></div>
    </section>

    <section class="pane" data-pane="sec" data-nd><div id="secbox" class="pgbox"></div></section>

    <section class="pane" data-pane="nicks" data-nd>
     <div class="cd"><h3>${t('t_nicks')}</h3><p class="mute sm">${t('nicks_used')}: <b id="ncnt"></b> / ${max}</p>
      <div id="nl" class="grid"></div>
      <div class="up" id="nadd"><input id="nn" maxlength="20" placeholder="${esc(t('nick_ph'))}"><button type="button" id="na">${t('add')}</button></div></div>
    </section>

    <div class="savebar"><span id="msg" role="status"></span><button type="button" id="sv">${t('save')}</button></div>
   </main>

   <section class="ds-prev" id="dprev">
    <div class="pv-bar"><b>${t('pv')}</b><div class="seg"><button type="button" data-mode="mob" class="on">${t('pv_m')}</button><button type="button" data-mode="desk">${t('pv_d')}</button></div><button type="button" class="ghost sm" id="pvx" aria-label="close">✕</button></div>
    <div class="pv-stage"><div class="pv-dev mob" id="pvdev"><iframe id="pvfr" src="/preview" title="${esc(t('pv'))}"></iframe></div></div>
   </section>
   <button type="button" class="pvt" id="pvt">👁 ${t('pv')}</button>
  </div>`;

  const root=$('.ds'),main=$('.ds-main');
  sb.rpc('is_admin').then(({data})=>{const f=$('.ds-foot');if(data&&f)f.insertAdjacentHTML('afterbegin','<a class="btn ghost sm" href="/admin">Admin</a>')});
  let mt;const msg=x=>{const m=$('#msg');m.textContent=x;m.classList.add('show');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('show'),3500)};
  securityPane($('#secbox'),session.user,msg).catch(e=>msg(t('err')+(e&&e.message||'')));
  $('#dn').maxLength=50;
  const setAc=()=>root.style.setProperty('--ac',colr($('#ac').value,'#ffffff'));setAc();

  /* ----- значения формы: общие id s_<ключ> ----- */
  const val=id=>{const e=$('#'+id);return e.type==='checkbox'?e.checked:e.type==='range'?+e.value:e.value};
  const setx=(id,v)=>{const e=$('#'+id);if(!e)return;if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event(e.type==='range'?'input':'change',{bubbles:true}))};
  const styleNow=()=>{const fx={};STYLE_KEYS.forEach(k=>fx[k]=val('s_'+k));return fx};
  const setStyle=d=>{setx('ac',d.accent);setx('ft',d.font);STYLE_KEYS.forEach(k=>setx('s_'+k,d.fx[k]))};

  /* ----- ползунки: подпись справа ----- */
  main.querySelectorAll('input[type=range]').forEach(r=>r.addEventListener('input',()=>{$('b',r.closest('label')).textContent=r.value}));

  /* ----- карточки-варианты (эффекты, шрифт, форма…) ----- */
  main.querySelectorAll('.opts').forEach(g=>{
    const h=$('#'+g.dataset.og);
    const sync=()=>g.querySelectorAll('.opt').forEach(b=>{const on=b.dataset.v===h.value;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    g.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;h.value=b.dataset.v;sync();h.dispatchEvent(new Event('change',{bubbles:true}))});
    h.addEventListener('change',sync);sync();
  });

  /* ----- анимированные превью фонов (идут только пока открыта вкладка «Эффекты») ----- */
  const fxStops=[];
  const startFx=()=>{stopFx();main.querySelectorAll('canvas[data-fx]').forEach(cv=>fxStops.push(bgfx(cv,cv.dataset.fx,()=>$('#s_fxc').value,true)))};
  const stopFx=()=>{while(fxStops.length)fxStops.pop()()};

  /* ----- имя в превью эффектов обновляется по мере ввода ----- */
  $('#dn').addEventListener('input',()=>{const v=($('#dn').value.trim()||p.username).slice(0,16);main.querySelectorAll('.opt .nm').forEach(n=>{n.textContent=n.style.fontFamily?'Aa '+v:v})});
  $('#ac').addEventListener('input',setAc);

  /* ----- значки: показать / скрыть ----- */
  const renderB=()=>{
    $('#bgrid').querySelectorAll('[data-b]').forEach(b=>{const k=b.dataset.b;b.classList.toggle('off',owned.includes(k)&&hid.has(k))});
    const shown=owned.filter(k=>!hid.has(k));
    $('#bprev').innerHTML=shown.map(k=>badgeHtml(k)).join('')||`<span class="mute sm" style="padding:0 .8rem">—</span>`;
  };
  $('#bgrid').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||b.disabled)return;const k=b.dataset.b;hid.has(k)?hid.delete(k):hid.add(k);renderB();touch()});
  renderB();

  /* ----- загрузка файлов ----- */
  const isImgUrl=u=>!/\.(mp4|webm|mp3|ogg|wav|m4a|aac)(\?|#|$)/i.test(u);
  const setU=(id,v)=>{
    const h=$('#'+id);h.value=v;$(`[data-rm=${id}]`).style.display=v?'':'none';
    const th=$('#'+id+'t'),u=mediaUrl(v);
    if(u&&isImgUrl(u)&&/^[^"'()\\\s]+$/.test(u)){th.style.backgroundImage=`url("${u}")`;th.textContent=''}
    else{th.style.backgroundImage='';th.textContent=v?'✓':ICONS[id]}
    h.dispatchEvent(new Event('change',{bubbles:true}));
  };
  ['av','bg','mu','cur'].forEach(id=>setU(id,$('#'+id).value));
  main.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>setU(b.dataset.rm,''));
  main.querySelectorAll('[data-up]').forEach(b=>b.onclick=e=>{
    e.preventDefault();const id=b.dataset.up,f=document.createElement('input');f.type='file';f.accept=b.dataset.acc;
    f.onchange=async()=>{
      let file=f.files[0];if(!file)return;
      // браузеры называют m4a по-разному (audio/x-m4a и т. п.), приводим к audio/mp4
      if(/\.m4a$/i.test(file.name)){
        const note=document.createElement('small');note.textContent=lang==='ru'?'Конвертирую в mp3…':'Converting to mp3…';f.after(note);
        try{file=await toMp3(file,p=>note.textContent='mp3: '+p+'%')}
        catch(e){console.error(e);file=new File([file],file.name,{type:'audio/mp4'})}   // не вышло: грузим как есть
        note.remove();
      }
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

  /* ----- ссылки ----- */
  const nLinks=()=>[...document.querySelectorAll('.lrow')].filter(r=>$('.lv',r).value.trim()).length;
  const addRow=(l={})=>{
    const r=document.createElement('div');r.className='lrow';
    r.innerHTML=`<select class="lt"><option value="site">${t('site')}</option>${Object.entries(PRE).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select><input class="lv"><button type="button" class="ghost up1" aria-label="up">↑</button><button type="button" class="ghost rm" aria-label="x">✕</button><div class="l2"><input class="ln" maxlength="30"><input class="lb" placeholder="${esc(t('lsub'))}" maxlength="40"></div>`;
    const k0=PRE[l.type]?l.type:'site';
    $('.lt',r).value=k0;$('.lv',r).value=k0==='site'?(l.url||''):(l.val||'');$('.ln',r).value=l.label||'';$('.lb',r).value=l.sub||'';
    const sync=()=>{const k=$('.lt',r).value;$('.lv',r).placeholder=k==='site'?'https://…':PRE[k][2];$('.ln',r).placeholder=k==='site'?t('lname'):PRE[k][0]};
    $('.lt',r).onchange=sync;sync();
    $('.rm',r).onclick=()=>{r.remove();touch()};$('.up1',r).onclick=()=>{if(r.previousElementSibling){r.previousElementSibling.before(r);touch()}};
    $('#ls2').append(r);
  };
  links.forEach(addRow);$('#add').onclick=()=>{addRow();touch()};

  /* ----- ники ----- */
  const renderN=()=>{
    $('#ncnt').textContent=aliases.length+1;
    $('#nl').innerHTML=aliases.map(a=>`<div class="up"><input value="${esc(a)}" readonly><button type="button" class="ghost" data-dn="${esc(a)}">✕</button></div>`).join('');
    $('#nadd').style.display=aliases.length+1>=max?'none':'flex';
    document.querySelectorAll('[data-dn]').forEach(b=>b.onclick=async()=>{
      const {error}=await sb.from('aliases').delete().eq('username',b.dataset.dn);
      if(error)return msg(t('err')+error.message);
      aliases.splice(aliases.indexOf(b.dataset.dn),1);renderN();schedule();
    });
  };
  $('#na').onclick=async()=>{
    const n=$('#nn').value.trim().toLowerCase();
    if(!/^[a-z0-9_]{1,20}$/.test(n)||RESERVED.includes(n))return msg(t('err_nick'));
    const {error}=await sb.from('aliases').insert({username:n,user_id:uid});
    if(error)return msg(/taken|duplicate/.test(error.message)?t('taken'):/limit/.test(error.message)?t('nicks_full'):t('err')+error.message);
    aliases.push(n);$('#nn').value='';renderN();schedule();msg(t('saved'));
  };
  renderN();

  /* ----- Discord: подключение через наш сервер, ID вводить не нужно ----- */
  const renderDc=()=>{
    const c=$('#dccard');
    c.innerHTML='<h3>Discord</h3>'+(dcLink
      ?`<div class="who"><div><b>${esc(dcLink.username||'')}</b><small>ID ${esc(dcLink.discord_id)} · ${dcLink.joined?t('dc_in'):t('dc_out')}</small></div></div><p class="mute sm">${t('dc_h2')}</p><div class="row"><a class="btn ghost sm" href="${DC_INVITE}" target="_blank" rel="noopener noreferrer">${t('dc_srv')} ↗</a><button type="button" class="ghost sm" id="dcx">${t('dc_disc')}</button></div>`
      :`<p class="mute sm">${t('dc_h3')}</p><button type="button" id="dcc">${t('dc_connect')}</button>`);
    const x=$('#dcx');
    if(x)x.onclick=async()=>{const {error}=await sb.rpc('unlink_discord');if(error)return msg(t('err')+error.message);dcLink=null;p.discord_id=null;renderDc();schedule()};
    const b=$('#dcc');
    if(b)b.onclick=async()=>{
      b.disabled=true;
      try{
        const {data:{session:s}}=await sb.auth.getSession();
        const r=await fetch('/api/discord/start',{method:'POST',headers:{authorization:'Bearer '+s.access_token}});
        const j=await r.json().catch(()=>({}));
        if(j.url&&String(j.url).startsWith('https://discord.com/oauth2/authorize?'))location.href=j.url;else{b.disabled=false;msg(t('dc_fail'))}
      }catch(e){b.disabled=false;msg(t('dc_fail'))}
    };
  };
  renderDc();

  /* ----- проверяем приглашение своего сервера и пишем, что не так ----- */
  let dsvT,dsvGen=0;
  const checkDsv=()=>{
    const raw=$('#dsv').value.trim(),code=inviteCode(raw),out=$('#dsvst'),g=++dsvGen,T=(a,b)=>lang==='ru'?a:b;
    if(!raw){out.textContent='';return}
    if(!code){out.textContent=T('Это не похоже на приглашение. Нужно так: discord.gg/abc123','This does not look like an invite: discord.gg/abc123');return}
    out.textContent='…';
    fetch('/api/invite?code='+code).then(async r=>{
      const j=await r.json().catch(()=>null);if(g!==dsvGen)return;
      if(!j)out.textContent=T('Сервер сайта не отвечает на /api/invite: проверь, что новый worker.js задеплоен.','/api/invite does not respond: deploy the new worker.js.');
      else if(j.name)out.textContent=T('Найден сервер: ','Found: ')+j.name+T('. Нажми «Сохранить».','. Press Save.');
      else out.textContent=(r.status===404?T('Приглашение не найдено или истекло.','Invite not found or expired.'):T('Discord не отдал данные.','Discord did not return data.'))+(j.code?' (Discord '+Number(j.code)+')':'');
    }).catch(()=>{if(g===dsvGen)out.textContent=T('Нет соединения.','No connection.')});
  };
  $('#dsv').addEventListener('input',()=>{clearTimeout(dsvT);dsvT=setTimeout(checkDsv,600)});
  checkDsv();

  /* ----- сохранение ----- */
  const collect=()=>{
    const ls=[...document.querySelectorAll('.lrow')].map(r=>{const k=$('.lt',r).value,v=$('.lv',r).value.trim();
      const u=k==='site'?safeUrl(v):v?PRE[k][1].replace('{}',encodeURIComponent(v.replace(/^@/,''))):'';
      return{type:k,val:v,label:$('.ln',r).value.trim()||(k==='site'?'':PRE[k][0]),sub:$('.lb',r).value.trim(),url:u}}).filter(l=>l.label&&l.url).slice(0,30);
    const fx={...styleNow(),type:$('#ty').value.trim(),track:$('#tr').value.trim(),vis:$('#vs').checked,gb:$('#gbs').checked,dsv:inviteCode($('#dsv').value),lrc:$('#lrc').value.trim().slice(0,8000),
      clock:$('#ck').checked,games:$('#gms').value.trim(),itu:ituUrl($('#itu').value),tz:$('#tz').value,
      oct:/^\d{1,12}$/.test($('#oct').value.trim())?$('#oct').value.trim():'',
      gh:/^[a-z0-9-]{1,39}$/i.test($('#gh').value.trim())?$('#gh').value.trim():'',rb:/^\d{1,12}$/.test($('#rb').value.trim())?$('#rb').value.trim():'',
      loc:$('#loc').value.trim().slice(0,40),pron:$('#pron').value.trim().slice(0,30),occ:$('#occ').value.trim().slice(0,40),
      curl:mediaUrl($('#cur').value.trim()),bhide:[...hid]};
    return{display_name:$('#dn').value.trim(),bio:$('#bio').value.trim(),
      avatar_url:mediaUrl($('#av').value.trim())||null,bg_url:mediaUrl($('#bg').value.trim())||null,music_url:mediaUrl($('#mu').value.trim())||null,
      accent:colr($('#ac').value,'#ffffff'),font:$('#ft').value,fx,links:ls};
  };
  const cleanup=async()=>{try{
    const keep=new Set([$('#av').value,$('#bg').value,$('#mu').value,$('#cur').value].map(u=>mediaUrl(u).split('/').pop()).filter(Boolean));
    const {data:fl}=await sb.storage.from('media').list(uid,{limit:200});
    const old=(fl||[]).map(f=>f.name).filter(n=>!keep.has(n)&&!n.startsWith('tpl-')).map(n=>uid+'/'+n);
    if(old.length)await sb.storage.from('media').remove(old);
  }catch(e){}};
  const save=async()=>{
    const btn=$('#sv');btn.disabled=true;
    const {error}=await sb.from('profiles').update(collect()).eq('id',uid);
    btn.disabled=false;
    msg(error?t('err')+error.message:t('saved'));
    if(!error){dirty=false;btn.classList.remove('dirty');cleanup()}
    return !error;
  };
  $('#sv').onclick=save;

  /* ----- живое превью: iframe /preview, данные уходят через postMessage ----- */
  const fr=$('#pvfr'),dev=$('#pvdev'),stage=$('.pv-stage'),prev=$('#dprev');let mode='mob',ready=false;
  const fit=()=>{
    const sw=stage.clientWidth-24,sh=stage.clientHeight-24;if(sw<50||sh<50)return;
    const W=mode==='mob'?390:1100,pad=mode==='mob'?12:2;
    let k,H;
    if(mode==='mob'){H=844;k=Math.min((sw-pad)/W,(sh-pad)/H)}else{k=(sw-pad)/W;H=(sh-pad)/k}
    dev.style.width=W*k+pad+'px';dev.style.height=H*k+pad+'px';
    fr.style.width=W+'px';fr.style.height=H+'px';fr.style.transform=`scale(${k})`;
  };
  const draft=()=>({...collect(),username:p.username,account_no:p.account_no||null,discord_id:p.discord_id||null,badges:owned,names:aliases.slice(),views});
  const post=()=>{const w=fr.contentWindow;if(ready&&w)w.postMessage({t:'pv-draft',d:draft()},location.origin)};
  let pt;const schedule=()=>{clearTimeout(pt);pt=setTimeout(post,250)};
  addEventListener('message',e=>{if(e.origin===location.origin&&e.source===fr.contentWindow&&e.data&&e.data.t==='pv-ready'){ready=true;post()}});
  fr.addEventListener('load',()=>{ready=true;post()});
  new ResizeObserver(fit).observe(stage);addEventListener('resize',fit);fit();
  prev.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;dev.classList.toggle('mob',mode==='mob');prev.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on',x===b));fit()});
  $('#pvt').onclick=()=>{prev.classList.add('open');requestAnimationFrame(fit)};
  $('#pvx').onclick=()=>prev.classList.remove('open');

  /* ----- «есть несохранённые изменения» и обновление превью при любой правке ----- */
  function touch(){if(boot)return;dirty=true;$('#sv').classList.add('dirty');$('#st_l').textContent=nLinks();schedule()}
  const onEdit=e=>{if(e.target.closest&&e.target.closest('[data-nd]'))return;touch()};
  main.addEventListener('input',onEdit);main.addEventListener('change',onEdit);
  addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});

  /* ----- меню слева ----- */
  statsPane($('#statsmount'),p,url);
  musicPick();
  if(window.Lyrics)Lyrics.editor($('#lrcbox'),()=>mediaUrl($('#mu').value.trim()),sb,lang==='ru');
  subTabs($('.ds-main'));
  let tplLoaded=false;
  const go=k=>{
    document.querySelectorAll('[data-nav]').forEach(x=>x.classList.toggle('on',x.dataset.nav===k));
    main.querySelectorAll('.pane').forEach(s=>s.classList.toggle('on',s.dataset.pane===k));
    $('#dtitle').textContent=t(NAV.find(n=>n[0]===k)[2]);
    if(k==='an')analytics($('#anmount'),uid).catch(fail);
    if(k==='subs')subsPane($('#subsmount')).catch(console.error);
    if(k==='tasks')tasksPane($('#tasksmount'),rewards);
    if(k==='fx')startFx();else stopFx();
    if(k==='tpl'&&!tplLoaded){tplLoaded=true;loadTpl()}
    main.scrollTop=0;
  };
  document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
  $('#cp').onclick=()=>navigator.clipboard.writeText(url).then(()=>msg(t('copied')));
  $('#out').onclick=async()=>{await sb.auth.signOut();location.replace('/')};
  $('#dl').onchange=e=>{store.set('lang',e.target.value);location.reload()};

  /* ----- реальные просмотры: обновляем число раз в 30 секунд ----- */
  setInterval(async()=>{
    const {data}=await sb.from('profiles').select('views').eq('id',uid).maybeSingle();
    if(data&&Number.isFinite(+data.views)){views=+data.views;$('#st_v').textContent=views.toLocaleString(lang)}
  },30000);

  /* ---------- шаблоны ---------- */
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

  /* ----- готово: убираем «загрузочный» режим, дальше любая правка = несохранённое изменение ----- */
  go('prof');$('#st_l').textContent=nLinks();
  boot=false;
  // возврат из Discord: показываем результат и открываем вкладку «Виджеты»
  const dq=new URLSearchParams(location.search).get('dc');
  // вкладка «Магазин»: вместо пустого экрана всегда показываем, что происходит
  const sm=$('#shopmount'),smsg=x=>{sm.innerHTML=`<div class="cd"><p class="mute">${esc(x)}</p></div>`};
  if(typeof shopEditor!=='function')smsg('shop.js не загрузился. Проверь, что файл лежит рядом с index.html и задеплоен.');
  else{smsg('Загрузка магазина…');shopEditor(sm,p,uid).catch(e=>{console.error(e);smsg('Ошибка магазина: '+e.message)})}
  if(dq){history.replaceState(null,'','/dashboard');go('wid');const k='dc_'+dq;msg(t(k)===k?t('dc_fail'):t(k))}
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
  const embed=new URLSearchParams(location.search).has('embed');   // мини-страница для витрины: без гейта и без накрутки просмотров
  renderProfile(p,{preview:embed,names,views:Number(p.views)||0});
  if(embed)return;
  reportButton(p.username);
  social(p).catch(console.error);
  adminButton(p.username).catch(console.error);
  if(typeof shopLink==='function')shopLink(p);
  // просмотр засчитывается на сервере (1 с одного IP в час), функция возвращает настоящее число — показываем его
  const key='v_'+p.username;
  if(!seen.has(key)){seen.add(key);
    sb.rpc('bump_views',{uname:p.username}).then(r=>{const n=Number(r&&r.data);if(Number.isFinite(n)&&n>0){const e=$('#vwc');if(e)e.textContent=n.toLocaleString(lang)}}).catch(()=>{});
  }
}

/* жалоба на профиль: уходит в таблицу reports в Supabase */
function reportButton(uname){
  const T=(a,b)=>lang==='ru'?a:b,foot=$('.foot',app);if(!foot)return;
  const b=document.createElement('button');b.type='button';b.className='report';b.textContent=T('Пожаловаться','Report');
  // [что увидит посетитель (ru, en)]; в базу всегда пишется русский вариант
  const WHY=[['Спам или реклама','Spam or ads'],['Мошенничество','Scam'],['Контент 18+','18+ content'],['Чужие личные данные','Someone’s personal data'],['Другое','Other']];
  b.onclick=()=>{
    const m=document.createElement('div');m.className='cm';
    m.innerHTML=`<form class="cm-b" role="dialog" aria-modal="true"><h3>${T('Пожаловаться','Report')}</h3>
      ${WHY.map(([ru,en],i)=>`<label class="why"><input type="radio" name="why" value="${i}">${T(ru,en)}</label>`).join('')}
      <textarea rows="3" maxlength="480" placeholder="${T('Напиши, что не так','Tell us what is wrong')}" hidden></textarea>
      <p role="status"></p><div class="row"><button type="button" class="ghost">${T('Отмена','Cancel')}</button><button type="submit">${T('Отправить','Send')}</button></div></form>`;
    document.body.append(m);
    const form=$('form',m),text=$('textarea',m),say=x=>$('p',m).textContent=x,send=$('[type=submit]',m);
    const close=()=>{document.removeEventListener('keydown',key);m.remove()},key=e=>{if(e.key==='Escape')close()};
    document.addEventListener('keydown',key);
    $('.ghost',m).onclick=close;
    form.onchange=()=>{const r=$('input:checked',m);text.hidden=!r||+r.value!==WHY.length-1;say('')};
    form.onsubmit=async e=>{
      e.preventDefault();
      const r=$('input:checked',m);if(!r)return say(T('Выбери причину.','Pick a reason.'));
      let reason=WHY[+r.value][0];
      if(+r.value===WHY.length-1){
        const own=text.value.trim();if(own.length<3)return say(T('Напиши чуть подробнее.','Please add a bit more detail.'));
        reason+=': '+own;
      }
      send.disabled=true;
      const {data,error}=await sb.rpc('report_profile',{p_uname:uname,p_reason:reason.slice(0,500)});
      if(error||!data){send.disabled=false;return say(T('Не получилось отправить, попробуй позже.','Could not send, try later.'))}
      close();b.disabled=true;b.textContent=T('Жалоба отправлена','Report sent');
    };
  };
  foot.after(b);
}

/* лайки, клики по ссылкам и гостевая книга на странице профиля */
async function social(p){
  const T=(a,b)=>lang==='ru'?a:b,uname=p.username,hero=$('.hero',app),grid=$('.prof .grid',app);if(!hero||!grid)return;
  const click=e=>{const a=e.target.closest('.links a.link');if(a&&e.button<2)sb.rpc('click_link',{p_uname:uname,p_url:a.getAttribute('href')}).then(()=>{})};
  $('.prof',app).addEventListener('click',click);$('.prof',app).addEventListener('auxclick',click);

  const like=document.createElement('button');like.type='button';like.className='like';like.hidden=true;hero.append(like);
  const setLike=async toggle=>{
    const {data,error}=await sb.rpc('like_profile',{p_uname:uname,p_toggle:toggle});
    if(error||!data)return;
    like.hidden=false;like.textContent='♥ '+Number(data.n).toLocaleString(lang);like.classList.toggle('on',data.liked);
  };
  like.onclick=async()=>{like.disabled=true;await setLike(true);like.disabled=false};
  setLike(false);

  const fol=document.createElement('button');fol.type='button';fol.className='like';fol.hidden=true;hero.append(fol);
  const setFol=async toggle=>{
    const {data,error}=await sb.rpc('follow_profile',{p_uname:uname,p_toggle:toggle});
    if(error||!data)return;
    fol.hidden=false;fol.disabled=data.own;fol.classList.toggle('on',data.following);
    fol.textContent=(data.own?T('Подписчики','Followers'):data.following?T('Вы подписаны','Following'):T('Подписаться','Follow'))+' · '+Number(data.n).toLocaleString(lang);
  };
  fol.onclick=async()=>{
    const {data:{session:s}}=await sb.auth.getSession();
    if(!s)return alert(T('Чтобы подписаться, войди в свой аккаунт niceui.','Log in to niceui to follow.'));
    fol.disabled=true;await setFol(true);
  };
  setFol(false);

  if(!cleanFx(p.fx).gb)return;
  const {data:{session}}=await sb.auth.getSession(),own=session&&session.user.id===p.id;
  const box=document.createElement('section');box.className='panel gb';
  box.innerHTML=`<h2>${T('Гостевая книга','Guestbook')}</h2><form><input name="n" maxlength="24" placeholder="${T('Твоё имя','Your name')}" required><input name="b" maxlength="200" placeholder="${T('Сообщение','Message')}" required><button type="submit">${T('Отправить','Send')}</button></form><p class="gbmsg" role="status"></p><div class="gbl"></div>`;
  const list=$('.gbl',box),form=$('form',box),say=x=>$('.gbmsg',box).textContent=x;
  const load=async()=>{
    const {data,error}=await sb.rpc('gb_list',{p_uname:uname});
    if(error)return false;
    list.innerHTML=(data||[]).map(m=>`<div class="gbi"><div><b>${esc(m.name)}</b> <small>${new Date(m.created_at).toLocaleDateString(lang)}</small><p>${esc(m.body)}</p></div>${own?`<button type="button" data-del="${Number(m.id)}" aria-label="x">✕</button>`:''}</div>`).join('');
    return true;
  };
  list.onclick=async e=>{const b=e.target.closest('[data-del]');if(!b)return;await sb.rpc('gb_delete',{p_id:+b.dataset.del});load()};
  form.onsubmit=async e=>{
    e.preventDefault();const btn=$('button',form);btn.disabled=true;
    const {data,error}=await sb.rpc('gb_add',{p_uname:uname,p_name:form.n.value,p_body:form.b.value});
    btn.disabled=false;
    if(error||data!=='ok')return say(data==='rate'?T('Слишком часто, попробуй позже.','Too often, try later.'):T('Не получилось отправить.','Could not send.'));
    form.b.value='';say('');load();
  };
  if(await load())grid.append(box);
}

/* вкладка «Подписки»: на кого подписан и что у них нового */
async function subsPane(box){
  const T=(a,b)=>lang==='ru'?a:b,{data,error}=await sb.rpc('my_feed');
  if(error){box.innerHTML=`<div class="cd"><p class="mute">${T('Не загрузилось. Проверь, что выполнен update2.sql.','Failed to load. Run update2.sql.')}</p></div>`;return}
  const WHAT={avatar:T('сменил аватар','changed avatar'),bg:T('сменил фон','changed background'),music:T('сменил музыку','changed music'),bio:T('обновил описание','updated bio'),links:T('обновил ссылки','updated links')};
  const a=n=>`<a href="/${esc(n)}" target="_blank" rel="noopener">@${esc(n)}</a>`;
  box.innerHTML=`<div class="cd"><h3>${T('Лента','Feed')}</h3>${data.events.map(e=>`<div class="clk"><span>${a(e.username)} ${WHAT[e.what]||''}</span><small class="mute">${new Date(e.created_at).toLocaleString(lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||`<p class="mute">${T('Пока тихо.','Nothing new yet.')}</p>`}</div>
    <div class="cd"><h3>${T('Мои подписки','I follow')}</h3><p>${data.following.map(a).join(' · ')||T('Ты пока ни на кого не подписан.','You do not follow anyone yet.')}</p><p class="mute sm">${T('Твоих подписчиков','Your followers')}: ${Number(data.followers)}</p></div>`;
}
/* вкладка «Задания»: ежедневные задания и значки за активность */
function tasksPane(box,r){
  const T=(a,b)=>lang==='ru'?a:b;
  if(!r){box.innerHTML=`<div class="cd"><p class="mute">${T('Не загрузилось. Проверь, что выполнен update2.sql.','Failed to load. Run update2.sql.')}</p></div>`;return}
  const row=(name,now,goal)=>{const v=Math.min(Number(now)||0,goal);return `<div class="task"><div class="clk"><span>${v>=goal?'✓ ':''}${name}</span><b>${v}/${goal}</b></div><div class="tbar"><i style="width:${v/goal*100}%"></i></div></div>`};
  box.innerHTML=`<div class="cd"><h3>${T('Сегодня','Today')}</h3>${row(T('Зайти в кабинет','Open the dashboard'),1,1)}${row(T('Получить 5 просмотров','Get 5 views'),r.today,5)}${row(T('Обновить что-нибудь на странице','Update something on your page'),r.updated?1:0,1)}<p class="mute sm">${T('Обновляются раз в сутки по UTC.','Reset daily (UTC).')}</p></div>
    <div class="cd"><h3>${T('Значки','Badges')}</h3>${row(t('b_v100'),r.views,100)}${row(t('b_v1000'),r.views,1000)}${row(t('b_fans'),r.followers,10)}${row(t('b_loved'),r.likes,25)}${row(t('b_streak'),r.streak,7)}<p class="mute sm">${T('Значок выдаётся сам, когда ты открываешь кабинет.','Badges are granted when you open the dashboard.')}</p></div>`;
}

/* админка: права на каждое действие проверяет база (is_admin), кнопки здесь только интерфейс */
const inviteCode=v=>{const c=String(v||'').trim().replace(/^(https?:\/\/)?(www\.)?(discord\.gg\/|discord(app)?\.com\/invite\/)/i,'').replace(/\/$/,'');return /^[a-z0-9-]{2,32}$/i.test(c)?c:''};
async function adminCard(box,name,changed){
  const T=(a,b)=>lang==='ru'?a:b;
  const {data:u,error}=await sb.rpc('admin_user',{p_uname:name});
  if(error||!u){box.textContent=error?error.message:T('Не найден.','Not found.');return}
  const has=new Set(u.badges||[]);
  const run=async(action,value)=>{
    const {error}=await sb.rpc('admin_do',{p_uname:u.username,p_action:action,p_value:value});
    if(error)return alert(error.message);
    await adminCard(box,u.username,changed);if(changed)changed();
  };
  const CLEAR=[['clear_avatar','Удалить аватар','Remove avatar'],['clear_bg','Удалить фон','Remove background'],['clear_music','Удалить музыку','Remove music'],['clear_text','Сбросить имя и био','Reset name and bio'],['clear_links','Удалить ссылки','Remove links'],['clear_gb','Очистить гостевую','Clear guestbook'],['clear_likes','Сбросить лайки','Reset likes'],['clear_reports','Закрыть жалобы','Dismiss reports']];
  box.innerHTML=`<div class="au-h"><b>@${esc(u.username)}</b><em class="${u.banned?'bad':''}">${u.banned?T('забанен','banned'):T('активен','active')}</em></div>
    <p class="mute">${Number(u.views)} ${t('st_views')} · ${T('жалоб','reports')}: ${Number(u.reports)}</p>
    <div class="adb"><a class="btn ghost sm" href="/${encodeURIComponent(u.username)}" target="_blank" rel="noopener">${T('Открыть профиль','View profile')}</a><button type="button" class="ghost sm" data-copy>${T('Копировать ссылку','Copy link')}</button></div>
    <h4>${T('Модерация и возможности','Moderation and perks')}</h4>
    <div class="adb"><button type="button" class="sm" data-ban>${u.banned?T('Разбанить','Unban'):T('Забанить','Ban')}</button><button type="button" class="ghost sm" data-shop>${u.shop?T('Выключить магазин','Disable shop'):T('Выдать магазин','Give shop')}</button><button type="button" class="ghost sm" data-nicks>${T('Лимит ников','Name limit')}: ${Number(u.nicks)}</button></div>
    <h4>${T('Значки','Badges')}</h4><div class="bgrid">${Object.keys(BADGE_META).map(k=>`<button type="button" class="bdg big ${has.has(k)?'':'off'}" data-b="${k}" data-tip="${esc(t('b_'+k))}" style="--bc:${BADGE_META[k].c}">${badgeSvg(k)}</button>`).join('')}</div>
    <details><summary>${T('Очистка профиля (необратимо)','Clean up profile (cannot be undone)')}</summary><div class="adb">${CLEAR.map(([a,ru,en])=>`<button type="button" class="ghost sm" data-a="${a}">${T(ru,en)}</button>`).join('')}</div></details>`;
  $('[data-copy]',box).onclick=e=>navigator.clipboard.writeText(location.origin+'/'+encodeURIComponent(u.username)).then(()=>{e.target.textContent=T('Скопировано','Copied')});
  $('[data-ban]',box).onclick=()=>{if(confirm(u.banned?T('Разбанить?','Unban?'):T('Забанить?','Ban?')))run('ban',!u.banned)};
  $('[data-shop]',box).onclick=()=>run('shop',!u.shop);
  $('[data-nicks]',box).onclick=()=>{const n=parseInt(prompt(T('Сколько ников разрешить (1-20)?','How many usernames (1-20)?'),u.nicks),10);if(n>0)run('nicks',n)};
  box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;has.has(k)?has.delete(k):has.add(k);run('badges',[...has])});
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(confirm(b.textContent+'?'))run(b.dataset.a,null)});
}
async function adminButton(uname){
  const {data:{session}}=await sb.auth.getSession();if(!session)return;
  const {data:ok}=await sb.rpc('is_admin');if(!ok||$('.adm-fab'))return;
  const b=document.createElement('button');b.type='button';b.className='adm-fab';b.textContent='Admin';
  b.onclick=()=>{
    const m=document.createElement('div');m.className='cm';
    m.innerHTML=`<div class="cm-b adm-m" role="dialog" aria-modal="true"><div class="adb"><button type="button" class="ghost sm" data-close>${lang==='ru'?'Закрыть':'Close'}</button><a class="btn ghost sm" href="/admin">${lang==='ru'?'Вся админка':'Full panel'}</a></div><div class="adm-body">…</div></div>`;
    document.body.append(m);$('[data-close]',m).onclick=()=>m.remove();
    adminCard($('.adm-body',m),uname);
  };
  document.body.append(b);
}
async function adminPage(){
  const T=(a,b)=>lang==='ru'?a:b;
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return location.replace('/');
  if(!await mfaGate())return;
  const {data:ok}=await sb.rpc('is_admin');
  if(!ok){app.innerHTML=`<div class="center"><h1 class="logo">404</h1><p class="mute"><a href="/">${T('На главную','Home')}</a></p></div>`;return}
  const TABS=[['users',T('Пользователи','Users')],['reports',T('Жалобы','Reports')],['notice',T('Объявление','Announcement')],['log',T('Журнал','Log')]];
  app.innerHTML=`<main class="top50 adm"><a class="shop-back" href="/dashboard">← ${T('В кабинет','Dashboard')}</a><h1>${T('Админка','Admin')}</h1>
    <div class="stnums" id="ast"></div>
    <nav class="lb-tabs au-tabs">${TABS.map(([k,l])=>`<button type="button" data-tab="${k}">${l} <i></i></button>`).join('')}</nav>
    <section data-s="users" class="au-cols"><div class="cd"><input id="au" maxlength="20" placeholder="${T('Поиск по нику ( / ), Enter открывает первого','Search username ( / ), Enter opens first')}">
      <div class="adb"><select id="af"><option value="all">${T('Все','All')}</option><option value="banned">${T('Забаненные','Banned')}</option></select><select id="as"><option value="def">${T('Обычный порядок','Default order')}</option><option value="views">${T('По просмотрам','By views')}</option></select></div><div id="alist"></div></div>
      <div class="cd au-card"><div id="ares"><p class="mute">${T('Выбери пользователя из списка.','Pick a user from the list.')}</p></div></div></section>
    <section data-s="reports" class="cd"><div id="arep"></div></section>
    <section data-s="notice" class="cd"><form id="an" class="mylink"><input id="ant" maxlength="200" placeholder="${T('Пусто = убрать','Empty = remove')}"><button type="submit" class="sm">${t('save')}</button></form></section>
    <section data-s="log" class="cd"><div id="alog"></div></section></main>`;
  const tab=k=>{app.querySelectorAll('[data-s]').forEach(x=>x.hidden=x.dataset.s!==k);app.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x.dataset.tab===k))};
  app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));tab('users');
  const open=name=>{tab('users');adminCard($('#ares'),name,refresh);$('#ares').scrollIntoView({behavior:'smooth',block:'nearest'})};
  const bindOpen=box=>box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>open(b.dataset.u));
  let gen=0;
  const users=async()=>{
    const g=++gen,{data,error}=await sb.rpc('admin_users',{p_q:$('#au').value.trim()}),box=$('#alist');
    if(g!==gen)return;
    if(error){box.textContent=error.message;return}
    let list=(data||[]).filter(u=>$('#af').value!=='banned'||u.banned);
    if($('#as').value==='views')list=[...list].sort((x,y)=>y.views-x.views);
    box.innerHTML=list.map(u=>`<div class="gbi"><div><b>@${esc(u.username)}</b> <small>${Number(u.views)} ${t('st_views')}${u.banned?' · '+T('бан','banned'):''}</small></div><button type="button" class="ghost sm" data-u="${esc(u.username)}">${T('Открыть','Open')}</button></div>`).join('')||`<p class="mute">${T('Никого не найдено.','No users found.')}</p>`;
    bindOpen(box);
  };
  const reports=async()=>{
    const {data,error}=await sb.rpc('admin_reports'),box=$('#arep');
    if(error){box.textContent=error.message;return}
    box.innerHTML=(data||[]).map(r=>`<div class="gbi"><div><b>@${esc(r.username)}</b> <small>${new Date(r.created_at).toLocaleString(lang)}</small><p>${esc(r.reason)}</p></div><button type="button" class="ghost sm" data-u="${esc(r.username)}">${T('Открыть','Open')}</button><button type="button" class="ghost sm" data-ban="${esc(r.username)}">${T('Бан','Ban')}</button><button type="button" class="ghost sm" data-x="${Number(r.id)}" title="${T('Закрыть жалобу','Dismiss')}">✕</button></div>`).join('')||`<p class="mute">${T('Жалоб нет.','No reports.')}</p>`;
    bindOpen(box);
    $('[data-tab=reports] i').textContent=(data||[]).length||'';
    box.querySelectorAll('[data-ban]').forEach(b=>b.onclick=async()=>{const n=b.dataset.ban;if(!confirm(T('Забанить @','Ban @')+n+'?'))return;const {error}=await sb.rpc('admin_do',{p_uname:n,p_action:'ban',p_value:true});if(error)return alert(error.message);refresh()});
    box.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{await sb.rpc('admin_del_report',{p_id:+b.dataset.x});refresh()});
  };
  const stats=async()=>{
    const {data:s,error}=await sb.rpc('admin_stats');
    if(error){$('#ast').textContent=error.message;return}
    $('#ast').innerHTML=[[s.users,T('Профилей','Profiles')],[s.views,T('Просмотров','Views')],[s.banned,T('В бане','Banned')],[s.reports,T('Жалоб','Reports')]].map(([n,l])=>`<div><b>${Number(n).toLocaleString(lang)}</b><span>${l}</span></div>`).join('');
    $('#alog').innerHTML=(s.log||[]).map(l=>`<div class="clk"><span>${esc(l.action)} · @${esc(l.target)}</span><small>${new Date(l.created_at).toLocaleString(lang)}</small></div>`).join('')||'<p class="mute">—</p>';
  };
  function refresh(){stats();users();reports()}
  let wait;$('#au').oninput=()=>{clearTimeout(wait);wait=setTimeout(users,250)};
  $('#au').onkeydown=async e=>{if(e.key!=='Enter')return;clearTimeout(wait);await users();$('#alist [data-u]')?.click()};
  $('#af').onchange=$('#as').onchange=users;
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.closest('input,textarea')){e.preventDefault();tab('users');$('#au').focus()}});
  sb.rpc('site_notice').then(({data})=>{$('#ant').value=data||''});
  $('#an').onsubmit=async e=>{e.preventDefault();const {error}=await sb.rpc('admin_notice',{p_text:$('#ant').value});if(error)return alert(error.message);alert(t('saved'));stats()};
  refresh();
}
/* объявление от админа: показывается на всех страницах, кроме превью и мини-профилей */
if(path!=='preview'&&!new URLSearchParams(location.search).has('embed'))sb.rpc('site_notice').then(({data})=>{
  if(!data)return;
  const n=document.createElement('div');n.className='notice';
  const s=document.createElement('span');s.textContent=data;
  const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','close');x.onclick=()=>n.remove();
  n.append(s,x);document.body.append(n);
});

/* страница для iframe в редакторе: рисует то, что пришло от родителя, ничего не сохраняет и просмотры не считает */
function previewPage(){
  document.documentElement.classList.add('pvm');
  app.innerHTML='<div class="center"><p class="mute">…</p></div>';
  let last='';
  addEventListener('message',e=>{
    if(e.origin!==location.origin||e.source!==parent)return;
    const m=e.data;if(!m||m.t!=='pv-draft'||!m.d||typeof m.d!=='object')return;
    let s;try{s=JSON.stringify(m.d)}catch(_){return}
    if(s.length>200000||s===last)return;last=s;
    const d=m.d;
    renderProfile({username:String(d.username||'').slice(0,20),account_no:Number(d.account_no)||0,discord_id:String(d.discord_id||'').slice(0,21),display_name:String(d.display_name||'').slice(0,50),bio:String(d.bio||'').slice(0,300),
      avatar_url:d.avatar_url,bg_url:d.bg_url,music_url:d.music_url,accent:d.accent,font:d.font,fx:d.fx,links:d.links,badges:d.badges},
      {preview:true,names:Array.isArray(d.names)?d.names:[],views:Number(d.views)||0});
  });
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a'))e.preventDefault()});
  if(parent!==window)parent.postMessage({t:'pv-ready'},location.origin);
}

/* стикеры, обложка плеера, иконка вкладки, экран входа */
function extras(F,av,pre,mu){
  const hero=$('.hero',app);
  String(F.stickers||'').split(/\s+/).filter(Boolean).slice(0,6).forEach((v,i)=>{
    const isUrl=/^https:\/\/[^"'<>]+$/.test(v),el=document.createElement(isUrl?'img':'span');
    if(isUrl){el.src=v;el.alt='';el.referrerPolicy='no-referrer'}else el.textContent=[...v].slice(0,4).join('');
    el.className='stk stk'+i;hero.append(el);
  });
  if(F.say){const c=document.createElement('div');c.className='say';c.textContent=String(F.say).slice(0,60);hero.prepend(c)}
  const share=document.createElement('button');share.type='button';share.className='share';
  const label=lang==='ru'?'🔗 Поделиться':'🔗 Share';share.textContent=label;
  share.onclick=()=>navigator.clipboard.writeText(location.href).then(()=>{share.textContent=lang==='ru'?'✓ Ссылка скопирована':'✓ Copied';setTimeout(()=>share.textContent=label,1500)}).catch(()=>{});
  if(!pre)hero.append(share);
  const sh=$('h1.shf',hero);
  if(sh){const box=document.createElement('div');box.className='shfbox';sh.before(box);box.append(sh)}
  const disc=$('.disc',app);
  if(disc&&av){disc.style.backgroundImage=`url("${encodeURI(decodeURI(av))}")`;disc.classList.add('cover')}
  if(pre)return;
  const ic=document.querySelector('link[rel~="icon"]')||document.head.appendChild(Object.assign(document.createElement('link'),{rel:'icon'}));
  const old=ic.getAttribute('href');
  if(av){ic.removeAttribute('type');ic.href=av;later(()=>old?ic.setAttribute('href',old):ic.remove())}
  if(F.lux&&!mu)app.insertAdjacentHTML('beforeend',`<div id="gate"><button id="enter">${t('enter')}</button></div>`);
  const b=$('#enter');
  if(b)b.addEventListener('click',()=>{$('#gate').classList.add('gone');const m=$('.prof',app);if(F.lux){m.classList.remove('lux');void m.offsetWidth;m.classList.add('lux')}});
}
/* витрина профилей на главной: настоящие страницы в уменьшенном виде */
async function showcase(){
  const {data}=await sb.from('profiles').select('username').eq('banned',false).order('views',{ascending:false}).limit(10);
  const slot=$('#showslot');if(!data||!data.length||!slot)return;
  slot.innerHTML=`<div class="one"><button type="button" data-s="-1" aria-label="Previous">‹</button><div class="mini"><iframe scrolling="no" tabindex="-1" title="profile"></iframe><a><span></span></a></div><button type="button" data-s="1" aria-label="Next">›</button></div>`;
  const box=$('.mini',slot),fr=$('iframe',box),a=$('a',box);let n=0,timer;
  const show=k=>{
    n=(k+data.length)%data.length;const name=data[n].username,u=encodeURIComponent(name);
    box.classList.add('out');
    fr.onload=()=>box.classList.remove('out');fr.src=`/${u}?embed=1`;a.href='/'+u;$('span',a).textContent='@'+name;
    clearTimeout(timer);timer=setTimeout(()=>{if(box.isConnected)show(n+1)},7000);
  };
  slot.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>show(n+Number(b.dataset.s)));
  show(0);
}
/* главная страница вокруг формы регистрации */
function landing(){
  const ru=lang==='ru',T=(a,b)=>ru?a:b,form=$('#f');
  form.insertAdjacentHTML('beforebegin',`<nav class="nav"><b>niceui</b><a class="toplink" href="/leaderboard">${T('Рейтинг','Top')}</a><a class="toplink" href="https://discord.gg/j5x7urVKRe" target="_blank" rel="noopener noreferrer">Discord</a><button type="button" data-go="log">${T('Войти','Log in')}</button><button type="button" class="main" data-go="reg">${T('Создать бесплатно','Sign up free')}</button></nav>
  <section class="lhero"><h1>${T('Весь твой мир','Your whole world')}<span>${T('по одной ссылке.','in one link.')}</span></h1><p>${T('Музыка, ссылки, статус Discord и эффекты на своей странице.','Music, links, Discord status and effects on your own page.')}</p>
  <div class="claim"><span>${esc(location.host)}/</span><input id="claim" maxlength="20" placeholder="username" aria-label="username"><button type="button" class="main" data-go="reg">${T('Забрать','Claim')}</button></div></section>
  <div id="showslot"></div><div class="nums" id="nums"></div><h2 class="lh">${T('Создай свою страницу','Create your page')}</h2>`);
  const faq=[
    [T('Что такое niceui?','What is niceui?'),T('Твоя личная страница со ссылками, музыкой и своим оформлением.','Your personal page with links, music and your own style.')],
    [T('Это бесплатно?','Is it free?'),T('Да, страницу можно создать бесплатно.','Yes, creating a page is free.')],
    [T('Что можно разместить на странице?','What can I put on my page?'),T('Ссылки, музыку, аватарку, фон, стикеры и виджеты Discord, GitHub, Roblox и Octane.','Links, music, avatar, background, stickers and Discord, GitHub, Roblox and Octane widgets.')],
    [T('Какую музыку можно загрузить?','Which music can I upload?'),T('MP3, OGG, WAV и M4A. M4A при загрузке переводится в MP3, если браузер может его прочитать.','MP3, OGG, WAV and M4A. M4A is converted to MP3 on upload when your browser can read it.')],
    [T('Как показать статус Discord?','How do I show my Discord status?'),T('Укажи Discord ID в настройках и зайди на сервер discord.gg/lanyard.','Add your Discord ID in settings and join discord.gg/lanyard.')],
    [T('Можно показать, что я слушаю в Spotify?','Can I show what I play on Spotify?'),T('Да. Подключи Spotify к Discord, и трек появится вместе со статусом.','Yes. Connect Spotify to Discord and the track appears with your status.')],
    [T('Можно потом всё изменить?','Can I change things later?'),T('Да, в любой момент в настройках.','Yes, any time in settings.')],
    [T('Работает ли на телефоне?','Does it work on phones?'),T('Да, страница открывается и на телефоне, и на компьютере.','Yes, on both phones and computers.')],
    [T('Где взять QR-код своей страницы?','Where is my QR code?'),T('В настройках, на вкладке «Ссылка».','In settings, under the Link tab.')],
    [T('С чего начать?','Where do I start?'),T('Выбери ник, зарегистрируйся и загрузи аватарку.','Pick a username, sign up and upload an avatar.')]];
  const steps=[[T('Выбери имя','Pick a name'),T('Займи адрес, который запомнят.','Claim an address people remember.')],[T('Сделай своей','Make it yours'),T('Добавь ссылки, фон и музыку.','Add links, background and music.')],[T('Поделись','Share it'),T('Одна ссылка в био, остальное за ней.','One link in your bio does the rest.')]];
  form.insertAdjacentHTML('afterend',`<section class="steps"><h2 class="lh">${T('Готово за три шага.','Ready in three steps.')}</h2><ol>${steps.map(([a,b],n)=>`<li><i>0${n+1}</i><b>${a}</b><p>${b}</p></li>`).join('')}</ol></section>
  <section class="faq"><h2 class="lh">${T('Ответы на вопросы.','Questions, answered.')}</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}</section>`);
  // вошедшему вместо регистрации показываем кнопку в панель
  sb.auth.getSession().then(({data})=>{
    if(!data.session||!form.isConnected)return;
    const go=()=>location.href='/dashboard';
    form.style.display='none';form.previousElementSibling.textContent=T('Ты уже в аккаунте','You are signed in');
    form.insertAdjacentHTML('afterend',`<button type="button" class="main todash">${T('Открыть панель','Open dashboard')}</button>`);
    app.querySelectorAll('[data-go],.todash').forEach(b=>b.onclick=go);
    app.querySelector('.nav [data-go=log]').hidden=true;app.querySelector('.nav [data-go=reg]').textContent=T('Панель','Dashboard');
  });
  // плавное открытие и закрытие вопросов
  app.querySelectorAll('.faq details').forEach(d=>{
    const sum=$('summary',d),body=$('div',d);let an;
    sum.onclick=e=>{
      e.preventDefault();const open=!d.classList.contains('open'),from=d.open?body.offsetHeight:0;
      if(an)an.cancel();d.open=true;d.classList.toggle('open',open);
      an=body.animate({height:[from+'px',(open?body.scrollHeight:0)+'px'],opacity:open?[0,1]:[1,0]},{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'});
      an.onfinish=()=>{d.open=open};
    };
  });
  // горы и лес: рисуются кодом
  const ridge=(n,base,amp,seed)=>{let d='M0 300';for(let x=0;x<=n;x++){const r=Math.abs(Math.sin(x*seed)*43758)%1;d+=` L${x*1600/n} ${base-r*amp-(x%2)*amp/2}`}return d+' L1600 300Z'};
  const trees=Array.from({length:90},(_,x)=>{const X=x*18+(x*7)%11,H=30+(x*37)%45;return `M${X} ${300-H}l${H/5} ${H}h-${H*.4}z`}).join('');
  $('.center',app).insertAdjacentHTML('afterbegin',`<div class="sky" aria-hidden="true"><i class="moon"></i><svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice"><path fill="#17171b" d="${ridge(36,190,90,12.9)}"/><path fill="#101013" d="${ridge(48,250,70,78.2)}"/><path fill="#050506" d="${trees}M0 285h1600v15H0z"/></svg></div>`);
    app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{
    const u=$('#claim').value.trim();if(u)$('#u').value=u;
    form.scrollIntoView({behavior:'smooth',block:'center'});$(b.dataset.go==='log'?'#e':'#u').focus({preventScroll:true});
  });
  sb.from('profiles').select('views',{count:'exact'}).eq('banned',false).then(({data,count})=>{
    const n=$('#nums');if(!n||!data)return;
    const views=data.reduce((a,p)=>a+(Number(p.views)||0),0);
    n.innerHTML=[[count,T('Профилей','Profiles')],[views,T('Просмотров','Views')]].map(([v,l])=>`<div><b>${Number(v).toLocaleString(lang)}</b><span>${l}</span></div>`).join('');
  });
}
/* QR-код без библиотек: версия 3-L, до 53 байт */
function qrMatrix(text){
  const by=[...new TextEncoder().encode(text)];if(by.length>53)return null;
  let bits='0100'+by.length.toString(2).padStart(8,'0')+by.map(b=>b.toString(2).padStart(8,'0')).join('')+'0000';
  bits=bits.slice(0,440);bits+='0'.repeat((8-bits.length%8)%8);
  const d=bits.match(/.{8}/g).map(x=>parseInt(x,2));for(let i=0;d.length<55;i++)d.push(i%2?17:236);
  const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;a<<=1;if(a&256)a^=285;b>>=1}return r};
  let gen=[1],root=1;
  for(let i=0;i<15;i++){const g=[...gen,0];gen.forEach((c,j)=>g[j+1]^=mul(c,root));gen=g;root=mul(root,2)}
  const rem=Array(15).fill(0);
  d.forEach(b=>{const f=b^rem.shift();rem.push(0);for(let i=0;i<15;i++)rem[i]^=mul(gen[i+1],f)});
  const all=d.concat(rem).map(x=>x.toString(2).padStart(8,'0')).join('');
  const N=29,m=Array.from({length:N},()=>Array(N).fill(null));
  const box=(cx,cy,r,light)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const X=cx+x,Y=cy+y;if(X>=0&&Y>=0&&X<N&&Y<N){const k=Math.max(Math.abs(x),Math.abs(y));m[Y][X]=light.includes(k)?0:1}}};
  box(3,3,4,[2,4]);box(N-4,3,4,[2,4]);box(3,N-4,4,[2,4]);box(22,22,2,[1]);
  for(let i=8;i<N-8;i++)m[6][i]=m[i][6]=1-i%2;
  const F=0x77C4,bit=i=>F>>i&1;
  for(let i=0;i<6;i++)m[i][8]=bit(i);
  m[7][8]=bit(6);m[8][8]=bit(7);m[8][7]=bit(8);
  for(let i=9;i<15;i++)m[8][14-i]=bit(i);
  for(let i=0;i<8;i++)m[8][N-1-i]=bit(i);
  for(let i=8;i<15;i++)m[N-15+i][8]=bit(i);
  m[N-8][8]=1;
  let k=0,up=true;
  for(let x=N-1;x>0;x-=2){
    if(x===6)x--;
    for(let j=0;j<N;j++){const y=up?N-1-j:j;for(const X of[x,x-1])if(m[y][X]===null)m[y][X]=(+all[k++]||0)^((X+y)%2?0:1)}
    up=!up;
  }
  return m;
}
/* вкладка «Ссылка»: адрес, QR и цифры */
function statsPane(box,p,url){
  const T=(a,b)=>lang==='ru'?a:b;
  const nums=[[Number(p.views)||0,T('Просмотров','Views')],[(p.links||[]).length,T('Ссылок','Links')]];
  box.innerHTML=`<div class="cd"><h3>${T('Твоя ссылка','Your link')}</h3><div class="mylink"><code>${esc(url)}</code><button type="button" id="lcopy">${T('Копировать','Copy')}</button></div><p><a href="/?home">${T('Посмотреть главную страницу →','View the landing page →')}</a></p></div>
  <div class="cd qrcd"><h3>QR-код</h3><canvas id="qrc" width="370" height="370"></canvas><a class="btn" id="qrdl" download="${esc(p.username)}-qr.png">${T('Скачать картинкой','Download PNG')}</a></div>
  <div class="cd"><h3>${T('Статистика','Stats')}</h3><div class="stnums">${nums.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></div>`;
  const copy=$('#lcopy',box);
  copy.onclick=()=>navigator.clipboard.writeText(url).then(()=>{copy.textContent='✓';setTimeout(()=>copy.textContent=T('Копировать','Copy'),1200)}).catch(()=>{});
  const m=qrMatrix(url),c=$('#qrc',box);if(!m){c.closest('.cd').remove();return}
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,370,370);x.fillStyle='#000';
  m.forEach((r,y)=>r.forEach((v,i)=>{if(v)x.fillRect(40+i*10,40+y*10,10,10)}));
  $('#qrdl',box).href=c.toDataURL('image/png');
}
/* что человек слушает в Spotify прямо сейчас (из статуса Discord) */
function spotifyCard(after,sp){
  let c=after.parentElement&&$('.spot',after.parentElement);
  if(!sp||!sp.timestamps){if(c)c.remove();return}
  if(!c){
    c=document.createElement('a');c.className='panel spot';c.target='_blank';c.rel='noopener noreferrer';
    c.innerHTML='<img alt=""><div><b></b><small></small><div class="spbar"><i></i></div><div class="sptm"><span></span><span></span></div></div>';
    after.after(c);
    const id=setInterval(()=>{if(!c.isConnected)return clearInterval(id);tick()},1000);
  }
  const fmt=ms=>{const x=Math.floor(ms/1000);return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
  const tick=()=>{const {start,end}=c.ts,len=end-start,pos=Math.max(0,Math.min(len,Date.now()-start)),[a,b]=c.querySelectorAll('.sptm span');a.textContent=fmt(pos);b.textContent=fmt(len);$('.spbar i',c).style.width=pos/len*100+'%'};
  c.ts=sp.timestamps;
  if(/^https:\/\/i\.scdn\.co\//.test(sp.album_art_url||''))$('img',c).src=sp.album_art_url;
  $('b',c).textContent=sp.song||'';$('small',c).textContent=sp.artist||'';
  if(/^\w+$/.test(sp.track_id||''))c.href='https://open.spotify.com/track/'+sp.track_id;
  tick();
}
/* m4a -> mp3 прямо в браузере; кодировщик подгружается только когда нужен */
async function toMp3(file,progress){
  if(!window.lamejs)await new Promise((ok,no)=>{const x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js';x.onload=ok;x.onerror=no;document.head.append(x)});
  const ctx=new OfflineAudioContext(2,1,44100),au=await ctx.decodeAudioData(await file.arrayBuffer());
  const ch=Math.min(2,au.numberOfChannels),enc=new lamejs.Mp3Encoder(ch,au.sampleRate,128),data=[],out=[];
  for(let c=0;c<ch;c++)data.push(au.getChannelData(c));
  const pcm=(c,i)=>{const src=data[c].subarray(i,i+1152),r=new Int16Array(src.length);for(let k=0;k<src.length;k++)r[k]=Math.max(-1,Math.min(1,src[k]))*32767;return r};
  for(let i=0,n=0;i<au.length;i+=1152,n++){
    out.push(ch===2?enc.encodeBuffer(pcm(0,i),pcm(1,i)):enc.encodeBuffer(pcm(0,i)));
    if(n%200===0){progress(Math.round(i/au.length*100));await new Promise(r=>setTimeout(r))}
  }
  out.push(enc.flush());
  return new File(out,file.name.replace(/\.m4a$/i,'.mp3'),{type:'audio/mpeg'});
}
const LAYOUTS=[['classic','Классика','Classic'],['card','Карточка','Card'],['modern','Модерн','Modern'],['portfolio','Портфолио','Portfolio']];
addEventListener('click',e=>{
  const b=e.target.closest('[data-ly]'),i=document.getElementById('s_layout');if(!b||!i)return;
  i.value=b.dataset.ly;document.querySelectorAll('[data-ly]').forEach(x=>x.classList.toggle('on',x===b));
  i.dispatchEvent(new Event('input',{bubbles:true}));
});
/* вкладки внутри вкладок: по одной на каждую карточку с заголовком */
function subTabs(main){
  main.querySelectorAll('.pane').forEach(p=>{
    const cards=[...p.querySelectorAll(':scope>.cd')].filter(c=>c.querySelector('h3'));if(cards.length<2)return;
    const bar=document.createElement('div');bar.className='subs';
    const open=n=>{cards.forEach((c,i)=>c.classList.toggle('sub-hide',i!==n));[...bar.children].forEach((b,i)=>b.classList.toggle('on',i===n))};
    cards.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c.querySelector('h3').textContent;b.onclick=()=>open(i);bar.append(b)});
    p.prepend(bar);open(0);
  });
}
/* вход и регистрация на весь экран */
function authUI(){
  const f=$('#f'),T=(a,b)=>lang==='ru'?a:b;
  f.insertAdjacentHTML('afterbegin',`<button type="button" class="ax" aria-label="${T('Закрыть','Close')}">✕</button><h2 class="at"></h2><div class="atabs"><button type="button" data-m="reg">${T('Регистрация','Sign up')}</button><button type="button" data-m="log">${T('Вход','Log in')}</button></div>`);
  f.dataset.art=T('Твоя страница.\nТвои правила.','Your page.\nYour rules.');
  const open=m=>{
    f.classList.add('pop');f.dataset.mode=m;f.querySelector('.rc')?.remove();
    $('.at',f).textContent=m==='log'?T('С возвращением','Welcome back'):T('Создай свою страницу','Create your page');
    f.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
    setTimeout(()=>$(m==='log'?'#e':'#u').focus(),350);
  };
  f.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>open(b.dataset.m));
  $('.ax',f).onclick=()=>f.classList.remove('pop');
  f.addEventListener('keydown',e=>{
    if(e.key==='Escape')f.classList.remove('pop');
    if(e.key==='Enter'&&f.dataset.mode==='log'&&e.target.tagName==='INPUT'){e.preventDefault();$('#log').click()}
  });
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const u=$('#claim').value.trim();if(u)$('#u').value=u;open(b.dataset.go)});
}
/* код из письма вместо ссылки */
function askCode(email){
  const f=$('#f'),T=(a,b)=>lang==='ru'?a:b;
  f.dataset.mode='code';$('.at',f).textContent=T('Введи код из письма','Enter the code we sent');
  const box=document.createElement('div');box.className='codebox';
  box.innerHTML=`<p>${esc(email)}</p><input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="••••••"><button type="button" id="otpok">${T('Подтвердить','Confirm')}</button><button type="button" id="otpre" class="ghost">${T('Отправить ещё раз','Resend')}</button><p id="otpm" role="status"></p>`;
  f.append(box);
  const say=x=>$('#otpm').textContent=x,otp=$('#otp');let busy=false;
  const check=async()=>{
    if(busy||otp.value.length<6)return;busy=true;
    const {error}=await sb.auth.verifyOtp({email,token:otp.value,type:'signup'});busy=false;
    if(error)return say(T('Неверный или устаревший код','Wrong or expired code'));
    location.href='/dashboard';
  };
  otp.oninput=()=>{otp.value=otp.value.replace(/\D/g,'')};
  otp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};
  $('#otpok').onclick=check;
  $('#otpre').onclick=async()=>{const {error}=await sb.auth.resend({type:'signup',email});say(error?error.message:T('Отправил','Sent'))};
  otp.focus();
}
/* забытый пароль: код из письма, потом новый пароль */
function askReset(email){
  const f=$('#f'),T=(a,b)=>lang==='ru'?a:b;
  f.dataset.mode='code';$('.at',f).textContent=T('Восстановление пароля','Reset password');
  const box=document.createElement('div');box.className='codebox rc';
  box.innerHTML=`<p>${T('Если такой аккаунт есть, мы отправили код на','If this account exists, we sent a code to')} ${esc(email)}</p><input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="••••••"><button type="button" id="otpok">${T('Подтвердить','Confirm')}</button><p id="otpm" role="status"></p>`;
  f.append(box);
  const otp=$('#otp',box),ok=$('#otpok',box);
  const check=async()=>{
    if(ok.disabled||otp.value.length<6)return;ok.disabled=true;
    const {error}=await sb.auth.verifyOtp({email,token:otp.value,type:'recovery'});
    if(error){ok.disabled=false;$('#otpm',box).textContent=T('Неверный или устаревший код','Wrong or expired code');return}
    await mfaGate(); // если включена 2FA, без кода из приложения пароль не сменить
    newPassword();
  };
  otp.oninput=()=>{otp.value=otp.value.replace(/\D/g,'')};
  otp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};
  ok.onclick=check;
  otp.focus();
}
function newPassword(){
  const T=(a,b)=>lang==='ru'?a:b;
  app.innerHTML=`<div class="center auth"><form id="np" class="card"><h3>${T('Новый пароль','New password')}</h3>
    <input id="npw" type="password" minlength="8" autocomplete="new-password" placeholder="${t('pass')}" required>
    <button type="submit">${t('save')}</button><p id="msg" role="status"></p></form></div>`;
  $('#npw').focus();
  $('#np').onsubmit=async e=>{
    e.preventDefault();
    const {error}=await sb.auth.updateUser({password:$('#npw').value});
    if(error){$('#msg').textContent=t('err')+error.message;return}
    location.href='/dashboard';
  };
}
function renderProfile(p,o={}){
  teardown();const gen=++renderGen,live=()=>gen===renderGen,pre=!!o.preview;
  const names=(Array.isArray(o.names)?o.names:[]).map(String).filter(n=>/^[a-z0-9_]{1,20}$/.test(n)).slice(0,10);
  const views=Number(o.views)||0;
  const F=cleanFx(p.fx),name=String(p.display_name||p.username||'?');
  F.discord=/^\d{15,21}$/.test(String(p.discord_id||''))?String(p.discord_id):'';
  if(!pre)document.title=name;
  const R=document.documentElement.style;
  R.setProperty('--ac',hex(p.accent));R.setProperty('--ff',FONTS[p.font]||FONTS.Syne);R.setProperty('--mw',WIDTH[F.width]||WIDTH.wide);
  R.setProperty('--bl',(+F.blur||0)+'px');R.setProperty('--br',Math.max(.05,1-(+F.dim||0)/100));
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','),po=F.opac/100,pbase=F.swap?F.tx:(F.bgc==='#000000'?'#0a0a0a':F.bgc),ptx=F.swap?F.bgc:F.tx;
  R.setProperty('--bg',F.bgc);R.setProperty('--bone',F.tx);R.setProperty('--ic',F.ic);R.setProperty('--fxc',F.fxc);
  R.setProperty('--mute',`color-mix(in srgb,${F.tx} 60%,transparent)`);R.setProperty('--ptx',ptx);R.setProperty('--pmute',`color-mix(in srgb,${ptx} 62%,transparent)`);
  R.setProperty('--pbg',F.grad?`linear-gradient(135deg,rgba(${rgb(F.g1)},${po}),rgba(${rgb(F.g2)},${po}))`:`rgba(${rgb(pbase)},${po})`);
  const bg=mediaUrl(p.bg_url),av=mediaUrl(p.avatar_url),mu=F.itu||mediaUrl(p.music_url),lk=(Array.isArray(p.links)?p.links:[]).filter(l=>l&&typeof l==='object'&&safeUrl(l.url)).slice(0,30);
  const isVid=/\.(mp4|webm)(\?|#|$)/i.test(bg),dcOn=/^\d{15,21}$/.test(F.discord);
  const ob=(Array.isArray(p.badges)?p.badges:[]).filter(k=>typeof k==='string'&&BADGE_META[k]&&!F.bhide.includes(k));
  const music=`<section class="panel" id="mp"><h2>${t('now')}</h2><div class="now"><div class="disc"></div><div><b id="trk"></b><small id="st">${t('pause')}</small></div></div>
    <canvas id="viz" width="600" height="64"></canvas><div class="ctrl"><button id="pp" aria-label="Play">▶</button><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Seek"><span class="time" id="tm">0:00</span>${F.volc?'<input type="range" id="vol" class="vol" min="0" max="100" value="70" aria-label="Volume">':''}</div></section>`;
  // в превью не перезагружаем фон, если он не поменялся (иначе видео мигает при каждой правке)
  const oldBg=pre?$('.bgm'):null,oldSrc=oldBg&&oldBg.getAttribute('src');if(oldBg)oldBg.remove();
  app.innerHTML=`<main class="prof ${F.swap?'sw':''} ${F.trail?'trail':''} ${F.lux?'lux':''} ly-${LAYOUTS.some(x=>x[0]===F.layout)?F.layout:'classic'} ${F.dcc?'dcc':''} ${F.ico?'ico':''}">
   ${bg?(isVid?`<video class="bgm" src="${esc(bg)}" autoplay muted loop playsinline></video>`:`<img class="bgm" src="${esc(bg)}" alt="">`):''}
   ${F.bgfx!=='none'?'<canvas id="fx"></canvas>':''}${F.grain?'<div class="grain"></div>':''}${F.aura?'<div class="aura"></div>':''}
   <div class="wrap">
    <header class="hero">
     <div class="avatar av-${F.avfx}" style="border-radius:${SHAPE[F.shape]||'50%'}">${av?`<img src="${esc(av)}" alt="">`:esc(name.slice(0,1).toUpperCase())}${dcOn?'<i class="sd" id="hdot"></i>':''}</div>
     <h1 class="${F.namefx!=='none'?'nx-'+F.namefx:''} ${F.glowN?'glow-n':''} ${p.font==='Shuffle'?'shf':''}">${esc(name)}</h1>
     ${Number(p.account_no)>0?`<span class="uid" title="${esc(t('uid_h'))}">${t('uid')} <b>#${Number(p.account_no).toLocaleString(lang)}</b></span>`:''}
     ${ob.length?`<div class="badges ${F.glowB?'glow-b':''}"><div class="bpanel">${ob.map(k=>badgeHtml(k)).join('')}</div></div>`:''}
     ${names.length?`<p class="aka">${t('aka')}: ${names.map(n=>`<a href="/${esc(n)}">${esc(n)}</a>`).join(' · ')}</p>`:''}
     ${F.type?'<p class="tw"></p>':''}
     ${p.bio?`<p class="b">${esc(p.bio)}</p>`:''}
     ${(F.loc||F.pron||F.occ)?`<p class="meta">${[F.loc&&'📍 '+esc(F.loc),F.pron&&esc(F.pron),F.occ&&esc(F.occ)].filter(Boolean).join(' · ')}</p>`:''}
    </header>
    <div class="grid">
     ${lk.length?`<section class="panel"><h2>${t('find')}</h2><nav class="links ls-${['solid','outline'].includes(F.lstyle)?F.lstyle:'glass'} ${F.mono?'mono':''} ${F.glowS?'glow-s':''}">${lk.map(l=>`<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span class="ic"><img src="https://www.google.com/s2/favicons?sz=64&domain=${esc(host(l.url))}" alt=""></span><span><b>${esc(l.label)}</b>${l.sub?`<em>${esc(l.sub)}</em>`:''}</span></a>`).join('')}</nav></section>`:''}
     <div class="g2" id="g2">${mu?music:''}</div>
     <div id="rbbox"></div>
     <div id="octbox"></div>
     <div class="g3" id="g3"></div>
    </div>
    <p class="foot">© ${new Date().getFullYear()} ${esc(name)} · <a href="/">niceui</a></p>
   </div></main>
   ${mu?`${pre?'':`<div id="gate"><button id="enter">${t('enter')}</button></div>`}<audio id="aud" src="${esc(mu)}" loop preload="${pre?'none':'auto'}"></audio>`:''}`;
  if(oldBg){const nb=$('.bgm');if(nb&&nb.getAttribute('src')===oldSrc)nb.replaceWith(oldBg)}
  extras(F,av,pre,mu);
  if(mu)player(F,pre);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(F.type)later(typer($('.tw'),F.type.split(/\n|\|/).map(s=>s.trim()).filter(Boolean).slice(0,6)));
  if(F.bgfx!=='none'&&!calm)later(bgfx($('#fx'),F.bgfx,F.fxc));
  if(F.cursor)later(cursor());
  let cur=null;
  const mm=e=>{
    R.setProperty('--mx',(e.clientX/innerWidth-.5)*2);R.setProperty('--my',(e.clientY/innerHeight-.5)*2);
    const pn=e.target.closest&&e.target.closest('.panel');
    if(cur&&cur!==pn)cur.style.transform='';
    cur=pn;if(!pn)return;
    const r=pn.getBoundingClientRect();pn.style.setProperty('--sx',e.clientX-r.left+'px');pn.style.setProperty('--sy',e.clientY-r.top+'px');
    if(F.tilt&&!calm)pn.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*6}deg)`;
  };
  document.addEventListener('mousemove',mm);later(()=>document.removeEventListener('mousemove',mm));
  widgets(F,views,live);
  const cu=mediaUrl(F.curl);
  if(cu&&/^[^"'()\\\s]+$/.test(cu)){const st=document.createElement('style');st.textContent=`body,body *{cursor:url("${cu}") 16 16,auto!important}`;document.head.append(st);later(()=>st.remove())}
  if(!pre&&F.anim&&!calm&&name.length){let n=1,dir=1;const iv=setInterval(()=>{document.title=name.slice(0,n)+'\u258f';n+=dir;if(n>name.length){dir=-1;n=name.length}else if(n<1){dir=1;n=1}},260);later(()=>clearInterval(iv))}
}

function player(F,pre){
  const a=$('#aud'),pp=$('#pp'),seek=$('#seek'),vx=$('#viz').getContext('2d'),ac=getComputedStyle(document.documentElement).getPropertyValue('--ac')||'#fff';
  $('#trk').textContent=F.track||'music';a.volume=.7;
  const ui=on=>{pp.textContent=on?'❚❚':'▶';$('#st').textContent=on?t('play'):t('pause');$('#mp').classList.toggle('playing',on)};
  const go=()=>a.play().then(()=>ui(true)).catch(()=>ui(false));
  if(!pre&&$('#enter'))$('#enter').onclick=()=>{$('#gate').classList.add('gone');go()};
  pp.onclick=()=>a.paused?go():(a.pause(),ui(false));
  if($('#vol'))$('#vol').oninput=e=>a.volume=e.target.value/100;
  seek.oninput=()=>{if(a.duration)a.currentTime=seek.value/1000*a.duration};
  const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
  a.ontimeupdate=()=>{if(a.duration)seek.value=a.currentTime/a.duration*1000;$('#tm').textContent=fmt(a.currentTime)};
  let ph=0,raf=0,alive=true;
  (function v(){if(!alive||!vx)return;vx.clearRect(0,0,600,64);vx.fillStyle=ac;const on=!a.paused;
    for(let i=0;i<48;i++){const h=on?Math.max(3,(.3+.25*Math.sin(ph+i*.5)+.2*Math.sin(ph*1.7+i))*60):3;vx.globalAlpha=.35+.65*h/60;vx.fillRect(i*12.5+2,64-h,8.5,h)}
    ph+=.12;raf=requestAnimationFrame(v)})();
  const lyx=window.Lyrics?Lyrics.attach(a,F.lrc,$('#mp'),F.track||'music',go,lang==='ru'):null;
  later(()=>{alive=false;cancelAnimationFrame(raf);a.pause();if(lyx)lyx()});
}

/* печатающийся текст; возвращает функцию остановки */
function typer(el,lines){
  if(!el||!lines.length)return()=>{};
  let i=0,j=0,d=0,tm=0,on=true;
  const s=()=>{if(!on)return;const w=lines[i];el.textContent=w.slice(0,j);
    if(!d&&j===w.length){d=1;tm=setTimeout(s,1400);return}
    if(d&&j===0){d=0;i=(i+1)%lines.length}
    j+=d?-1:1;tm=setTimeout(s,d?35:70)};
  s();
  return()=>{on=false;clearTimeout(tm)};
}

/* фоновые эффекты: rain / snow / stars / particles.
   small=true — маленький превью-холст в редакторе; col — цвет или функция, возвращающая цвет; возвращает функцию остановки */
function bgfx(c,kind,col,small){
  const x=c&&c.getContext&&c.getContext('2d');if(!x)return()=>{};
  let W=0,H=0,raf=0,on=true;
  const rs=()=>{W=c.width=small?c.clientWidth:innerWidth;H=c.height=small?c.clientHeight:innerHeight};rs();
  if(!small)addEventListener('resize',rs);
  const base={rain:150,snow:110,stars:130,particles:70}[kind]||0,n=small?Math.max(10,Math.round(base*.22)):base,sp=small?.45:1;
  const P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),t:Math.random()*6.28,vx:(Math.random()-.5)*.3,vy:Math.random()*.4+.1}));
  const color=typeof col==='function'?col:()=>col;
  (function f(){if(!on)return;
    x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=color();
    for(const p of P){
      if(kind==='rain'){p.y+=(9+p.z*10)*sp;p.x-=1.5*sp;if(p.y>H){p.y=-20;p.x=Math.random()*(W+40)}x.globalAlpha=.22+p.z*.4;x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+1.5*sp,p.y-(10+p.z*14)*sp);x.stroke()}
      else if(kind==='snow'){p.y+=(.6+p.z*1.4)*sp;p.t+=.02;p.x+=Math.sin(p.t)*.5*sp;if(p.y>H){p.y=-5;p.x=Math.random()*W}x.globalAlpha=.45+p.z*.45;x.beginPath();x.arc(p.x,p.y,(1+p.z*2.2)*(small?.7:1),0,7);x.fill()}
      else if(kind==='stars'){p.t+=.03;x.globalAlpha=.2+.8*Math.abs(Math.sin(p.t));x.beginPath();x.arc(p.x,p.y,(.4+p.z*1.4)*(small?.8:1),0,7);x.fill()}
      else{p.x+=p.vx*sp;p.y+=p.vy*sp;if(p.y>H)p.y=-5;if(p.x<0||p.x>W)p.vx*=-1;x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,(p.z*1.8+.4)*(small?.8:1),0,7);x.fill()}
    }
    raf=requestAnimationFrame(f)})();
  return()=>{on=false;cancelAnimationFrame(raf);if(!small)removeEventListener('resize',rs)};
}

/* курсор-след за мышью; возвращает функцию остановки */
function cursor(){
  document.body.classList.add('cc');const a=document.createElement('i'),b=document.createElement('i');a.id='c1';b.id='c2';document.body.append(a,b);
  let X=0,Y=0,x=0,y=0,raf=0,on=true;
  const mv=e=>{X=e.clientX;Y=e.clientY;a.style.transform=`translate(${X}px,${Y}px)`};addEventListener('mousemove',mv);
  (function f(){if(!on)return;x+=(X-x)*.18;y+=(Y-y)*.18;b.style.transform=`translate(${x}px,${y}px)`;raf=requestAnimationFrame(f)})();
  return()=>{on=false;cancelAnimationFrame(raf);removeEventListener('mousemove',mv);a.remove();b.remove();document.body.classList.remove('cc')};
}

/* ---------- виджеты ---------- */
function widgets(F,views,live){
  const P=(host,title,h)=>{if(!live())return null;const s=document.createElement('section');s.className='panel';s.innerHTML=`<h2>${title}</h2>${h}`;$(host).append(s);return s};
  const stat=(n,l)=>`<div class="stat"><b>${esc(n)}</b><small>${esc(l)}</small></div>`;
  const nf=n=>{n=Number(n)||0;return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':String(n)};
  if(/^\d{15,21}$/.test(F.discord)){
    const w=P('#g2',t('dcs'),'<div class="who"><div class="dav"><img alt=""><i class="dot"></i></div><div><b>Discord</b><em class="hdl"></em><small></small></div></div><div class="dcr"></div>');
    if(w){
      const im=$('img',w),dt=$('.dot',w),nm=$('b',w),st=$('small',w);
      const go=()=>jget('https://api.lanyard.rest/v1/users/'+F.discord,25000).then(j=>{
        if(!live())return;
        if(!j.success){st.textContent=t('dc_off');return}
        const d=j.data,u=d.discord_user,acts=d.activities||[],game=acts.find(a=>a.type===0),cs=acts.find(a=>a.type===4);
        nm.textContent=u.global_name||u.username;
        const hav=$('.avatar');
        if(hav&&F.dca&&u.avatar&&/^\w+$/.test(u.avatar)){let ai=$('img:not(.deco)',hav);if(!ai){[...hav.childNodes].forEach(n=>n.nodeType===3&&n.remove());ai=document.createElement('img');ai.alt='';hav.prepend(ai)}ai.src='https://cdn.discordapp.com/avatars/'+u.id+'/'+u.avatar+'.png?size=256'}
        const dd=u.avatar_decoration_data;
        if(hav&&F.dcd&&dd&&/^\w+$/.test(dd.asset||'')&&!$('.deco',hav)){const di=document.createElement('img');di.className='deco';di.alt='';di.src='https://cdn.discordapp.com/avatar-decoration-presets/'+dd.asset+'.png?size=240&passthrough=true';hav.append(di)}
        if(u.avatar&&/^\w+$/.test(u.avatar))im.src='https://cdn.discordapp.com/avatars/'+u.id+'/'+u.avatar+'.png?size=128';else im.style.display='none';
        const status=['online','idle','dnd','offline'].includes(d.discord_status)?d.discord_status:'offline';
        dt.className='dot '+status;const hd=$('#hdot');if(hd)hd.className='sd '+status;
        spotifyCard(w,d.listening_to_spotify?d.spotify:null);
        const ex=d.listening_to_spotify&&d.spotify?'♪ '+d.spotify.song+' — '+d.spotify.artist:game?t('playing')+' '+game.name:cs&&cs.state?cs.state:'';
        st.textContent=t(status)+(ex?' · '+ex:'');
        const rows=$('.dcr',w),add=(k,v,wide)=>{v=String(v||'').slice(0,120);if(!v)return;const r=document.createElement('div'),a=document.createElement('span'),b=document.createElement('span');a.className='k';b.className='v';a.textContent=k;b.textContent=v;r.append(a,b);if(wide)r.className='dcw';rows.append(r)};
        rows.textContent='';$('.hdl',w).textContent='@'+u.username;
        const okId=/^\d{15,21}$/.test(String(u.id));
        try{if(okId)add(t('dc_created'),new Date(Number((BigInt(u.id)>>22n)+1420070400000n)).toLocaleDateString(lang,{year:'numeric',month:'short',day:'numeric'}))}catch(_){}
        add(t('dc_plat'),[d.active_on_discord_desktop&&t('dc_desk'),d.active_on_discord_mobile&&t('dc_mob'),d.active_on_discord_web&&t('dc_web')].filter(Boolean).join(' · '));
        add(t('dc_cs'),cs&&cs.state?((cs.emoji&&cs.emoji.name&&!cs.emoji.id?cs.emoji.name+' ':'')+cs.state):'',1);
        add(t('dc_act'),game?[game.name,game.details,game.state].filter(Boolean).join(' · '):'',1);
        add(t('dc_spo'),d.listening_to_spotify&&d.spotify?d.spotify.song+' — '+d.spotify.artist:'',1);
        add('ID',okId?u.id:'',1);
      }).catch(()=>{});
      go();const iv=setInterval(go,30000);later(()=>clearInterval(iv));
    }
  }
  if(/^[a-z0-9-]{2,32}$/i.test(F.dsv))jget('/api/invite?code='+F.dsv,300000).then(s=>{
    if(!live()||!s||!s.name)return;
    const w=P('#g2','Discord',`<div class="dsv"><img alt=""><div><b></b><small><i class="on"></i><span></span><i></i><span></span></small></div><a href="https://discord.gg/${F.dsv}" target="_blank" rel="noopener noreferrer">${lang==='ru'?'Войти':'Join'}</a></div>`);
    if(!w)return;
    const img=$('img',w),[a,b]=w.querySelectorAll('small span');
    if(/^\d{15,21}$/.test(s.id)&&/^\w+$/.test(s.icon||''))img.src='https://cdn.discordapp.com/icons/'+s.id+'/'+s.icon+'.png?size=128';else img.remove();
    $('b',w).textContent=s.name;
    a.textContent=Number(s.online||0).toLocaleString(lang)+(lang==='ru'?' в сети':' Online');
    b.textContent=Number(s.members||0).toLocaleString(lang)+(lang==='ru'?' участников':' Members');
  }).catch(()=>{});
  if(/^\d{1,12}$/.test(F.rb)){
    const j=p=>jget('https://'+p);
    Promise.all([j('users.roproxy.com/v1/users/'+F.rb),j('friends.roproxy.com/v1/users/'+F.rb+'/friends/count'),j('friends.roproxy.com/v1/users/'+F.rb+'/followers/count'),j('friends.roproxy.com/v1/users/'+F.rb+'/followings/count'),
      j('thumbnails.roproxy.com/v1/users/avatar?userIds='+F.rb+'&size=420x420&format=Png&isCircular=false')]).then(([u,fr,fo,fi,th])=>{
      if(!live()||!u||!u.name)return;
      const w=P('#rbbox','Roblox',`<div class="rb"><img class="big" alt=""><div><h3></h3><p class="sub"></p><div class="stats">${stat(nf(fr.count),t('fri'))}${stat(nf(fo.count),t('fol'))}${stat(nf(fi.count),t('fing'))}</div><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.roblox.com/users/${F.rb}/profile">${t('vrb')}</a></div></div>`);
      if(!w)return;
      const i=th&&th.data&&th.data[0]&&safeUrl(th.data[0].imageUrl);if(i)$('.big',w).src=i;else $('.big',w).style.display='none';
      $('h3',w).textContent=u.displayName||u.name;$('.sub',w).textContent='@'+u.name+' · '+t('joined')+' '+new Date(u.created).getFullYear();
    }).catch(()=>{});
  }
  if(/^\d{1,12}$/.test(F.oct))jget('/api/octane?id='+F.oct).then(u=>{
    if(!live()||!u||!u.name)return;
    const w=P('#octbox','Octane',`<div class="rb"><img class="big" alt=""><div><h3></h3><p class="sub"></p><a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://octane.wtf/users/${F.oct}/profile">${lang==='ru'?'Профиль Octane':'View Octane profile'}</a></div></div>`);
    if(!w)return;
    const img=$('.big',w);img.onerror=()=>img.style.display='none';img.src='/api/octane/avatar?id='+F.oct;
    $('h3',w).textContent=(u.displayName||u.name)+(u.hasVerifiedBadge?' ✔':'');
    $('.sub',w).textContent='@'+u.name+' · '+t('joined')+' '+new Date(u.created).getFullYear();
  }).catch(()=>{});
  if(F.clock){
    const w=P('#g3',t('time'),'<div class="clock"><span></span><small></small></div><p class="sub"></p>');
    if(w){
      const a=$('.clock span',w),s=$('.clock small',w),d=$('.sub',w);let iv=0;
      const tick=()=>{try{const n=new Date(),o={timeZone:F.tz},[h,m,sec]=new Intl.DateTimeFormat('en-GB',{...o,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(n).split(':');
        a.textContent=h+':'+m;s.textContent=sec;d.textContent=new Intl.DateTimeFormat(lang,{...o,weekday:'long',day:'numeric',month:'long'}).format(n)+' · '+F.tz.replace('_',' ')}catch(e){w.remove();clearInterval(iv)}};
      iv=setInterval(tick,1000);tick();later(()=>clearInterval(iv));
    }
  }
  if(/^[a-z0-9-]{1,39}$/i.test(F.gh))jget('https://api.github.com/users/'+F.gh).then(u=>{
    if(!live()||!u.login)return;
    const w=P('#g3','GitHub',`<div class="who"><img alt=""><div><b></b><small></small></div></div><div class="stats">${stat(u.public_repos,t('repos'))}${stat(u.followers,t('fol'))}${stat(u.following,t('fing'))}</div>`);
    if(!w)return;
    $('img',w).src=safeUrl(u.avatar_url);$('b',w).textContent=u.login;$('small',w).textContent=u.bio||'';
  }).catch(()=>{});
  // реальные просмотры: число приходит с сервера (1 человек = 1 просмотр в час)
  F.games.split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(a=>a[0]&&a[1]).slice(0,6).forEach(([g,n,info,link])=>{
    const u=link?safeUrl(link):'';
    P('#g3',esc(g.slice(0,30)),`<div class="game"><b>${esc(n.slice(0,30))}</b>${info?`<small>${esc(info.slice(0,80))}</small>`:''}${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${lang==='ru'?'Открыть профиль':'Open profile'}</a>`:''}</div>`);
  });
  if(F.vis)P('#g3',t('vtitle'),`<div class="clock"><span id="vwc">${esc(views.toLocaleString(lang))}</span></div><p class="sub">${t('vish')}</p>`);
}

/* ---------- лидерборд ---------- */
async function leaderboard(){
  const T=(a,b)=>lang==='ru'?a:b;
  const TABS=[[0,T('За всё время','All time'),T('за всё время','of all time')],[30,T('За месяц','Month'),T('за последние 30 дней','in the last 30 days')],[7,T('За неделю','Week'),T('за последние 7 дней','in the last 7 days')]];
  document.title=T('Рейтинг','Leaderboard')+' · niceui';
  app.innerHTML=`<main class="top50"><a class="shop-back" href="/?home">← ${T('На главную','Home')}</a>
    <header class="lb-head"><h1>${T('Рейтинг по просмотрам','Views leaderboard')}</h1><p id="lbsub"></p><p id="lbme" class="lb-me"></p>
    <div class="lb-tabs">${TABS.map(([d,n])=>`<button type="button" data-d="${d}">${n}</button>`).join('')}</div></header>
    <div class="lb-cols"><b>#</b><span>${T('Профиль','Profile')}</span><em>${T('Просмотры','Views')}</em></div><ol id="lbl"></ol></main>`;
  let gen=0;
  const show=async days=>{
    const g=++gen,list=$('#lbl');
    app.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',+b.dataset.d===days));
    $('#lbsub').textContent=T('Топ-50 профилей по просмотрам ','Top 50 profiles by views ')+TABS.find(x=>x[0]===days)[2]+'.';
    list.innerHTML='<li class="mute">…</li>';
    $('#lbme').textContent='';
    sb.rpc('my_rank',{p_days:days}).then(r=>{const me=$('#lbme');if(g===gen&&me&&r.data)me.textContent=T(`Ты на ${r.data} месте`,`Your place: #${r.data}`)});
    const {data,error}=await(days?sb.rpc('leaderboard_top',{p_days:days})
      :sb.from('profiles').select('username,display_name,avatar_url,views').eq('banned',false).order('views',{ascending:false}).limit(50));
    if(g!==gen)return; // пока грузили, нажали другую вкладку
    if(error){console.error(error);list.innerHTML=`<li class="mute">${T('Не удалось загрузить рейтинг.','Could not load the leaderboard.')}</li>`;return}
    list.innerHTML=(data||[]).map((p,i)=>{
      const n=p.display_name||p.username,av=mediaUrl(p.avatar_url);
      return `<li><a href="/${encodeURIComponent(p.username)}"><b class="pos">${i+1}</b>${av?`<img src="${esc(av)}" alt="" loading="lazy">`:`<i>${esc(n.slice(0,1).toUpperCase())}</i>`}<span><strong>${esc(n)}</strong><small>@${esc(p.username)}</small></span><em>${(Number(p.views)||0).toLocaleString(lang)}</em></a></li>`}).join('')
      ||`<li class="mute">${T('За этот период просмотров пока нет.','No views in this period yet.')}</li>`;
  };
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>show(+b.dataset.d));
  await show(0);
}
/* ---------- аналитика ---------- */
async function analytics(box,uid){
  const T=(a,b)=>lang==='ru'?a:b,day=k=>new Date(Date.now()-k*864e5).toISOString().slice(0,10);
  const [{data:p},{data:rows,error}]=await Promise.all([
    sb.from('profiles').select('views').eq('id',uid).maybeSingle(),
    sb.from('views_daily').select('day,n').eq('user_id',uid).gte('day',day(29))]);
  const m=new Map((rows||[]).map(r=>[r.day,Number(r.n)])),days=Array.from({length:30},(_,i)=>day(29-i)),v=days.map(d=>m.get(d)||0);
  const sum=a=>a.reduce((x,y)=>x+y,0),max=Math.max(1,...v);
  const nums=[[v[29],T('Сегодня','Today')],[sum(v.slice(-7)),T('7 дней','7 days')],[sum(v),T('30 дней','30 days')],[Number(p&&p.views)||0,T('Всего','All time')]];
  box.innerHTML=`<div class="cd"><h3>${T('Просмотры','Views')}</h3><div class="stnums">${nums.map(([n,l],i)=>`<div><b>${error&&i<3?'—':n.toLocaleString(lang)}</b><span>${l}</span></div>`).join('')}</div></div>
  <div class="cd"><h3>${T('По дням (UTC)','By day (UTC)')}</h3>${error?`<p class="mute">${T('История не подключена: выполни analytics.sql в Supabase.','No history yet: run analytics.sql in Supabase.')}</p>`:`<div class="bars">${v.map((n,i)=>`<i style="height:${Math.max(2,n/max*100)}%" title="${days[i]}: ${n}"></i>`).join('')}</div>`}</div>
  <p><a href="/leaderboard">${T('Рейтинг профилей','Leaderboard')}</a> | <a href="/?home">${T('Главная','Home')}</a></p>`;
  const {data:cl,error:ce}=await sb.rpc('my_clicks');
  if(!ce)box.querySelector('.cd:last-of-type').insertAdjacentHTML('afterend',`<div class="cd"><h3>${T('Клики по ссылкам','Link clicks')}</h3>${(cl||[]).map(c=>`<div class="clk"><span>${esc(c.url)}</span><b>${Number(c.n).toLocaleString(lang)}</b></div>`).join('')||`<p class="mute">${T('Кликов пока нет.','No clicks yet.')}</p>`}</div>`);
}
/* ---------- снег на всём сайте ---------- */
if(window===window.top&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const c=document.createElement('canvas');c.id='snowfx';c.setAttribute('aria-hidden','true');document.body.append(c);bgfx(c,'snow','#fff');
}

/* ---------- поиск песен (iTunes) ---------- */
function musicPick(){
  const ru=lang==='ru',q=$('#mq'),box=$('#mres');
  const set=(url,title)=>{$('#itu').value=url;const tr=$('#tr');tr.value=title.slice(0,60);tr.dispatchEvent(new Event('input',{bubbles:true}))};
  const find=async()=>{
    const term=q.value.trim();if(!term)return;box.textContent='…';
    try{
      const r=await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=8&country=ru&term='+encodeURIComponent(term));
      const list=((await r.json()).results||[]).filter(s=>ituUrl(s.previewUrl));
      box.textContent=list.length?'':(ru?'Ничего не найдено':'Nothing found');
      list.forEach(s=>{const b=document.createElement('button');b.type='button';b.className='ghost sm';b.textContent=s.artistName+' — '+s.trackName;
        b.onclick=()=>{set(s.previewUrl,b.textContent);box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};box.append(b)});
    }catch(e){box.textContent=ru?'Поиск не ответил, попробуй ещё раз':'Search failed, try again'}
  };
  $('#mgo').onclick=find;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find()}};
  $('#moff').onclick=()=>set('','');
}

/* ---------- запуск ---------- */
if(!path)home().catch(fail);
else if(path==='dashboard')dash().catch(fail);
else if(path==='preview')previewPage();
else if(path==='admin')adminPage().catch(fail);
else if(path==='leaderboard')leaderboard().catch(fail);
else if(/^[a-z0-9_]{1,20}\/shop$/.test(path))shopPage(path.split('/')[0]).catch(fail);
else profile(path).catch(fail);
