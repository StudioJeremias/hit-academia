(()=>{
const ZAP="5587998242222",IG="https://www.instagram.com/hitacademia/";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* WhatsApp: sem número, os botões levam ao Instagram */
const zap=(el,msg)=>{el.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`:IG;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,a.dataset.msg));
const tel=$("[data-tel]");if(ZAP&&tel)tel.textContent=`(${ZAP.slice(2,4)}) ${ZAP.slice(4,9)}-${ZAP.slice(9)}`;
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura da logo: toca uma vez; tocar na logo repete */
const bt=$(".topo__logo"),lg=$(".topo .logo");
const vivo=()=>lg.classList.add("vivo");
if(PARADO)vivo();else setTimeout(vivo,3100);
bt.addEventListener("click",()=>{if(PARADO)return;lg.classList.remove("vivo");bt.classList.remove("entra");void bt.offsetWidth;bt.classList.add("entra");setTimeout(vivo,3100)});

/* barra: a logo pequena aparece depois da grande; no celular, menu de tela cheia */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu");
const barra=()=>{const r=lg.getBoundingClientRect();nav.classList.toggle("cheia",r.bottom<nav.offsetHeight||!menu.hidden)};
addEventListener("scroll",barra,{passive:true});addEventListener("resize",barra);barra();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";barra()};
ham.addEventListener("click",()=>abre(menu.hidden));
$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});
matchMedia("(min-width: 901px)").addEventListener("change",e=>{if(e.matches&&!menu.hidden)abre(false)});

/* entradas: cada seção uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));

/* horário (Google), no fuso de Garanhuns. ?quando=2027-01-11T10:20 simula outra hora */
const H={0:[9,13],1:[5,22],2:[5,22],3:[5,22],4:[6,22],5:[5,22],6:[8,16]};
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("quando");
 if(q){const[d,t="12:00"]=q.split("T"),[Y,M,D]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,D)).getUTCDay(),h:h+m/60}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Recife",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+ +p.minute/60}}
const hh=h=>Math.floor(h)+"h";
function status(){const{dia,h}=agora(),el=$("[data-status]"),[a,b]=H[dia],aberto=h>=a&&h<b;let txt;
 if(aberto)txt=`Aberta, até as ${hh(b)}`;
 else if(h<a)txt=`Fechada, abre às ${hh(a)}`;
 else{const d=(dia+1)%7;txt=`Fechada, abre amanhã às ${hh(H[d][0])}`}
 el.innerHTML=`<span class="bola" aria-hidden="true"></span>${txt}`;el.classList.toggle("aberto",aberto);
 const MAX=17;
 $$(".dia").forEach(r=>{const d=+r.dataset.d,[x,y]=H[d],t=$("[data-t]",r);r.classList.toggle("hoje",d==dia);
  t.style.setProperty("--alt",`calc(${(y-x)/MAX} * (100% - 4.6em))`);
  $("[data-h]",r).innerHTML=`${hh(x)}<br>${hh(y)}`;
  r.setAttribute("aria-label",`${NOME[d]}: das ${hh(x)} às ${hh(y)}`);
  if(d==dia&&aberto)t.style.setProperty("--ag",`calc(${(h-x)/(y-x)*100}% - 2px)`);else if(d==dia)$("i",t).style.display="none"})}
status();setInterval(status,60000);

})();
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
