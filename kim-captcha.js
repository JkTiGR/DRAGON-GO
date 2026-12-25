(function kimCaptcha(){
  'use strict';
  const key='dragon-go-kim-captcha-v1';
  try {if(sessionStorage.getItem(key)==='ok')return;}catch(e){}
  const base=document.currentScript.src;
  const portrait=new URL('images/captcha-kim.png',base).href;
  const baldPortrait=new URL('images/captcha-kim-bald.webp',base).href;
  let lang='ru';try{lang=localStorage.getItem('CD_LANG')||document.documentElement.lang||'ru';}catch(e){}
  const labels={
    ru:['Вы не из Северной Кореи?','Нет','Не скажу','Побрей Ким Чен Ына','Проведи пальцем или мышью по волосам.','Сбрить полоску','Готово!','Открыть DRAGON GO','Шуточная проверка, не проверяем гражданство.','Фото: Белый дом / Wikimedia Commons','Начать заново'],
    ua:['Ви не з Північної Кореї?','Ні','Не скажу','Поголи Кім Чен Ина','Проведи пальцем або мишею по волоссю.','Зголити смужку','Готово!','Відкрити DRAGON GO','Жартівлива перевірка, громадянство не перевіряємо.','Фото: Білий дім / Wikimedia Commons','Почати знову'],
    vn:['Bạn không đến từ Triều Tiên chứ?','Không','Không nói','Cạo tóc Kim Jong Un','Vuốt ngón tay hoặc chuột qua tóc.','Cạo một dải','Hoàn thành!','Mở DRAGON GO','Trò đùa, không kiểm tra quốc tịch.','Ảnh: Nhà Trắng / Wikimedia Commons','Làm lại'],
    zh:['你不是来自朝鲜吧？','不是','不告诉你','给金正恩剃头','用手指或鼠标划过头发。','剃掉一条','完成！','打开 DRAGON GO','趣味验证，不检查国籍。','照片：白宫 / Wikimedia Commons','重来'],
    pl:['Nie jesteś z Korei Północnej?','Nie','Nie powiem','Ogol Kim Dzong Una','Przesuń palcem lub myszą po włosach.','Ogol pasek','Gotowe!','Otwórz DRAGON GO','Żartobliwa zabawa, nie sprawdzamy obywatelstwa.','Zdjęcie: Biały Dom / Wikimedia Commons','Zacznij od nowa'],
    de:['Du kommst nicht aus Nordkorea?','Nein','Sag ich nicht','Rasiere Kim Jong Un','Streiche mit Finger oder Maus über die Haare.','Einen Streifen rasieren','Geschafft!','DRAGON GO öffnen','Ein Spaßspiel, keine Staatsangehörigkeitsprüfung.','Foto: Weißes Haus / Wikimedia Commons','Neu starten'],
    en:['Not from North Korea?','No','No comment','Give Kim Jong Un a haircut','Swipe across the hair with a finger or mouse.','Shave one strip','All done!','Open DRAGON GO','Just for fun; no nationality is checked.','Photo: White House / Wikimedia Commons','Start over']
  };
  const t=labels[lang==='uk'?'ua':lang]||labels.en;
  const root=document.createElement('div');root.id='dragon-kim-captcha';
  const shadow=root.attachShadow({mode:'open'});
  shadow.innerHTML=`
  <style>
  :host{font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#fff}
  *{box-sizing:border-box}
  dialog{position:fixed;inset:0;margin:auto;width:min(94vw,440px);max-height:calc(100dvh - 24px);padding:0;border:1px solid #ffffff50;border-radius:30px;overflow:auto;background:linear-gradient(155deg,#3d1427ed,#171323f5 52%,#0c1019f5);color:#fff;box-shadow:0 32px 100px #000b,inset 0 1px 0 #ffffff50;overscroll-behavior:contain}
  dialog::backdrop{background:rgba(7,4,12,.83);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
  .card{padding:clamp(14px,4vw,24px);display:grid;gap:13px}
  .brand{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:850;letter-spacing:.08em}
  .brand img{width:34px;height:34px;object-fit:cover;border-radius:11px}
  .brand span:last-child{margin-left:auto;font-size:11px;font-weight:700;letter-spacing:.06em;color:#e8c4cb}
  h1{margin:0;font-size:clamp(22px,5.4vw,28px);line-height:1.15;letter-spacing:-.035em}
  p{margin:0;color:#e4dbe7;font-size:14px;line-height:1.45}
  .stage{position:relative;width:100%;max-width:310px;aspect-ratio:450/420;margin:auto;overflow:hidden;isolation:isolate;border-radius:20px;background:#201b26;box-shadow:inset 0 0 0 1px #ffffff26;touch-action:none;user-select:none;-webkit-user-select:none}
  .stage img{display:block;width:100%;height:auto;pointer-events:none}
  .stage .final-portrait{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center top;opacity:0;z-index:2;transition:opacity .25s ease;pointer-events:none}
  .stage.revealing .final-portrait,.stage.complete .final-portrait{opacity:1}
  .stage.complete > img:not(.final-portrait),.stage.complete svg{display:none!important}
  .stage.complete .final-portrait{transition:none}
  .stage svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .stage.active{cursor:grab;outline:1px solid #ffffff40}
  .stage.active:active{cursor:grabbing}
  .hair-outline{opacity:.8;stroke:#fff5;stroke-width:2;stroke-dasharray:6 5;fill:none}
  .meter{height:7px;border-radius:99px;background:#ffffff20;overflow:hidden}
  .meter div{height:100%;width:0;background:linear-gradient(90deg,#ff657d,#ffba8d,#75e0b0);border-radius:99px;transition:width .15s}
  .stat{display:flex;justify-content:space-between;font-size:12px;color:#e6d9e5;font-weight:700}
  .actions{display:flex;gap:9px}
  button{font:inherit;font-weight:800;font-size:15px;min-height:46px;border:1px solid #ffffff30;border-radius:15px;padding:10px 14px;color:#fff;background:#ffffff12;cursor:pointer;flex:1;touch-action:manipulation}
  button.primary{background:linear-gradient(135deg,#e52b47,#a81333);border:1px solid #ff8795;box-shadow:0 6px 20px #e52b4730}
  button:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:3px}
  button:disabled{opacity:.5;cursor:default}
  .foot{font-size:11px;color:#c3b4cd;display:grid;gap:5px}
  .foot a{color:#c3b4cd;text-decoration:underline;text-underline-offset:2px}
  [hidden]{display:none!important}
  @media(max-height:650px){.card{gap:9px;padding:13px}.stage{max-width:240px}.brand img{width:28px;height:28px}button{min-height:42px}}
  @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style>
  <dialog aria-labelledby="kc-title">
  <div class="card">
    <div class="brand"><img src="${new URL('logo.png',base).href}" alt=""><span>DRAGON GO</span><span>CAPTCHA</span></div>
    <h1 id="kc-title"></h1><p id="kc-info"></p>
    <div class="stage" aria-label="Kim Jong Un"><img alt="Kim Jong Un" src="${portrait}" draggable="false">
      <img class="final-portrait" id="bald-portrait" src="${baldPortrait}" alt="Kim Jong Un" draggable="false" aria-hidden="true">
      <svg viewBox="0 0 450 420" aria-hidden="true">
        <defs><clipPath id="hair"><path d="M121 143 L121 93 Q121 70 146 61 Q190 42 268 46 Q317 46 330 58 Q340 69 337 87 L335 140 Q319 121 302 109 Q260 81 218 87 Q174 89 143 124 Z"/></clipPath><linearGradient id="skin" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#aa7965"/><stop offset=".35" stop-color="#d29b83"/><stop offset=".7" stop-color="#e6ad95"/><stop offset="1" stop-color="#eab59f"/></linearGradient></defs>
        <g id="strips" clip-path="url(#hair)" fill="url(#skin)"></g>
        <path id="line" class="hair-outline" d="M121 143 L121 93 Q121 70 146 61 Q190 42 268 46 Q317 46 330 58 Q340 69 337 87 L335 140 Q319 121 302 109 Q260 81 218 87 Q174 89 143 124 Z" hidden/>
      </svg>
    </div>
    <div id="progress" hidden><div class="stat"><span id="counter">0%</span><span>✂</span></div><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div></div></div></div>
    <div class="actions" id="question"><button class="primary" id="no"></button><button id="other"></button></div>
    <div class="actions" id="play" hidden><button class="primary" id="shave"></button><button id="reset"></button></div>
    <button class="primary" id="continue" hidden></button>
    <div class="foot"><span id="disclaimer"></span><a href="https://commons.wikimedia.org/wiki/File:Kim_Jong-un_2019_(cropped).jpg" target="_blank" rel="noopener noreferrer" id="credit"></a><span>Final image: Alexei Nikolsky / Kremlin.ru · CC BY 4.0 · digitally edited</span></div>
  </div></dialog>`;
  document.body.append(root);
  const $=id=>shadow.getElementById(id), dialog=shadow.querySelector('dialog'), stage=shadow.querySelector('.stage');
  const strips=$('strips'), size=12, width=220/size;
  let shaved=new Set(), phase=0, pointer=null, previous=null, completed=false, finishing=false;
  const finalImage=$('bald-portrait');
  $('kc-title').textContent=t[0];$('kc-info').hidden=true;$('no').textContent=t[1];$('other').textContent=t[2];$('shave').textContent=t[5];$('reset').textContent=t[10];$('continue').textContent=t[7];$('disclaimer').textContent=t[8];$('credit').textContent=t[9];
  function start(){phase=1;$('kc-info').hidden=false;$('kc-title').textContent=t[3];$('kc-info').textContent=t[4];$('question').hidden=true;$('play').hidden=false;$('progress').hidden=false;$('line').hidden=false;stage.classList.add('active');$('shave').focus();}
  function setProgress(pct){$('counter').textContent=pct+'%';const meter=shadow.querySelector('.meter');meter.setAttribute('aria-valuenow',String(pct));meter.firstElementChild.style.width=pct+'%';}
  async function showFinal(){
    if(finishing||completed)return;
    finishing=true;phase=2;pointer=null;previous=null;
    $('shave').disabled=true;$('reset').disabled=true;stage.classList.remove('active');
    try{
      // The 100% state is not reached until the actual final photo is loaded.
      if(finalImage.complete&&!finalImage.naturalWidth)finalImage.src=baldPortrait+'?retry='+Date.now();
      if(!finalImage.complete||!finalImage.naturalWidth){
        await new Promise((resolve,reject)=>{
          const cleanup=()=>{finalImage.removeEventListener('load',onLoad);finalImage.removeEventListener('error',onError);};
          const onLoad=()=>{cleanup();resolve();};
          const onError=()=>{cleanup();reject(new Error('Final portrait unavailable'));};
          finalImage.addEventListener('load',onLoad);finalImage.addEventListener('error',onError);
          if(finalImage.complete){if(finalImage.naturalWidth)onLoad();else onError();}
        });
      }
      if(finalImage.decode)await finalImage.decode();
      stage.classList.add('revealing');
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)await new Promise(resolve=>setTimeout(resolve,260));
      // Remove every overlay and the original portrait before reporting 100%.
      stage.classList.add('complete');strips.replaceChildren();$('line').hidden=true;
      finalImage.removeAttribute('aria-hidden');stage.querySelector('img:not(.final-portrait)').setAttribute('aria-hidden','true');
      completed=true;setProgress(100);$('kc-title').textContent=t[6];$('kc-info').textContent='✓';$('play').hidden=true;$('continue').hidden=false;$('continue').focus();
    }catch(e){
      // Keep 99% and enable the shave button as a retry, rather than showing a broken final image.
      phase=1;finishing=false;stage.classList.remove('revealing');stage.classList.add('active');$('shave').disabled=false;$('reset').disabled=false;
    }
  }
  function update(){
    if(shaved.size===size){if(!completed){setProgress(99);showFinal();}return;}
    setProgress(Math.round(shaved.size/size*100));
  }
  function shave(i){if(phase!==1||i<0||i>=size||shaved.has(i))return;shaved.add(i);const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');rect.setAttribute('x',String(119+i*width));rect.setAttribute('y','40');rect.setAttribute('width',String(width+.8));rect.setAttribute('height','110');strips.append(rect);update();}
  function point(e){const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*450,y:(e.clientY-r.top)/r.height*420};}
  function hit(p){if(p.y>=42&&p.y<=150&&p.x>=119&&p.x<=339)shave(Math.min(size-1,Math.floor((p.x-119)/width)));}
  stage.addEventListener('pointerdown',e=>{if(phase!==1||pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;stage.setPointerCapture(pointer);previous=point(e);hit(previous);});
  stage.addEventListener('pointermove',e=>{if(pointer!==e.pointerId||!previous)return;const from=previous,next=point(e),steps=Math.max(1,Math.ceil(Math.hypot(next.x-from.x,next.y-from.y)/5));for(let i=1;i<=steps&&phase===1;i++)hit({x:from.x+(next.x-from.x)*i/steps,y:from.y+(next.y-from.y)*i/steps});if(phase===1)previous=next;});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(ev,e=>{if(pointer===e.pointerId){pointer=null;previous=null;}});
  $('no').addEventListener('click',start);$('other').addEventListener('click',start);
  $('shave').addEventListener('click',()=>{if(shaved.size===size){update();return;}for(let i=0;i<size;i++)if(!shaved.has(i)){shave(i);break;}});
  $('reset').addEventListener('click',()=>{shaved.clear();strips.replaceChildren();completed=false;update();});
  function finish(){try{sessionStorage.setItem(key,'ok');}catch(e){}dialog.close();root.remove();}
  $('continue').addEventListener('click',finish);
  dialog.addEventListener('cancel',e=>e.preventDefault());
  dialog.showModal();
})();
