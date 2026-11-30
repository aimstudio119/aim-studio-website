'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.querySelector('span').textContent='＋'; }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.querySelector('span').textContent=open?'−':'＋'; });
nav.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
window.matchMedia('(min-width:761px)').addEventListener('change',closeMenu);
const sections=[...document.querySelectorAll('main>section[id]')];
let ticking=false;
function updateNavigation(){const headerBottom=document.querySelector('.header').getBoundingClientRect().bottom;let current=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=headerBottom+1)current=s.id;}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8)current='contact';document.querySelector('.header').classList.toggle('home-header',current==='home');nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateNavigation);}},{passive:true});window.addEventListener('resize',updateNavigation);window.addEventListener('hashchange',updateNavigation);updateNavigation();
const projects={'cj-freshway':{title:'CJ Freshway',image:'assets/thumb-cj-freshway.webp',video:'assets/cj-freshway-pasta.mp4',caption:'CJ프레시웨이 · 버섯 투움바 파스타'},knotted:{title:'Knotted',image:'assets/thumb-knotted.webp',video:'assets/knotted-final.mp4',caption:'노티드 · 바닐라 생크림 도넛'},parking:{title:'Parking Friends',image:'assets/parking.webp',caption:'파킹프렌즈 · 브랜드 콘텐츠'},wooing:{title:'Wooing',image:'assets/thumb-wooing.webp',video:'assets/wooing-final.mp4',caption:'우잉 주얼리 · 브랜드 콘텐츠'},buldak:{title:'Samyang Buldak',image:'assets/thumb-buldak.webp',video:'assets/buldak-final.mp4',caption:'삼양 불닭 · 브랜드 콘텐츠'},kipling:{title:'Kipling',image:'assets/kipling.webp',caption:'키플링 · 브랜드 콘텐츠'}};
const dialog=document.querySelector('#project-dialog');const media=document.querySelector('#dialog-media');let opener;
function openProject(key, button) {
 const p=projects[key];
 if(!p)return;
 opener=button;
 document.querySelector('#dialog-title').textContent=p.title;
 document.querySelector('#dialog-caption').textContent=p.caption;
 media.replaceChildren();
 if(p.video){const video=document.createElement('video');video.src=p.video;video.poster=p.image;video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',p.title+' 광고 영상');media.append(video);}
 else{const img=document.createElement('img');img.src=p.image;img.alt=p.caption;img.className='dialog-media-image';media.append(img);}
 dialog.showModal();document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
dialog.addEventListener('close',()=>{media.querySelector('video')?.pause();media.replaceChildren();document.body.classList.remove('modal-open');opener?.focus({preventScroll:true});});


// Filters and search compose, without a fixed limit on the project count.
const filmCards=[...document.querySelectorAll('.film-card')];
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const workSearch=document.querySelector('#work-search');
let activeFilter='all';
function filterWork(){
 const query=workSearch.value.trim().toLocaleLowerCase();
 let count=0;
 filmCards.forEach(card=>{
  const visible=(activeFilter==='all'||card.dataset.categories.split(' ').includes(activeFilter))&&card.dataset.search.toLocaleLowerCase().includes(query);
  card.hidden=!visible;if(visible)count++;
 });
 document.querySelector('#work-empty').hidden=count>0;
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 activeFilter=button.dataset.filter;
 filterButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 filterWork();
}));
workSearch.addEventListener('input',filterWork);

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
