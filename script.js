const toast=document.getElementById('toast');
function notify(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
document.getElementById('menu').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
let category='all';
const chips=[...document.querySelectorAll('.chip')];
function filterProfiles(){
 const city=document.getElementById('city').value.trim().toLowerCase();
 const activity=document.getElementById('activity').value;
 let shown=0;
 document.querySelectorAll('.profile').forEach(p=>{
  const matchCat=(category==='all'||p.dataset.cat===category)&&(activity==='all'||p.dataset.cat===activity);
  const matchCity=!city||p.dataset.city.toLowerCase().includes(city);
  p.hidden=!(matchCat&&matchCity);if(!p.hidden)shown++;
 });
 document.getElementById('none').hidden=shown!==0;
}
chips.forEach(c=>c.addEventListener('click',()=>{category=c.dataset.cat;chips.forEach(x=>x.classList.toggle('active',x===c));document.getElementById('activity').value='all';filterProfiles()}));
document.getElementById('search').addEventListener('click',filterProfiles);
document.getElementById('activity').addEventListener('change',filterProfiles);
document.getElementById('city').addEventListener('keydown',e=>{if(e.key==='Enter')filterProfiles()});
document.querySelectorAll('.heart').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('saved');b.textContent=b.classList.contains('saved')?'♥':'♡';notify('Saved state is a local demo only.')}));
document.querySelectorAll('.view').forEach(b=>b.addEventListener('click',()=>notify(`${b.dataset.person} is a sample profile. Real profiles are not connected yet.`)));
