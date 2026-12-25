(function dragonVisitorCheck(){
'use strict';
const KEY='dragon-go-kim-captcha-v2';
try{if(sessionStorage.getItem(KEY)==='ok')return;}catch(e){}
const url=document.currentScript.src;
const asset=p=>new URL(p,url).href;
const before=asset('images/captcha-kim-hair.jpg'), after=asset('images/captcha-kim-bald.webp'), logo=asset('logo-glass.png');
let lang='ru';try{lang=localStorage.getItem('CD_LANG')||document.documentElement.lang||'ru';}catch(e){}
const translations={
ru:['Проверка посетителя','Побрейте Ким Чен Ына налысо','Проведите пальцем или мышкой по волосам на фотографии.','Готово','Подтвердить','Брить по полоскам (без свайпа)','Проверка пройдена!','Новая причёска одобрена. Добро пожаловать!','Войти в DRAGON GO','Шуточная CAPTCHA • не проверка гражданства','Фото: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · цифровая обработка.'],
ua:['Перевірка відвідувача','Поголіть Кім Чен Ина налисо','Проведіть пальцем або мишею по волоссю на фотографії.','Готово','Підтвердити','Голити смужками (без свайпа)','Перевірку пройдено!','Нову зачіску схвалено. Ласкаво просимо!','Увійти в DRAGON GO','Жартівлива CAPTCHA • не перевірка громадянства','Фото: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · цифрова обробка.'],
vn:['Kiểm tra khách truy cập','Cạo trọc đầu Kim Jong Un','Vuốt ngón tay hoặc chuột qua tóc trong ảnh.','Hoàn thành','Xác nhận','Cạo từng dải (không vuốt)','Đã xác minh!','Kiểu tóc mới đã được duyệt. Chào mừng!','Vào DRAGON GO','CAPTCHA vui • không kiểm tra quốc tịch','Ảnh: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · chỉnh sửa kỹ thuật số.'],
zh:['访客验证','给金正恩剃个光头','用手指或鼠标划过照片中的头发。','进度','确认','逐条剃发（无需滑动）','验证成功！','新发型通过审核。欢迎！','进入 DRAGON GO','趣味 CAPTCHA · 不检查国籍','照片：Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · 数字处理。'],
pl:['Weryfikacja gościa','Ogol Kim Dzong Una na łyso','Przesuń palcem lub myszą po włosach na zdjęciu.','Gotowe','Potwierdź','Gól paskami (bez przesuwania)','Weryfikacja zakończona!','Nowa fryzura zatwierdzona. Witamy!','Wejdź do DRAGON GO','Żartobliwa CAPTCHA • bez weryfikacji obywatelstwa','Zdjęcie: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · obróbka cyfrowa.'],
de:['Besucherprüfung','Rasiere Kim Jong Un kahl','Streiche mit Finger oder Maus über die Haare im Foto.','Fortschritt','Bestätigen','Streifenweise rasieren (ohne Wischen)','Prüfung bestanden!','Die neue Frisur ist genehmigt. Willkommen!','DRAGON GO öffnen','Spaß-CAPTCHA • keine Staatsangehörigkeitsprüfung','Foto: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · digital bearbeitet.'],
en:['Visitor check','Shave Kim Jong Un bald','Swipe across the hair in the photograph with your finger or mouse.','Done','Confirm','Shave by strips (no swipe)','Verification passed!','New hairstyle approved. Welcome!','Enter DRAGON GO','Just a game • not a nationality check','Photo: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · digitally edited.']
};
const t=translations[lang==='uk'?'ua':lang]||translations.en;
const host=document.createElement('div');host.id='dragon-kim-captcha';
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML=`
<style>
:host{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#16191e;color-scheme:light}
*{box-sizing:border-box}
[hidden]{display:none!important}
dialog{position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;border:0;margin:0;padding:0;background:#eef0f0;color:#182438;overflow:auto;overscroll-behavior:contain}
dialog::backdrop{background:#eef0f0}
dialog[data-step="game"],dialog[data-step="success"]{background:radial-gradient(ellipse at 52% 3%,#202838 0%,#0c1019 54%,#090c13 100%)}
dialog[data-step="game"]::backdrop,dialog[data-step="success"]::backdrop{background:#090c13}
.layout{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:safe center;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}
.first{width:min(100%,460px);margin:auto 0}
.kicker{font-size:12px;letter-spacing:.18em;font-weight:800;color:#505050;margin:0 6px 8px}
.first h1{font-size:clamp(25px,6.4vw,34px);line-height:1.16;margin:0 6px 13px;color:#151515;letter-spacing:-.04em}
.check{width:100%;display:flex;align-items:center;gap:clamp(10px,3vw,17px);padding:14px 16px;min-height:106px;background:#fff;color:#161616;border:2px solid #161616;border-radius:17px;box-shadow:inset 0 0 0 4px #eef0f0,inset 0 0 0 5px #a5a5a5;cursor:pointer;text-align:left;font:inherit}
.box{width:32px;height:32px;border:2px solid #252525;flex:0 0 auto;border-radius:5px;display:grid;place-items:center;font-size:24px;line-height:1;font-weight:800;color:#147c43}
.check[aria-checked="true"] .box{border-color:#147c43}
.statement{font-size:clamp(15px,4.4vw,20px);line-height:1.22;font-weight:500;flex:1}
.check-brand{display:grid;justify-items:center;flex:0 0 53px;color:#171717;font-weight:800;font-size:10px;letter-spacing:.1em;line-height:1.2;white-space:nowrap}
.check-brand img{width:37px;height:37px;object-fit:contain;filter:grayscale(1)}
.check-brand small{font-size:8px;color:#646464;letter-spacing:.04em}
.welcome{color:#666;text-align:right;font-size:11px;margin:6px 5px 0;line-height:1.3}
.card{width:min(100%,480px);margin:auto 0;background:#fff;border:1px solid #d1dae6;border-radius:25px;overflow:hidden;box-shadow:0 18px 52px #0003}
.head{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#1b324c;color:#fff;padding:17px 22px;min-height:63px}
.head-brand{display:flex;align-items:center;gap:9px;white-space:nowrap;font-weight:800;font-size:14px;letter-spacing:.06em}
.head-brand img{width:30px;height:30px;object-fit:contain}
.head-note{font-size:11px;color:#c5d2e1;text-align:right}
.content{padding:22px 22px 19px;display:grid;gap:14px}
.content h1{font-size:clamp(24px,6vw,30px);line-height:1.17;letter-spacing:-.035em;margin:0;color:#182438;font-weight:800}
.instruction{margin:0;color:#526176;font-size:14px;line-height:1.55}
.photo{position:relative;isolation:isolate;width:min(100%,250px);aspect-ratio:1;margin:3px auto;overflow:hidden;border:1px solid #d5dde8;border-radius:14px;background:#e2e8ed;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.photo:active{cursor:grabbing}
.photo img{position:absolute;left:0;width:100%;height:auto;max-width:none;pointer-events:none;display:block}
.photo .hair{top:-6.6%}
.photo .bald,.photo .stripe{top:0}
.photo .bald{visibility:hidden}
.photo.complete .hair,.photo.complete .stripe{visibility:hidden}
.photo.complete .bald{visibility:visible}
.progress{display:grid;gap:5px;margin-top:0}
.progress-label{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#3b4e68}
.track{height:8px;border-radius:99px;background:#e1e6ed;overflow:hidden}
.fill{height:100%;background:#2160d2;border-radius:99px;width:0;transition:width .12s linear}
.action{display:block;min-height:48px;width:100%;padding:12px;border:0;border-radius:12px;background:#1e60d3;color:white;font:inherit;font-weight:750;font-size:16px;cursor:pointer}
.action:disabled{background:#98b7e8;cursor:not-allowed}
.strip-button{font:inherit;font-size:12px;font-weight:700;text-align:center;background:transparent;color:#526176;border:0;text-decoration:underline;text-underline-offset:2px;padding:5px;cursor:pointer}
.strip-button:disabled{color:#b2bac5;cursor:default}
.credit{margin:0;color:#788698;text-align:center;font-size:10px;line-height:1.45}
.credit a{color:inherit}
.foot{border-top:1px solid #e0e6ef;display:flex;justify-content:space-between;align-items:center;gap:8px;color:#6d7c90;font-size:10px;padding:14px 20px;line-height:1.35}
.success-body{text-align:center;padding:22px 22px;gap:15px}
.success-body h1{line-height:1.2}
.success-icon{display:grid;place-items:center;width:70px;height:70px;border-radius:50%;background:#e1f5eb;color:#15803d;font-size:48px;font-weight:700;margin:0 auto 5px}
button:focus-visible,a:focus-visible{outline:3px solid #70a5ff;outline-offset:3px}
@media(min-width:600px){.first h1{font-size:36px}.statement{font-size:21px}.check{min-height:116px}.content{gap:16px;padding:25px}.photo{width:280px}.head{min-height:66px}.instruction{font-size:15px}.success-body{padding:32px 26px}}
@media(max-width:350px){.layout{padding:9px}.check{gap:8px;padding:10px;min-height:96px}.box{width:28px;height:28px}.check-brand{flex-basis:43px}.head,.content{padding:15px}.head-note{font-size:10px}.photo{width:min(100%,218px)}.foot{padding:11px 15px}}
@media(max-height:570px) and (min-width:600px){.layout{justify-content:flex-start}.photo{width:205px}.content{gap:10px;padding:14px}.head{padding:12px 18px;min-height:50px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<dialog data-step="first" aria-labelledby="visitor-title"><div class="layout">
<section class="first" id="first">
<p class="kicker">DRAGON GO</p><h1 id="visitor-title">Visitor check</h1>
<button class="check" id="check" role="checkbox" aria-checked="false" aria-label="I'm not North Korean. Just a game; everyone is welcome."><span class="box" aria-hidden="true"></span><span class="statement">I'm not North Korean.</span><span class="check-brand" aria-hidden="true"><img src="${logo}" alt=""><span>DRAGON</span><small>GO CHECK</small></span></button>
<p class="welcome">Just a game. Everyone is welcome.</p>
</section>
<section class="card" id="card" hidden>
<header class="head"><div class="head-brand"><img src="${logo}" alt=""><span>DRAGON GO</span></div><span class="head-note" id="head-note"></span></header>
<section id="game" class="content">
<h1 id="game-title"></h1><p id="instruction" class="instruction"></p>
<div id="photo" class="photo" aria-label="Kim Jong Un portrait"><img class="hair" src="${before}" alt="Kim Jong Un" draggable="false"><img class="bald" src="${after}" alt="" draggable="false"><div id="stripes"></div></div>
<div class="progress"><div class="progress-label"><span id="progress-text"></span><span id="percent">0%</span></div><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="fill"></div></div></div>
<button class="action" id="confirm" disabled></button><button class="strip-button" id="strip"></button>
<p class="credit"><a id="credit" target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:Kim_Jong-un_April_2019_crop.jpg"></a></p>
</section>
<section id="success" class="content success-body" hidden><span class="success-icon" aria-hidden="true">✓</span><h1 id="ok-title"></h1><p class="instruction" id="ok-subtitle"></p><button class="action" id="enter"></button></section>
<footer class="foot"><span id="disclaimer"></span><span>DRAGON</span></footer>
</section>
</div></dialog>`;
document.body.append(host);
const $=id=>shadow.getElementById(id);
const dialog=shadow.querySelector('dialog'),photo=$('photo'),stripes=$('stripes'),hair=photo.querySelector('.hair'),bald=photo.querySelector('.bald');
const set=(id,v)=>$(id).textContent=v;
['head-note','game-title','instruction','progress-text','confirm','strip','ok-title','ok-subtitle','enter','disclaimer','credit'].forEach((id,i)=>set(id,t[i]));
const meta=document.querySelector('meta[name="theme-color"]'), oldTheme=meta?.getAttribute('content');if(meta)meta.setAttribute('content','#eef0f0');
const oldOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
let phase='first',seen=new Set(),pointer=null,last=null;
const total=14,left=20,right=84,band=(right-left)/total;
function start(){if(phase!=='first')return;phase='game';$('check').setAttribute('aria-checked','true');$('check').querySelector('.box').textContent='✓';$('check').disabled=true;
window.setTimeout(()=>{dialog.dataset.step='game';$('first').hidden=true;$('card').hidden=false;dialog.setAttribute('aria-labelledby','game-title');if(meta)meta.setAttribute('content','#101522');dialog.scrollTop=0;},150);}
function shave(index){if(phase!=='game'||seen.has(index)||index<0||index>=total)return;
seen.add(index);const img=document.createElement('img');img.src=after;img.alt='';img.draggable=false;img.className='stripe';img.setAttribute('aria-hidden','true');
const a=index===0?0:left+index*band,b=index===total-1?100:left+(index+1)*band;
img.style.clipPath='inset(0 '+Math.max(0,100-b-.25)+'% 57% '+Math.max(0,a-.25)+'%)';stripes.append(img);update();}
function update(){const pct=Math.round(seen.size/total*100);set('percent',pct+'%');shadow.querySelector('.fill').style.width=pct+'%';shadow.querySelector('.track').setAttribute('aria-valuenow',String(pct));
if(pct===100){photo.classList.add('complete');$('confirm').disabled=false;$('strip').disabled=true;phase='ready';}}
function coord(e){const r=photo.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};}
function hit(p){if(p.y>=0&&p.y<=40&&p.x>=left&&p.x<=right)shave(Math.min(total-1,Math.floor((p.x-left)/band)));}
photo.addEventListener('pointerdown',e=>{if(phase!=='game'||pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;photo.setPointerCapture(pointer);last=coord(e);hit(last);});
photo.addEventListener('pointermove',e=>{if(pointer!==e.pointerId||!last)return;const q=coord(e),n=Math.max(1,Math.ceil(Math.hypot(q.x-last.x,q.y-last.y)/1.5));for(let i=1;i<=n;i++)hit({x:last.x+(q.x-last.x)*i/n,y:last.y+(q.y-last.y)*i/n});last=q;});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>photo.addEventListener(ev,e=>{if(pointer===e.pointerId){pointer=null;last=null;}}));
$('check').addEventListener('click',start);
$('strip').addEventListener('click',()=>{for(let i=0;i<total;i++){if(!seen.has(i)){shave(i);break;}}});
$('confirm').addEventListener('click',()=>{if(phase!=='ready')return;phase='success';dialog.dataset.step='success';$('game').hidden=true;$('success').hidden=false;dialog.setAttribute('aria-labelledby','ok-title');dialog.scrollTop=0;$('enter').focus({preventScroll:true});});
$('enter').addEventListener('click',()=>{if(phase!=='success')return;try{sessionStorage.setItem(KEY,'ok');}catch(e){}document.documentElement.style.overflow=oldOverflow;if(meta&&oldTheme!==null)meta.setAttribute('content',oldTheme);dialog.close();host.remove();window.location.assign(asset('HOME.html'));});
dialog.addEventListener('cancel',e=>e.preventDefault());
dialog.showModal();
})();
