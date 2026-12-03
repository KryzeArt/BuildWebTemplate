// The supplied Uiverse button uses real request state rather than focus to show success.
(()=>{
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const letters=text=>[...text].map((letter,i)=>`<span style="--i:${i}">${letter===' '?'&nbsp;':esc(letter)}</span>`).join('');
 const resetTimers=new WeakMap();
 const words=button=>({idle:'Send Message',sending:'Sending…',sent:'Sent'});
 function render(language){
  const label='Send Message',sent='Sent';
  return `<button class="submit contact-submit" type="submit" data-language="${language}" data-submit-state="idle" aria-label="${label}"><span class="contact-submit__outline" aria-hidden="true"></span><span class="contact-submit__state contact-submit__state--default" aria-hidden="true"><span class="contact-submit__icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 13.5 7.2 12.4C3.1 11 2.1 10.3 3 8.6c.6-1.2 2.6-2.2 6.8-3.6l5.4-1.8c3.3-1.1 5.5-1.3 5.5 1.6 0 1.3-.6 3.7-1.6 6.7l-1.6 4.9c-1.4 4.1-2.2 5.2-3.8 4.3-1.2-.6-2-2.6-3.2-7.2Z"/><path d="m10.5 13.5 4.7-4.7"/></svg></span><span class="contact-submit__letters">${letters(label)}</span></span><span class="contact-submit__state contact-submit__state--sent" aria-hidden="true"><span class="contact-submit__icon"><svg class="contact-submit__check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg><svg class="contact-submit__spinner" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" opacity=".2"/><path d="M12 3a9 9 0 0 1 9 9"/></svg></span><span class="contact-submit__letters contact-submit__receipt-text">${letters(sent)}</span></span></button>`;
 }
 function setState(button,state){
  if(!button)return;clearTimeout(resetTimers.get(button));const text=words(button)[state]||words(button).idle;
  button.dataset.submitState=state;button.setAttribute('aria-label',text);button.setAttribute('aria-busy',String(state==='sending'));
  const receipt=button.querySelector('.contact-submit__receipt-text');if(state!=='idle'&&receipt)receipt.innerHTML=letters(text);
  if(state==='sent')resetTimers.set(button,setTimeout(()=>{if(button.isConnected)setState(button,'idle')},3200));
 }
 function bind(form){form.addEventListener('input',()=>{const button=form.querySelector('.contact-submit');if(button?.dataset.submitState==='sent')setState(button,'idle')})}
 window.ContactButton={render,setState,bind};
})();
