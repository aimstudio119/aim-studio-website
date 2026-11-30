'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.querySelector('span').textContent='＋'; }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.querySelector('span').textContent=open?'−':'＋'; });
nav.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu();});
window.matchMedia('(min-width:761px)').addEventListener('change',closeMenu);
const sections=[...document.querySelectorAll('main>section[id]')];
let ticking=false;
function updateNavigation(){let current=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=160)current=s.id==='partners'?'about':s.id;}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8)current='contact';document.querySelector('.header').classList.toggle('home-header',current==='home');nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateNavigation);}},{passive:true});updateNavigation();
const projects={parking:{title:'Parking Friends',image:'assets/parking.webp',caption:'파킹프렌즈 · 브랜드 콘텐츠'},wooing:{title:'Wooing',image:'assets/wooing.webp',video:'assets/wooing.mp4',caption:'우잉 주얼리 · 브랜드 콘텐츠'},buldak:{title:'Samyang Buldak',image:'assets/buldak.webp',caption:'삼양 불닭 · 브랜드 콘텐츠'},kipling:{title:'Kipling',image:'assets/kipling.webp',caption:'키플링 · 브랜드 콘텐츠'}};
const dialog=document.querySelector('#project-dialog');const media=document.querySelector('#dialog-media');let opener;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];opener=button;document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-caption').textContent=p.caption;media.replaceChildren();if(p.video){const video=document.createElement('video');video.src=p.video;video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',p.title+' 광고 영상');media.append(video);}else{const img=document.createElement('img');img.src=p.image;img.alt=p.caption;img.className='dialog-media-image';media.append(img);}dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
dialog.addEventListener('close',()=>{media.querySelector('video')?.pause();media.replaceChildren();document.body.classList.remove('modal-open');opener?.focus({preventScroll:true});});
document.querySelector('#year').textContent=new Date().getFullYear();


// Horizontal work gallery: native touch scrolling, mouse drag and keyboard controls.
const filmstrip=document.querySelector('.filmstrip');
const filmCards=[...filmstrip.querySelectorAll('.film-card')];
const filmProgress=document.querySelector('.filmstrip-progress');
const filmPrev=document.querySelector('.film-prev');
const filmNext=document.querySelector('.film-next');
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
function filmCenter(card){return card.offsetLeft-(filmstrip.clientWidth-card.offsetWidth)/2;}
function syncFilmProgress(){const max=filmstrip.scrollWidth-filmstrip.clientWidth;filmProgress.value=max>0?100*filmstrip.scrollLeft/max:0;filmPrev.disabled=filmstrip.scrollLeft<2;filmNext.disabled=filmstrip.scrollLeft>=max-2;}
function stepFilm(direction){const center=filmstrip.scrollLeft+filmstrip.clientWidth/2;let nearest=0;filmCards.forEach((card,i)=>{if(Math.abs(card.offsetLeft+card.offsetWidth/2-center)<Math.abs(filmCards[nearest].offsetLeft+filmCards[nearest].offsetWidth/2-center))nearest=i;});const target=filmCards[Math.max(0,Math.min(filmCards.length-1,nearest+direction))];filmstrip.scrollTo({left:filmCenter(target),behavior:motion()});}
filmPrev.addEventListener('click',()=>stepFilm(-1));
filmNext.addEventListener('click',()=>stepFilm(1));
filmProgress.addEventListener('input',()=>{filmstrip.scrollLeft=(filmstrip.scrollWidth-filmstrip.clientWidth)*Number(filmProgress.value)/100;});
filmstrip.addEventListener('scroll',syncFilmProgress,{passive:true});
filmstrip.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepFilm(e.key==='ArrowRight'?1:-1);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();filmstrip.scrollTo({left:e.key==='Home'?0:filmstrip.scrollWidth,behavior:motion()});}});
let filmDrag=null,blockFilmClick=false;
filmstrip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;blockFilmClick=false;filmDrag={id:e.pointerId,x:e.clientX,left:filmstrip.scrollLeft,moved:false};});
filmstrip.addEventListener('pointermove',e=>{if(!filmDrag||e.pointerId!==filmDrag.id)return;const delta=e.clientX-filmDrag.x;if(!filmDrag.moved&&Math.abs(delta)>6){filmDrag.moved=true;filmstrip.setPointerCapture(e.pointerId);filmstrip.classList.add('is-dragging');}if(filmDrag.moved){e.preventDefault();filmstrip.scrollLeft=filmDrag.left-delta;}});
function endFilmDrag(e){if(!filmDrag||e.pointerId!==filmDrag.id)return;blockFilmClick=filmDrag.moved;filmDrag=null;filmstrip.classList.remove('is-dragging');if(filmstrip.hasPointerCapture(e.pointerId))filmstrip.releasePointerCapture(e.pointerId);}
filmstrip.addEventListener('pointerup',endFilmDrag);
filmstrip.addEventListener('pointercancel',endFilmDrag);
filmstrip.addEventListener('pointerleave',e=>{if(filmDrag&&!filmDrag.moved)endFilmDrag(e);});
filmstrip.addEventListener('click',e=>{if(blockFilmClick&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();blockFilmClick=false;}},true);
new ResizeObserver(syncFilmProgress).observe(filmstrip);
requestAnimationFrame(()=>{filmstrip.scrollLeft=filmCenter(filmCards[1]);syncFilmProgress();});

const inquiryForm=document.querySelector('#inquiry-form');
inquiryForm.addEventListener('submit',e=>{
 e.preventDefault();
 if(!inquiryForm.reportValidity())return;
 const values=new FormData(inquiryForm);
 const subject='[AIM STUDIO] '+values.get('type')+' 문의 · '+values.get('name');
 const body=['문의 유형: '+values.get('type'),'이름: '+values.get('name'),'회사 / 소속: '+(values.get('company')||'-'),'회신 이메일: '+values.get('email'),'','문의 내용:',values.get('message')].join('\n');
 window.location.href='mailto:ai.moonlightent@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 document.querySelector('#contact-status').textContent='메일 앱에서 전송을 완료해 주세요. 앱이 열리지 않으면 ai.moonlightent@gmail.com으로 직접 보내주세요.';
});
