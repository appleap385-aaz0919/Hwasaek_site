(function(){
  'use strict';
  const slider=document.getElementById('compare-slider'),comparison=document.getElementById('comparison');
  const updateComparison=()=>{comparison.style.setProperty('--split',slider.value+'%');slider.setAttribute('aria-valuetext',`원본 ${slider.value}%, 적용 후 ${100-Number(slider.value)}%`);};
  slider.addEventListener('input',updateComparison);updateComparison();
  // A transparent native range only drags its invisible thumb on some phones.
  // Map the whole image to the comparison value while retaining keyboard input.
  let dragging=false;
  const moveComparison=event=>{const bounds=comparison.getBoundingClientRect();slider.value=String(Math.round(Math.max(0,Math.min(100,(event.clientX-bounds.left)/bounds.width*100))));updateComparison();};
  slider.addEventListener('pointerdown',event=>{if(event.button!==0)return;event.preventDefault();dragging=true;slider.setPointerCapture(event.pointerId);slider.focus({preventScroll:true});moveComparison(event);});
  slider.addEventListener('pointermove',event=>{if(dragging){event.preventDefault();moveComparison(event);}});
  const stopComparison=()=>{dragging=false;};
  slider.addEventListener('pointerup',stopComparison);slider.addEventListener('pointercancel',stopComparison);slider.addEventListener('lostpointercapture',stopComparison);
  const configured=window.HWASAEK_CONFIG?.playStoreUrl||'';
  let storeUrl='';
  try{const url=new URL(configured);if(url.protocol==='https:'&&url.hostname==='play.google.com'&&url.pathname==='/store/apps/details'&&url.searchParams.get('id'))storeUrl=url.href;}catch{}
  const notice=document.getElementById('release-notice');let timer;
  const showNotice=event=>{event.preventDefault();notice.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{notice.hidden=true;},5500);};
  document.querySelectorAll('[data-play-link]').forEach(link=>{
    if(storeUrl){
      const destination=new URL(storeUrl);
      const referrer=new URLSearchParams({utm_source:'hwasaek_site',utm_medium:'referral',utm_campaign:'home_'+link.dataset.placement});
      destination.searchParams.set('referrer',referrer.toString());
      link.href=destination.href;
      // Keep the usable iPhone option first, including iPadOS desktop mode.
      if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
        const toss=link.parentElement.querySelector('[data-toss-link]');
        if(toss)link.before(toss);
      }
      link.removeAttribute('aria-disabled');link.removeAttribute('tabindex');link.removeAttribute('role');link.setAttribute('aria-label','Google Play에서 화색 설치 페이지 열기 (새 창)');}
    else{link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.setAttribute('tabindex','0');link.addEventListener('click',showNotice);link.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){showNotice(event);}});}
  });
  if(storeUrl){document.querySelectorAll('[data-launch-status]').forEach(label=>{label.textContent='Android에서 만나보세요';});document.querySelector('[data-release-answer]').textContent='토스 미니앱으로 이용하거나 Google Play에서 Android 앱을 설치할 수 있어요. 각 버튼을 누르면 이용 또는 설치 페이지가 새 창으로 열립니다.';}
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){notice.hidden=true;clearTimeout(timer);}});
})();
