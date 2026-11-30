/* =========================================================
   CENTRAL CONTENT FILE: edit institutional details here.
   Items marked pending:true need management approval.
   The /demo-admin panel overrides these via localStorage.
   ========================================================= */
(function(){
var U='/api/v2/images/ref/';
var R={};Array.prototype.forEach.call(document.querySelectorAll('#img-refs [data-ref]'),function(a){R[a.getAttribute('data-ref')]=a.src});var IMG0={
  hero:U+'66bc2554-6ef9-4994-bbaf-db58ecbecbe4?v=6af96721e69630d0',
  classroom:U+'fae226ff-47be-405e-a330-babb7b441cad?v=175c6df1cfd0e81d',
  lab:U+'d69ab008-e33c-40e7-a71e-bf48e75c5cf9?v=c72c45d1d41e21fb',
  library:U+'8741d608-1a83-4216-82c6-79c9229c1050?v=78ab2a90cdd534b1',
  sports:U+'2493e052-b16d-4c96-97a6-a5a5df2c55ed?v=6fe8408056f49101',
  cultural:U+'b91d1d11-54c3-44ad-9747-6a6d52f751de?v=9929013334ea93f1',
  creative:U+'e696da19-1bd9-4ff1-a002-e377f31e6ca1?v=5433a0f138f8222f',
  swimming:U+'338bcda2-308c-4e01-8277-31c5fccd7109?v=54b517735d74fd21',
  assembly:U+'866bd34e-2263-4104-88e8-aef72f405e51?v=243ab561bfd876c1',
  debate:U+'1d53a50d-c424-4645-b48a-dd8f794b588d?v=41874522e6027e04'
};var IMG={};for(var k in IMG0)IMG[k]=R[k]||IMG0[k];
var DEFAULTS={
  config:{showAgencyCredit:true,agencyCredit:'Website experience concept by Evolve & Attract',demoImageLabel:'Illustrative demo image'},
  announcement:{year:'2026–27',text:'Admissions Enquiries for 2026–27',linkText:'Connect With Our Admissions Team'},
  home:{
    heroTitle:'Where Young Minds Grow and Futures Take Shape.',
    heroText:'Discover an environment that encourages learning, creativity, confidence and the development of every child.',
    introTitle:'Welcome to The Progress High School',
    introText:'At our Bandlaguda campus, learning is about more than lessons completed. We aim to nurture curious, disciplined and confident young people, combining focused academic learning with character development, independent thinking and creative expression, so that every child grows as a whole person.'
  },
  contact:{
    school:'The Progress High School',campus:'Bandlaguda Campus',
    address:'Crystal Town Colony, Chandrayangutta, Hyderabad, Telangana, India',
    phones:['8555955541','9533533970'],whatsapp:'918555955541',
    email:'tphs666@gmail.com',
    hours:'Monday – Saturday, 9:00 AM – 4:00 PM',hoursPending:true,
    mapQuery:'The Progress High School, Crystal Town Colony, Bandlaguda, Chandrayangutta, Hyderabad',
    appUrl:'https://play.google.com/store/apps/details?id=com.mcb.progresshigh',
    groupSite:'https://www.theprogressinstitutions.in/'
  },
  notices:[
    {id:1,date:'2026-12-01',title:'Admission enquiries for 2026–27 are being received. Please contact the campus office for details.'},
    {id:2,date:'2026-11-20',title:'Parents are requested to use the official Progress app for day-to-day academic updates.'}
  ],
  faqs:[
    {q:'How do I make an admission enquiry?',a:'Fill in the enquiry form on this page, call the campus office, or message us on WhatsApp. Our admissions team will guide you through the next steps.'},
    {q:'Which classes are available at the Bandlaguda campus?',a:'Class availability is confirmed by the campus office for each academic year. Please mention the class you are interested in and the team will advise you. [Awaiting management confirmation]'},
    {q:'What are the admission fees?',a:'Fee details are shared directly by the school office. Please contact the admissions team for current information.'},
    {q:'Can we visit the campus?',a:'Campus visits can be arranged by appointment. Contact the office to schedule a convenient time.'},
    {q:'How do existing parents receive homework and attendance updates?',a:'Through the official Progress Parent & Student App, available on Google Play. This website does not replace the app.'}
  ],
  gallery:[
    {src:IMG.hero,cat:'Campus',cap:'Campus life between classes'},
    {src:IMG.assembly,cat:'Campus',cap:'Morning assembly'},
    {src:IMG.classroom,cat:'Academics',cap:'Interactive digital board session'},
    {src:IMG.debate,cat:'Academics',cap:'Classroom discussion'},
    {src:IMG.lab,cat:'Academics',cap:'Practical science learning'},
    {src:IMG.library,cat:'Academics',cap:'Reading time in the library'},
    {src:IMG.sports,cat:'Sports',cap:'Cricket on the ground'},
    {src:IMG.swimming,cat:'Sports',cap:'Swimming with a trainer'},
    {src:IMG.cultural,cat:'Events',cap:'Annual day cultural programme'},
    {src:IMG.creative,cat:'Activities',cap:'Creative project work'}
  ]
};
function merge(a,b){if(!b)return a;for(var k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k])a[k]=merge(a[k],b[k]);else a[k]=b[k];}return a;}
var saved=null;try{saved=JSON.parse(localStorage.getItem('tphs_demo_content')||'null');}catch(e){}
window.SITE=merge(JSON.parse(JSON.stringify(DEFAULTS)),saved);
window.SITE_DEFAULTS=DEFAULTS;window.IMG=IMG;
window.NAV=[['Home','/'],['About Us','/about'],['Academics','/academics'],['Campus & Facilities','/facilities'],['Activities','/activities'],['Gallery','/gallery'],['Admissions','/admissions'],['Contact','/contact']];
})();
