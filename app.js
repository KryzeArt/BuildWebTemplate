let parallaxCarouselCleanup=null;
const cfg=window.SITE;
let lang='en',filter='All';
const labels={Home:'首页',About:'关于',Artwork:'作品',Shop:'商店',Contact:'联系',Personal:'个人作品',Professional:'专业作品','Full Name':'姓名',Email:'电子邮箱',Services:'所需服务',Descriptions:'备注',required:'必填'};
const t=s=>lang==='cn'?(labels[s]||s):s;
const local=v=>typeof v==='object'&&v?v[lang]||v.en||'':v||'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=s=>{if(typeof s!=='string'||!s.trim())return '';try{const u=new URL(s,location.href);return ['http:','https:'].includes(u.protocol)||(location.protocol==='file:'&&u.protocol==='file:'&&!/^[a-z]+:/i.test(s))?s:''}catch{return ''}};
const url=s=>esc(safe(s));
const link=window.SiteRouter.toPath;
function header(){document.body.classList.remove('menu-open');const page=route()[0];const links=['Home','About','Artwork','Shop','Contact'].map(n=>`<a href="${link(n.toLowerCase())}" class="${page===n.toLowerCase()||n==='Artwork'&&['personal','professional','showcase'].includes(page)?'active':''}">${t(n)}</a>`).join('');document.querySelector('#header').innerHTML=`<div class="header-inner"><a class="brand" href="${link('home')}">${cfg.logo ? `<img src="${url(cfg.logo)}" alt="">` : ''}<span>${esc(cfg.title)}</span></a><nav class="desktop-nav">${links}</nav><div class="header-actions"><button class="language" aria-label="${lang==='en'?'Switch to Chinese':'切换英文'}"><${lang==='en'?'b':'span'}>EN</${lang==='en'?'b':'span'}> / <${lang==='cn'?'b':'span'}>CN</${lang==='cn'?'b':'span'}></button><button class="menu" aria-label="${lang==='en'?'Open navigation':'打开导航'}" aria-controls="mobile-panel" aria-expanded="false"><span></span><span></span><span></span></button></div></div><button class="menu-backdrop" aria-label="${lang==='en'?'Close navigation':'关闭导航'}" hidden></button><div id="mobile-panel" role="dialog" aria-modal="true" aria-label="${lang==='en'?'Navigation':'导航'}" hidden><button class="menu-close" aria-label="${lang==='en'?'Close navigation':'关闭导航'}">×</button><nav class="mobile-nav">${links}</nav></div>`;const panel=document.querySelector('#mobile-panel'),backdrop=document.querySelector('.menu-backdrop'),toggle=document.querySelector('.menu');const close=()=>{panel.hidden=true;backdrop.hidden=true;toggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');toggle.focus()};toggle.onclick=()=>{panel.hidden=false;backdrop.hidden=false;toggle.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');panel.querySelector('.menu-close').focus()};panel.querySelector('.menu-close').onclick=close;backdrop.onclick=close;panel.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{panel.hidden=true;backdrop.hidden=true;toggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));panel.addEventListener('keydown',e=>{if(e.key==='Escape'){close();return}if(e.key==='Tab'){const nodes=[...panel.querySelectorAll('button,a[href]')];const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});document.querySelector('.language').onclick=()=>{lang=lang==='en'?'cn':'en';render(false)};const activeIndex=[...document.querySelector('.desktop-nav').querySelectorAll('a')].findIndex(a=>a.classList.contains('active'));const currentIndex=Math.max(0,activeIndex);document.querySelectorAll('.desktop-nav,.mobile-nav').forEach(nav=>{window.setupHeaderNavigation?.(nav,currentIndex)});}
function media(m,cls='',controls=true){if(m.type==='carousel')return window.renderParallaxCarousel(m.items,m.orientation,lang);if(m.type==='comparison'){const before=local(m.beforeLabel)||(lang==='cn'?'之前':'Before'),after=local(m.afterLabel)||(lang==='cn'?'之后':'After');return `<div class="image-comparison" role="group" aria-label="${before} / ${after}" style="--image-ratio:${Number(m.width)||16} / ${Number(m.height)||9};--split:50%"><img src="${url(m.after)}" alt="${after}" loading="lazy"><div class="comparison-before"><img src="${url(m.before)}" alt="${before}" loading="lazy"></div>${m.beforeLabel?`<span class="comparison-label before-label">${esc(local(m.beforeLabel))}</span>`:''}${m.afterLabel?`<span class="comparison-label after-label">${esc(local(m.afterLabel))}</span>`:''}<span class="comparison-divider" aria-hidden="true"><span>‹ ›</span></span><input class="comparison-range" data-before-label="${esc(before)}" type="range" min="0" max="100" value="50" aria-label="${lang==='cn'?'拖动对比之前和之后的图片':'Drag to compare before and after'}" aria-valuetext="50% ${before}"></div>`;}if(m.type==='group')return `<section class="showcase-group">${local(m.title)?`<h2>${esc(local(m.title))}</h2>`:''}<div class="media-row columns-${m.columns===3?3:2} ${m.keepTogether?'keep-together':''} ${m.compact?'compact-grid':''}">${(m.items||[]).map(item=>media(item)).join('')}</div></section>`;if(m.loop)controls=false;if(!safe(m.src))return '';if(m.type==='video')return `<video controlslist="nodownload" class="${cls} ${m.loop?'loop-video':''}" ${controls?'controls':'autoplay muted loop'} playsinline preload="metadata" ${m.poster?`poster="${url(m.poster)}"`:''} src="${url(m.src)}"></video>`;if(m.type==='embed')return `<iframe class="${cls}" src="${url(m.src)}" title="${esc(local(m.caption)||'Video')}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;if(m.type==='link')return `<a class="text-link" href="${url(m.src)}" target="_blank" rel="noopener noreferrer">${esc(local(m.caption)||m.src)} ↗</a>`;return `<img class="${cls}" src="${url(m.src)}" alt="${esc(local(m.caption)||m.alt||'')}" loading="lazy">`}
function route(){return window.SiteRouter.route()}
function homeDiscover(){
  const slogan=esc(local(cfg.homeText.marquee));
  const star = '<b aria-hidden="true">✦</b>';
  const marquee = Array.from({length:32}, (_, i) => `<span ${i ? 'aria-hidden="true"' : ''}>${star}${slogan}${i === 31 ? star : ''}</span>`).join('');
  return `<div class="home-discover"><div class="discover-marquee"><div class="discover-track">${marquee}</div></div></div>`;
}
function homeStory(){
  const gallery = cfg.homeGallery.map(id => {
    const project = cfg.projects.find(project => project.id === id);
    if (!project) return '';
    return `<a class="home-story-cover" data-story-reveal aria-label="${esc(local(project.title))}" href="${window.SiteRouter.toPath('showcase/' + id)}">
      ${project.cover ? `<img src="${url(project.cover)}" alt="${esc(local(project.title))}" width="512" height="512" loading="lazy" decoding="async">` : `<span class="cover-placeholder" aria-hidden="true" style="--cover-color:${esc(project.color)}"></span>`}
    </a>`;
  }).join('');
  const services = (cfg.homeServices || []).map((service, index) => `
    <article class="home-story-service" data-story-reveal>
      <div class="home-story-service-title">
        <span class="home-story-icon home-story-icon--${index + 1}" aria-hidden="true"></span>
        <h3>${esc(local(service.title))}</h3>
      </div>
      <p>${esc(local(service.description))}</p>
    </article>`).join('');
  return `<div class="home-story">
    <svg class="home-story-line" aria-hidden="true" focusable="false" width="100%" height="100%">
      <defs><linearGradient id="home-story-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c8bfff"/><stop offset="100%" stop-color="#f7f6f0"/>
      </linearGradient></defs>
      <path fill="none" stroke="url(#home-story-ink)" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="home-story-content">
      <section class="home-story-gallery" aria-label="${lang==='en'?'Featured artwork':'精选作品'}">${gallery}</section>
      <section id="me" class="home-story-services" aria-labelledby="home-story-heading">
        <div class="identity-section home-story-heading" data-story-reveal>
          <h2 id="home-story-heading">${esc(local(cfg.homeText.servicesHeading))}</h2>
        </div>
        <div class="home-story-service-list">${services}</div>
      </section>
    </div>
  </div>`;
}
function homeContact(){
  return `<section class="home-contact" aria-labelledby="home-contact-title"><div class="home-contact__panel"><div class="contact-wipe" aria-hidden="true"></div><div class="home-contact__headline"><h2 id="home-contact-title">${esc(local(cfg.homeText.contactHeading))}</h2></div><div class="home-contact__action"><div class="home-contact__link-frame"><span class="contact-link__halo" aria-hidden="true"></span><a class="home-contact__link" href="${link('contact')}"><span class="contact-link__label">${esc(local(cfg.homeText.contactLink))}</span></a></div></div></div></section>`;
}
function home(){const v=cfg.homeMedia||{};return `<section class="home-hero" aria-label="${esc(cfg.title)}">${v.src?(v.type==='image'?`<img class="home-video" src="${url(v.src)}" alt="" fetchpriority="high">`:`<video controlslist="nodownload" class="home-video" autoplay muted loop playsinline preload="auto" ${v.poster?`poster="${url(v.poster)}"`:''} src="${url(v.src)}"></video>`):`<div class="doodles"></div>`}<div class="hero-shade"></div><div class="hero-title"><h1>${esc(local(cfg.homeText.heading))}</h1><p>${esc(local(cfg.homeText.subtitle))}</p></div><button class="scroll-note scroll-pill" id="discover">${esc(local(cfg.homeText.scroll))}</button></section>${homeDiscover()}${homeStory()}${homeContact()}`}
function about(){
  const faq = cfg.aboutFaq.items.map(({ question, answer }) => `
    <details class="about-faq-item">
      <summary><span>${esc(local(question))}</span><span class="about-faq-toggle" aria-hidden="true"></span></summary>
      <div class="about-faq-answer"><p>${esc(local(answer))}</p></div>
    </details>`).join("");
  const card = local(cfg.namecard);
  return `<section class="namecard-stage" aria-label="${t('About')}"><div class="namecard" tabindex="0">${card ? `<img src="${url(card)}" alt="${esc(local(cfg.aboutText))}">` : `<div class="namecard-placeholder"><h1>${esc(cfg.title)}</h1><p>${esc(local(cfg.aboutText))}</p></div>`}</div></section><section class="about-faq" aria-labelledby="about-faq-title"><h2 id="about-faq-title">${esc(local(cfg.aboutFaq.heading))}</h2>${faq}</section>`}
function artwork(){return `<div class="shell artwork-landing"><div class="reel">${cfg.showreel.src?media(cfg.showreel):`<div><h1>SHOWREEL</h1><p>${esc(cfg.title)}</p><p class="notice">${lang==='en'?'Showreel coming soon':'作品集影片待更新'}</p></div>`}</div><div class="journeys"><a class="tile" href="${link('personal')}"><span>${t('Personal')}</span></a><a class="tile" href="${link('professional')}"><span>${t('Professional')}</span></a></div></div>`}
function gallery(group) {
  const categories = cfg.categories[group] || ['All'];
  if (!categories.includes(filter)) filter = 'All';
  const projects = cfg.projects
    .filter(project => project.group === group && (filter === 'All' || project.category === filter))
    .sort((a, b) => (b.order || 0) - (a.order || 0));

  const filters = categories.map(category => {
    const active = filter === category;
    const label = lang === 'cn' ? cfg.categoryLabels[category] || category : category;
    return `<button class="filter ${active ? 'active' : ''}" data-filter="${esc(category)}" aria-pressed="${active}">${esc(label)}</button>`;
  }).join('');
  const cards = projects.map(project => {
    const title = esc(local(project.title));
    const href = project.url ? url(project.url) : window.SiteRouter.toPath('showcase/' + encodeURIComponent(project.id));
    const external = project.url ? 'target="_blank" rel="noopener noreferrer"' : '';
    const cover = project.cover ? media({ type: project.type, src: project.cover, caption: project.title }, '', false) : '';
    return `<a class="project" aria-label="${title}" href="${href}" ${external} style="background:${esc(project.color || '#1e2027')}">${cover}<span class="project-title">${title}</span></a>`;
  }).join('');
  const empty = projects.length ? '' : `<p class="empty">${lang === 'en' ? 'Artwork coming soon.' : '作品即将更新。'}</p>`;
  return `<div class="shell portfolio-gallery">
    <div class="filters" aria-label="${lang === 'en' ? 'Artwork categories' : '作品类别'}">${filters}</div>
    <div class="projects">${cards}</div>${empty}</div>`;
}

function decodeRouteId(value) {
  try {
    return decodeURIComponent(value || '');
  } catch {
    return '';
  }
}

function showcase(id) {
  const projectId = decodeRouteId(id);
  const project = cfg.projects.find(item => item.id === projectId);
  if (!project) {
    return `<div class="shell"><h1>${lang === 'en' ? 'Artwork not found' : '找不到作品'}</h1><a href="${link('artwork')}">${t('Artwork')} →</a></div>`;
  }

  const subtitle = local(project.subtitle);
  const figures = (project.media || []).map(item => {
    const heading = item.heading ? `<p class="media-heading">${esc(local(item.heading))}</p>` : '';
    const isYouTube = item.type === 'embed' && /youtube(?:-nocookie)?\.com\//i.test(item.src || '');
    const caption = item.caption && !isYouTube ? `<figcaption>${esc(local(item.caption))}</figcaption>` : '';
    return `<figure>${heading}${media(item)}${caption}</figure>`;
  }).join('');
  return `<div class="shell showcase">
    <h1>${esc(local(project.title))}</h1>${subtitle ? `<p class="subtitle">${esc(subtitle)}</p>` : ''}${figures}</div>`;
}

function shop(){return window.renderShop(lang)}
function contact(){return `<div class="shell contact"><h1 class="blue">${t('Contact')}</h1><p>${esc(local(cfg.contactText.intro))}</p><p>${esc(local(cfg.contactText.purpose))}</p><form id="contact-form" method="post"><label class="field">${t('Full Name')} (${t('required')})<input name="name" autocomplete="name" required maxlength="150"></label><label class="field">${t('Email')} (${t('required')})<input name="email" type="email" autocomplete="email" required maxlength="254"></label><fieldset><legend>${t('Services')} (${t('required')})</legend><div class="service-checkboxes">${cfg.services.map(s=>`<label class="service-checkbox"><input type="checkbox" name="services" value="${esc(s.en)}"><svg viewBox="0 0 44 44" aria-hidden="true"><rect x="4" y="4" width="36" height="36" rx="8"></rect><path d="M14 23 L19 28 L30 15"></path></svg><span>${esc(local(s))}</span></label>`).join('')}</div></fieldset><label class="field">${t('Descriptions')}<textarea name="description" maxlength="10000"></textarea></label><input name="website" tabindex="-1" autocomplete="off" hidden>${window.ContactButton.render(lang)}<p class="status" role="status" aria-live="polite">${cfg.formEndpoint ? '' : lang==='en' ? 'Demo mode. Sending is disabled.' : '演示模式，发送功能已关闭。'}</p></form></div>`}
function bindContact(){const form=document.querySelector('#contact-form');if(!form)return;const status=form.querySelector('.status');window.ContactButton.bind(form);form.onsubmit=async e=>{e.preventDefault();const d=new FormData(form),services=d.getAll('services');if(!services.length){status.textContent=lang==='en'?'Please select at least one service.':'请至少选择一项服务。';return}const endpoint=safe(cfg.formEndpoint);if(!endpoint){status.textContent=lang==='en'?'Demo mode. Your message was not sent.':'演示模式，消息未发送。';return}d.set('services',services.join(', '));d.set('_subject',cfg.title+' website enquiry');d.set('_honey',d.get('website')||'');d.delete('website');const button=form.querySelector('.submit');button.disabled=true;window.ContactButton.setState(button,'sending');status.textContent=lang==='en'?'Sending…':'正在发送…';try{const response=await fetch(endpoint,{method:'POST',body:d,headers:{Accept:'application/json'}});const result=await response.json();if(!response.ok||result.success===false||result.success==='false')throw Error();window.ContactButton.setState(button,'sent');status.textContent=lang==='en'?'Your enquiry was accepted. Thank you!':'咨询已提交，谢谢！';form.reset()}catch{window.ContactButton.setState(button,'idle');status.textContent=lang==='en'?'Unable to send. Please try again later.':'发送失败，请稍后重试。'}finally{button.disabled=false}}}
let revealObserver,scrollLocked=false,touchStart=0;
function onHome(){return ['home','me'].includes(route()[0])}
function discoverTop(){
  const section=document.querySelector('.home-discover');
  if(!section)return null;
  const headerHeight=document.querySelector('#header').offsetHeight;
  return Math.max(0, Math.floor(scrollY+section.getBoundingClientRect().top-headerHeight));
}
function beforeDiscover(){
  const top=discoverTop();
  return top!==null&&scrollY<top-1;
}
function syncHeader(){
  const hidden=beforeDiscover();
  const header=document.querySelector('#header');
  header.classList.toggle('intro-hidden',hidden);
  header.inert=hidden;
}
function discover(){
  const top=discoverTop();
  if(top===null||scrollLocked)return;
  scrollLocked=true;
  window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  setTimeout(()=>{scrollLocked=false;syncHeader()},1000);
}
function bindHome(){document.querySelector('#discover')?.addEventListener('click',discover);revealObserver?.disconnect();revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));const video=document.querySelector('video.home-video');if(video){video.muted=true;video.play().catch(()=>{})}}
function bindGlow(){document.querySelectorAll('button:not(.contact-submit):not(.service-option),.tile,.project,.socials a,.identity-card').forEach(el=>el.classList.add('glow'))}
let layoutObserver;
function bindNamecard(){layoutObserver?.disconnect();const card=document.querySelector('.namecard');if(!card)return;const measure=()=>{document.documentElement.style.setProperty('--header-height',`${document.querySelector('#header').getBoundingClientRect().height}px`);document.documentElement.style.setProperty('--footer-height',`${document.querySelector('footer').getBoundingClientRect().height}px`)};measure();layoutObserver=new ResizeObserver(measure);layoutObserver.observe(document.querySelector('#header'));layoutObserver.observe(document.querySelector('footer'));if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;card.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const rect=card.parentElement.getBoundingClientRect();const box=card.getBoundingClientRect();const x=Math.max(-1,Math.min(1,(e.clientX-(rect.left+rect.width/2))/(box.width/2)));const y=Math.max(-1,Math.min(1,(e.clientY-(rect.top+rect.height/2))/(box.height/2)));card.style.transform=`rotateX(${-y*5}deg) rotateY(${x*6}deg) translate3d(${x*4}px,${y*4}px,0)`});card.addEventListener('pointerleave',()=>{card.style.transform=''});card.addEventListener('blur',()=>{card.style.transform=''})}
let loopObserver;function bindLoops(){loopObserver?.disconnect();loopObserver=new IntersectionObserver(entries=>entries.forEach(e=>{const video=e.target;if(e.isIntersecting){video.muted=true;video.play().catch(()=>{})}else video.pause()}),{rootMargin:'100px'});document.querySelectorAll('.loop-video').forEach(v=>loopObserver.observe(v))}
function bindComparisons(){document.querySelectorAll('.comparison-range').forEach(input=>{input.addEventListener('input',()=>{input.closest('.image-comparison').style.setProperty('--split',input.value+'%');input.setAttribute('aria-valuetext',input.value+'% '+(input.dataset.beforeLabel||(lang==='cn'?'之前':'Before')))})})}
let homeContactCleanup=null;
let homeStoryCleanup=null;
let seekableVideoCleanup=null;
function render(scroll=true){homeStoryCleanup?.();homeStoryCleanup=null;parallaxCarouselCleanup?.();parallaxCarouselCleanup=null;homeContactCleanup?.();homeContactCleanup=null;seekableVideoCleanup?.();seekableVideoCleanup=null;const savedForm=!scroll&&document.querySelector('#contact-form')?new FormData(document.querySelector('#contact-form')):null;document.documentElement.lang=lang==='en'?'en':'zh-CN';const [page,id]=route();document.body.classList.toggle('is-home',onHome());document.body.classList.toggle('is-about',page==='about');header();footer();const views={home,me:home,about,artwork,shop,contact,personal:()=>gallery('personal'),professional:()=>gallery('professional'),showcase:()=>showcase(id)};document.querySelector('#app').innerHTML=(views[page]||home)();document.title=`${onHome()?cfg.title:t(page[0].toUpperCase()+page.slice(1))}`;document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render(false)});bindContact();bindHome();homeContactCleanup=window.bindHomeContact?.(document.querySelector('#app'));homeStoryCleanup=window.bindHomeStory?.(document.querySelector('.home-story'));bindGlow();bindNamecard();bindLoops();bindComparisons();parallaxCarouselCleanup=window.bindParallaxCarousels?.(document.querySelector('#app'));seekableVideoCleanup=window.bindSeekableVideos?.(document.querySelector('#app'));if(scroll)window.scrollTo(0,0);syncHeader();if(page==='me')discover();if(savedForm){const form=document.querySelector('#contact-form');for(const key of ['name','email','description'])form.elements[key].value=savedForm.get(key)||'';form.querySelectorAll('input[name="services"]').forEach(input=>{input.checked=savedForm.getAll('services').includes(input.value)})}}
let previous=route()[0];window.addEventListener('site-route-change',()=>{if(route()[0]!==previous)filter='All';previous=route()[0];render()});window.addEventListener('scroll',syncHeader,{passive:true});window.addEventListener('wheel',e=>{const hero=document.querySelector('.home-hero');if(hero&&e.deltaY>0&&(beforeDiscover()||scrollLocked)){e.preventDefault();discover()}},{passive:false});window.addEventListener('touchstart',e=>{touchStart=e.touches[0].clientY},{passive:true});window.addEventListener('touchmove',e=>{const hero=document.querySelector('.home-hero');if(hero&&beforeDiscover()&&touchStart-e.touches[0].clientY>40){e.preventDefault();discover()}},{passive:false});window.addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' '].includes(e.key)&&!e.target.closest('button,a,input,textarea,select')){const hero=document.querySelector('.home-hero');if(hero&&beforeDiscover()){e.preventDefault();discover()}}});document.addEventListener('pointermove',e=>{const el=e.target.closest('.glow');if(!el)return;const rect=el.getBoundingClientRect();el.style.setProperty('--pointer-x',`${e.clientX-rect.left}px`);el.style.setProperty('--pointer-y',`${e.clientY-rect.top}px`)});render();



const headerHeightObserver=new ResizeObserver(()=>document.documentElement.style.setProperty("--header-height",`${document.querySelector("#header").getBoundingClientRect().height}px`));headerHeightObserver.observe(document.querySelector("#header"));


function footer() {
  const socials = cfg.socialLinks.filter(item => safe(item.url)).map(item =>
    `<a href="${url(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)}</a>`
  ).join('');
  document.querySelector('footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(cfg.title)}</span>${socials ? `<div class="footer-links">${socials}</div>` : ''}`;
}
