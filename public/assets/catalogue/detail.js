const main=document.querySelector('.mainpic'), image=main.querySelector('img'), dialog=document.querySelector('dialog');
const thumbs=document.querySelectorAll('.thumbs button');
thumbs.forEach(b=>b.onclick=()=>{
  image.src=b.querySelector('img').src;
  image.alt=b.querySelector('img').alt;
  dialog.querySelector('img').alt=image.alt;
  thumbs.forEach(t=>t.setAttribute('aria-pressed',t===b));
});
main.onclick=()=>{dialog.querySelector('img').src=image.src;dialog.showModal()};
dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()};
const back=document.querySelector('.back');
if(location.search)back.href=back.href.split('#')[0]+location.search+back.hash;

