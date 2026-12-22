'use strict';
const cameras=['Hasselblad 500cm','Hasselblad XPAN','ROLLEI 35'];
const cameraNotes=['在方寸之间，收集山川、街巷与光。','把视野放宽，让风景在画面里慢慢展开。','轻装走进日常，留下一些不经意的瞬间。'];
let photos=[],visiblePhotos=[],currentIndex=0;
const page=document.querySelector('#page'),dialog=document.querySelector('#lightbox');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=(camera,film)=>'#camera/'+encodeURIComponent(camera)+(film?'/'+encodeURIComponent(film):'');
const get=id=>photos.find(p=>p.id===id);
function picture(p,{note=true,thumb=true,priority=false}={}){return `<button class="photo-button" data-photo="${p.id}" aria-label="查看照片 ${p.id} ${p.city}${p.title?'，'+esc(p.title):''}"><span class="image-wrap"><img src="${thumb?p.thumb:p.src}" ${!thumb?`srcset="${p.thumb} 600w, ${p.src} 1800w" sizes="(max-width:700px) 90vw, 65vw"`:''} width="${p.width}" height="${p.height}" alt="${esc(p.note||p.camera+' · '+p.film+' · 第 '+p.id+' 帧')}" loading="${priority?'eager':'lazy'}" ${priority?'fetchpriority="high"':''}></span>${note?`<span class="photo-note"><span>${p.id} / ${esc(p.film.replace('Kodak ',''))}</span><span>${esc(p.camera.replace('Hasselblad ','H. '))}</span></span>`:''}</button>`}
function label(title,meta){return `<div class="section-label"><h2>${title}</h2><span>${meta}</span></div>`}
function home(){const selected=['022','038','086','011','088','017','055','029','071','009','041','082','036','090','003','057','026','089','032','091'].map(get).filter(Boolean);visiblePhotos=[...new Map([get('026'),get('088'),...selected,get('061')].map(p=>[p.id,p])).values()];return `<header class="page-top"><p class="eyebrow">SELECTED WORKS / 001—092</p><p class="zh">一本持续更新的胶片影集</p></header><section class="hero-strip" aria-label="封面照片">${picture(get('026'),{thumb:false,priority:true})}${picture(get('088'),{thumb:false,priority:true})}</section><section class="intro"><h1>把经过的地方、遇见的人，<br>留在一卷胶片里。</h1><p>山川、街巷，和日常里短暂的光。<br>等一卷拍完，再与那些瞬间重逢。</p></section><section>${label('一些被留下的瞬间','CONTACT SHEET / 20 FRAMES')}<div class="contact-grid">${selected.map(p=>picture(p)).join('')}</div></section><section class="panorama">${label('让风景，再宽一点。','HASSELBLAD XPAN')}${picture(get('061'),{thumb:false})}</section><section>${label('三台相机，三种观看方式','EXPLORE THE ARCHIVE')}<div class="camera-cards">${cameras.map((c,i)=>{const ids=[['017'],['061','076'],['088','086','091']][i];return `<a class="camera-card" href="${route(c)}"><span class="camera-mosaic mosaic-${i}">${ids.map(id=>{const p=get(id);return `<img src="${p.thumb}" srcset="${p.thumb} 600w, ${p.src} 1800w" sizes="(max-width:700px) 80vw, 25vw" alt="${c} 作品封面 ${id}" loading="lazy">`}).join('')}</span><span class="caption"><span>${c}</span><span>↗</span></span><small>${photos.filter(p=>p.camera===c).length} photographs / ${new Set(photos.filter(p=>p.camera===c).map(p=>p.film)).size} film stocks</small></a>`}).join('')}</div></section>`}
function collection(camera,film){if(!cameras.includes(camera))return '<p class="error">没有找到这个相册。<a href="#home">返回选集 →</a></p>';const all=photos.filter(p=>p.camera===camera);visiblePhotos=all.filter(p=>!film||p.film===film);return `<header class="page-top"><a class="eyebrow" href="#home">← SELECTED WORKS</a><span class="eyebrow">ARCHIVE / 0${cameras.indexOf(camera)+1}</span></header><h1 class="collection-title">${esc(camera)}</h1><p class="collection-info">${cameraNotes[cameras.indexOf(camera)]}<br>${visiblePhotos.length} 张照片${film?' / '+esc(film):' / '+new Set(all.map(p=>p.film)).size+' 种胶卷'}</p><nav class="filters" aria-label="胶卷筛选"><a href="${route(camera)}" class="${!film?'active':''}">全部胶卷</a>${[...new Set(all.map(p=>p.film))].map(f=>`<a href="${route(camera,f)}" class="${film===f?'active':''}">${esc(f)}</a>`).join('')}</nav><section class="gallery ${camera.includes('XPAN')?'wide':''}" aria-label="照片列表">${visiblePhotos.map(p=>picture(p)).join('')||'<p>这个分类暂时没有照片。</p>'}</section>`}
function about(){visiblePhotos=[get('069')];return `<header class="page-top"><span class="eyebrow">ABOUT THIS JOURNAL</span><span class="eyebrow">光的余量</span></header><article class="about"><h1>光经过，影像留下。</h1><p class="lead">把经过的地方、遇见的人，<br>留在一卷胶片里。</p><p>「光的余量」是一本持续更新的个人胶片影集。名字里的“余量”，是光落在底片之后留下的痕迹，也是离开一个地方之后，仍然留在记忆里的部分。</p><p>这里收录山川、街巷、旅途中的人，以及日常里值得停一停的瞬间。照片按相机与胶卷整理：同一个世界，在不同的画幅和色彩里，留下各自的样子。</p>${picture(get('069'),{thumb:false,note:false})}<dl><dt>相机</dt><dd>Hasselblad 500cm<br>Hasselblad XPAN<br>ROLLEI 35</dd><dt>胶片</dt><dd>Kodak Gold 200 / Portra 400 / E100<br>Kodak 5219 / Ultramax 400 / Fujifilm RDP3</dd><dt>影集</dt><dd>${photos.length} 张照片，慢慢积累，持续更新。</dd></dl></article>`}
function render(){const parts=location.hash.slice(1).split('/').map(s=>{try{return decodeURIComponent(s)}catch{return s}});page.innerHTML=parts[0]==='map'?atlas(parts[1],parts[2]):parts[0]==='camera'?collection(parts[1],parts[2]):parts[0]==='about'?about():home();document.querySelectorAll('.sidebar nav a').forEach(a=>{const active=a.getAttribute('href')===(location.hash||'#home');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(parts[0]==='camera'?parts[1]+(parts[2]?' · '+parts[2]:''):parts[0]==='about'?'关于':'胶片影集')+' — 光的余量';}
function updatePhoto(){const p=visiblePhotos[currentIndex];if(!p)return;const img=document.querySelector('#full-photo');img.src=p.src;img.alt=p.note||`${p.camera} · ${p.film} · 第 ${p.id} 帧`;document.querySelector('#photo-name').textContent=p.title||`FRAME ${p.id}`;document.querySelector('#photo-meta').textContent=p.camera+' / '+p.film;document.querySelector('#photo-count').textContent=`${String(currentIndex+1).padStart(2,'0')} / ${String(visiblePhotos.length).padStart(2,'0')}`;document.querySelector('#photo-date').textContent=p.date||'';}
function step(n){currentIndex=(currentIndex+n+visiblePhotos.length)%visiblePhotos.length;showPhoto()}
page.addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(!b)return;currentIndex=visiblePhotos.findIndex(p=>p.id===b.dataset.photo);showPhoto();dialog.showModal();document.body.style.overflow='hidden'});
document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>document.body.style.overflow='');document.querySelector('#previous').onclick=()=>step(-1);document.querySelector('#next').onclick=()=>step(1);dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});let touchX=0;dialog.addEventListener('touchstart',e=>touchX=e.changedTouches[0].clientX,{passive:true});dialog.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>65)step(delta<0?1:-1)},{passive:true});window.addEventListener('hashchange',transitionPage);document.querySelector('#year').textContent=new Date().getFullYear();
fetch('photos.json?v=atlas1').then(r=>{if(!r.ok)throw new Error('照片索引加载失败');return r.json()}).then(data=>{photos=data.filter(p=>p.public);document.querySelector('#camera-nav').innerHTML=cameras.map(c=>`<div class="camera-group"><a class="camera-link" href="${route(c)}">${c}</a><div class="film-list">${[...new Set(photos.filter(p=>p.camera===c).map(p=>p.film))].map(f=>`<a class="film-link" href="${route(c,f)}">${f}</a>`).join('')}</div></div>`).join('');render();setupOpening()}).catch(()=>page.innerHTML='<p class="error">照片暂时未能加载，请刷新页面重试。</p>');

document.querySelectorAll('a[href="#main"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelector('#main').focus({preventScroll:true});window.scrollTo({top:0,behavior:'smooth'})}));

const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let photoTicket=0,pageTicket=0;
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function showPhoto(){
 const ticket=++photoTicket,p=visiblePhotos[currentIndex];if(!p)return;
 const img=document.querySelector('#full-photo'),loader=new Image();loader.src=p.src;
 img.classList.add('fading');
 await Promise.all([loader.decode().catch(()=>{}),pause(reducedMotion.matches?0:140)]);
 if(ticket!==photoTicket||visiblePhotos[currentIndex]!==p)return;
 updatePhoto();storyCard(p);img.classList.remove('fading');
 for(const offset of [-1,1]){const adjacent=visiblePhotos[(currentIndex+offset+visiblePhotos.length)%visiblePhotos.length];if(adjacent){const preload=new Image();preload.src=adjacent.src;}}
}
async function transitionPage(){
 const ticket=++pageTicket;++photoTicket;if(dialog.open)dialog.close();
 page.classList.add('fading');await pause(reducedMotion.matches?0:150);
 if(ticket!==pageTicket)return;
 render();window.scrollTo({top:0,behavior:'instant'});
 requestAnimationFrame(()=>{if(ticket===pageTicket)page.classList.remove('fading')});
}
dialog.addEventListener('close',()=>{++photoTicket});

function setupOpening(){
 const opening=document.querySelector('#opening');
 const group=photos.map((p,i)=>`<img src="${p.thumb}" width="${p.width}" height="${p.height}" alt="" loading="${i<8?'eager':'lazy'}" decoding="async">`).join('');
 document.querySelector('#film-ribbon').innerHTML=`<div class="ribbon-group">${group}</div><div class="ribbon-group">${group}</div>`;
 if(!location.hash){opening.hidden=false;document.body.classList.add('opening-active');}
 document.querySelector('#enter-journal').onclick=()=>{opening.classList.add('leaving');document.body.classList.remove('opening-active');location.hash='home';setTimeout(()=>{opening.hidden=true;document.querySelector('#main').focus({preventScroll:true})},reducedMotion.matches?0:650)};
 document.querySelector('#pause-ribbon').onclick=e=>{const paused=opening.classList.toggle('paused');e.currentTarget.setAttribute('aria-pressed',paused);e.currentTarget.textContent=paused?'继续流动':'暂停流动'};
 document.querySelector('.brand').insertAdjacentHTML('afterend','<button class="replay-opening">观看片头 ↗</button>');
 document.querySelector('.replay-opening').onclick=()=>{opening.hidden=false;opening.classList.remove('leaving');document.body.classList.add('opening-active');document.querySelector('#enter-journal').focus()};
}
const immersiveButton=document.querySelector('#immersive');let controlsTimer;
function wakeControls(){dialog.classList.remove('controls-asleep');clearTimeout(controlsTimer);if(dialog.classList.contains('immersive'))controlsTimer=setTimeout(()=>dialog.classList.add('controls-asleep'),2200)}
immersiveButton.onclick=()=>{const enabled=dialog.classList.toggle('immersive');immersiveButton.setAttribute('aria-pressed',enabled);immersiveButton.textContent=enabled?'退出沉浸':'沉浸观影';wakeControls()};
dialog.addEventListener('pointermove',wakeControls);dialog.addEventListener('pointerdown',wakeControls);dialog.addEventListener('keydown',wakeControls);dialog.addEventListener('focusin',wakeControls);
dialog.addEventListener('close',()=>{clearTimeout(controlsTimer);dialog.classList.remove('controls-asleep','immersive');immersiveButton.setAttribute('aria-pressed','false');immersiveButton.textContent='沉浸观影'});

const regions=[
 ['冰岛',-20,64,10,15,'042','雷克雅未克 钻石沙滩'],
 ['英国',-3,54,11,46,'077','爱丁堡 格拉斯哥 英格兰 康沃尔 曼彻斯特 华威大学 塔顿公园'],
 ['荷兰',4.9,52.37,26,17,'089','阿姆斯特丹'],
 ['匈牙利',19,47.5,40,39,'038','布达佩斯'],
 ['西班牙',2,41,24,74,'087','巴塞罗那 马略卡岛'],
 ['新疆',85,44,65,30,'017','阿禾公路 白哈巴 独库公路 巴音布鲁克 百里画廊 喀纳斯 野生魔鬼城'],
 ['天津',117,39,90,35,'050','天津'],
 ['贵州',108,26.5,73,73,'092','西江'],
 ['澳门',113.55,22.2,91,85,'011','澳门']
];
function atlas(region,city){
 const selected=regions.find(r=>r[0]===region);
 const list=selected?photos.filter(p=>selected[6].split(' ').includes(p.city)):photos;
 const towns=[...new Set(list.map(p=>p.city))];
 visiblePhotos=city&&towns.includes(city)?list.filter(p=>p.city===city):list;
 const route=region?'#map/'+encodeURIComponent(region):'#map';
 const pins=regions.map(([name,x,y,u,v,id],i)=>{
 const a=(x+32)*6,b=(73-y)*9;
 return `<a href="#map/${name}" class="print ${name===region?'chosen':''}" style="left:${u}%;top:${v}%;--angle:${i%2?4:-4}deg"><img alt="" src="${get(id).thumb}">${name}</a>`});
 const marks=regions.map(([name,x,y,u,v])=>`<path d="M${u*9.6} ${v*5.4} L${(x+32)*6} ${(73-y)*9}"/><circle cx="${(x+32)*6}" cy="${(73-y)*9}" r="5"/>`).join('');
 return `<header class="page-top"><span class="eyebrow">FILM ATLAS / 01</span><a href="#home">返回选集 ↗</a></header><h1 class="collection-title">旅行地图</h1><div class="atlas"><svg viewBox="0 0 960 540" aria-hidden="true">${marks}</svg>${pins.join('')}</div><p class="credit">地点示意 · 地图底图 Natural Earth</p><nav class="filters"><a href="#map">全部地区</a>${regions.map(r=>`<a class="${region===r[0]?'active':''}" href="#map/${r[0]}">${r[0]}</a>`).join('')}</nav>${selected&&towns.length>1?`<nav class="filters"><a href="${route}">全部地点</a>${towns.map(t=>`<a class="${city===t?'active':''}" href="${route}/${t}">${t}</a>`).join('')}</nav>`:''}${label(esc(city||region||'全部足迹'),visiblePhotos.length+' FRAMES')}<section class="gallery negatives">${visiblePhotos.map(p=>picture(p)).join('')}</section>`
}
function storyCard(p){
 document.querySelector('#story').innerHTML=`<small>FRAME / ${p.id}</small><h2>${esc(p.city)}</h2><b>${esc(p.place)}</b><p>${esc(p.note)}</p><small>${p.camera}<br>${p.film}</small>`;
 const frames=document.querySelector('#frames');
 frames.innerHTML=visiblePhotos.map((item,i)=>`<button aria-label="第 ${i+1} 张，${item.city}" aria-current="${i===currentIndex}" data-index="${i}"></button>`).join('');
 frames.querySelector('[aria-current=true]').scrollIntoView({block:'nearest',inline:'nearest'});
}
document.querySelector('#frames').onclick=e=>{if(e.target.dataset.index!==undefined){currentIndex=Number(e.target.dataset.index);showPhoto()}};
