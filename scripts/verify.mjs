import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {browserTask} from './browser.mjs';
const base=process.env.SITE_URL||'http://127.0.0.1:4174/';
const out='.impeccable/review';await mkdir(out,{recursive:true});
const validPlayLink=(a,i)=>{
  const u=new URL(a.href);
  const tags=new URLSearchParams(u.searchParams.get('referrer'));
  u.searchParams.delete('referrer');
  return u.href==='https://play.google.com/store/apps/details?id=app.hwasaek.android' && tags.get('utm_source')==='hwasaek_site' &&
    tags.get('utm_medium')==='referral' && tags.get('utm_campaign')===['home_hero','home_footer'][i];
};
const html=await(await fetch(base)).text();
const staticLinks=[...html.matchAll(/data-play-link [^>]*href="([^"]+)"/g)];
assert.equal(staticLinks.length,2);
staticLinks.forEach((m,i)=>assert(validPlayLink({href:m[1].replace('&amp;','&')},i)));
assert(html.includes('href="hair-color.html"'));
const videoResponse=await fetch(new URL('assets/brown.mp4',base));
assert(videoResponse.ok && videoResponse.headers.get('content-type').startsWith('video/mp4'));
assert((await videoResponse.arrayBuffer()).byteLength>100000);
const guideUrl='https://hwasaek-site.vercel.app/hair-color.html';
assert((await (await fetch(new URL('sitemap.xml',base))).text()).includes('<loc>'+guideUrl+'</loc>'));
assert((await (await fetch(new URL('hair-color.html',base))).text()).includes('<link rel="canonical" href="'+guideUrl+'">'));
assert.match(html,/<html lang="ko"/);assert.equal((html.match(/<h1[\s>]/g)||[]).length,1);
assert.match(html,/<meta name="description"/);assert.match(html,/<link rel="canonical"/);
const description=html.match(/<meta name="description" content="([^"]+)"/)[1];
assert([...description].length<=80,'Keep the homepage description within Naver’s 80-character recommendation');
assert(!html.includes('aggregateRating'));assert(!html.includes('href=""'));assert(!html.includes('github.com'));assert(!html.includes('hwasaek.vercel.app'));
assert(!html.includes('사진을 저장할 때 광고를 봐야 하나요?'));assert(!html.includes('Android 출시 준비 중'));
assert(html.includes('샘플에 적용한 색상'));assert(!html.includes('???'));
assert.match(html,/<meta name="robots" content="index,follow">/);
assert.equal((html.match(/href="https:\/\/tossminiapp.com\/s\/1es53ljg"/g)||[]).length,2,'Two public Toss links in static HTML');
const vercel=JSON.parse(await readFile('vercel.json','utf8'));
assert(!vercel.headers.some(rule=>rule.headers.some(h=>h.key==='X-Robots-Tag'&&h.value.includes('noindex'))),'Allow indexing');
for(const file of ['robots.txt','app-ads.txt','sitemap.xml','privacy.html','terms.html','assets/social.png','assets/google-play-ko.svg'])assert.equal((await fetch(new URL(file,base))).status,200,file);
const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert(schema['@graph'].some(item=>item['@type']==='SoftwareApplication'));
const results=[];
const sitemap=await (await fetch(new URL('sitemap.xml',base))).text();
const guides=[...sitemap.matchAll(/<loc>https:\/\/hwasaek-site\.vercel\.app\/([\w-]+\.html)<\/loc>/g)]
  .map(m=>m[1]).filter(x=>!['privacy.html','terms.html','hair-color.html'].includes(x));
assert.equal(new Set(guides).size,9);
for (const name of [...guides,'hair-color.html']){
  const clip='assets/clips/'+name.replace('.html','');
  const markup=await (await fetch(new URL(name,base))).text();
  assert(markup.includes('src="'+clip+'.mp4"') && markup.includes('poster="'+clip+'.webp"'));
  const cta=markup.split('id="short"')[1].split('</section>')[0].match(/class="install" href="([^"]+)"/)[1];
  const store=new URL(cta.replaceAll('&amp;','&'));
  assert.equal(store.origin+store.pathname,'https://play.google.com/store/apps/details');
  assert.equal(store.searchParams.get('id'),'app.hwasaek.android');
  assert.equal(new URLSearchParams(store.searchParams.get('referrer')).get('utm_campaign'),'clip_'+name.split('.')[0]);
  for (const ext of ['.mp4','.webp']){
    const res=await fetch(new URL(clip+ext,base),{method:'HEAD'});
    assert.equal(res.status,200,clip+ext);
  }
}
const titles=new Set();
for(const name of guides){
  const page=await fetch(new URL(name,base));
  assert.equal(page.status,200,name);
  const source=await page.text();
  assert(html.includes('href="'+name+'"'),name);
  assert(source.includes('rel="canonical" href="https://hwasaek-site.vercel.app/'+name+'"'));
  titles.add(source.match(/<title>(.+?)<\/title>/)[1]);
  assert(source.match(/name="description" content="([^"]+)"/)[1].length<=80);
  const link=new URL(source.match(/class="install" href="([^"]+)"/)[1].replaceAll('&amp;','&'));
  assert.equal(link.origin+link.pathname,'https://play.google.com/store/apps/details');
  assert.equal(link.searchParams.get('id'),'app.hwasaek.android');
  assert.equal(new URLSearchParams(link.searchParams.get('referrer')).get('utm_campaign'),name.split('.')[0]);
  for(const [,target] of source.matchAll(/href="([\w-]+\.html)"/g))assert(guides.includes(target)||target==='hair-color.html');
}
assert.equal(titles.size,guides.length);
await browserTask(async({send,evaluate,navigate,errors,pause})=>{
  await send('Network.enable');
  // The public site ships all assets locally and must not call the app or an ad SDK.
  const imageReady="Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})).then(()=>true)";
  for(const [width,height] of [[1440,1000],[375,812],[440,956],[768,1024],[320,760]]){
    console.log('Verify viewport',width);
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<768});
    if(width===320||width===1440)for(const file of guides){
      await navigate(new URL(file,base).href);
      assert(await evaluate(`(()=>{
        const panel=document.querySelector('.palette'),before=getComputedStyle(panel).backgroundColor;
        document.querySelector('label[for=dark]').click();
        return getComputedStyle(panel).backgroundColor!==before && document.documentElement.scrollWidth<=innerWidth;
      })()`),file+' at '+width);
    }
    await navigate(new URL('hair-color.html',base).href);
    assert(await evaluate("document.documentElement.scrollWidth<=innerWidth && document.querySelector('.after').naturalWidth>0 && document.querySelector('.after').offsetWidth>0"),'Hair guide layout '+width);
    await evaluate("document.querySelector('label[for=original]').click()");
    assert(await evaluate("document.querySelector('.before').offsetWidth>0 && document.querySelector('.after').offsetWidth===0"),'Original photo toggle');
    assert(await evaluate(`document.querySelectorAll('.install').length===3 && [...document.querySelectorAll('.install')].every(link=>{
      const u=new URL(link.href);
      return u.origin==='https://play.google.com' && u.searchParams.get('id')==='app.hwasaek.android' && new URLSearchParams(u.searchParams.get('referrer')).get('utm_campaign')===(link.closest('#short')?'clip_hair-color':'hair_color');
    })`),'Guide Play links');
    await navigate(base);console.log('Page ready',width);await evaluate(imageReady);console.log('Images ready',width);await evaluate('document.fonts.ready');
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'Page overflow at '+width);
    assert.equal(await evaluate("[...document.querySelectorAll('[data-toss-link]')].every(a=>{const r=a.getBoundingClientRect();return a.href==='https://tossminiapp.com/s/1es53ljg'&&a.target==='_blank'&&a.rel.includes('noopener')&&r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth&&a.scrollWidth<=a.clientWidth})"),true,'Toss destination, safe new tab and readable touch target');
    assert.equal(await evaluate("(()=>{const links=[...document.querySelector('.hero .download-group').children].map(a=>a.getBoundingClientRect());return links[0].right<=links[1].left||links[0].bottom<=links[1].top})()"),true,'Download actions do not overlap');
    assert.equal(await evaluate("document.fonts.check('700 32px HwasaekHeading')"),true,'Heading font');
    assert.equal(await evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)"),true);
    assert.equal(await evaluate("(()=>{const a=document.querySelector('.privacy-symbol').getBoundingClientRect(),b=document.querySelector('.privacy-symbol svg').getBoundingClientRect();return Math.abs((a.left+a.width/2)-(b.left+b.width/2))<1&&Math.abs((a.top+a.height/2)-(b.top+b.height/2))<1})()"),true,'Shield centered inside circle');
    assert.equal(await evaluate("[...document.querySelectorAll('[data-play-link] img')].every(i=>i.alt==='Google Play'&&i.src.endsWith('google-play-button.svg'))"),true,'Google Play only button');
    assert.equal(await evaluate("([...document.querySelectorAll('[data-play-link]')].length===2) && [...document.querySelectorAll('[data-play-link]')].every((a,i)=>("+validPlayLink+")(a,i)&&a.target==='_blank'&&a.rel.includes('noopener'))"),true,'Live Play links');
    await evaluate("document.getElementById('compare-slider').focus()");
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
    assert.equal(await evaluate("Number(document.getElementById('compare-slider').value)"),51);
    assert.equal(await evaluate("document.getElementById('comparison').style.getPropertyValue('--split')"),'51%');
    if(width<768){
      await evaluate("document.getElementById('comparison').scrollIntoView({block:'center',behavior:'instant'})");
      const box=await evaluate("(()=>{const r=document.getElementById('comparison').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}})()");
      const y=Math.min(height-30,box.y+box.height*.68),from=box.x+box.width*.5,to=box.x+box.width*.78;
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:from,y}]});
      for(let step=1;step<=6;step++)await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:from+(to-from)*step/6,y}]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      assert(Math.abs(await evaluate("Number(document.getElementById('compare-slider').value)")-78)<=2,'Actual mobile touch drag reaches requested position');
      assert.equal(await evaluate("getComputedStyle(document.querySelector('.feature-list p')).fontSize"),'16px');
      assert.equal(await evaluate("[...document.querySelectorAll('.sample-color-list li')].every(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})"),true,'Sample colors fully visible');
    }
    await evaluate("document.querySelector('summary').click()");assert.equal(await evaluate("document.querySelector('details').open"),true);
    await evaluate("document.querySelector('summary').click();const s=document.getElementById('compare-slider');s.value=50;s.dispatchEvent(new Event('input'));document.activeElement.blur();window.scrollTo(0,0)");
    await pause(100);const metrics=await send('Page.getLayoutMetrics');
    const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.ceil(metrics.cssContentSize.height),scale:1}});
    const name=width===1440?'desktop':width===375?'mobile':'width-'+width;
    await writeFile(`${out}/${name}.png`,Buffer.from(shot.data,'base64'));
    const first=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(`${out}/${name}-first.png`,Buffer.from(first.data,'base64'));
    results.push({width,height,documentHeight:Math.ceil(metrics.cssContentSize.height),noOverflow:true,images:true,comparisonKeyboard:true,faq:true,blankStoreFeedback:true});
  }
  await evaluate("document.querySelector('[data-toss-link]').click()");
  let tossTab;
  for(let attempt=0;attempt<30;attempt++){
    tossTab=(await(await fetch('http://127.0.0.1:9231/json')).json()).find(t=>t.type==='page'&&t.url.startsWith('https://tossminiapp.com/'));
    if(tossTab)break;
    await pause(200);
  }
  assert(tossTab,'Toss button opens an actual separate browser tab');
  await send('Target.closeTarget',{targetId:tossTab.id});
  assert.equal(errors.length,0,errors.join('\n'));
  // Verify future activation with actual script initialization and an overridden local config response.
  // Test URL activation in a fresh document without making a live store request.
  const source=await readFile('site.js','utf8');
  await send('Page.setDocumentContent',{frameId:(await send('Page.getFrameTree')).frameTree.frame.id,html:html.replace('<script src="site-config.js" defer></script>','').replace('<script src="site.js" defer></script>','')});
  await evaluate("window.HWASAEK_CONFIG={playStoreUrl:'https://play.google.com/store/apps/details?id=app.hwasaek.android'}");await evaluate(source);
  assert.equal(await evaluate("([...document.querySelectorAll('[data-play-link]')].length===2) && [...document.querySelectorAll('[data-play-link]')].every((a,i)=>("+validPlayLink+")(a,i)&&a.target==='_blank'&&!a.hasAttribute('aria-disabled'))"),true,'Future store URL initialization');
  await evaluate("window.HWASAEK_CONFIG={playStoreUrl:'https://example.com/'}");
  await send('Page.setDocumentContent',{frameId:(await send('Page.getFrameTree')).frameTree.frame.id,html:html.replace('<script src="site-config.js" defer></script>','').replace('<script src="site.js" defer></script>','')});await evaluate(source);
  assert.equal(await evaluate("[...document.querySelectorAll('[data-play-link]')].every(a=>!a.hasAttribute('href'))"),true,'Reject unrelated URL');
});
await writeFile(`${out}/verification.json`,JSON.stringify({date:new Date().toISOString(),base,results,futureStoreLink:true,invalidStoreUrlRejected:true,staticSeo:true},null,2));
console.log(JSON.stringify({passed:true,widths:results.map(r=>r.width),storeUrl:'https://play.google.com/store/apps/details?id=app.hwasaek.android',futureStoreLink:true,staticSeo:true}));
