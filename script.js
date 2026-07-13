/* ===== Skills Data ===== */
var SKD=[
{n:'HTML5',slug:'html5',c:'E34F26',ab:'H5'},
{n:'CSS3',slug:'css3',c:'1572B6',ab:'C3'},
{n:'JavaScript',slug:'javascript',c:'F7DF1E',ab:'JS'},
{n:'TypeScript',slug:'typescript',c:'3178C6',ab:'TS'},
{n:'React',slug:'react',c:'61DAFB',ab:'Re'},
{n:'Next.js',slug:'nextdotjs',c:'D1D5DB',ab:'Nx'},
{n:'Vue.js',slug:'vuedotjs',c:'4FC08D',ab:'Vu'},
{n:'Node.js',slug:'nodedotjs',c:'339933',ab:'No'},
{n:'Express',slug:'express',c:'999999',ab:'Ex'},
{n:'Python',slug:'python',c:'3776AB',ab:'Py'},
{n:'FastAPI',slug:'fastapi',c:'009688',ab:'FA'},
{n:'PHP',slug:'php',c:'777BB4',ab:'PHP'},
{n:'Laravel',slug:'laravel',c:'FF2D20',ab:'La'},
{n:'Firebase',slug:'firebase',c:'FFCA28',ab:'Fb'},
{n:'Supabase',slug:'supabase',c:'3ECF8E',ab:'Su'},
{n:'MongoDB',slug:'mongodb',c:'47A248',ab:'Mo'},
{n:'MySQL',slug:'mysql',c:'4479A1',ab:'My'},
{n:'PostgreSQL',slug:'postgresql',c:'4169E1',ab:'Pg'},
{n:'Redis',slug:'redis',c:'DC382D',ab:'Rd'},
{n:'Docker',slug:'docker',c:'2496ED',ab:'Dk'},
{n:'Nginx',slug:'nginx',c:'009639',ab:'Nx'},
{n:'Cloudflare',slug:'cloudflare',c:'F38020',ab:'Cf'},
{n:'Linux',slug:'linux',c:'FCC624',ab:'Lx'},
{n:'Git',slug:'git',c:'F05032',ab:'Git'},
{n:'Postman',slug:'postman',c:'FF6C37',ab:'Pm'},
{n:'Telegram',slug:'telegram',c:'26A5E4',ab:'Tg'},
{n:'Stripe',slug:'stripe',c:'635BFF',ab:'St'},
{n:'Google SEO',slug:'google',c:'4285F4',ab:'G'}
];

function hexRgb(h){
return parseInt(h.substring(0,2),16)+','+parseInt(h.substring(2,4),16)+','+parseInt(h.substring(4,6),16);
}

/* Build Skills Grid */
function buildSkills(){
var g=document.getElementById('skillsGrid');
if(!g)return;
var h='';
SKD.forEach(function(s){
var rgb=hexRgb(s.c);
var url='https://cdn.simpleicons.org/'+s.slug+'/'+s.c;
h+='<div class="skc">'
+'<div class="skc-ic" style="background:rgba('+rgb+',0.1)">'
+'<img src="'+url+'" alt="'+s.n+'" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
+'<div class="skc-fb" style="background:rgba('+rgb+',0.18);color:#'+s.c+'">'+s.ab+'</div>'
+'</div>'
+'<span class="skn">'+s.n+'</span></div>';
});
g.innerHTML=h;
}

/* Particles */
function setupParticles(){
var c=document.getElementById('particles');
for(var i=0;i<30;i++){
var s=document.createElement('span');
s.style.left=Math.random()*100+'%';
s.style.animationDuration=(8+Math.random()*12)+'s';
s.style.animationDelay=(Math.random()*10)+'s';
s.style.width=s.style.height=(1+Math.random()*2)+'px';
c.appendChild(s);
}
}

/* Scroll: navbar + progress + back to top */
function setupScroll(){
var nv=document.getElementById('nv'),btt=document.getElementById('btt'),sp=document.getElementById('sprog');
window.addEventListener('scroll',function(){
var st=window.scrollY;
if(st>50)nv.classList.add('sc');else nv.classList.remove('sc');
if(st>400)btt.classList.add('show');else btt.classList.remove('show');
var docH=document.documentElement.scrollHeight-window.innerHeight;
sp.style.width=docH>0?(st/docH*100)+'%':'0';
});
btt.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
}

/* Mobile menu */
function setupMobile(){
var btn=document.getElementById('mbtn'),mnu=document.getElementById('mnu');
btn.addEventListener('click',function(){mnu.classList.toggle('open');});
document.querySelectorAll('.mcl').forEach(function(a){
a.addEventListener('click',function(){mnu.classList.remove('open');});
});
}

/* Close mobile menu on nav link click */
function setupNav(){
document.querySelectorAll('.nvlk a, .nvca').forEach(function(a){
a.addEventListener('click',function(){document.getElementById('mnu').classList.remove('open');});
});
}

/* FAQ accordion */
function setupFAQ(){
document.querySelectorAll('.fqq').forEach(function(btn){
btn.addEventListener('click',function(){
var a=this.nextElementSibling;
var wasOn=this.classList.contains('on');
document.querySelectorAll('.fqq').forEach(function(b){b.classList.remove('on');b.nextElementSibling.classList.remove('on');});
if(!wasOn){this.classList.add('on');a.classList.add('on');}
});
});
}

/* Contact form */
function setupContact(){
var f=document.getElementById('ctForm');
if(f)f.addEventListener('submit',function(e){
e.preventDefault();var ok=true;
this.querySelectorAll('.ctinp').forEach(function(inp){if(!inp.value.trim())ok=false;});
if(ok){showToast('Message sent successfully!');this.reset();}else showToast('Please fill all fields');
});
}

/* Scroll animations */
function setupAnimations(){
var obs=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('v');});
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.au').forEach(function(el){obs.observe(el);});
}

/* Typing effect */
function startTyping(){
var el=document.getElementById('typingTarget');if(!el)return;
var text='I build modern websites, web apps, Telegram bots, dashboards, marketplaces, and automation systems.';
var i=0;el.innerHTML='<span class="cur"></span>';
function type(){
if(i<text.length){el.innerHTML=text.substring(0,i+1)+'<span class="cur"></span>';i++;setTimeout(type,30+Math.random()*30);}
}
setTimeout(type,800);
}

/* Toast */
function showToast(msg){
var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
setTimeout(function(){t.classList.remove('show');},3000);
}

/* Init */
window.addEventListener('DOMContentLoaded',function(){
buildSkills();
setupParticles();
setupScroll();
setupMobile();
setupNav();
setupFAQ();
setupContact();
setupAnimations();
startTyping();
setTimeout(function(){document.getElementById('ld').classList.add('off');},600);
});