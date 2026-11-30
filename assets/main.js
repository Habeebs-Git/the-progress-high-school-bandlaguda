(function(){
var S=window.SITE,C=S.contact;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var path=location.pathname.replace(/\/index\.html$/,'').replace(/\/$/,'')||'/';
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var I={
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
 up:'<path d="m18 15-6-6-6 6"/>',left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
 smart:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',flask:'<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
 trophy:'<path d="M6 9H4a2 2 0 0 1 0-4h2M18 9h2a2 2 0 0 0 0-4h-2M6 3h12v6a6 6 0 0 1-12 0zM9 21h6M12 15v6"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',check:'<path d="M20 6 9 17l-5-5"/>',app:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
 wa:'<path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z"/><path d="M9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16a6 6 0 0 0 6-6c0-4.9-4.5-8.4-10-8.4z"/>',
 swim:'<path d="M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 22c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="16" cy="6" r="2"/><path d="m4 14 5-6 4 3 3-2"/>'
};
function ic(n,c){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="'+(c||'w-5 h-5')+'" aria-hidden="true">'+I[n]+'</svg>'}
window.ic=ic;
var tel=function(p){return 'tel:+91'+p},fmt=function(p){return '+91 '+p.slice(0,5)+' '+p.slice(5)};
var waMsg=encodeURIComponent('Hello, I would like to enquire about admissions at The Progress High School, Bandlaguda Campus.');
var waUrl='https://wa.me/'+C.whatsapp+'?text='+waMsg;
var mapDir='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(C.mapQuery);
var mapLink='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.mapQuery);
window.LINKS={wa:waUrl,dir:mapDir,map:mapLink,tel:tel(C.phones[0])};

/* ---------- header ---------- */
var hdr=$('#site-header');
if(hdr){
 var A=S.announcement,links=NAV.map(function(n){return '<a class="nav-link" href="'+n[1]+'"'+(path===n[1]?' aria-current="page"':'')+'>'+n[0]+'</a>'}).join('');
 hdr.outerHTML='<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[90] bg-white px-4 py-2 rounded">Skip to content</a>'+
 '<div class="announce"><div class="wrap flex items-center justify-center gap-3 py-2.5 text-center flex-wrap"><span>'+esc(A.text)+'</span><span class="opacity-40 hidden sm:inline">|</span><a href="/admissions#enquire">'+esc(A.linkText)+' →</a></div></div>'+
 '<header class="nav" id="nav"><div class="wrap flex items-center justify-between h-[76px] gap-3 sm:gap-6">'+
 '<a href="/" class="flex items-center gap-3 no-underline min-w-0" aria-label="The Progress High School, Bandlaguda: home"><span class="logo-mark shrink-0">P</span><span class="leading-tight min-w-0"><span class="block font-head font-extrabold text-[15px] text-[#102A43]">The Progress High School</span><span class="block text-[11px] tracking-[.16em] uppercase text-[#159A9C] font-semibold">Bandlaguda Campus</span></span></a>'+
 '<nav class="hidden xl:flex items-center gap-6" aria-label="Main">'+links+'</nav>'+
 '<div class="flex items-center gap-3 shrink-0"><span class="hidden md:block"><a href="/admissions#enquire" class="btn btn-navy btn-sm">Enquire for Admission</a></span>'+
 '<button id="menu-btn" type="button" class="xl:hidden w-11 h-11 rounded-full border border-[#E3E8EF] grid place-items-center text-[#102A43]" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">'+ic('menu')+'</button></div></div></header>'+
 '<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Menu"><div class="wrap flex items-center justify-between h-[76px]"><span class="font-head font-bold text-white">The Progress High School</span><button id="menu-close" type="button" class="w-11 h-11 rounded-full bg-white/10 grid place-items-center" aria-label="Close menu">'+ic('x')+'</button></div>'+
 '<nav class="wrap flex-1 overflow-y-auto pt-4" aria-label="Mobile">'+NAV.map(function(n){return '<a class="m-link" href="'+n[1]+'"'+(path===n[1]?' aria-current="page"':'')+'>'+n[0]+'</a>'}).join('')+'</nav>'+
 '<div class="wrap py-6 grid gap-3"><a href="/admissions#enquire" class="btn btn-gold w-full">Enquire for Admission</a><div class="grid grid-cols-2 gap-3"><a href="'+tel(C.phones[0])+'" class="btn btn-line btn-sm">'+ic('phone','w-4 h-4')+'Call</a><a href="'+waUrl+'" target="_blank" rel="noopener" class="btn btn-line btn-sm">'+ic('wa','w-4 h-4')+'WhatsApp</a></div></div></div>';
 var mm=$('#mobile-menu'),mb=$('#menu-btn');
 function setMenu(o,restoreFocus){mm.classList.toggle('open',o);mm.setAttribute('aria-hidden',String(!o));mb.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':'';if(window.lenis)o?lenis.stop():lenis.start();if(o)$('#menu-close').focus();else if(restoreFocus)mb.focus();}
 mb.addEventListener('click',function(){setMenu(true)});$('#menu-close').addEventListener('click',function(){setMenu(false,true)});
 $$('a',mm).forEach(function(a){a.addEventListener('click',function(){setMenu(false,false)})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mm.classList.contains('open'))setMenu(false,true)});
}
/* ---------- footer ---------- */
var ftr=$('#site-footer');
if(ftr){
 ftr.outerHTML='<footer class="footer bg-navy pt-20 pb-10"><div class="wrap"><div class="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">'+
 '<div><div class="flex items-center gap-3 mb-6"><span class="logo-mark" style="background:#fff;color:#102A43">P</span><span><span class="block font-head font-extrabold text-white">The Progress High School</span><span class="block text-[11px] tracking-[.16em] uppercase text-[#E5B65C] font-semibold">Bandlaguda Campus</span></span></div><p class="text-[15px] leading-7 max-w-sm">A campus of The Progress Institutions, Hyderabad, where education, values, confidence and all-round development come together.</p><p class="text-xs mt-4 opacity-70">Temporary typographic logo for demonstration. Replace with the official Progress logo.</p></div>'+
 '<div><h3 class="text-white font-head font-bold mb-5 text-base">Explore</h3><ul class="grid gap-3 text-[15px]">'+NAV.map(function(n){return '<li><a href="'+n[1]+'">'+n[0]+'</a></li>'}).join('')+'</ul></div>'+
 '<div><h3 class="text-white font-head font-bold mb-5 text-base">Parents</h3><ul class="grid gap-3 text-[15px]"><li><a href="'+C.appUrl+'" target="_blank" rel="noopener">Official Parent &amp; Student App</a></li><li><a href="/admissions#faq">Admissions FAQ</a></li><li><a href="'+C.groupSite+'" target="_blank" rel="noopener">The Progress Institutions</a></li><li><a href="'+mapLink+'" target="_blank" rel="noopener">View on Google Maps</a></li></ul></div>'+
 '<div><h3 class="text-white font-head font-bold mb-5 text-base">Visit &amp; Contact</h3><ul class="grid gap-4 text-[15px]"><li class="flex gap-3">'+ic('pin','w-5 h-5 shrink-0 text-[#E5B65C] mt-0.5')+'<span>'+esc(C.address)+'</span></li>'+C.phones.map(function(p){return '<li class="flex gap-3">'+ic('phone','w-5 h-5 shrink-0 text-[#E5B65C]')+'<a href="'+tel(p)+'">'+fmt(p)+'</a></li>'}).join('')+'<li class="flex gap-3">'+ic('mail','w-5 h-5 shrink-0 text-[#E5B65C]')+'<a href="mailto:'+C.email+'">'+C.email+'</a></li></ul></div></div>'+
 '<div class="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-[13px] opacity-80"><p>© '+new Date().getFullYear()+' The Progress High School, Bandlaguda. All rights reserved. Photographs are illustrative demo images.</p>'+(S.config.showAgencyCredit?'<p>'+esc(S.config.agencyCredit)+'</p>':'')+'</div></div></footer>'+
 '<a class="wa-float" href="'+waUrl+'" target="_blank" rel="noopener" aria-label="Enquire on WhatsApp">'+ic('wa','w-6 h-6')+'</a><button class="to-top" id="to-top" aria-label="Back to top">'+ic('up')+'</button>';
}
/* ---------- bindings ---------- */
$$('[data-img]').forEach(function(el){var k=el.getAttribute('data-img');el.src=IMG[k];if(!el.alt)el.alt='';el.loading=el.hasAttribute('data-eager')?'eager':'lazy';el.decoding='async';
 el.onerror=function(){el.parentNode.classList.add('placeholder');el.style.display='none'};
 if(!el.parentNode.querySelector('.demo-tag')&&!el.hasAttribute('data-notag')){var t=document.createElement('span');t.className='demo-tag';t.textContent=S.config.demoImageLabel;el.parentNode.appendChild(t)}});
$$('[data-bind]').forEach(function(el){var v=el.getAttribute('data-bind').split('.').reduce(function(o,k){return o&&o[k]},S);if(v!=null)el.textContent=v});
$$('[data-link]').forEach(function(el){var k=el.getAttribute('data-link');var m={wa:waUrl,dir:mapDir,map:mapLink,app:C.appUrl,tel1:tel(C.phones[0]),tel2:tel(C.phones[1]),mail:'mailto:'+C.email};el.href=m[k];if(/wa|dir|map|app/.test(k)){el.target='_blank';el.rel='noopener'}});
$$('[data-phones]').forEach(function(el){el.innerHTML=C.phones.map(function(p){return '<a class="block hover:text-[#1D4E89]" href="'+tel(p)+'">'+fmt(p)+'</a>'}).join('')});
$$('[data-email]').forEach(function(el){el.innerHTML='<a class="hover:text-[#1D4E89]" href="mailto:'+C.email+'">'+C.email+'</a>'});
$$('[data-hours]').forEach(function(el){el.innerHTML=esc(C.hours)+(C.hoursPending?' <span class="pending ml-1">Campus hours to be confirmed</span>':'')});
$$('[data-map]').forEach(function(el){el.innerHTML='<iframe title="Map: The Progress High School, Bandlaguda" src="https://www.google.com/maps?q='+encodeURIComponent(C.mapQuery)+'&output=embed" class="w-full h-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'});
$$('[data-notices]').forEach(function(el){el.innerHTML=S.notices.map(function(n){return '<li class="flex gap-4 py-4 border-b border-[#E3E8EF] last:border-0"><span class="text-xs font-semibold text-[#159A9C] w-24 shrink-0 pt-0.5">'+new Date(n.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})+'</span><span class="text-[15px]">'+esc(n.title)+'</span></li>'}).join('')||'<li class="py-4 text-sm">No current notices.</li>'});
/* FAQ */
$$('[data-faq]').forEach(function(el){el.innerHTML=S.faqs.map(function(f,i){return '<div class="faq-item border-b border-[#E3E8EF]"><h3><button class="faq-q" aria-expanded="false" aria-controls="fa'+i+'" id="fq'+i+'">'+esc(f.q)+'<span class="faq-plus">'+ic('plus','w-4 h-4')+'</span></button></h3><div class="faq-a" id="fa'+i+'" role="region" aria-labelledby="fq'+i+'"><div><p class="pb-6 text-[15px] leading-7 text-[#4A5B6E] max-w-3xl">'+esc(f.a)+'</p></div></div></div>'}).join('');
 $$('.faq-q',el).forEach(function(b){b.onclick=function(){var it=b.closest('.faq-item'),o=!it.classList.contains('open');it.classList.toggle('open',o);b.setAttribute('aria-expanded',o);setTimeout(function(){window.ScrollTrigger&&ScrollTrigger.refresh()},400)}})});
/* Gallery */
$$('[data-gallery]').forEach(function(el){
 var limit=+el.getAttribute('data-limit')||0,items=S.gallery.slice(0,limit||undefined),cur=[],idx=0,fb=$('[data-filters]');
 function render(cat){cur=items.filter(function(g){return cat==='All'||g.cat===cat});
  el.innerHTML=cur.length?cur.map(function(g,i){return '<button class="g-item img-frame '+(limit?(i===0?'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto':'aspect-square'):(i%5===0?'sm:col-span-2 aspect-[16/10]':'aspect-[4/3]'))+'" data-i="'+i+'" aria-label="Open image: '+esc(g.cap)+'"><img src="'+g.src+'" alt="'+esc(g.cap)+' (illustrative)" loading="lazy" decoding="async"><span class="demo-tag">'+esc(g.cat)+' · '+esc(S.config.demoImageLabel)+'</span></button>'}).join(''):'<p class="col-span-full placeholder text-center">No images in this category yet.</p>';
  $$('.g-item',el).forEach(function(b){b.onclick=function(){open(+b.dataset.i)}});
  if(window.gsap&&!reduce)gsap.from($$('.g-item',el),{opacity:0,y:30,stagger:.06,duration:.6,ease:'power2.out'});
  window.ScrollTrigger&&ScrollTrigger.refresh();}
 if(fb){var cats=['All','Campus','Academics','Sports','Events','Activities'];fb.innerHTML=cats.map(function(c,i){return '<button class="filter-btn" aria-pressed="'+(i===0)+'">'+c+'</button>'}).join('');
  $$('.filter-btn',fb).forEach(function(b){b.onclick=function(){$$('.filter-btn',fb).forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');render(b.textContent)}})}
 var lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
 lb.innerHTML='<button class="lb-btn absolute top-5 right-5" data-a="x" aria-label="Close">'+ic('x')+'</button><button class="lb-btn absolute left-3 md:left-8" data-a="p" aria-label="Previous image">'+ic('left')+'</button><figure class="text-center max-w-5xl"><img alt=""><figcaption class="text-white/85 mt-4 text-sm"></figcaption></figure><button class="lb-btn absolute right-3 md:right-8" data-a="n" aria-label="Next image">'+ic('right')+'</button>';
 document.body.appendChild(lb);var last;
 function show(){var g=cur[idx];$('img',lb).src=g.src;$('img',lb).alt=g.cap;$('figcaption',lb).textContent=g.cap+' · '+(idx+1)+' / '+cur.length+' · '+S.config.demoImageLabel}
 function open(i){last=document.activeElement;idx=i;show();lb.classList.add('open');window.lenis&&lenis.stop();$('[data-a=x]',lb).focus()}
 function close(){lb.classList.remove('open');window.lenis&&lenis.start();last&&last.focus()}
 lb.onclick=function(e){var a=e.target.closest('[data-a]');if(a){a.dataset.a==='x'?close():(idx=(idx+(a.dataset.a==='n'?1:-1)+cur.length)%cur.length,show())}else if(e.target===lb)close()};
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight'){idx=(idx+1)%cur.length;show()}if(e.key==='ArrowLeft'){idx=(idx-1+cur.length)%cur.length;show()}});
 render('All');
});
/* Forms */
$$('form[data-enquiry]').forEach(function(f){
 f.setAttribute('novalidate','');
 f.onsubmit=function(e){e.preventDefault();var ok=true,d={};
  function chk(n,cond,msg){var fl=f.querySelector('[name='+n+']');if(!fl)return;var w=fl.closest('.field');var bad=!cond(fl.value.trim());w.classList.toggle('err',bad);w.querySelector('.msg').textContent=bad?msg:'';fl.setAttribute('aria-invalid',bad);if(bad&&ok){fl.focus();ok=false}d[n]=fl.value.trim()}
  chk('name',function(v){return v.length>=2},'Please enter the parent or guardian name.');
  chk('phone',function(v){return /^(\+?91[\s-]?)?0?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,''))},'Enter a valid 10-digit Indian mobile number (starting 6–9).');
  chk('email',function(v){return !v||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)},'Please enter a valid email address, or leave it blank.');
  chk('class',function(v){return !!v},'Please choose the class you are interested in.');
  var m=f.querySelector('[name=message]');d.message=m?m.value.trim():'';
  var st=f.querySelector('[data-status]');if(!ok){st.innerHTML='<p class="text-[#C0392B] text-sm" role="alert">Please correct the highlighted fields.</p>';return}
  var btn=f.querySelector('[type=submit]'),lbl=btn.innerHTML;btn.disabled=true;btn.innerHTML='<span class="spinner"></span> Saving…';st.innerHTML='';
  setTimeout(function(){try{var all=JSON.parse(localStorage.getItem('tphs_demo_enquiries')||'[]');d.at=new Date().toISOString();d.source=path;all.unshift(d);localStorage.setItem('tphs_demo_enquiries',JSON.stringify(all.slice(0,50)));
    st.innerHTML='<div class="rounded-2xl bg-[#E8F5F5] p-5 text-[15px] text-[#0F5F60]" role="status"><p class="font-semibold mb-1">Thank you, '+esc(d.name)+'. Your enquiry has been recorded in this demo.</p><p>This is a demonstration: the enquiry is stored only in this browser and has <b>not</b> been sent to the school. For an immediate response, <a class="underline font-semibold" href="'+waUrl+'" target="_blank" rel="noopener">message the campus on WhatsApp</a> or call '+fmt(C.phones[0])+'.</p></div>';f.reset()}
   catch(err){st.innerHTML='<p class="text-[#C0392B] text-sm" role="alert">Something went wrong saving your enquiry. Please call or WhatsApp the campus instead.</p>'}
   btn.disabled=false;btn.innerHTML=lbl;window.ScrollTrigger&&ScrollTrigger.refresh()},900)};
});
/* nav shadow + back to top */
var nav=$('#nav'),tt=$('#to-top');
function onS(){var y=window.scrollY;nav&&nav.classList.toggle('scrolled',y>10);tt&&tt.classList.toggle('show',y>700)}
window.addEventListener('scroll',onS,{passive:true});onS();
tt&&(tt.onclick=function(){window.lenis?lenis.scrollTo(0):window.scrollTo({top:0,behavior:'smooth'})});

/* ---------- motion: Lenis + GSAP ScrollTrigger ---------- */
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.Lenis&&!reduce){window.lenis=new Lenis({duration:1.1,smoothWheel:true});
 if(window.gsap){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
 else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}}
$$('a[href^="#"],a[href*="#"]').forEach(function(a){a.addEventListener('click',function(e){var u=new URL(a.href,location.href);if(u.pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,'')&&u.hash&&$(u.hash)){e.preventDefault();window.lenis?lenis.scrollTo(u.hash,{offset:-90}):$(u.hash).scrollIntoView({behavior:'smooth'})}})});
if(location.hash&&$(location.hash))setTimeout(function(){window.lenis?lenis.scrollTo(location.hash,{offset:-90,immediate:true}):$(location.hash).scrollIntoView()},300);

if(!window.gsap||reduce){$$('[data-story-step]').forEach(function(s){s.classList.add('active')});return}
gsap.registerPlugin(ScrollTrigger);
/* split headings into masked words */
$$('[data-split]').forEach(function(h){h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="line-mask" style="display:inline-block"><span>'+w+'</span></span>'}).join(' ');
 var w=$$('.line-mask>span',h);if(h.closest('.hero')){gsap.from(w,{yPercent:110,duration:1.1,stagger:.06,ease:'power4.out',delay:.15})}
 else gsap.from(w,{yPercent:110,duration:.9,stagger:.04,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 85%',toggleActions:'play none none reverse'}})});
$$('[data-reveal]').forEach(function(el){gsap.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}})});
$$('[data-stagger]').forEach(function(el){gsap.from(el.children,{y:50,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none reverse'}})});
/* hero parallax (scrub, reversible) */
$$('.hero-media').forEach(function(m){gsap.to(m,{yPercent:14,ease:'none',scrollTrigger:{trigger:m.parentNode,start:'top top',end:'bottom top',scrub:true}})});
$$('.hero [data-hero-content]').forEach(function(c){gsap.to(c,{y:-80,opacity:.15,ease:'none',scrollTrigger:{trigger:c.closest('.hero'),start:'top top',end:'bottom top',scrub:true}})});
$$('[data-parallax]').forEach(function(el){var s=+el.dataset.parallax||12;gsap.fromTo(el,{yPercent:-s},{yPercent:s,ease:'none',scrollTrigger:{trigger:el.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
/* image clip/scale reveal (scrub) */
$$('[data-clip]').forEach(function(el){var img=$('img',el);gsap.fromTo(el,{clipPath:'inset(12% 8% 12% 8% round 18px)'},{clipPath:'inset(0% 0% 0% 0% round 18px)',ease:'none',scrollTrigger:{trigger:el,start:'top 90%',end:'top 35%',scrub:true}});
 img&&gsap.fromTo(img,{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
var gm=gsap.matchMedia();
/* horizontal scroll showcase (pinned on desktop/tablet, native swipe on phones) */
gm.add('(min-width: 768px)',function(){$$('[data-hscroll]').forEach(function(sec){var tr=$('.htrack',sec);var dist=function(){return Math.max(0,tr.scrollWidth-window.innerWidth)};
 gsap.to(tr,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+dist()},pin:true,scrub:1,invalidateOnRefresh:true,anticipatePin:1}})})});
gm.add('(max-width: 767px)',function(){$$('[data-hscroll]').forEach(function(s){s.classList.add('no-pin')});return function(){$$('[data-hscroll]').forEach(function(s){s.classList.remove('no-pin')})}});
/* pinned story */
gm.add('(min-width: 1024px)',function(){$$('[data-story]').forEach(function(sec){var steps=$$('[data-story-step]',sec),imgs=$$('.story-img',sec),bar=$('[data-story-bar]',sec);
 function set(i){steps.forEach(function(s,j){s.classList.toggle('active',i===j)});imgs.forEach(function(s,j){s.classList.toggle('active',i===j)})}set(0);
 ScrollTrigger.create({trigger:sec,start:'top top',end:'+='+(steps.length*70)+'%',pin:true,scrub:true,onUpdate:function(st){set(Math.min(steps.length-1,Math.floor(st.progress*steps.length)));bar&&(bar.style.transform='scaleY('+st.progress+')')}})})});
gm.add('(max-width: 1023px)',function(){$$('[data-story-step]').forEach(function(s){s.classList.add('active')})});
/* section continuity: scale-in rounded panel */
$$('[data-expand]').forEach(function(el){gsap.fromTo(el,{scale:.92,borderRadius:'32px'},{scale:1,borderRadius:'0px',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 30%',scrub:true}})});
window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
