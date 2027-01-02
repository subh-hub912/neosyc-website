const projects={legal:{tag:'Student team project',title:'Nyaya Sahayak',description:'An AI-assisted legal information tool developed for a university innovation initiative. The interdisciplinary team placed second in its competition. The preview on this site is an illustration, not a live product screenshot.',points:['Natural-language legal information queries','Guidance on rights and potential next steps','Document and complaint drafting support','Voice and OCR features explored by the team']},retail:{tag:'Concept — not a completed client project',title:'Local retail storefront',description:'A proposed e-commerce experience for local shops that need an online presence without unnecessary complexity. The project is a concept, not a completed commercial website.',points:['Mobile-friendly product catalogue and offers','Product and carousel management for the owner','Order and enquiry workflows','Clear handover and ownership planning']},automation:{tag:'Concept — not yet deployed',title:'Café customer automation',description:'A potential system for cafés and restaurants to send relevant customer offers, with consent and opt-out controls. This concept is not an operating client system.',points:['Opt-in customer database','Birthday-based offer workflow','WhatsApp messaging via an appropriate approved service','Enquiry tracking and customer follow-up']}};
// Add URLs including https://. Keep unused fields empty.
const email = "";
const team = [
  {
    "name": "Ansh Ajaykumar Brahmbhatt",
    "photo": "assets/images/ansh.webp",
    "portfolio": "",
    "linkedin": "",
    "github": "https://github.com/ansh2050",
    "instagram": ""
  },
  {
    "name": "Subhanshu Kumar",
    "photo": "assets/images/founder.png",
    "portfolio": "https://subh-hub912.github.io/subhanshu-portfolio/#work",
    "linkedin": "https://www.linkedin.com/in/subhanshu-kumar-944518375/",
    "github": "https://github.com/subh-hub912",
    "instagram": ""
  },
  {
    "name": "Manas Maharshi",
    "photo": "assets/images/manas.webp",
    "portfolio": "",
    "linkedin": "",
    "github": "",
    "instagram": ""
  },
  {
    "name": "Divya Prakash Singh Chauhan",
    "photo": "assets/images/divya.webp",
    "portfolio": "https://divyamchauhan.pages.dev/",
    "linkedin": "https://www.linkedin.com/in/divyamchauhan2/",
    "github": "https://github.com/Divyam-Chauhan",
    "instagram": ""
  },
  {
    "name": "Uday Pratap Singh",
    "photo": "assets/images/uday.webp",
    "portfolio": "https://udaypratapsingh.vercel.app/",
    "linkedin": "https://www.linkedin.com/in/uday-pratap-singh-8a0a40375/",
    "github": "https://github.com/Uday-6145",
    "instagram": ""
  }
];
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const workflows=[
 ['Appointment booking','Booking request','Service · Consultation','Time · 10:30 AM','Check availability','Slot available','Reserve slot','Calendar updated','Booking saved','Send confirmation','WhatsApp reminder','Visit details'],
 ['Store enquiry','Product selected','Item · Smartphone','Colour · Black','Check stock','In stock','Save enquiry','Customer details','Product selected','Alert owner','WhatsApp enquiry','Reply pending'],
 ['Birthday offer','Birthday match','Source · Table QR','Date · Today','Check permission','Opted in','Create offer','Birthday discount','Valid today','Send offer','WhatsApp message','Opt-out included']
];
let timer;
function showFlow(n){
 clearTimeout(timer);
 all('.side button').forEach((b,i)=>b.setAttribute('aria-pressed',b.classList.toggle('chosen',n===i)));
 const a=workflows[n];$('#flow').textContent=a[0];
 $('#nodes').innerHTML=[1,4,6,9].map((k,i)=>'<div class="node"><i>'+['↗','⑂','✓','＋'][i]+'</i>'+a[k]+'<div>'+a[k+1]+'</div>'+(i===1?'':'<div>'+a[k+2]+'</div>')+'</div>').join('');
 $('.log').textContent='Logs　 /　 Ready to run';$('#play').disabled=false
}
all('.side button').forEach((b,i)=>b.onclick=()=>showFlow(i));showFlow(0);
$('#play').onclick=()=>{
 $('#play').disabled=true;let i=0;
 function next(){all('.node').forEach((e,k)=>e.classList.toggle('running',k===i||i===2&&k===3));$('.log').textContent=['Reading request…','Checking conditions…','Simulating both actions…','✓　Demo complete · No data sent'][i++];if(i<4)timer=setTimeout(next,850);else $('#play').disabled=false}
 next()
};
// Neosyc service drawings. Each card pairs a line icon with a miniature interface.
const services=[
 ['#1288ed','Business websites','Give visitors a clear path from finding your business to getting in touch.',
 'M3 4h18v16H3z M3 9h18M7 6.5h1M7 13h6M7 16h4',
 '<path d="M24 49H256"/><circle cx="39" cy="37" r="2"/><circle cx="48" cy="37" r="2"/><rect class="wash" x="40" y="66" width="80" height="66" rx="5"/><path d="M42 123l28-32 17 17 12-13 20 25M139 73h91m-91 12h67m-67 12h53"/><circle cx="97" cy="80" r="5"/><rect class="solid" x="139" y="111" width="53" height="17" rx="5"/>'],
 ['#b129df','Online stores','Manage your catalogue, highlight offers and take product enquiries.',
 'M4 8h16l1 13H3zM8 10V6a4 4 0 018 0v4',
 '<path d="M39 63h202l-12-25H51z" class="wash"/>'+[39,79,119,159,199].map(x=>'<path d="M'+x+' 63v4a20 14 0 0040 0v-4"/>').join('')+'<path d="M53 80v52h174V80M69 132V92h44v40M133 92h76v27h-76zM101 112h2"/><path d="M150 102h40m-40 9h24"/>'],
 ['#f8a806','Appointment booking','Let customers choose a service and book an available time.',
 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15l3 3 5-5',
 '<path d="M24 57h232M66 18v19m148-19v19"/>'+Array.from({length:12},(_,k)=>'<rect class="wash" width="26" height="15" rx="4" x="'+(43+k%4*39)+'" y="'+(69+Math.floor(k/4)*23)+'"/>').join('')+'<circle cx="214" cy="106" r="26" class="solid"/><path d="M202 106l8 8 16-17" stroke="white" stroke-width="4"/>'],
 ['#79af5a','WhatsApp automation','Follow up with customers who opt in to reminders or offers.',
 'M5 17a9 9 0 113 3l-5 1zM8 9h8M8 13h5',
 '<path class="wash" d="M42 42h134v43H68L42 98z"/><path d="M57 57h92M57 69h64M124 98h112v39l-16-7h-96zM139 114h48m14 0 4 4 8-9m-2 8 2 1 8-9"/>','Birthday offer','Your birthday treat is ready. Show this message at the counter.'],
 ['#eb6134','Admin dashboards','Keep product listings, bookings and customer requests in one place.',
 'M3 3h7v9H3zM14 3h7v5h-7zM3 16h7v5H3zM14 12h7v9h-7z',
 '<path d="M83 25v122M38 46h30M38 62h20m-20 16h25m-25 16h15M100 123h139"/>'+[24,49,36,64,80].map((height,k)=>'<rect class="wash" x="'+(106+k*27)+'" y="'+(122-height)+'" width="17" height="'+height+'" rx="3"/>').join(''),'Today’s appointments','10:30　Consultation · Confirmed']
];
$('#features').innerHTML=services.map(([color,title,description,icon,art,caption,example])=>
 '<article style="--c:'+color+'"><h3><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+icon+'"/></svg></i>'+title+'</h3><p>'+description+'</p>'+
 '<svg class="drawing" viewBox="0 0 280 170" aria-hidden="true"><rect class="frame" x="24" y="24" width="232" height="122" rx="10"/>'+art+'</svg>'+
 (caption?'<small class="example"><strong>'+caption+'</strong><br>'+example+'</small>':'')+'</article>').join('');

const modal=$('dialog');
Object.values(projects).forEach((p,i)=>{
 const card=document.createElement('article');
 card.innerHTML='<small>'+(i?'Studio concept':'Student team project')+'</small><h3>'+p.title+'</h3><p>'+['Ask a legal question in everyday language and explore your next steps.','Browse a local shop’s latest offers and enquire about a product on WhatsApp.','Turn a table QR scan into an opt-in birthday offer.'][i]+'</p><button>View project　↗</button>';
 card.querySelector('button').onclick=()=>{$('dialog div').innerHTML='<small>'+p.tag+'</small><h3>'+p.title+'</h3><p>'+p.description+'</p><ul>'+p.points.map(a=>'<li>'+a+'</li>').join('')+'</ul>';modal.showModal()};
 $('#cases').append(card)
});
// Stage selection, with a fresh three seconds after each manual change.
const steps = [
 ['Understand','We walk through how a customer finds you, asks a question and makes a booking.'],
 ['Plan','You review the pages, features, costs and timeline before development starts.'],
 ['Build','Try a working version on your phone and give feedback before launch.'],
 ['Launch','We connect your domain, test the customer journey and show you how to make updates.']
];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const cycle = $('#cycle'), panel = $('#stage-panel');
let currentStage=0, rotation, paused=motion.matches, hovering=false, keyboard=false;
function schedule(){
 clearTimeout(rotation);
 cycle.textContent=paused?'Play rotation':'Pause rotation';
 panel.setAttribute('aria-live',paused||keyboard?'polite':'off');
 if(!paused && !hovering && !keyboard && !document.hidden)
  rotation=setTimeout(()=>showStage((currentStage+1)%steps.length),3000);
}
function showStage(index){
 currentStage=index;
 all('#steps button').forEach((b,i)=>{
  b.classList.toggle('active',i===index);
  b.setAttribute('aria-pressed',i===index);
 });
 $('#phase').textContent=steps[index][0];
 $('#note').textContent=steps[index][1];
 if(!motion.matches && panel.animate)
  panel.animate([{opacity:.65,transform:'translateY(5px)'},{opacity:1,transform:'none'}],220);
 schedule();
}
steps.forEach(([title],index)=>{
 const b=document.createElement('button');
 b.textContent='0'+(index+1)+'　'+title;
 b.setAttribute('aria-controls','stage-panel');
 b.onpointerenter=e=>{if(e.pointerType==='mouse'){hovering=true;showStage(index)}};
 b.onpointerleave=e=>{if(e.pointerType==='mouse'){hovering=false;schedule()}};
 b.onpointerdown=()=>{keyboard=false};
 b.onfocus=()=>{keyboard=true;showStage(index)};
 b.onblur=()=>{keyboard=false;schedule()};
 b.onclick=e=>{keyboard=e.detail===0;showStage(index)};
 $('#steps').append(b);
});
cycle.onclick=()=>{paused=!paused;schedule()};
motion.addListener(()=>{if(motion.matches)paused=true;schedule()});
document.addEventListener('visibilitychange',schedule);
showStage(0);

team.forEach((m,i)=>{
 const card=document.createElement('article');
 card.innerHTML='<div class="avatar">'+m.name.split(' ').slice(0,2).map(x=>x[0]).join('')+'</div><h3></h3>';
 if(m.photo){const img=new Image();img.src=m.photo;img.alt=m.name;card.firstChild.replaceWith(img)}
 card.querySelector('h3').textContent=m.name;
 for(const [key,title] of Object.entries({portfolio:'Portfolio',linkedin:'LinkedIn',github:'GitHub',instagram:'Instagram'})){
 if(!m[key]&&key!=='portfolio'&&(key!=='linkedin'||m.github||m.instagram))continue;
 const url=m[key]||(i===1&&key==='portfolio'?'#work':'');
 const el=document.createElement(url?'a':'small');el.textContent=title+(url?' ↗':' · soon');
 if(url){el.href=url;if(url.startsWith('https://')){el.target='_blank';el.rel='noopener noreferrer'}}
 card.append(el)}
 $('#members').append(card)
});
const select=$('select');
['Business website','Online store','Custom automation'].forEach((title,i)=>{
 select.add(new Option(title,title));const card=document.createElement('article');
 card.innerHTML='<small>0'+(i+1)+' / Project type</small><h3>'+title+'</h3><ul>'+[['Responsive pages','Service details','Enquiry form','Map and directions'],['Product catalogue','Offer management','WhatsApp enquiries','Optional checkout'],['Booking calendar','Reminder workflows','QR verification','Admin dashboard']][i].map(x=>'<li>'+x+'</li>').join('')+'</ul><a class="btn '+(i===1?'':'light')+'" href="#contact">Discuss scope →</a>';
 card.lastChild.onclick=()=>{select.selectedIndex=i;updateBrief()};$('#plansGrid').append(card)
});
const consult='Custom software consultation';
select.add(new Option(consult,consult));
select.add(new Option('Other','Other'));
const hint=$('#hint');
const originalHint=hint.textContent;
function updateBrief(){
 if(email)return;
 hint.textContent=select.value===consult
  ? 'Describe the problem you’d like to discuss. Download your consultation request and share it with Neosyc to arrange a time. This does not book a call.'
  : originalHint;
}
$('#consult').onclick=()=>{select.value=consult;updateBrief()};
select.onchange=updateBrief;
$('#answers').innerHTML=[
 ['How much will my project cost?','We quote after reviewing your pages, features and integrations. Domain, hosting and messaging charges are listed separately when applicable.'],
 ['How long will it take?','The timeline depends on your scope and how soon content is available. We agree on milestones before development begins.'],
 ['Can I update products myself?','Yes. Include an admin dashboard in your scope to edit listings, prices and offers.'],
 ['Who controls the website?','We can set up hosting, domain and database accounts in your name and include source files in the handover.'],
 ['Can I start small?','Yes. Start with a catalogue and WhatsApp enquiries, then add checkout or booking when you need it.']
].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
if(email){$('#hint').textContent='Prepare a brief and send it to '+email+' from your email app.';$('form button').textContent='Open email draft ↗'}
$('form').onsubmit=e=>{
 e.preventDefault();const {client,service,brief}=Object.fromEntries(new FormData(e.target));const body=[client,service,brief].join('\n\n');
 if(email){location.href='mailto:'+email+'?subject='+encodeURIComponent(service)+'&body='+encodeURIComponent(body);return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain'}));a.download='Neosyc-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);$('output').textContent='Brief prepared. Share the downloaded file with Neosyc. No message was sent.'
};
function menu(open){$('nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open);$('#toggle').textContent=open?'×':'☰'}
$('#toggle').onclick=()=>menu(!$('nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('#toggle').focus()}});
window.addEventListener('scroll',()=>{let current=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<180).pop();all('nav a').forEach(a=>a.classList.toggle('active',a===current))})

// Close the project dialog from either action.
$('dialog button').onclick = $('dialog a').onclick = () => modal.close();

document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
$('header').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('header').contains(e.relatedTarget))menu(false)});
$('#toggle').addEventListener('click',()=>{if($('nav').classList.contains('open'))$('nav a').focus()});
window.addEventListener('resize',()=>{if(innerWidth>760)menu(false)});
