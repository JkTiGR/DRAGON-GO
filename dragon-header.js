(() => {
"use strict";
const LANG_KEY="CD_LANG";
const words={
ua:["Головна","Магазини","Пошук","Замовлення","Профіль","Меню ресторанів","Усі ресторани","Контакти MAO","Каса","Кухня","Статуси замовлень","Адміністрування","Замовити доставку їжі","Встановити","DRAGON GO","Вибір мови","Навігація","Конфіденційність","Файли Cookies","Безпека","Офіційний текст ще не опубліковано. Зверніться до DRAGON GO за уточненнями.","Контакти","Посилання не підтверджено"],
ru:["Главная","Магазины","Поиск","Заказы","Профиль","Меню ресторанов","Все рестораны","Контакты MAO","Касса","Кухня","Статусы заказов","Администрирование","Заказать доставку еды","Установить","DRAGON GO","Выбор языка","Навигация","Конфиденциальность","Файлы Cookies","Безопасность","Официальный текст ещё не опубликован. Обратитесь в DRAGON GO за уточнениями.","Контакты","Ссылка не подтверждена"],
vn:["Trang chủ","Cửa hàng","Tìm kiếm","Đơn hàng","Hồ sơ","Thực đơn nhà hàng","Tất cả nhà hàng","Liên hệ MAO","Thu ngân","Bếp","Trạng thái đơn","Quản trị","Đặt giao đồ ăn","Cài đặt","DRAGON GO","Ngôn ngữ","Điều hướng","Quyền riêng tư","Cookie","Bảo mật","Văn bản chính thức chưa được công bố. Vui lòng liên hệ DRAGON GO để biết thêm thông tin.","Liên hệ","Liên kết chưa được xác nhận"],
zh:["首页","商店","搜索","订单","个人资料","餐厅菜单","所有餐厅","MAO 联系方式","收银台","厨房","订单状态","管理","订购外送美食","安装","DRAGON GO","语言","导航","隐私","Cookie 文件","安全","正式文本尚未公布。请联系 DRAGON GO 了解详情。","联系方式","链接尚未确认"],
pl:["Strona główna","Sklepy","Szukaj","Zamówienia","Profil","Menu restauracji","Wszystkie restauracje","Kontakt MAO","Kasa","Kuchnia","Status zamówień","Administracja","Zamów dostawę jedzenia","Zainstaluj","DRAGON GO","Język","Nawigacja","Prywatność","Pliki Cookies","Bezpieczeństwo","Oficjalny tekst nie został jeszcze opublikowany. Skontaktuj się z DRAGON GO.","Kontakt","Link niepotwierdzony"],
de:["Startseite","Geschäfte","Suche","Bestellungen","Profil","Restaurantmenüs","Alle Restaurants","MAO Kontakt","Kasse","Küche","Bestellstatus","Verwaltung","Essen liefern lassen","Installieren","DRAGON GO","Sprache","Navigation","Datenschutz","Cookie-Dateien","Sicherheit","Der offizielle Text wurde noch nicht veröffentlicht. Bitte wenden Sie sich an DRAGON GO.","Kontakt","Link nicht bestätigt"]
};
const keys=["home","market","search","orders","profile","restaurants","all","maoContact","cashier","kitchen","monitor","admin","delivery","install","app","language","navigation","privacy","cookies","security","notice","contact","unconfirmed"];
const flags={ua:"🇺🇦",ru:"🇺🇦",vn:"🇻🇳",zh:"🇨🇳",pl:"🇵🇱",de:"🇩🇪"};
const root=new URL(".",document.currentScript?.src||document.baseURI);
const url=p=>new URL(p,root).href;
const currentPage=()=>location.pathname.split("/").pop()||"index.html";
const read=()=>{try{return localStorage.getItem(LANG_KEY)}catch(e){return null}};
const write=l=>{try{localStorage.setItem(LANG_KEY,l)}catch(e){}};
const optionHTML=Object.keys(flags).map(l=>'<option value="'+l+'">'+flags[l]+' '+l.toUpperCase()+'</option>').join("");
const mainRows=[["navHome","home","HOME.html"],["navMarket","market","market.html"],["navSearch","search","HOME.html#searchInput"],["navOrders","orders","profil.html#ordersSection"],["navProfil","profile","profil.html"]];
const route=(path,key,id="")=>'<a href="'+url(path)+'"'+(id?' id="'+id+'"':'')+' data-dg-copy="'+key+'"></a>';
const literalRoute=(path,label)=>'<a href="'+url(path)+'">'+label+'</a>';
function init(){
 for(const h of document.querySelectorAll("header.dg-unified-header")){
  if(h.dataset.dgCommon)continue;
  const sel=h.querySelector(".lang select"),btn=h.querySelector(".burger"),panel=h.querySelector(".nav-pop,.dg-simple-nav");
  if(!sel||!btn||!panel)continue;
  const simple=h.hasAttribute("data-dg-simple"),mao=h.hasAttribute("data-dg-lang-only"),native=!simple&&!mao;
  const page=currentPage();
  const oldExtra=Array.from(panel.querySelectorAll("a[data-dg-label]")).map(a=>({key:a.dataset.dgLabel,href:a.getAttribute("href")}));
  h.dataset.dgCommon="true";panel.classList.add("dg-shared-menu","bolt-drawer");
  panel.removeAttribute("role");
  btn.setAttribute("aria-controls",panel.id);btn.setAttribute("aria-haspopup","true");
  if(!native){
    panel.innerHTML='<div class="nav-main">'+mainRows.map(([id,key,path])=>route(path,key,id)).join("")+'</div>'+
      '<div class="nav-delivery"><p id="navDeliveryTitle"></p><a class="app-store-badge"><img src="'+url("images/icon/apple.png")+'" alt=""><span><small></small><strong></strong></span></a></div>'+
      '<div class="lang-inline">🌐<select id="langSelMenu">'+optionHTML+'</select></div>'+
      '<div class="nav-legal">'+route("index.html#privacy","privacy","navPrivacy")+route("index.html#cookies","cookies","navCookies")+route("index.html#security","security","navSecurity")+'</div>'+
      '<div class="nav-socials"></div><div class="nav-copy"></div>';
  }
  for(const [id,key,path] of mainRows){const a=panel.querySelector("#"+id);if(!a)continue;a.dataset.dgCopy=key;a.removeAttribute("role");if(!native)a.href=url(path);}
  const main=panel.querySelector(".nav-main");
  const shortcuts=document.createElement("div");shortcuts.className="dg-menu-shortcuts";
  shortcuts.innerHTML=route("HOME.html#allRestaurantsSection","all")+literalRoute("menu.html","DRAGON")+literalRoute("mao.html","MAO")+literalRoute("vietnam-fd.html","VIETNAM.FD");
  main?.after(shortcuts);
  const extras=oldExtra.filter(a=>["cashier","kitchen","monitor","admin","summer","contact"].includes(a.key));
  if(extras.length){const extra=document.createElement("div");extra.className="dg-menu-shortcuts dg-context-links";extra.innerHTML=extras.map(a=>a.key==="summer"?literalRoute(new URL(a.href,location.href).href,"Summer Top 12"):route(new URL(a.href,location.href).href,a.key==="contact"?"maoContact":a.key)).join("");shortcuts.after(extra)}
  const delivery=panel.querySelector("#navDeliveryTitle");if(delivery)delivery.dataset.dgCopy="delivery";
  const install=panel.querySelector(".app-store-badge");
  if(install){install.href=url("index.html#installTitle");install.querySelector("small")?.setAttribute("data-dg-copy","install");install.querySelector("strong")?.setAttribute("data-dg-copy","app");}
  for(const [id,key] of [["navPrivacy","privacy"],["navCookies","cookies"],["navSecurity","security"]]){
   const a=panel.querySelector("#"+id);if(a){a.href=url("index.html#"+key);a.dataset.dgCopy=key;a.removeAttribute("role")}
  }
  const social=panel.querySelector(".nav-socials");
  if(social)social.innerHTML='<span class="dg-social-disabled" aria-disabled="true" aria-label="Facebook"><img src="'+url("images/icon/fb.png")+'" alt="Facebook"></span><span class="dg-social-disabled nav-social-letter" aria-disabled="true" aria-label="X">x</span><a href="https://www.instagram.com/cyber_dragon_dlv/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><img src="'+url("images/icon/ig.png")+'" alt=""></a><span class="dg-social-disabled nav-social-letter" aria-disabled="true" aria-label="LinkedIn">in</span><a href="https://www.tiktok.com/@cyber_dragon_dlv" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><img src="'+url("images/icon/tt.png")+'" alt=""></a>';
  const copy=panel.querySelector(".nav-copy");if(copy)copy.textContent="© 2026 DRAGON GO";
  const inner=panel.querySelector("#langSelMenu");
  const render=(preferred)=>{
   const l=words[preferred]?preferred:words[read()]?read():words[sel.value]?sel.value:"ua",v=words[l];
   const label=key=>v[keys.indexOf(key)]||key;
   if(simple||mao)sel.value=l;
   if(inner){inner.value=l;inner.setAttribute("aria-label",label("language"))}
   sel.setAttribute("aria-label",label("language"));btn.setAttribute("aria-label",label("navigation"));panel.setAttribute("aria-label",label("navigation"));
   install?.setAttribute("aria-label",label("install")+" DRAGON GO");
   panel.querySelectorAll("[data-dg-copy]").forEach(el=>el.textContent=label(el.dataset.dgCopy));
   panel.querySelectorAll(".dg-social-disabled").forEach(el=>el.title=label("unconfirmed"));
   document.querySelectorAll("[data-dg-info]").forEach(el=>el.textContent=label(el.dataset.dgInfo));
  };
  function close(){
   panel.classList.remove("open");btn.setAttribute("aria-expanded","false");
   panel.inert=true;
   panel.setAttribute("aria-hidden","true");
  }
  if(simple){
   panel.hidden=false;
   btn.addEventListener("click",e=>{e.stopPropagation();if(panel.classList.contains("open"))close();else{panel.classList.add("open");btn.setAttribute("aria-expanded","true")}});
   document.addEventListener("click",e=>{if(!h.contains(e.target))close()});
  }
  if(!native){
   sel.addEventListener("change",()=>{write(sel.value);render(sel.value)});
   inner?.addEventListener("change",()=>{sel.value=inner.value;write(sel.value);sel.dispatchEvent(new Event("change",{bubbles:true}));render(sel.value)});
  }
  if(mao){
   panel.querySelector("#navSearch")?.addEventListener("click",e=>{const input=document.getElementById("searchIn");if(input){e.preventDefault();close();input.scrollIntoView({block:"center"});input.focus()}});
  }
  panel.addEventListener("click",e=>{if(e.target.closest("a")&&(simple||mao))close()});
  if(native){
   sel.addEventListener("change",()=>queueMicrotask(()=>render(sel.value)));
   inner?.addEventListener("change",()=>queueMicrotask(()=>render(inner.value)));
  }
  document.addEventListener("CD_LANG_CHANGED",()=>render(sel.value));
  window.addEventListener("storage",e=>{if(e.key===LANG_KEY)render(e.newValue)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open")){close();if(native)document.body.classList.remove("drawer-open");btn.focus()}});
  render(simple||mao?read()||sel.value:sel.value||read());
  // Keep the bar's real 47px layout while its single glass surface follows the
  // expanding panel. Track native page-specific open/close handlers as well.
  const bar=h.querySelector(".bar");
  if(bar){
   panel.hidden=false;
   h.dataset.dgExpand="true";
   let lastHeight=-1;
   const syncSurface=()=>{
    const height=panel.getBoundingClientRect().height;
    if(Math.abs(height-lastHeight)>.05){
     bar.style.setProperty("--dg-menu-height",height.toFixed(2)+"px");
     bar.style.setProperty("--dg-menu-reveal",String(Math.min(1,height/47)));
     lastHeight=height;
    }
   };
   function syncOpen(){
    const open=panel.classList.contains("open");
    panel.inert=!open;
    panel.setAttribute("aria-hidden",String(!open));
    btn.setAttribute("aria-expanded",String(open));
    syncSurface();
   }
   if(typeof MutationObserver==="function"){
    const observer=new MutationObserver(syncOpen);
    observer.observe(panel,{attributes:true,attributeFilter:["class"]});
   }
   if(typeof ResizeObserver==="function"){
    const observer=new ResizeObserver(syncSurface);
    observer.observe(panel);
   }else{
    panel.addEventListener("transitionend",syncSurface);
    window.addEventListener("resize",syncSurface,{passive:true});
   }
   syncOpen();
  }
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
