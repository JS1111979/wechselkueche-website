(()=>{let zu=false;const p=()=>document.querySelectorAll('.leiste').forEach(l=>{const m=l.previousElementSibling;if(!m.offsetParent){l.hidden=true;return}
const k=m.querySelector('.hero-card').getBoundingClientRect(),f=m.querySelector('.foot').getBoundingClientRect().top;l.hidden=zu||scrollY<120||(k.top<innerHeight-120&&k.bottom>60)||f<innerHeight});
addEventListener('scroll',p,{passive:true});addEventListener('resize',p);addEventListener('hashchange',()=>setTimeout(p));document.addEventListener('click',e=>{if(e.target.closest('.leiste button')){zu=true;p()}});p()})();
