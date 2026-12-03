// Ring preset adapted from the Originkit snippet supplied by the site owner.
(()=>{
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const active=new Map();
 const remove=ring=>{clearTimeout(active.get(ring));active.delete(ring);ring.remove()};
 document.addEventListener('click',event=>{
  if(event.button!==0||event.detail===0||reducedMotion.matches||document.body.classList.contains('is-loading'))return;
  if(active.size>=12)remove(active.keys().next().value);
  const ring=document.createElementNS('http://www.w3.org/2000/svg','svg');
  ring.classList.add('cursor-click-ring');ring.setAttribute('viewBox','0 0 90 90');
  ring.setAttribute('aria-hidden','true');ring.setAttribute('focusable','false');
  ring.style.left=`${event.clientX-45}px`;ring.style.top=`${event.clientY-45}px`;
  const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
  circle.setAttribute('cx','45');circle.setAttribute('cy','45');circle.setAttribute('r','22.5');
  circle.setAttribute('fill','none');circle.setAttribute('stroke','#8077C1');circle.setAttribute('stroke-width','2');
  ring.append(circle);(document.querySelector('dialog[open]')||document.body).append(ring);
  active.set(ring,setTimeout(()=>remove(ring),500));
  ring.addEventListener('animationend',()=>remove(ring),{once:true});
 },{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const ring of active.keys())remove(ring)});
})();
