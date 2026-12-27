/* Иконки Lucide (lucide.dev, лицензия ISC) вместо эмодзи в интерфейсе. Тексты пользователей не трогаются. */
(()=>{
const c=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`,p=d=>`<path d="${d}"/>`,
r=(x,y,w,h,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const I={
'👤':p('M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2')+c(12,7,4),
'🖼':r(3,3,18,18,2)+c(9,9,2)+p('m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'),
'🎵':p('M9 18V5l12-2v13')+c(6,18,3)+c(18,16,3),
'🖱':p('M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z'),
'🎨':p('M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z')+c(13.5,6.5,.5)+c(17.5,10.5,.5)+c(6.5,12.5,.5)+c(8.5,7.5,.5),
'✨':p('M11 2.8a1 1 0 0 1 2 0l1.05 5.55a2 2 0 0 0 1.6 1.6l5.55 1.05a1 1 0 0 1 0 2l-5.55 1.05a2 2 0 0 0-1.6 1.6L13 21.200a1 1 0 0 1-2 0l-1.050-5.550a2 2 0 0 0-1.6-1.6L2.800 13a1 1 0 0 1 0-2l5.55-1.050a2 2 0 0 0 1.6-1.600z'),
'🏅':c(12,8,6)+p('m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526'),
'🧩':r(3,3,7,7,1)+r(14,3,7,7,1)+r(14,14,7,7,1)+r(3,14,7,7,1),
'🔗':p('M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71')+p('M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'),
'🔳':r(3,3,5,5,1)+r(16,3,5,5,1)+r(3,16,5,5,1)+p('M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1'),
'🛍':p('M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0'),
'📋':r(8,2,8,4,1)+p('M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01'),
'🪪':r(2,5,20,14,2)+c(9,11,2)+p('M16 10h2M16 14h2M6.17 15a3 3 0 0 1 5.66 0'),
'🔒':r(3,11,18,11,2)+p('M7 11V7a5 5 0 0 1 10 0v4'),
'👁':p('M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0')+c(12,12,3),
'📍':p('M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0')+c(12,10,3),
'✕':p('M18 6 6 18M6 6l12 12'),'✓':p('M20 6 9 17l-5-5'),
'↑':p('m5 12 7-7 7 7M12 19V5'),'↓':p('M12 5v14M19 12l-7 7-7-7'),'←':p('m12 19-7-7 7-7M19 12H5'),'→':p('M5 12h14M12 5l7 7-7 7'),
'↗':p('M7 7h10v10M7 17 17 7'),'↕':p('M12 2v20M8 18l4 4 4-4M8 6l4-4 4 4'),
'↻':p('M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5'),
'▶':p('M6 3l14 9-14 9z'),'❚❚':r(6,4,4,16,1)+r(14,4,4,16,1),'⏺':r(3,7,18,10,3),
'✔':p('M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z')+p('m9 12 2 2 4-4'),
'❅':p('M2 12h20M12 2v20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4')
};
I['📈']=p('M3 3v18h18M7 15l4-4 3 3 6-7');
I['♪']=I['🎵'];
I['🔔']=p('M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0');
const re=/(❚❚|[🔔📈👤🖼🎵🖱🎨✨🏅🧩🔗🔳🛍📋🪪🔒👁📍✕✓↑↓←→↗↕↻▶⏺✔❅♪])\uFE0F?/u;
/* только элементы интерфейса */
const UI='[data-nav] i,.cd h3,button,a.btn,.shop-pill,.noimg,.thumb,.up i,[data-go],.subs,.meta,.snow i,#statsmount a,.rb h3,.mute a';
const swap=t=>{
  const el=t.parentElement;if(!el||!re.test(t.data)||el.closest('svg,textarea,select,.stk,.links,.cs-pop')||!(el.closest(UI)||el.matches('.dc, .dc *')))return;
  const m=t.data.match(re),rest=t.splitText(m.index);rest.data=rest.data.slice(m[0].length);
  const s=document.createElement('span');s.className='lu';s.setAttribute('aria-hidden','true');
  s.innerHTML=`<svg viewBox="0 0 24 24">${I[m[1]]}</svg>`;rest.before(s);swap(rest);
};
const scan=n=>{
  if(n.nodeType===3)return swap(n);if(n.nodeType!==1||n.closest('.lu'))return;
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),list=[];while(w.nextNode())list.push(w.currentNode);list.forEach(swap);
};
new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?swap(m.target):m.addedNodes.forEach(scan))).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
scan(document.documentElement);
})();
