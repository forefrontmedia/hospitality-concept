const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const nav=$("nav"),menu=$("#menu");menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu"};
addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){menu.click();menu.focus()}});
// silent film loops: play only while on screen, and stay paused once a visitor pauses them
all("video").forEach(v=>{const b=$(".pause",v.closest("section"));let held=calm,seen=false;v.autoplay=false;
const say=()=>{b.setAttribute("aria-label",v.paused?"Play video":"Pause video");b.classList.toggle("off",v.paused)};v.onplay=v.onpause=say;say();
const run=()=>{if(seen&&!held)v.play().catch(say);else v.pause()};b.onclick=()=>{held=!v.paused;seen=true;run()};v.release=()=>{held=false;seen=true;run()};
new IntersectionObserver(es=>{seen=es[0].isIntersecting;run()},{threshold:.15}).observe(v)});
// picking a title changes the film
const reel=$(".reel video"),picks=all(".reel li a");picks.forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();picks.forEach(x=>x.removeAttribute("aria-current"));a.setAttribute("aria-current","true");reel.poster=a.dataset.poster;reel.src=a.getAttribute("href");reel.release();if(innerWidth<821)reel.scrollIntoView({behavior:calm?"auto":"smooth",block:"center"})});
// the disc rises, sets and wanes with the scroll
if(!calm){const parts=all("[data-move]");let wait=false;const move=()=>{wait=false;const h=innerHeight;parts.forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom>-h&&r.top<h*2)s.style.setProperty("--p",Math.min(1,Math.max(0,(h-r.top)/(h+r.height))).toFixed(4))})};
const ask=()=>{if(!wait){wait=true;requestAnimationFrame(move)}};addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);move()}
