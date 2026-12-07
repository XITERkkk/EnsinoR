(() => {
  'use strict';
  const q = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    index:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    sliders:'<path d="M3 6h6m4 0h8M3 12h11m4 0h3M3 18h2m4 0h12"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="7" cy="18" r="2"/>',
    left:'<path d="M19 12H5m6-6-6 6 6 6"/>',right:'<path d="M5 12h14m-6-6 6 6-6 6"/>',play:'<path fill="currentColor" stroke="none" d="M7 4v16l13-8z"/>',
    route:'<path d="M5 4v13a3 3 0 0 0 3 3h11M5 8h8m-8 6h11"/><circle cx="16" cy="8" r="2"/><circle cx="19" cy="14" r="2"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v7l4 2"/>',
    presenter:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',group:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-14a3 3 0 0 1 0 6m4 2a5 5 0 0 1 2 4v2"/>',
    print:'<path d="M6 9V3h12v6M6 17H3v-7h18v7h-3M7 14h10v7H7z"/>',book:'<path d="M3 5q5-2 9 2 5-4 9-2v13q-5-2-9 2-4-4-9-2zM12 7v13"/>',
    quiz:'<path d="M8 8a4 4 0 1 1 6 4c-2 1-2 2-2 3m0 3v1"/><circle cx="12" cy="12" r="10"/>',restart:'<path d="M4 10a8 8 0 1 1 1 7m-1-14v7h7"/>',
    contrast:'<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18z"/>',motion:'<path d="M2 7h8M2 12h5M2 17h6"/><circle cx="15" cy="12" r="6"/>',eye:'<path d="M2 12q10-15 20 0-10 15-20 0z"/><circle cx="12" cy="12" r="3"/>',
    down:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>',time:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v4m0 4v5"/>',edit:'<path d="m5 15-1 5 5-1L20 8l-4-4zM13 7l4 4"/>'
  };
  const svg = name => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
  function fillIcons(el=document){ el.querySelectorAll('i[data-icon]').forEach(i=>{i.innerHTML=svg(i.dataset.icon);}); }
  const {chapters,slides} = window.DECK;
  const pictures=['cover','vatican','interior','papal','egypt','mesopotamia','iran','vatican','iran','iran','square','interior','papal','vatican','brazil','egypt','interior','mesopotamia','cover','interior'];
  const fullRoute=slides.map((_,i)=>i+1), shortRoute=[1,2,3,4,7,8,9,11,14,15,19,20];
  const pad = n=>String(n).padStart(2,'0');
  const get = (key, fallback) => {try {return localStorage.getItem('theokratia.'+key) ?? fallback;} catch {return fallback;}};
  const put = (key,value) => {try{localStorage.setItem('theokratia.'+key,value);}catch{}};
  const valid = n => Number.isInteger(n)&&n>=1&&n<=20;
  function hashSlide(){const match=/^#slide-(\d{1,2})$/.exec(location.hash);return match && valid(+match[1]) ? +match[1] : null;}
  const saved=Number(get('last','1'));
  let current = hashSlide() || (valid(saved)?saved:1);
  let mode=get('mode','full')==='short'?'short':'full',elapsed=0,started=null;
  let offlineStatus=location.protocol==='file:'?'Pacote local · disponível offline':'Preparando cópia offline…';
  let hiddenControls=false, dialogType='',introTimer,toastTimer;
  const stage=q('#screen'),drawer=q('#drawer');
  const chapter=n=>chapters.find(c=>n>=c.start && n<=c.end);
  const route=()=>mode==='short'?shortRoute:fullRoute;
  const nextSlide=()=>route().find(n=>n>current)||null;
  const previousSlide=()=>route().filter(n=>n<current).pop()||null;
  function clock(){return Math.floor((elapsed+(started===null?0:Date.now()-started))/1000);}
  function toggleClock(){if(started===null)started=Date.now();else{elapsed+=Date.now()-started;started=null;}window.Presenter.notify();}
  function resetClock(){elapsed=0;if(started!==null)started=Date.now();window.Presenter.notify();}
  function setMode(m){mode=m==='short'?'short':'full';put('mode',mode);syncNav();window.Presenter.notify();if(drawer.open&&dialogType==='tools')drawTools();}
  function toast(t){const a=q('#toast');a.textContent=t;a.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>a.hidden=true,3200);}
  function cover(print=false){
    return '<div class="cover-art" aria-hidden="true"></div><div class="cover-shade"></div><div class="cover-inset" aria-hidden="true"><b></b><b></b><b></b><b></b></div>'+
      '<div class="cover-top"><span class="exhibit-id"><i></i>Ensino Religioso <em></em> Grupo 3</span>'+(!print?'<button class="skip-intro" data-action="skip">Pular abertura</button>':'')+'</div>'+
      '<div class="cover-copy"><div class="cover-kicker"><b></b> Estado teocrático <b></b></div><h1>THEOKRATÍA</h1><p class="cover-sub">Entre o Sagrado e o Poder</p><div class="flourish" aria-hidden="true"><span></span><i></i><span></span></div><p class="epigraph">“Compreender o poder é também compreender<br class="wide-only"> aquilo que lhe concede legitimidade.”</p>'+
      (!print?'<button class="launch" data-action="start">'+svg('play')+' Iniciar apresentação</button>':'')+'</div>'+
      '<div class="cover-foot"><span class="art-credit">Ilustração arquitetônica</span>'+window.GroupPanel.cover()+'</div>';
  }
  function page(n, print){
    if(n===1)return cover(print);
    const s=slides[n-1],c=chapter(n);
    return '<div class="room-inner"><header class="room-head"><span class="eyebrow"><i></i> Capítulo '+c.roman+' <b> / </b> '+esc(c.title)+'</span><h1>'+esc(s.title)+'</h1><p>'+esc(s.summary)+'</p></header><div class="room-work">'+(n<=15?window.Exhibits:window.Learning).render(n,print)+'</div></div>';
  }
  function syncNav(){
    const c=chapter(current);
    q('#chapters').innerHTML=chapters.map(item=>'<button class="chapter'+(item===c?' active':'')+'" data-jump="'+item.start+'" '+(item===c?'aria-current="step"':'')+'><span class="roman">'+item.roman+'</span><span>'+esc(item.title)+'</span></button>').join('');
    q('#slide-now').textContent=pad(current);q('.slide-track').setAttribute('aria-valuenow',current);q('.slide-track span').style.width=current*5+'%';
    q('.progress-ring').style.setProperty('--amount',current*5+'%');q('[data-action="prev"]').disabled=!previousSlide();q('[data-action="next"]').disabled=!nextSlide();
  }
  function render(dir=0,crossed=false,intro=false){
    clearTimeout(introTimer);
    stage.className='stage '+(current===1?'hero':'paper')+(dir<0?' backward':'')+(dir?' arriving':'')+(intro?' introduction':'');
    stage.style.removeProperty('--shift');stage.dataset.n=current;
    stage.innerHTML=page(current,false);
    if(current>1)(current<=15?window.Exhibits:window.Learning).bind(current,stage);
    if(crossed && !document.body.classList.contains('reduced')){
      const mark=document.createElement('span');mark.className='chapter-transition';mark.setAttribute('aria-hidden','true');mark.textContent='◆  '+chapter(current).roman+'  ◆';stage.append(mark);setTimeout(()=>mark.remove(),650);
    }
    if(intro)introTimer=setTimeout(()=>stage.classList.remove('introduction'),1400);
    syncNav();put('last',current);q('#announce').textContent='Slide '+current+' de 20. '+slides[current-1].title;document.title=slides[current-1].short+' · THEOKRATÍA';window.Presenter.notify();
  }
  function go(n,update=true){
    if(!valid(n))return;
    if(drawer.open)drawer.close();
    const old=current;current=n;
    if(update&&location.hash!=='#slide-'+n)history.pushState(null,'','#slide-'+n);
    render(Math.sign(n-old),chapter(old)!==chapter(n));
    if(old!==n)stage.focus({preventScroll:true});
    if(window.matchMedia('(max-width: 760px)').matches)window.scrollTo(0,0);
  }
  function step(delta){const n=delta>0?nextSlide():previousSlide();if(n)go(n);}
  window.Show={go,step,route,nextSlide,previousSlide,setMode,clock,resetClock,toggleClock,isRunning:()=>started!==null,get current(){return current;},get mode(){return mode;}};
  function buildIndex(){
    q('#drawer-title').textContent='Índice da exposição';
    q('#drawer-body').innerHTML=chapters.map(c=>'<section class="index-group"><h3><span>'+c.roman+'</span>'+esc(c.title)+'</h3>'+slides.slice(c.start-1,c.end).map((s,i)=>{const n=c.start+i;return '<button class="index-row" data-jump="'+n+'" '+(n===current?'aria-current="page"':'')+'><img src="assets/'+pictures[n-1]+'.webp" alt="" loading="lazy"><span class="index-num">'+pad(n)+'</span><span>'+esc(s.short)+'</span></button>';}).join('')+'</section>').join('');
  }
  function menuBtn(action,ico,label,sub=''){return '<button type="button" class="util" data-action="'+action+'">'+svg(ico)+'<span>'+label+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</button>';}
  function drawTools(){
    q('#drawer-title').textContent='Ferramentas';q('#drawer-body').innerHTML=
      '<section class="tools-sec"><h3>Apresentação</h3><label class="sr-only" for="route-mode">Percurso</label><select id="route-mode"><option value="full">Completa · 18 a 25 min</option><option value="short">Resumida · 10 a 12 min</option></select>'+
      menuBtn('presenter','presenter','Modo apresentador','Nova janela')+menuBtn('group','group','Configurar integrantes')+menuBtn('full','full','Tela cheia','F')+menuBtn('print','print','Imprimir ou salvar PDF')+(location.protocol==='file:'?'':'<a class="util download-link" href="./Theokratia-offline.zip" download>'+svg('down')+'<span>Baixar apresentação offline</span></a>')+menuBtn('restart','restart','Reiniciar apresentação')+'</section>'+
      '<section class="tools-sec"><h3>Acesso direto</h3>'+menuBtn('gloss','book','Glossário')+menuBtn('quiz','quiz','Quiz da turma')+menuBtn('refs','index','Referências e créditos')+'</section>'+
      '<section class="tools-sec"><h3>Visualização</h3>'+menuBtn('contrast','contrast','Alto contraste',document.body.classList.contains('contrast')?'Ativado':'Desativado')+menuBtn('motion','motion','Reduzir animações',document.body.classList.contains('reduced')?'Ativado':'Desativado')+menuBtn('controls','eye','Ocultar controles','H')+'<p class="offline-state" id="offline-state">'+esc(offlineStatus)+'</p></section>';
    q('#route-mode').value=mode;
  }
  function showDrawer(kind){dialogType=kind;(kind==='tools'?drawTools:buildIndex)();drawer.setAttribute('aria-labelledby','drawer-title');if(!drawer.open)drawer.showModal();else drawer.scrollTop=0;}
  function controlVisibility(){hiddenControls=!hiddenControls;document.body.classList.toggle('controls-off',hiddenControls);q('#restore').hidden=!hiddenControls;if(drawer.open)drawer.close();}
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('Use a opção Tela cheia do navegador.');}catch{toast('Use a opção Tela cheia do navegador.');}}
  function start(){if(started===null)toggleClock();step(1);}
  function buildPrint(){
    q('#print-deck').innerHTML=slides.map((_,i)=>'<article class="print-slide '+(i===0?'hero':'paper')+'" data-n="'+(i+1)+'">'+page(i+1,true)+(i?'<footer>THEOKRATÍA · Ensino Religioso · Grupo 3 <span>'+pad(i+1)+' / 20</span></footer>':'')+'</article>').join('');
  }
  function printDeck(){if(drawer.open)drawer.close();buildPrint();window.print();}
  const actions={home:()=>go(1),start,prev:()=>step(-1),next:()=>step(1),index:()=>showDrawer('index'),tools:()=>showDrawer('tools'),close:()=>drawer.close(),full:fullscreen,
    group:()=>{if(drawer.open)drawer.close();window.GroupPanel.open();},presenter:()=>{if(drawer.open)drawer.close();window.Presenter.open();},
    print:printDeck,gloss:()=>go(17),quiz:()=>go(18),refs:()=>go(20),restart:()=>{started=null;resetClock();window.Learning.reset();go(1);},controls:controlVisibility,
    skip:()=>stage.classList.remove('introduction'),contrast:()=>{const b=document.body.classList.toggle('contrast');put('contrast',b);drawTools();q('#drawer-body [data-action="contrast"]').focus();},
    motion:()=>{const b=document.body.classList.toggle('reduced');put('motion',b);drawTools();q('#drawer-body [data-action="motion"]').focus();}};
  document.addEventListener('click',e=>{const el=e.target.closest('[data-action],[data-jump]');if(!el)return;if(el.dataset.jump)go(+el.dataset.jump);else actions[el.dataset.action]?.();});
  drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientY>r.bottom||e.clientX>r.right)drawer.close();}});
  document.addEventListener('change',e=>{if(e.target.id==='route-mode')setMode(e.target.value);});
  window.addEventListener('hashchange',()=>{const target=hashSlide()||1;if(target!==current)go(target,false);});
  window.addEventListener('groupchange',()=>{if(current===1)render();});
  window.addEventListener('beforeprint',buildPrint);
  window.addEventListener('afterprint',()=>{q('#print-deck').innerHTML='';});
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,[contenteditable="true"]'))return;
    if(e.key==='Escape'){if(hiddenControls)controlVisibility();return;}
    if(e.key===' ' && e.target.closest('button,a'))return;
    const commands={ArrowRight:()=>step(1),ArrowLeft:()=>step(-1),' ':()=>step(1),Home:()=>go(1),End:()=>go(20),h:controlVisibility,f:fullscreen,i:()=>showDrawer('index'),p:actions.presenter};
    const command=commands[e.key]||commands[e.key.toLowerCase()];if(command){e.preventDefault();command();}
  });
  let startTouch=null;
  stage.addEventListener('touchstart',e=>{startTouch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
  stage.addEventListener('touchend',e=>{if(!startTouch)return;const touch=e.changedTouches[0],dx=touch.clientX-startTouch[0],dy=touch.clientY-startTouch[1];startTouch=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.7)step(dx<0?1:-1);},{passive:true});
  stage.addEventListener('pointermove',e=>{if(current===1 && e.pointerType==='mouse' && !document.body.classList.contains('reduced'))stage.style.setProperty('--shift',((e.clientX/innerWidth-.5)*6).toFixed(1)+'px');});
  document.body.classList.toggle('contrast',get('contrast','false')==='true');
  document.body.classList.toggle('reduced',get('motion',matchMedia('(prefers-reduced-motion: reduce)').matches?'true':'false')==='true');
  fillIcons();render(0,false,current===1);
  function offlineMessage(text){offlineStatus=text;const el=q('#offline-state');if(el)el.textContent=text;}
  if(/^https?:$/.test(location.protocol)){
    if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>offlineMessage('Disponível offline neste navegador')).catch(()=>offlineMessage('Para uso offline, abra o pacote baixado.'));
    else offlineMessage('Para uso offline, abra o pacote baixado.');
  }
})();
