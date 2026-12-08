const CASES=[{"id":1,"t":"Ресторан","s":"Органіка за 90 днів","p":"Перегляди, візуал та статистика: до і після.","im":[{"f":"1-0.webp","c":"Обкладинка","h":378},{"f":"1-1.webp","c":"Після","h":378},{"f":"1-2.webp","c":"До","h":378},{"f":"1-3.webp","c":"До","h":378},{"f":"1-4.webp","c":"Перегляди","h":463},{"f":"1-5.webp","c":"Перегляди","h":463},{"f":"1-6.webp","c":"Статистика","h":468},{"f":"1-7.webp","c":"Статистика","h":468},{"f":"1-8.webp","c":"Статистика","h":468}]},{"id":2,"t":"Будинок відпочинку","s":"З моменту створення","p":"Створення сторінки з нуля та її ріст.","im":[{"f":"2-0.webp","c":"Обкладинка","h":507},{"f":"2-1.webp","c":"Візуал профілю","h":507},{"f":"2-2.webp","c":"Статистика","h":455},{"f":"2-3.webp","c":"Статистика","h":455},{"f":"2-4.webp","c":"Статистика","h":455}]},{"id":3,"t":"Автопідбір, Польща","s":"Органічна статистика","p":"Переупаковка профілю та ріст охоплень.","im":[{"f":"3-0.webp","c":"Обкладинка","h":322},{"f":"3-1.webp","c":"Візуал профілю","h":322},{"f":"3-2.webp","c":"Візуал профілю","h":322},{"f":"3-3.webp","c":"До","h":415},{"f":"3-4.webp","c":"Після","h":415}]},{"id":4,"t":"Лікар акушер-гінеколог","s":"СММ + таргет, 6 місяців","p":"Повноцінне ведення сторінки та перегляди.","im":[{"f":"4-0.webp","c":"Обкладинка","h":319},{"f":"4-1.webp","c":"Візуал профілю","h":319},{"f":"4-2.webp","c":"Візуал профілю","h":319},{"f":"4-3.webp","c":"До","h":474},{"f":"4-4.webp","c":"Після","h":474}]},{"id":5,"t":"Салони краси","s":"Візуал","p":"Єдиний стиль, який легко впізнати.","im":[{"f":"5-0.webp","c":"Обкладинка","h":289},{"f":"5-1.webp","c":"Візуал профілю","h":289},{"f":"5-2.webp","c":"Візуал профілю","h":289}]},{"id":6,"t":"Beauty-майстри","s":"Ведення сторінки","p":"Повноцінне ведення і новий вигляд профілю.","im":[{"f":"6-0.webp","c":"Після","h":373},{"f":"6-1.webp","c":"До","h":373},{"f":"6-2.webp","c":"Відгук клієнта","h":298}]}];
(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var IMG="img/cases/";

/* marquee */
var T=I18N.t;
var ITEMS=["Стратегія","Контент","Рілс","Таргет","Аналітика","Упаковка профілю","Ведення під ключ"];
function marquee(){var h="";for(var i=0;i<4;i++)ITEMS.forEach(function(t){h+="<span>"+T(t)+"</span><span>✦</span>"});$("#mt").innerHTML=h}
marquee();

/* cases grid */
var grid=$("#cg"),flat=[];
CASES.forEach(function(c,ci){
  c.start=flat.length;
  c.im.forEach(function(m){flat.push({ci:ci,src:IMG+c.id+"-"+m.f.split("-")[1],h:m.h,cap:m.c})});
  var b=document.createElement("button");
  b.className="card case rv";b.type="button";b.style.setProperty("--d",(ci%3)*.08+"s");
  b.innerHTML='<span class="shot"><img src="'+IMG+c.im[0].f+'" alt="" loading="lazy" decoding="async"><span class="cnt"></span><span class="opn"></span></span><span class="t"><small></small><h3></h3><p></p></span>';
  c.el=b;
  b.addEventListener("click",function(){openLb(c.start)});
  grid.appendChild(b);
});

function paintCases(){
  CASES.forEach(function(c){
    var b=c.el;
    b.setAttribute("aria-label",T("Відкрити медіатеку:")+" "+T(c.t));
    $("img",b).alt=T(c.t);$(".cnt",b).textContent=I18N.photos(c.im.length);$(".opn",b).textContent=T("Відкрити медіатеку");
    $("small",b).textContent=T(c.s);$("h3",b).textContent=T(c.t);$("p",b).textContent=T(c.p);
  });
}
paintCases();

/* header: scroll state, sticky CTA, scrollspy */
var nav=$("#nav"),st=$("#st"),hero=$(".hero");
var tk=false;
function sc(){tk=false;nav.classList.toggle("s",scrollY>20);st.classList.toggle("on",scrollY>hero.offsetHeight*.6)}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
var secs=["why","process","cases","price","contact"].map(function(id){return document.getElementById(id)});
function act(id){$$("#links a,#menu a").forEach(function(a){a.classList.toggle("act",a.getAttribute("href")==="#"+id)})}
if("IntersectionObserver" in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)act(e.target.id)})},{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(function(s){so.observe(s)});
}

/* burger */
var bg=$("#bg"),menu=$("#menu");
function setMenu(o){
  bg.setAttribute("aria-expanded",o);menu.classList.toggle("open",o);menu.setAttribute("aria-hidden",!o);
  menu.inert=!o;document.body.classList.toggle("lock",o);
}
setMenu(false);
bg.addEventListener("click",function(){setMenu(bg.getAttribute("aria-expanded")!=="true")});
$$("#menu a").forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});
addEventListener("resize",function(){if(innerWidth>1024)setMenu(false)});

/* lightbox */
var lb=$("#lb"),lbi=$("#lbi"),cap=$("#cap"),th=$("#th"),chips=$("#chips"),stage=$("#stage"),cur=0,curCase=-1,last=null;
CASES.forEach(function(c,ci){
  var b=document.createElement("button");b.type="button";b.textContent=T(c.t);
  b.addEventListener("click",function(){show(c.start)});chips.appendChild(b);
});
function buildThumbs(ci){
  th.innerHTML="";
  flat.forEach(function(f,i){
    if(f.ci!==ci)return;
    var b=document.createElement("button");b.type="button";b.setAttribute("aria-label",T("Фото")+" "+(i-CASES[ci].start+1));
    b.innerHTML='<img src="'+f.src+'" alt="" loading="lazy">';
    b.addEventListener("click",function(){show(i)});th.appendChild(b);
  });
}
function show(i){
  cur=(i+flat.length)%flat.length;var f=flat[cur],c=CASES[f.ci];
  if(curCase!==f.ci){curCase=f.ci;buildThumbs(f.ci)}
  lbi.style.animation="none";void lbi.offsetWidth;lbi.style.animation="";
  lbi.src=f.src;lbi.alt=T(c.t)+": "+T(f.cap);
  lbi.style.height=Math.min(stage.clientHeight,f.h*2.6)+"px";
  var n=cur-c.start+1;
  cap.innerHTML="<span>"+T(c.t)+"</span> · "+T(f.cap)+" · "+n+" / "+c.im.length;
  $$("button",chips).forEach(function(b,k){b.classList.toggle("on",k===f.ci)});
  $$("button",th).forEach(function(b,k){var on=k===n-1;b.classList.toggle("on",on);if(on)b.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})});
  var nx=new Image();nx.src=flat[(cur+1)%flat.length].src;
}
function openLb(i){
  last=document.activeElement;curCase=-1;lb.classList.add("open");lb.setAttribute("aria-hidden","false");
  document.body.classList.add("lock");show(i);$("#lbx").focus();
}
function closeLb(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.classList.remove("lock");if(last)last.focus()}
$("#lbx").addEventListener("click",closeLb);
$("#pv").addEventListener("click",function(){show(cur-1)});
$("#nx").addEventListener("click",function(){show(cur+1)});
lb.addEventListener("click",function(e){if(e.target===lb||e.target===stage)closeLb()});
addEventListener("keydown",function(e){
  if(e.key==="Escape"){if(lb.classList.contains("open"))closeLb();else setMenu(false)}
  if(!lb.classList.contains("open"))return;
  if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1);
});
var tx=0;
stage.addEventListener("touchstart",function(e){tx=e.changedTouches[0].clientX},{passive:true});
stage.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))},{passive:true});
addEventListener("resize",function(){if(lb.classList.contains("open"))show(cur)});

/* language change: repaint dynamic parts */
I18N.on(function(){
  marquee();paintCases();
  $$("button",chips).forEach(function(b,k){b.textContent=T(CASES[k].t)});
  if(lb.classList.contains("open")){var keep=curCase;curCase=-1;show(cur)}
});

/* counters + reveal */
function count(el){
  var n=+el.dataset.n,s=el.dataset.s||"",t0=null;
  function f(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
}
if(!("IntersectionObserver" in window)){
  $$(".rv").forEach(function(e){e.classList.add("in")});
  $$("[data-n]").forEach(function(e){e.textContent=e.dataset.n+(e.dataset.s||"")});
  return;
}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;var t=e.target;t.classList.add("in");setTimeout(function(){t.classList.add("done")},900+(parseFloat(t.style.getPropertyValue("--d"))||0)*1000);
  var c=$("[data-n]",e.target);if(c)count(c);io.unobserve(e.target);
})},{threshold:.12});
$$(".rv").forEach(function(e){io.observe(e)});
})();
