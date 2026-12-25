const tabs=[...document.querySelectorAll('.hub-tab-btn[data-filter]')];
const cards=[...document.querySelectorAll('#productsGrid .hub-card-item')];
// Use the same category and type rules for totals and filtered results.
const inGroup=(card,filter)=>filter==='all'||filter===card.dataset.category||filter===card.dataset.type;
for(const tab of tabs){
 const label=tab.textContent.replace(/\s*\(\d+\)\s*$/,'').trim();
 const total=cards.filter(card=>inGroup(card,tab.dataset.filter)).length;
 tab.textContent=label+' ('+total+')';
}
const input=document.querySelector('#searchInput'),empty=document.querySelector('#empty');
const params=new URLSearchParams(location.search);
let category=tabs.some(t=>t.dataset.filter===params.get('filter'))?params.get('filter'):'all';
input.value=params.get('q')||'';
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-–×]/g,' ');
const keywords=cards.map(c=>norm(c.textContent+' '+c.dataset.search+' '+c.id));
function update(change=false){
 const words=norm(input.value.trim()).split(/\s+/);
 const query=new URLSearchParams();
 if(category!=='all')query.set('filter',category);
 if(input.value.trim())query.set('q',input.value.trim());
 const suffix=query.size?'?'+query:'';
 const section=document.querySelector('.hub-filter-section');
 const stuck=section.getBoundingClientRect().top<=69;
 let count=0;
 cards.forEach((card,i)=>{
  const match=inGroup(card,category)&&words.every(w=>keywords[i].includes(w));
  card.style.display=match?'flex':'none';
  if(match)count++;
  card.querySelectorAll('.hub-btn-view, a.hub-card-media').forEach(link => {
    link.href='/products/'+card.id+suffix;
  });
 });
 empty.hidden=count>0;
 tabs.forEach(t=>{
  const active=t.dataset.filter===category;
  t.classList.toggle('is-active',active);t.setAttribute('aria-pressed',active);
  if(active){const bar=t.parentElement;bar.scrollLeft=t.offsetLeft-bar.offsetLeft-(bar.clientWidth-t.offsetWidth)/2}
 });
 if(change){
  if(stuck)window.scrollTo(0,scrollY+document.querySelector('.hub-hero-section').getBoundingClientRect().bottom-68);
  try{history.replaceState(null,'',location.pathname+suffix)}catch{}
 }
}
tabs.forEach(t=>t.onclick=()=>{category=t.dataset.filter;update(true)});
input.oninput=()=>update(true);
empty.querySelector('button').onclick=()=>{category='all';input.value='';update(true)};
update();

