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

