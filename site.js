(function(){
  'use strict';
  const slider=document.getElementById('compare-slider'),comparison=document.getElementById('comparison');
  const updateComparison=()=>{comparison.style.setProperty('--split',slider.value+'%');slider.setAttribute('aria-valuetext',`원본 ${slider.value}%, 적용 후 ${100-Number(slider.value)}%`);};
  slider.addEventListener('input',updateComparison);updateComparison();
  const configured=window.HWASAEK_CONFIG?.playStoreUrl||'';
  let storeUrl='';
  try{const url=new URL(configured);if(url.protocol==='https:'&&url.hostname==='play.google.com'&&url.pathname==='/store/apps/details'&&url.searchParams.get('id'))storeUrl=url.href;}catch{}
  const notice=document.getElementById('release-notice');let timer;
  const showNotice=event=>{event.preventDefault();notice.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{notice.hidden=true;},5500);};
  document.querySelectorAll('[data-play-link]').forEach(link=>{
    if(storeUrl){link.href=storeUrl;link.removeAttribute('aria-disabled');link.removeAttribute('tabindex');link.removeAttribute('role');link.setAttribute('aria-label','Google Play에서 화색 설치 페이지 열기 (새 창)');}
    else{link.addEventListener('click',showNotice);link.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){showNotice(event);}});}
  });
  if(storeUrl){document.querySelectorAll('[data-launch-status]').forEach(label=>{label.textContent='Android에서 만나보세요';});document.querySelector('[data-release-answer]').textContent='Google Play에서 화색을 설치할 수 있어요. 이 페이지의 Google Play 버튼을 누르면 설치 페이지가 새 창으로 열립니다.';}
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){notice.hidden=true;clearTimeout(timer);}});
})();
