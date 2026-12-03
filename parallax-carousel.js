window.renderParallaxCarousel = (items, orientation, language) => {
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  return `<section class="parallax-carousel" data-orientation="${orientation}" aria-label="${language === 'cn' ? '作品视差轮播' : 'Artwork parallax carousel'}"><div class="parallax-rail" tabindex="0">${items.map((item,i) => `<div class="parallax-slide" role="group" aria-label="${i+1} / ${items.length}"><img src="${esc(item.src)}" alt="${esc(item.alt||'')}" draggable="false" loading="${i<2?'eager':'lazy'}"></div>`).join('')}</div><div class="parallax-controls"><button type="button" data-carousel="prev" aria-label="${language==='cn'?'上一张':'Previous image'}">←</button><span role="status" aria-live="polite"></span><button type="button" data-carousel="next" aria-label="${language==='cn'?'下一张':'Next image'}">→</button></div></section>`;
};
window.bindParallaxCarousels = root => {
  const cleanups=[];
  root.querySelectorAll('.parallax-carousel').forEach(scene => {
    const rail=scene.querySelector('.parallax-rail'),slides=[...scene.querySelectorAll('.parallax-slide')];
    const first=slides[0]?.querySelector('img'),prev=scene.querySelector('[data-carousel="prev"]'),next=scene.querySelector('[data-carousel="next"]');
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let active=0,frame=0;
    const paint=()=>{
      frame=0; const centre=rail.scrollLeft+rail.clientWidth/2;let nearest=Infinity;
      slides.forEach((slide,i)=>{const distance=(slide.offsetLeft+slide.offsetWidth/2-centre)/Math.max(1,slide.offsetWidth);if(Math.abs(distance)<nearest){nearest=Math.abs(distance);active=i}slide.querySelector('img').style.transform=motion.matches?'none':`translateX(${Math.max(-1,Math.min(1,distance))*-4}%) scale(${1-Math.min(1,Math.abs(distance))*.06})`;slide.style.opacity=String(1-Math.min(1,Math.abs(distance))*.35)});
      prev.disabled=active===0;next.disabled=active===slides.length-1;scene.querySelector('[role="status"]').textContent=`${active+1} / ${slides.length}`;
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint)};
    const go=i=>{const slide=slides[Math.max(0,Math.min(slides.length-1,i))];rail.scrollTo({left:slide.offsetLeft-(rail.clientWidth-slide.offsetWidth)/2,behavior:motion.matches?'instant':'smooth'})};
    const layout=()=>{const header=document.querySelector('#header').getBoundingClientRect().height;const height=Math.max(100,window.innerHeight-header-112);const ratio=first?.naturalWidth?first.naturalWidth/first.naturalHeight:scene.dataset.orientation==='portrait'?2/3:1.414;const width=Math.min(scene.clientWidth*.88,height*ratio);scene.style.setProperty('--carousel-width',width+'px');scene.style.setProperty('--carousel-height',Math.min(height,width/ratio)+'px');scene.style.setProperty('--carousel-gutter',Math.max(0,(rail.clientWidth-width)/2)+'px');go(active);schedule()};
    prev.onclick=()=>go(active-1);next.onclick=()=>go(active+1);
    rail.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}};
    let drag=null;
    rail.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:rail.scrollLeft};rail.setPointerCapture(e.pointerId);rail.classList.add('is-dragging')};
    rail.onpointermove=e=>{if(drag)rail.scrollLeft=drag.left+drag.x-e.clientX};
    const end=()=>{if(!drag)return;drag=null;rail.classList.remove('is-dragging');paint();go(active)};
    rail.onpointerup=end;rail.onpointercancel=end;
    rail.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',layout);first?.addEventListener('load',layout);motion.addEventListener('change',schedule);
    const observer=new ResizeObserver(layout);observer.observe(scene);layout();
    cleanups.push(()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',layout);rail.removeEventListener('scroll',schedule);first?.removeEventListener('load',layout);motion.removeEventListener('change',schedule)});
  });
  return ()=>cleanups.forEach(fn=>fn());
};
