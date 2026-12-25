(()=>{
const anchor=document.querySelector('.related')?.previousElementSibling||document.querySelector('.cta-banner')||document.querySelector('footer');
const title=document.querySelector('h1')?.textContent.trim().replace(/\s+/g,' ');
if(!anchor||!title||document.getElementById('pbw-config'))return;
const sku=document.querySelector('.tag-badge,article .eyebrow')?.textContent.match(/PBW-\d+/i)?.[0]||document.body.innerText.match(/PBW-\d+/i)?.[0];
const product=sku?sku+' | '+title:title;
const host=document.createElement('div');host.id='pbw-config';anchor.before(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML="<style>:host{display:block;max-width:1240px;margin:auto;font:16px/1.5 Arial;text-align:left;letter-spacing:normal;text-transform:none}*{box-sizing:border-box}button{font:inherit}#choices footer a{text-align:center}#customs label{min-width:0}#customs input{min-width:0}#feedback{overflow-wrap:anywhere}@media(max-width:600px){#choices footer output{flex-basis:100%}#choices footer a{padding:12px;font-size:14px}}\n#choices{margin:44px 0;padding:30px;border:1px solid #dedfd6;background:#f9f8f4;border-radius:22px;color:#173f30;scroll-margin-top:84px}\n#choices h2{font: bold 32px Georgia;margin:0 0 20px;color:#163d2e}\n#stocks{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}\n#stocks button{padding:0 0 18px;background:white;border:1px solid #deded4;cursor:pointer;text-align:left;color:inherit;border-radius:16px;overflow:hidden;position:relative}\n#stocks button[aria-pressed=true]{border-color:#215b42;box-shadow:0 0 0 2px #215b42}\n#stocks img{width:100%;height:145px;object-fit:cover;display:block}\n#stocks strong,#stocks small,#stocks span{display:block;margin:12px 16px 0}\n#stocks strong{font: bold 21px Georgia}\n#stocks small{font:14px/1.45 Arial;color:#53655d}\n#stocks span{font:bold 13px Arial;color:#236345}\n#stocks b{position:absolute;top:12px;left:12px;padding:6px 11px;background:white;border-radius:24px;font: bold 12px Arial}\n#stocks button[aria-pressed=true]:after{position:absolute;content:'✓';right:12px;top:12px;border-radius:50%;background:#184a33;color:white;width:28px;line-height:28px;text-align:center}\n#choices label{display:block;font-weight:700;margin:22px 0 9px}\n#choices select{padding:13px;border:1px solid #a5b8ad;border-radius:9px;color:inherit;width:100%;font:16px Arial;background:white}\n#choices footer{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:none;color:inherit;padding:18px 0 0;margin:0}\n#choices output{flex:1;min-width:200px;font:15px/1.55 Arial}\n#choices footer a{background:#174e36;color:white;font-weight:bold;padding:13px 22px;border-radius:9px;text-decoration:none}\n#choices footer a:last-child{background:white;border:1px solid #174e36;color:#174e36}\n@media(max-width:760px){#choices{padding:14px}#stocks{grid-template-columns:1fr;gap:10px}#stocks button{padding:0 0 10px 92px}#stocks img{position:absolute;inset:0;width:92px;height:100%}#stocks strong{font-size:17px}#stocks small,#stocks span{margin-top:6px}#stocks button[aria-pressed=true]:after{top:auto;bottom:8px;left:8px}}\n</style><section id=\"choices\"><h2>Choose your paper, size &amp; quantity</h2><div id=\"stocks\"></div><label for=\"dims\">Bag size　·　Height × Width × Gusset (mm)</label><select id=\"dims\"></select>\n<style>\n#choices #lots{display:grid;grid-template-columns:repeat(6,1fr);gap:9px}\n#lots button,#choices #amount{background:white;color:#174b38;border:1px solid #aec0b5;border-radius:9px;padding:13px 4px;font:bold 16px Arial;cursor:pointer;position:static;width:100%;height:auto}\n#lots button:hover{border-color:#185239}\n#lots button[aria-pressed=true]{background:#19513b;color:white}\n#choices #amount{box-sizing:border-box;margin-top:10px;padding-left:14px;cursor:text}\n#amount[hidden]{display:none!important}\n@media(max-width:700px){#choices #lots{grid-template-columns:repeat(3,1fr)}}\n</style>\n<label id=\"qtylabel\" for=\"amount\">Order quantity　·　Minimum 100 bags</label>\n<div id=\"lots\" role=\"group\" aria-labelledby=\"qtylabel\"></div>\n<input id=\"amount\" hidden type=\"number\" min=\"100\" required step=\"1\" placeholder=\"Enter quantity (min. 100 bags)\"><footer><output id=\"summary\"></output><a id=\"ask\" target=\"_blank\" rel=\"noopener\">Request a Quote →</a><a id=\"chat\" target=\"_blank\" rel=\"noopener\">WhatsApp</a></footer></section>\n<style>\n#inquiry{box-sizing:border-box;width:min(550px,95vw);max-height:94vh;overflow:auto;padding:24px;border:none;border-radius:20px;color:#163e2f;font:15px/1.45 Arial;margin:auto}\n#inquiry::backdrop{background:#0b251d99}\n#inquiry *{box-sizing:border-box}#inquiry [hidden],#customs[hidden]{display:none!important}\n#inquiry button{border:none;background:#edf2ed;color:#184932;padding:11px 15px;border-radius:9px;font:bold 14px Arial;cursor:pointer}\n#inquiry .chosen{background:#19583d;color:white}\n#inquiry h2{font:bold 28px Georgia;margin:22px 0 14px}\n#inquiry label{display:block;font:bold 13px Arial;margin:10px 0}\n#inquiry input,#inquiry textarea,#customs input{width:100%;padding:10px;border:1px solid #ccd9d0;border-radius:8px;margin-top:6px;font:15px/1.5 Arial;color:#163d2d}\n#inquiry textarea{background:#f4f8f3;resize:vertical}\n#inquiry .duo,#customs{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n#customs{grid-template-columns:repeat(3,1fr)}\n#inquiry #wa{margin-top:18px;border-radius:14px;background:#eee9de;overflow:hidden}\n#wa .head{background:#075e54;color:white;padding:16px;font-weight:bold}\n#wa #draft{display:block;width:90%;margin:20px auto;background:#dcf8c6;border:none;color:#102c21;line-height:1.65}\n#inquiry .bottom{background:#1b563f;padding:13px;text-align:center;border-radius:10px;color:white;font-weight:bold}\n#inquiry small{display:block;margin-top:13px;color:#567166}\n</style>\n<style>\ndialog#inquiry{background:#fff;position:fixed;inset:0;box-shadow:0 18px 64px #092f2440;overflow-x:hidden}\n#inquiry button{position:static!important;display:block;float:none;transform:none;width:auto;height:auto;min-width:0;max-width:100%;white-space:normal}\n#inquiry .tabs{display:flex;gap:6px;align-items:center}\n#inquiry .tabs button:last-child{margin-left:auto;font-size:20px;padding:7px 12px}\n#inquiry .bottom{width:100%;font-size:16px;padding:15px}\n#inquiry #sendWA{background:#08765c}\n#inquiry .actions{display:block;position:sticky;bottom:-1px;background:white;padding:10px 0}\n#inquiry label,#inquiry input{min-width:0}\n#inquiry small{margin:0 0 9px}\n#inquiry #wa{margin-bottom:6px}\n#inquiry #draft{margin:12px auto}\n#inquiry h2{font-size:24px;margin:16px 0 6px}\n@media(max-width:540px){dialog#inquiry{padding:12px}#inquiry .tabs button{font-size:12px;padding:10px}#inquiry .duo{grid-template-columns:1fr;gap:0}#inquiry input{font-size:16px}}\n</style><dialog id=\"inquiry\" aria-label=\"Contact Paper Bag Works\"><div class=\"tabs\"><button type=\"button\" id=\"qt\">Request a Quote</button><button type=\"button\" id=\"wt\">WhatsApp</button><button aria-label=\"Close\" onclick=\"this.closest('dialog').close()\">×</button></div>\n<form id=\"fq\"><h2>Request a sample &amp; quote</h2>\n<div class=\"duo\"><label>Your name *<input name=\"name\" required placeholder=\"Your name\"></label><label>Company / brand<input name=\"company\" placeholder=\"Company name\"></label></div>\n<div class=\"duo\"><label>Email address *<input name=\"email\" required type=email placeholder=\"name@brand.com\"></label><label>Phone / WhatsApp<input name=\"phone\" placeholder=\"+1 …\"></label></div>\n<div class=\"duo\"><label>Bag type<input name=\"bag_type\" value=\"Paper shopping bag\"></label><label>Estimated quantity<input name=\"quantity\" id=\"qfield\" required type=number min=100 placeholder=\"Number of bags\"></label></div>\n<label>Size and finish requirements<textarea name=\"requirements\" required id=\"note\" rows=\"6\"></textarea></label>\n<div class=\"actions\"><small role=\"status\" id=\"feedback\"></small><button class=\"bottom\" type=\"submit\">Send Inquiry →</button></div></form>\n<div id=\"wa\" hidden><div class=\"head\">Paper Bag Works · WhatsApp</div><textarea aria-label=\"WhatsApp message\" required id=\"draft\" rows=\"11\"></textarea></div>\n<div id=\"handoff\" class=\"actions\" hidden><small>Opens WhatsApp with your draft. Tap Send there to confirm.</small><button class=\"bottom\" id=\"sendWA\">Continue to WhatsApp ↗</button></div></dialog>\n";

const sizes=[["CB-01","130","100","55"],["CB-02","150","120","60"],["CB-03","180","130","70"],["CB-04","200","150","70"],["CB-05","220","160","80"],["CB-06","250","180","80"],["CB-07","250","200","80"],["CB-08","260","130","95"],["CB-09","270","200","80"],["CB-10","280","200","100"],["CB-11","300","210","80"],["CB-12","300","250","90"],["CB-13","320","230","90"],["CB-14","320","270","110"],["CB-15","350","250","80"],["CB-16","350","260","80"],["CB-17","360","260","80"],["CB-18","380","280","90"],["CB-19","400","300","90"],["CB-20","400","300","100"],["CB-21","120","150","60"],["CB-22","150","200","70"],["CB-23","180","230","80"],["CB-24","200","250","80"],["CB-25","200","250","100"],["CB-26","240","300","90"],["CB-27","260","350","100"],["CB-28","280","280","150"],["CB-29","300","380","100"],["CB-30","320","420","110"],["KF-01","220","130","95"],["KF-02","260","130","95"],["KF-03","230","160","70"],["KF-04","210","150","80"],["KF-05","270","210","110"],["KF-06","280","200","100"],["KF-07","320","260","120"],["KF-08","280","280","150"]],names=['White Cardboard','Brown Kraft Paper','White Kraft Paper'],descs=['A firm, smooth surface for crisp printed details.','A warm, natural background for a rustic print.','A bright base for high-contrast artwork.'],get=id=>root.getElementById(id),sel=get('dims');let current=0;
get('stocks').innerHTML=names.map((n,i)=>'<button type="button"><img alt="" src="'+["https://sc02.alicdn.com/kf/A4a28f032de6b44fab82500f183386f25u.png","https://sc02.alicdn.com/kf/Aaf4f8fe675584324875bf84b5cc36670P.png","https://sc02.alicdn.com/kf/Aeb21c91629ff4ea396b7e05a04315a54h.png"][[0,2,1][i]]+'"><b>'+(i?120:250)+' GSM</b><strong>'+n+'</strong><small>'+descs[i]+'</small><span>'+(i?8:30)+' standard sizes</span></button>').join('');
function choose(i){current=i;Array.from(get('stocks').children).forEach((el,j)=>el.setAttribute('aria-pressed',i===j));sel.innerHTML='<option value="">Select a standard size</option>'+sizes.filter(r=>r[0].startsWith(i?'KF':'CB')).map(([code,...a])=>'<option>'+code+' · '+a.join(' × ')+' mm</option>').join('')+'<option>Custom size</option>';}

Array.from(get('stocks').children).forEach((button,i)=>button.onclick=()=>choose(i));

const custom=document.createElement('div');custom.id='customs';custom.hidden=true;
custom.innerHTML=['Height','Width','Gusset'].map(x=>'<label>'+x+' (mm)<input type=number min=1 step=any required></label>').join('');
sel.after(custom);const dimFields=[...custom.querySelectorAll('input')];
const amount=get('amount'),field=get('qfield');
amount.value=100;
for(const n of [100,500,1000,3000,5000,0]){
 const b=document.createElement('button');b.type='button';b.textContent=n?n.toLocaleString('en-US'):'Custom';b.dataset.qty=n;
 b.onclick=()=>{amount.hidden=!!n;amount.value=n||'';updateQty();if(!n)amount.focus()};
 get('lots').append(b)
}
function updateQty(){
 const val=amount.validity.valid?amount.value:'';
 for(const b of get('lots').children)b.setAttribute('aria-pressed',amount.hidden?b.dataset.qty===val:b.dataset.qty==='0');
 field.value=amount.value;
 get('summary').textContent=get('summary').textContent.split(' • ')[0]+' • '+(val?Number(val).toLocaleString('en-US')+' bags':'Minimum 100 bags');
 const d=get('draft'),line='Quantity: '+(val||'—')+' bags';
 d.value=d.value.includes('Quantity: ')?d.value.replace(/Quantity: [^\n]*/,line):d.value.replace('\n\nCould','\n'+line+'\n\nCould')
}
amount.oninput=updateQty;
field.oninput=()=>{amount.hidden=false;amount.value=field.value;updateQty()};
function sync(){
 const manual=sel.value==='Custom size';custom.hidden=!manual;
 const valid=dimFields.every(x=>x.validity.valid);
 const size=manual?(valid?'Custom · '+dimFields.map(x=>x.value).join(' × ')+' mm':'Enter all dimensions'):sel.value;
 const stock=names[current]+' · '+(current?120:250)+' GSM';
 const details=[product,'Paper: '+stock,'Size: '+(size||'Please select')+' (H × W × D)'].join('\n');
 get('summary').textContent=stock+' · '+(size||'Choose a size');
 get('note').value=details+'\nAdditional requirements: ';
 get('draft').value='Hello Paper Bag Works,\n\nPlease send me a quote for the following bag:\n\n'+details+'\n\nCould you confirm the minimum order, unit price and production time?';
 updateQty();sel.setCustomValidity(size?'':'Please choose a size.');
 get('ask').href=get('chat').href='#inquiry';
}
function display(wa){
 if(!sel.reportValidity())return;if(!amount.validity.valid){if(get('inquiry').open)field.reportValidity();else amount.reportValidity();return;}
 if(!custom.hidden&&dimFields.some(x=>!x.reportValidity()))return;
 get('handoff').hidden=!wa;get('inquiry').scrollTop=0;get('fq').hidden=wa;get('feedback').textContent='';get('wa').hidden=!wa;get('qt').classList.toggle('chosen',!wa);get('wt').classList.toggle('chosen',wa);
 if(!get('inquiry').open)get('inquiry').showModal()
}
get('stocks').addEventListener('click',()=>{dimFields.forEach(x=>x.value='');sync()});
sel.onchange=sync;custom.oninput=sync;
for(const id of ['ask','chat','qt','wt'])get(id).onclick=e=>{e.preventDefault();display(id==='chat'||id==='wt')};
get('fq').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget, btn=form.querySelector('[type=submit]'),feedback=get('feedback');
 if(btn.disabled)return;
 const body=new FormData(form);
 body.set('_subject','Paper Bag Works inquiry: '+product);
 body.set('product',product);
 body.set('specification',get('summary').textContent);
 body.set('page',location.origin+location.pathname);
 btn.disabled=true;btn.textContent='Sending…';feedback.textContent='';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
 try{
 const response=await fetch('https://formspree.io/f/xbglpvyr',{method:'POST',headers:{Accept:'application/json'},body,signal:controller.signal});
 const data=await response.json();
 if(!response.ok||data.ok===false||data.errors?.length)throw Error();
 feedback.textContent='Thank you! Your inquiry has been sent.';
 btn.textContent='Inquiry sent ✓';
 }catch{
 feedback.textContent='We could not confirm delivery. Please retry or contact us via WhatsApp.';
 btn.disabled=false;btn.textContent='Send Inquiry →';
 }finally{clearTimeout(timer)}
};
function resetSent(){const b=get('fq').querySelector('[type=submit]');if(b.textContent.includes('✓')){b.disabled=false;b.textContent='Send Inquiry →';get('feedback').textContent=''}}
get('fq').addEventListener('input',resetSent);
get('choices').addEventListener('click',resetSent);
get('choices').addEventListener('change',resetSent);
get('sendWA').onclick=()=>{const d=get('draft');d.setCustomValidity(d.value.trim()?'':'Enter a message.');if(amount.validity.valid&&d.reportValidity())window.open('https://wa.me/8613760699327?text='+encodeURIComponent(d.value),'_blank','noopener,noreferrer')};

choose(0);sync();
})();