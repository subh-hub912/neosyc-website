const projects={legal:{tag:'Student team project',title:'Nyaya Sahayak',description:'An AI-assisted legal information tool developed for a university innovation initiative. The interdisciplinary team placed second in its competition. The preview on this site is an illustration, not a live product screenshot.',points:['Natural-language legal information queries','Guidance on rights and potential next steps','Document and complaint drafting support','Voice and OCR features explored by the team']},retail:{tag:'Concept — not a completed client project',title:'Local retail storefront',description:'A proposed e-commerce experience for local shops that need an online presence without unnecessary complexity. The project is a concept, not a completed commercial website.',points:['Mobile-friendly product catalogue and offers','Product and carousel management for the owner','Order and enquiry workflows','Clear handover and ownership planning']},automation:{tag:'Concept — not yet deployed',title:'Café customer automation',description:'A potential system for cafés and restaurants to send relevant customer offers, with consent and opt-out controls. This concept is not an operating client system.',points:['Opt-in customer database','Birthday-based offer workflow','WhatsApp messaging via an appropriate approved service','Enquiry tracking and customer follow-up']}};
// Add URLs including https://. Keep unused fields empty.
const email = "";
const team = [
  {
    "name": "Ansh Ajaykumar Brahmbhatt",
    "photo": "assets/images/ansh.webp",
    "portfolio": " ",
    "linkedin": "",
    "github": "https://github.com/ansh2050",
    "instagram": ""
  },
  {
    "name": "Subhanshu Kumar",
    "photo": "assets/images/founder.png",
    "portfolio": "https://subh-hub912.github.io/subhanshu-portfolio/#work",
    "linkedin": "https://www.linkedin.com/in/subhanshu-kumar-944518375/",
    "github": "https://subh-hub912.github.io/subhanshu-portfolio/#work",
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
 all('.side button').forEach((b,i)=>b.classList.toggle('chosen',n===i));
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
const colors=['#1288ed','#b129df','#f8a806','#79af5a','#eb6134'];
$('#features').innerHTML=[
 ['◫','Business websites','Give visitors a clear path from finding your business to getting in touch.','⌂　→　✉'],
 ['▥','Online stores','Manage your catalogue, highlight offers and take product enquiries.'],
 ['◴','Appointment booking','Let customers choose a service and book an available time.','◴　→　✓'],
 ['⑂','WhatsApp automation','Follow up with customers who opt in to reminders or offers.','Birthday offer','Your birthday treat is ready. Show this message at the counter.'],
 ['◇','Admin dashboards','Keep product listings, bookings and customer requests in one place.','Today’s appointments','10:30　Consultation · Confirmed']
].map(([icon,title,body,art,detail],i)=>'<article style="--c:'+colors[i]+'"><h3><i>'+icon+'</i>'+title+'</h3><p>'+body+'</p><div class="art" aria-hidden="true">'+(detail?'<div><strong>'+art+'</strong><br><br>'+detail+'</div>':art?art.split('　').map(x=>'<i>'+x+'</i>').join(''):[44,65,85,35,58,70,39].map(h=>'<b style="height:'+h+'%"></b>').join(''))+'</div></article>').join('');
const modal=$('dialog');
Object.values(projects).forEach((p,i)=>{
 const card=document.createElement('article');
 card.innerHTML='<small>'+(i?'Studio concept':'Student team project')+'</small><h3>'+p.title+'</h3><p>'+['Ask a legal question in everyday language and explore your next steps.','Browse a local shop’s latest offers and enquire about a product on WhatsApp.','Turn a table QR scan into an opt-in birthday offer.'][i]+'</p><button>View project　↗</button>';
 card.querySelector('button').onclick=()=>{$('dialog div').innerHTML='<small>'+p.tag+'</small><h3>'+p.title+'</h3><p>'+p.description+'</p><ul>'+p.points.map(a=>'<li>'+a+'</li>').join('')+'</ul>';modal.showModal()};
 $('#cases').append(card)
});
const steps=['Understand','Plan','Build','Launch'];
steps.forEach((step,i)=>{
 const b=document.createElement('button');b.textContent='0'+(i+1)+'　'+step;b.onclick=()=>{
 all('#steps button').forEach(x=>x.classList.toggle('active',x===b));
 $('#phase').textContent=step;$('#note').textContent=['We walk through how a customer finds you, asks a question and makes a booking.','You review the pages, features, costs and timeline before development starts.','Try a working version on your phone and give feedback before launch.','We connect your domain, test the customer journey and show you how to make updates.'][i]};
 $('#steps').append(b)
});$('#steps button').click();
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
 card.lastChild.onclick=()=>select.selectedIndex=i;$('#plansGrid').append(card)
});
select.add(new Option('Other','Other'));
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
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
window.addEventListener('scroll',()=>{let current=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<180).pop();all('nav a').forEach(a=>a.classList.toggle('active',a===current))})

// Close the project dialog from either action.
$('dialog button').onclick = $('dialog a').onclick = () => modal.close();