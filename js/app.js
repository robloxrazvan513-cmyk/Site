document.addEventListener('DOMContentLoaded',()=>{const y=document.querySelectorAll('[data-year]');y.forEach(e=>e.textContent=new Date().getFullYear());const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');if(menu&&nav)menu.addEventListener('click',()=>nav.classList.toggle('open'));const theme=document.querySelector('[data-theme-toggle]');if(theme){if(localStorage.getItem('site-theme')==='light')document.body.classList.add('light');theme.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('site-theme',document.body.classList.contains('light')?'light':'dark')})}document.querySelectorAll('[data-demo-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const out=f.querySelector('[data-message]');if(out)out.textContent='Formularul este pregătit. Trimiterea reală se activează după conectarea backend-ului.'}));if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});});
// Butonul „Instalează aplicația” (apare doar dacă browserul permite instalarea)
let installPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
  document.querySelectorAll('[data-install]').forEach(b => {
    b.hidden = false;
    b.onclick = async () => { await installPrompt.prompt(); b.hidden = true; };
  });
});
