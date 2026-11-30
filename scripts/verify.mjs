import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {browserTask} from './browser.mjs';
const base=process.env.SITE_URL||'http://127.0.0.1:4174/';
const out='.impeccable/review';await mkdir(out,{recursive:true});
const html=await(await fetch(base)).text();
assert.match(html,/<html lang="ko"/);assert.equal((html.match(/<h1[\s>]/g)||[]).length,1);
assert.match(html,/<meta name="description"/);assert.match(html,/<link rel="canonical"/);
assert(!html.includes('aggregateRating'));assert(!html.includes('href=""'));assert(!html.includes('github.com'));assert(!html.includes('hwasaek.vercel.app'));
for(const file of ['robots.txt','sitemap.xml','privacy.html','terms.html','assets/social.png','assets/google-play-ko.svg'])assert.equal((await fetch(new URL(file,base))).status,200,file);
const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert(schema['@graph'].some(item=>item['@type']==='SoftwareApplication'));
const results=[];
await browserTask(async({send,evaluate,navigate,errors,pause})=>{
  await send('Network.enable');
  // The public site ships all assets locally and must not call the app or an ad SDK.
  const imageReady="Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})).then(()=>true)";
  for(const [width,height] of [[1440,1000],[375,812],[440,956],[768,1024],[320,760]]){
    console.log('Verify viewport',width);
    await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<768});
    await navigate(base);console.log('Page ready',width);await evaluate(imageReady);console.log('Images ready',width);await evaluate('document.fonts.ready');
    assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'Page overflow at '+width);
    assert.equal(await evaluate("document.fonts.check('700 32px HwasaekHeading')"),true,'Heading font');
    assert.equal(await evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)"),true);
    assert.equal(await evaluate("[...document.querySelectorAll('[data-play-link]')].every(a=>!a.hasAttribute('href')&&a.target==='_blank'&&a.rel.includes('noopener'))"),true,'Blank store configuration');
    await evaluate("document.querySelector('[data-play-link]').click()");
    assert.equal(await evaluate("document.getElementById('release-notice').hidden"),false,'Release feedback');
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});
    assert.equal(await evaluate("document.getElementById('release-notice').hidden"),true);
    await evaluate("document.getElementById('compare-slider').focus()");
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
    assert.equal(await evaluate("Number(document.getElementById('compare-slider').value)"),51);
    assert.equal(await evaluate("document.getElementById('comparison').style.getPropertyValue('--split')"),'51%');
    await evaluate("document.querySelector('summary').click()");assert.equal(await evaluate("document.querySelector('details').open"),true);
    await evaluate("document.querySelector('summary').click();const s=document.getElementById('compare-slider');s.value=50;s.dispatchEvent(new Event('input'));document.activeElement.blur();window.scrollTo(0,0)");
    await pause(100);const metrics=await send('Page.getLayoutMetrics');
    const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.ceil(metrics.cssContentSize.height),scale:1}});
    const name=width===1440?'desktop':width===375?'mobile':'width-'+width;
    await writeFile(`${out}/${name}.png`,Buffer.from(shot.data,'base64'));
    const first=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(`${out}/${name}-first.png`,Buffer.from(first.data,'base64'));
    results.push({width,height,documentHeight:Math.ceil(metrics.cssContentSize.height),noOverflow:true,images:true,comparisonKeyboard:true,faq:true,blankStoreFeedback:true});
  }
  assert.equal(errors.length,0,errors.join('\n'));
  // Verify future activation with actual script initialization and an overridden local config response.
  // Test URL activation in a fresh document without making a live store request.
  const source=await readFile('site.js','utf8');
  await send('Page.setDocumentContent',{frameId:(await send('Page.getFrameTree')).frameTree.frame.id,html:html.replace('<script src="site-config.js" defer></script>','').replace('<script src="site.js" defer></script>','')});
  await evaluate("window.HWASAEK_CONFIG={playStoreUrl:'https://play.google.com/store/apps/details?id=app.hwasaek.android'}");await evaluate(source);
  assert.equal(await evaluate("[...document.querySelectorAll('[data-play-link]')].every(a=>a.href==='https://play.google.com/store/apps/details?id=app.hwasaek.android'&&a.target==='_blank'&&!a.hasAttribute('aria-disabled'))"),true,'Future store URL initialization');
  await evaluate("window.HWASAEK_CONFIG={playStoreUrl:'https://example.com/'}");
  await send('Page.setDocumentContent',{frameId:(await send('Page.getFrameTree')).frameTree.frame.id,html:html.replace('<script src="site-config.js" defer></script>','').replace('<script src="site.js" defer></script>','')});await evaluate(source);
  assert.equal(await evaluate("[...document.querySelectorAll('[data-play-link]')].every(a=>!a.hasAttribute('href'))"),true,'Reject unrelated URL');
});
await writeFile(`${out}/verification.json`,JSON.stringify({date:new Date().toISOString(),base,results,futureStoreLink:true,invalidStoreUrlRejected:true,staticSeo:true},null,2));
console.log(JSON.stringify({passed:true,widths:results.map(r=>r.width),storeUrl:'blank',futureStoreLink:true,staticSeo:true}));
