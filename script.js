const buttons = document.querySelectorAll('[data-lang]');
function language(lang) {
  if (!['en','ru'].includes(lang)) lang='en';
  document.documentElement.lang=lang;
  document.title=lang==="ru"?"NORTHERNERS | Княгиня Ольга":"NORTHERNERS | OLGA: Beyond the Veil";
  for (const e of document.querySelectorAll('[data-en][data-ru]')) e.textContent=e.dataset[lang];
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.lang===lang));
  try { localStorage.setItem('northerners-lang',lang); } catch(e) {}
}
for (const button of buttons) button.addEventListener('click',()=>language(button.dataset.lang));
let savedLang; try { savedLang=localStorage.getItem('northerners-lang'); } catch(e) {}
if(savedLang) language(savedLang);

const video=document.querySelector('.hero-video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(video){
 video.controls=false;video.muted=true;video.defaultMuted=true;video.playsInline=true;
 const show=()=>video.classList.add('is-playing');
 const hide=()=>video.classList.remove('is-playing');
 video.addEventListener('playing',show);
 video.addEventListener('pause',hide);
 video.addEventListener('error',hide);
 function tryPlay(){
  if(reduced.matches)return;
  video.play().then(show).catch(hide);
 }
 if(reduced.matches){video.autoplay=false;video.pause();hide();}
 else {tryPlay();document.addEventListener('pointerdown',tryPlay,{once:true,passive:true});}
}
if('IntersectionObserver' in window&&!reduced.matches){
 document.documentElement.classList.add('js-motion');
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}},{threshold:.08});
 document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
}
