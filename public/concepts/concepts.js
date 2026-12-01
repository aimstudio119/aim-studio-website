'use strict';
const v=new URLSearchParams(location.search).get('view')||'a';
const variant=['a','b','c','d'].includes(v)?v:'a';
document.title='AIM STUDIO — '+variant.toUpperCase()+' 메인 시안';
const assets='../assets/';
const works={wooing:{name:'WOOING',video:'wooing-final.mp4',poster:'thumb-wooing.webp'},buldak:{name:'Samyang Buldak',video:'buldak-final.mp4',poster:'thumb-buldak.webp'},knotted:{name:'Knotted',video:'knotted-final.mp4',poster:'thumb-knotted.webp'},cj:{name:'CJ Freshway',video:'cj-freshway-pasta.mp4',poster:'thumb-cj-freshway.webp'}};
function media(key){const p=works[key];return `<div class="video-wrap"><video muted loop playsinline preload="metadata" poster="${assets+p.poster}" data-src="${assets+p.video}" aria-label="${p.name} 광고 영상"></video><span class="project-label">${p.name} / BRAND CONTENT</span><div class="controls"><button class="play" aria-label="${p.name} 재생">재생</button><button class="sound" aria-pressed="false" aria-label="${p.name} 소리 켜기">소리 켜기</button></div></div>`}
const cta='<a class="cta" href="../#contact" target="_top">프로젝트 문의</a>';
const main=document.getElementById('main');main.className='concept-'+variant;
const templates={
a:media('wooing')+`<div class="bottom"><h1>AI로 만드는 광고와 브랜드 콘텐츠.</h1>${cta}</div>`,
b:`<div class="heading"><p class="eyebrow">AIM STUDIO / AI CREATIVE</p><h1>브랜드의 상상을, <span>새로운 장면으로.</span></h1></div>${media('wooing')}<div class="bottom"><p class="copy muted">AI로 광고와 브랜드 콘텐츠를 만듭니다.</p>${cta}</div>`,
c:`<div class="heading"><p class="eyebrow">AI CREATIVE STUDIO</p><h1>상상에서<br><span>장면으로.</span></h1><p class="copy muted">AI로 광고와 브랜드 콘텐츠를 만드는<br>AIM STUDIO.</p>${cta}</div>${media('wooing')}`,
d:`<div class="heading"><div><p class="eyebrow">AIM STUDIO / SELECTED WORK</p><h1>브랜드를 위한 새로운 장면.</h1></div>${cta}</div><div class="portrait-grid">${['buldak','knotted','cj'].map(key=>`<figure>${media(key)}<figcaption>${works[key].name}</figcaption></figure>`).join('')}</div><p class="endnote">AI로 만드는 광고와 브랜드 콘텐츠.</p>`
};main.innerHTML=templates[variant];
const videos=[...document.querySelectorAll('video')];let userPaused=new WeakSet();
function setUI(video){const play=video.parentElement.querySelector('.play');play.textContent=video.paused?'재생':'일시정지';play.setAttribute('aria-label',video.getAttribute('aria-label')+' '+(video.paused?'재생':'일시정지'))}
function loadVideo(video){if(!video.getAttribute('src'))video.src=video.dataset.src}
async function play(video){loadVideo(video);try{await video.play()}catch{}setUI(video)}
videos.forEach(video=>{const wrap=video.parentElement;wrap.querySelector('.play').addEventListener('click',()=>{if(video.paused){userPaused.delete(video);play(video)}else{userPaused.add(video);video.pause()}});wrap.querySelector('.sound').addEventListener('click',()=>{const enable=video.muted;videos.forEach(other=>{other.muted=true;const b=other.parentElement.querySelector('.sound');b.textContent='소리 켜기';b.setAttribute('aria-pressed','false')});video.muted=!enable;const b=wrap.querySelector('.sound');b.textContent=enable?'소리 끄기':'소리 켜기';b.setAttribute('aria-pressed',String(enable));b.setAttribute('aria-label',video.getAttribute('aria-label')+' '+b.textContent);if(enable){userPaused.delete(video);play(video)}});video.addEventListener('play',()=>setUI(video));video.addEventListener('pause',()=>setUI(video));video.addEventListener('error',()=>{if(wrap.querySelector('.error-note'))return;const note=document.createElement('div');note.className='error-note';note.innerHTML='영상을 불러오지 못했어요.<a href="../#work" target="_top">WORK에서 보기</a>';wrap.append(note)})});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target;if(entry.isIntersecting&&!document.hidden&&!reduced.matches&&!userPaused.has(video))play(video);else video.pause()}),{threshold:.4});videos.forEach(video=>observer.observe(video));
document.addEventListener('visibilitychange',()=>{if(document.hidden)videos.forEach(video=>video.pause());else if(!reduced.matches)videos.forEach(video=>{const r=video.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0&&r.right>0&&r.left<innerWidth&&!userPaused.has(video))play(video)})});
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE':'MENU'});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU'}});
