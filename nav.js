const menu = document.querySelector('.header nav');
const toggle = document.querySelector('.menu-toggle');
const links = [...menu.querySelectorAll('a')];
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu');}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
links.forEach(link=>link.addEventListener('click',()=>{links.forEach(a=>a.classList.remove('active'));link.classList.add('active');closeMenu();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
