// Keep the header layout and selected state without a moving indicator.
(()=>{
 window.setupHeaderNavigation=(nav,currentIndex)=>{
  const links=[...nav.querySelectorAll('a')];
  const stage=document.createElement('div');stage.className='rubber-stage';
  const list=document.createElement('div');list.className='rubber-links';
  links.forEach((link,i)=>{
   link.classList.add('rubber-link');
   if(i===currentIndex)link.setAttribute('aria-current','page');
   list.append(link);
  });
  nav.classList.add('rubber-nav');stage.append(list);nav.replaceChildren(stage);
 };
})();
