const toggle=document.querySelector('.menu'), nav=document.querySelector('.main-nav');
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'×':'☰'}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const widget=document.querySelector('#floatingBagWidget');
if(widget){
 const show=()=>widget.classList.toggle('scrolled',scrollY>420);
 window.addEventListener('scroll',show,{passive:true});show();
 document.addEventListener('click',e=>{if(!widget.contains(e.target))widget.classList.remove('is-active')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')widget.classList.remove('is-active')});
}
const previous=document.querySelector('.back-link[href="/products"]');
if(previous)previous.href+=location.search+'#'+location.pathname.split('/').pop().replace(/\.html$/,'');

