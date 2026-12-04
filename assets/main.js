const sidebar=document.getElementById('sidebar');
const menu=document.getElementById('menu');
menu.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
const filter=document.getElementById('filter');
const groups=[...sidebar.querySelectorAll('details')];
const initial=groups.map(g=>g.open);
filter.addEventListener('input',()=>{const q=filter.value.trim().toLocaleLowerCase('ru');let found=0;groups.forEach((g,i)=>{const whole=g.querySelector('summary').textContent.toLocaleLowerCase('ru').includes(q);let visible=0;g.querySelectorAll('.sub a').forEach(a=>{const match=!q||whole||a.textContent.toLocaleLowerCase('ru').includes(q);a.hidden=!match;if(match)visible++;});g.hidden=visible===0;g.open=q?visible>0:initial[i];found+=visible;});document.getElementById('empty').hidden=found>0;});
