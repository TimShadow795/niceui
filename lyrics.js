/* Караоке: буквы из частиц + строка с подсветкой слов. Формат: LRC, можно с метками слов <мм:сс.сс> */
(()=>{
const sec=(m,s)=>+m*60+parseFloat(s);
const stamp=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=(t-m*60).toFixed(2);return String(m).padStart(2,'0')+':'+s.padStart(5,'0')};
function parse(src){
  const L=[];
  for(const row of String(src||'').split('\n')){
    const m=row.match(/^\s*\[(\d{1,3}):(\d{1,2}(?:\.\d+)?)\](.*)$/);if(!m)continue;
    const t=sec(m[1],m[2]),tags=[...m[3].matchAll(/<(\d{1,3}):(\d{1,2}(?:\.\d+)?)>\s*([^<]*)/g)];
    const words=tags.map(x=>({w:x[3].trim(),t:sec(x[1],x[2])})).filter(x=>x.w);
    const text=words.length?words.map(x=>x.w).join(' '):m[3].trim();
    L.push({t,text,words});
  }
  L.sort((a,b)=>a.t-b.t);
  L.forEach((l,i)=>{
    const next=L[i+1]?L[i+1].t:l.t+5;
    l.end=next;
    if(!l.words.length&&l.text){
      const w=l.text.split(/\s+/),len=w.reduce((n,x)=>n+x.length+1,0);
      const dur=Math.min(next-l.t,len*.14+.6);let at=l.t;
      l.words=w.map(x=>{const o={w:x,t:at};at+=dur*(x.length+1)/len;return o});
    }
    l.words.forEach((x,k)=>x.e=l.words[k+1]?l.words[k+1].t:Math.min(next,x.t+.9));
  });
  return L;
}

const CSS=`.lyx{position:fixed;inset:0;z-index:80;background:radial-gradient(60% 60% at 60% 45%,#232326,#050506 75%);color:#fff;font-family:Syne,system-ui,sans-serif}
.lyx canvas{position:absolute;inset:0;width:100%;height:100%}
.lyx .top{position:absolute;left:1.2rem;right:1.2rem;top:1rem;display:flex;justify-content:space-between;align-items:center;gap:1rem}
.lyx .top b{font-size:.95rem}
.lyx button{width:auto;margin:0;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.14);border-radius:999px;cursor:pointer;padding:.55rem 1rem;font:inherit}
.lyx .line{position:absolute;left:1rem;right:1rem;bottom:5.6rem;text-align:center;font-weight:700;font-size:clamp(1rem,2.2vw,1.45rem)}
.lyx .line span{all:unset;opacity:.32;margin:0 .18em;transition:opacity .2s,text-shadow .2s}
.lyx .line span.on{opacity:1}.lyx .line span.now{text-shadow:0 0 14px #fff}
.lyx .bar{position:absolute;left:50%;bottom:1.4rem;transform:translateX(-50%);width:min(760px,94vw);display:flex;align-items:center;gap:.8rem;font-size:.75rem}
.lyx .bar input{flex:1;min-width:0;accent-color:#fff}
.lyx-btn{width:auto;margin:.6rem 0 0;padding:.45rem 1rem;border-radius:999px;background:rgba(255,255,255,.08);color:inherit;border:1px solid rgba(255,255,255,.18);cursor:pointer;font:inherit}`;
let styled=0;
const style=()=>{if(!styled++){const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}};

function show(a,L,title,play){
  style();
  const el=document.createElement('div');el.className='lyx';
  el.innerHTML='<canvas></canvas><div class="top"><b></b><button data-x>✕ esc</button></div><div class="line"></div><div class="bar"><button data-p></button><span></span><input type="range" min="0" max="1000" value="0" aria-label="Seek"><span></span></div>';
  document.body.append(el);
  const c=el.querySelector('canvas'),g=c.getContext('2d'),line=el.querySelector('.line'),btn=el.querySelector('[data-p]'),seek=el.querySelector('input'),[t0,t1]=el.querySelectorAll('.bar span');
  el.querySelector('b').textContent=title;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W,H,P=[],cur=-2,raf=0,spans=[],boxes=[],prev=[],shake=0,boost=0,mx=-1e4,my=-1e4;
  const rings=[],sparks=[],stars=Array.from({length:220},()=>({x:Math.random()-.5,y:Math.random()-.5,z:Math.random()}));
  const glow=document.createElement('canvas');glow.width=glow.height=32;
  {const q=glow.getContext('2d'),gr=q.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,32,32)}
  const move=e=>{mx=e.clientX;my=e.clientY};el.onpointermove=move;el.onpointerleave=()=>{mx=my=-1e4};
  /* удар по слову: буквы разлетаются и собираются обратно, идёт волна */
  const hit=k=>{const b=boxes.find(b=>b.k===k);if(!b)return;const cx=b.x+b.n/2;
    for(const p of P)if(p.w===k){const an=Math.atan2(p.ty-b.y,p.tx-cx)+Math.random()-.5,v=4+Math.random()*9;p.vx+=Math.cos(an)*v;p.vy+=Math.sin(an)*v}
    rings.push({x:cx,y:b.y,r:b.n*.3,a:.55});shake=7;boost=1};
  const off=document.createElement('canvas'),o=off.getContext('2d',{willReadFrequently:true});
  const resize=()=>{W=c.width=off.width=innerWidth;H=c.height=off.height=innerHeight;cur=-2};
  const build=i=>{
    const l=L[i];line.textContent='';spans=[];boxes=[];prev=[];
    if(!calm)for(const p of P){p.vx+=(Math.random()-.5)*22;p.vy+=(Math.random()-.5)*22}
    if(!l||!l.words.length){for(const p of P){p.w=-1}return}
    l.words.forEach(x=>{const s=document.createElement('span');s.textContent=x.w;line.append(s,' ');spans.push(s)});
    let size=Math.min(W/7,190),rows;
    const wrap=()=>{o.font=`800 ${size}px Syne, sans-serif`;rows=[[]];let wd=0;
      l.words.forEach((x,k)=>{const n=o.measureText(x.w+' ').width;if(wd+n>W*.9&&rows.at(-1).length){rows.push([]);wd=0}rows.at(-1).push(k);wd+=n})};
    for(wrap();(rows.length*size*1.1>H*.55||l.words.some(x=>o.measureText(x.w).width>W*.92))&&size>24;size*=.9)wrap();
    o.clearRect(0,0,W,H);o.textBaseline='middle';o.fillStyle='#fff';
    rows.forEach((r,ri)=>{
      const y=H*.42+(ri-(rows.length-1)/2)*size*1.1;
      let x=(W-o.measureText(r.map(k=>l.words[k].w).join(' ')).width)/2;
      r.forEach(k=>{const w=l.words[k].w,n=o.measureText(w).width;o.fillText(w,x,y);boxes.push({k,x,y,n});x+=o.measureText(w+' ').width});
    });
    const data=o.getImageData(0,0,W,H).data,pts=[];
    let step=Math.max(3,Math.round(size/30));
    for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){
      if(data[(y*W+x)*4+3]<140)continue;
      const b=boxes.find(b=>x>=b.x-4&&x<=b.x+b.n+4&&Math.abs(y-b.y)<size*.62);
      pts.push([x+(Math.random()-.5)*step*1.2,y+(Math.random()-.5)*step*1.2,b?b.k:0]);
    }
    for(let k=pts.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[pts[k],pts[j]]=[pts[j],pts[k]]}
    const n=Math.min(pts.length,9000);
    while(P.length<n)P.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,a:0});
    P.forEach((p,k)=>{if(k<n){[p.tx,p.ty,p.w]=pts[k]}else p.w=-1});
  };
  const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
  const frame=()=>{
    const t=a.currentTime;let i=-1;while(i+1<L.length&&L[i+1].t<=t+.15)i++;
    if(i!==cur){cur=i;build(i)}
    const l=L[i],state=(l?l.words:[]).map(x=>t>=x.e?2:t>=x.t?1:0);
    if(!calm)state.forEach((s,k)=>{if(s===1&&prev[k]===0)hit(k)});prev=state;
    spans.forEach((s,k)=>s.className=state[k]===1?'on now':state[k]===2?'on':'');
    g.setTransform(1,0,0,1,0,0);
    if(calm)g.clearRect(0,0,W,H);
    else{g.globalCompositeOperation='destination-out';g.globalAlpha=.42;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
    g.fillStyle=g.strokeStyle='#fff';
    if(!calm){
      /* звёзды летят навстречу, на каждом слове ускоряются */
      boost*=.92;shake*=.86;
      for(const s of stars){
        if(!a.paused)s.z-=.0016+boost*.014;
        if(s.z<=.05){s.x=Math.random()-.5;s.y=Math.random()-.5;s.z=1}
        const x=W/2+s.x/s.z*W*.6,y=H/2+s.y/s.z*H*.6,r=(1-s.z)*2.4;
        g.globalAlpha=(1-s.z)*.6;g.fillRect(x,y,r,r);
      }
      const z=1+shake*.003;
      g.setTransform(z,0,0,z,W/2*(1-z)+(Math.random()-.5)*shake,H/2*(1-z)+(Math.random()-.5)*shake);
    }
    let n=0;
    for(const p of P){
      let goal=0,r=1.9,s=0;
      if(p.w>=0){
        if(calm){p.x=p.tx;p.y=p.ty}else{
          const dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<8100&&d>1){const f=(90-Math.sqrt(d))/Math.sqrt(d)*.09;p.vx+=dx*f;p.vy+=dy*f}
          p.vx=(p.vx+(p.tx-p.x)*.035)*.8;p.vy=(p.vy+(p.ty-p.y)*.035)*.8;p.x+=p.vx+Math.random()*.6-.3;p.y+=p.vy+Math.random()*.6-.3}
        s=state[p.w];goal=s===1?1:s===2?.78:.13;
        if(s===1){r=Math.random()<.05?3.6:2.3;
          if(!calm&&sparks.length<220&&Math.random()<.004)sparks.push({x:p.x,y:p.y,vx:(Math.random()-.5)*2,vy:-Math.random()*2.5-.5,a:1})}
      }else{p.x+=p.vx*=.98;p.y+=(p.vy+=.03)}
      p.a+=(goal-p.a)*.14;
      if(p.a<.03)continue;
      g.globalAlpha=p.a;g.fillRect(p.x,p.y,r,r);
      if(s===1&&!(n++%9)){g.globalCompositeOperation='lighter';g.globalAlpha=.3;g.drawImage(glow,p.x-15,p.y-15);g.globalCompositeOperation='source-over'}
    }
    for(let k=sparks.length-1;k>=0;k--){const q=sparks[k];q.x+=q.vx;q.y+=q.vy;q.vy+=.02;q.a-=.018;
      if(q.a<=0){sparks.splice(k,1);continue}g.globalAlpha=q.a;g.fillRect(q.x,q.y,2,2)}
    for(let k=rings.length-1;k>=0;k--){const q=rings[k];q.r+=14;q.a*=.88;
      if(q.a<.02){rings.splice(k,1);continue}g.globalAlpha=q.a;g.lineWidth=2;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.stroke()}
    btn.textContent=a.paused?'▶':'❚❚';t0.textContent=fmt(t);t1.textContent=fmt(a.duration);
    if(a.duration&&document.activeElement!==seek)seek.value=t/a.duration*1000;
    raf=requestAnimationFrame(frame);
  };
  const close=()=>{cancelAnimationFrame(raf);removeEventListener('resize',resize);removeEventListener('keydown',key);el.remove()};
  const key=e=>{if(e.key==='Escape')close()};
  btn.onclick=()=>a.paused?play():a.pause();
  seek.oninput=()=>{if(a.duration)a.currentTime=seek.value/1000*a.duration};
  seek.onchange=()=>seek.blur();
  el.querySelector('[data-x]').onclick=close;
  addEventListener('resize',resize);addEventListener('keydown',key);
  resize();if(a.paused)play();
  (document.fonts?document.fonts.load('800 100px Syne'):Promise.resolve()).finally(()=>{if(el.isConnected)frame()});
  return close;
}

function attach(a,src,host,title,play,ru){
  const L=parse(src);if(!L.length||!a||!host)return()=>{};
  style();
  const b=document.createElement('button');b.type='button';b.className='lyx-btn';b.textContent=ru?'🎤 Текст песни':'🎤 Lyrics';
  let close=null;b.onclick=()=>{close=show(a,L,title,play)};host.append(b);
  return()=>{if(close)close()};
}

/* обычный текст (например с Genius): убираем ссылки, заголовки [Куплет] и старые метки времени */
const clean=src=>String(src||'').split('\n').map(r=>r.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/<\d+:[\d.]+>\s*/g,'').replace(/^\s*\[\d+:[\d.]+\]/,'').trim()).filter(r=>r&&!/^\[[^\]]*\]$/.test(r));

/* разметка тапами: песня играет, на начале каждой строки жмёшь пробел или кнопку */
function tap(lines,url,done,ru){
  style();
  const T=(r,e)=>ru?r:e,el=document.createElement('div');el.className='lyx';
  el.innerHTML=`<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2rem;padding:1rem;text-align:center"><small data-n></small><p data-l style="margin:0;font-size:clamp(1.3rem,4vw,2.4rem);font-weight:800"></p><p data-nx style="margin:0;opacity:.35"></p><button data-t style="font-size:1.2rem;padding:1rem 2.4rem"></button><div style="display:flex;gap:.6rem"><button data-b>${T('↶ Назад','↶ Back')}</button><button data-x>${T('Отмена','Cancel')}</button></div></div>`;
  document.body.append(el);
  const $=s=>el.querySelector(s),a=new Audio(url),times=[];
  const draw=()=>{const i=times.length;$('[data-n]').textContent=(i+1)+' / '+lines.length;$('[data-l]').textContent=lines[i];$('[data-nx]').textContent=lines[i+1]||'';
    $('[data-t]').textContent=a.paused?T('▶ Включить песню','▶ Play'):T('Строка началась (пробел)','Line starts (space)')};
  const close=()=>{a.pause();removeEventListener('keydown',key,true);el.remove()};
  const hit=()=>{
    if(a.paused){a.play().then(draw).catch(()=>{$('[data-n]').textContent=T('Файл не играет','Cannot play the file')});return}
    times.push(a.currentTime);
    if(times.length===lines.length){close();done(lines.map((l,i)=>`[${stamp(times[i])}]${l}`).join('\n'))}else draw();
  };
  const back=()=>{if(times.length){a.currentTime=Math.max(0,times.pop()-3);draw()}};
  const key=e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)hit()}else if(e.key==='Backspace'){e.preventDefault();back()}else if(e.key==='Escape')close()};
  addEventListener('keydown',key,true);
  $('[data-t]').onclick=hit;$('[data-b]').onclick=back;$('[data-x]').onclick=close;
  a.onended=()=>{a.currentTime=0;times.length=0;draw()};
  draw();
}

/* тайминги берём у нейросети, а слова из своего текста */
const norm=w=>w.toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]/gu,'');
function sim(a,b){
  if(a===b)return 1;
  let p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}
  return 1-p[b.length]/Math.max(a.length,b.length);
}
function align(lines,heard){
  const U=[];lines.forEach((l,i)=>l.split(/\s+/).forEach(w=>U.push({w,i,n:norm(w)})));
  const R=heard.map(x=>({n:norm(x.word),t:x.start})).filter(x=>x.n);
  const n=U.length,m=R.length,S=Array.from({length:n+1},()=>new Float32Array(m+1));
  const sc=(i,j)=>{const a=U[i].n,b=R[j].n;if(!a)return 0;const s=sim(a,b);return s>=.6?s*Math.min(a.length,6):0};
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const s=sc(i-1,j-1);S[i][j]=Math.max(S[i-1][j],S[i][j-1],s?S[i-1][j-1]+s:0)}
  let hit=0;
  for(let i=n,j=m;i&&j;){
    const s=sc(i-1,j-1);
    if(s&&Math.abs(S[i][j]-S[i-1][j-1]-s)<1e-4){if(U[i-1].n.length>2){U[i-1].t=R[j-1].t;hit++}i--;j--}
    else if(S[i-1][j]>=S[i][j-1])i--;else j--;
  }
  /* нерасслышанные слова раскладываем между соседними найденными */
  for(let a=0;a<n;){
    if(U[a].t!==undefined){a++;continue}
    let b=a;while(b<n&&U[b].t===undefined)b++;
    const k=b-a,prev=a?U[a-1].t:null,next=b<n?U[b].t:null;
    for(let q=0;q<k;q++){
      if(prev===null)U[a+q].t=next===null?q*.5:Math.max(0,next-(k-q)*Math.min(.45,next/(k+1)));
      else{const step=next===null?.5:Math.min(.6,(next-prev)/(k+1));U[a+q].t=prev+step*(q+1)}
    }
    a=b;
  }
  const rows=tags=>lines.map((l,i)=>{const w=U.filter(x=>x.i===i);return `[${stamp(w[0].t)}]`+(tags?w.map(x=>`<${stamp(x.t)}>${x.w}`).join(' '):l)}).join('\n');
  let text=rows(true);if(text.length>8000)text=rows(false);
  return{text,ratio:n?hit/n:0};
}

/* панель: поиск в LRCLIB и распознавание на своём Worker */
function editor(box,getUrl,sb,ru){
  if(!box)return;
  const T=(r,e)=>ru?r:e,$=s=>box.querySelector(s),area=$('#lrc'),info=$('#lrcst'),list=$('#lrcres'),q=$('#lrcq');
  const say=s=>info.textContent=s;
  const put=v=>{area.value=v.slice(0,8000);area.dispatchEvent(new Event('input',{bubbles:true}));say(T('Готово. Проверь текст и нажми «Сохранить».','Done. Check the text and save.')+(v.length>8000?T(' Конец обрезан (слишком длинный).',' Cut: too long.'):''))};
  $('#lrcgo').onclick=async()=>{
    const s=q.value.trim();if(!s)return;say(T('Ищу…','Searching…'));list.textContent='';
    try{
      const j=await(await fetch('https://lrclib.net/api/search?q='+encodeURIComponent(s))).json();
      const hit=j.filter(x=>x.syncedLyrics).slice(0,6);
      say(hit.length?T('Выбери вариант:','Pick one:'):T('Текста с таймингами нет. Попробуй «Распознать».','No synced lyrics. Try recognition.'));
      for(const x of hit){const b=document.createElement('button');b.type='button';b.className='ghost sm';b.textContent=`${x.artistName} — ${x.trackName} (${Math.floor(x.duration/60)}:${String(Math.round(x.duration%60)).padStart(2,'0')})`;b.onclick=()=>{put(x.syncedLyrics);list.textContent=''};list.append(b)}
    }catch(e){say(T('Поиск не ответил, попробуй позже.','Search failed.'))}
  };
  const tb=document.createElement('button');tb.type='button';tb.className='sm';tb.textContent=T('⏱ Разметить мой текст под музыку','⏱ Sync my text to the song');area.closest('label').after(tb);
  tb.onclick=()=>{
    const url=getUrl(),lines=clean(area.value);
    if(!url)return say(T('Сначала загрузи свой файл с песней.','Upload your song file first.'));
    if(!lines.length)return say(T('Вставь текст в поле выше.','Paste the text first.'));
    tb.blur();tap(lines,url,put,ru);
  };
  const listen=async(url,prompt)=>{
    const {data}=await sb.auth.getSession();
    const r=await fetch('/api/transcribe',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+(data.session?.access_token||'')},body:JSON.stringify({url,prompt})});
    const j=await r.json();if(!r.ok)throw new Error(j.error||r.status);
    return j.segments||[];
  };
  const au=document.createElement('button');au.type='button';au.className='sm';au.textContent=T('✨ Расставить мой текст автоматически','✨ Auto-sync my text');area.closest('label').after(au);
  au.onclick=async()=>{
    const url=getUrl(),lines=clean(area.value);
    if(!url)return say(T('Сначала загрузи свой файл с песней.','Upload your song file first.'));
    if(!lines.length)return say(T('Вставь свой текст в поле выше.','Paste your text first.'));
    au.disabled=true;say(T('Нейросеть слушает, подожди до минуты…','Listening…'));
    try{
      const heard=(await listen(url,lines.join(' ').slice(0,600))).flatMap(s=>s.words||[]);
      const res=align(lines,heard),pc=Math.round(res.ratio*100);
      if(res.ratio<.12)say(T(`Расслышала всего ${pc}% слов, тайминги были бы случайными. Разметь пробелом.`,`Only ${pc}% recognized. Sync by tapping.`));
      else{put(res.text);say(T(`Расслышано ${pc}% слов, остальные расставлены примерно. Нажми «Сохранить» и проверь на профиле.`,`${pc}% recognized, the rest is estimated. Save and check.`))}
    }catch(err){say(T('Не получилось: ','Failed: ')+err.message)}
    au.disabled=false;
  };
  $('#lrcai').onclick=async e=>{
    const url=getUrl();if(!url)return say(T('Сначала загрузи свой файл с песней.','Upload your song file first.'));
    const btn=e.currentTarget;btn.disabled=true;say(T('Нейросеть слушает, подожди до минуты…','Listening…'));
    try{
      const rows=[];
      for(const s of await listen(url)){
        const w=(s.words||[]).filter(x=>x.word&&x.word.trim());
        for(let i=0;i<w.length;i+=7){const c=w.slice(i,i+7);rows.push(`[${stamp(c[0].start)}]`+c.map(x=>`<${stamp(x.start)}>${x.word.trim()} `).join('').trim())}
        if(!w.length&&s.text?.trim())rows.push(`[${stamp(s.start)}]${s.text.trim()}`);
      }
      if(rows.length)put(rows.join('\n'));else say(T('Слов не разобрала.','No words found.'));
    }catch(err){say(T('Не получилось: ','Failed: ')+err.message)}
    btn.disabled=false;
  };
}
window.Lyrics={parse,clean,align,attach,editor};
})();
