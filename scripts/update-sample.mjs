import {copyFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {browserTask} from './browser.mjs';
const input=process.argv[2];if(!input)throw new Error('Provide the authorized sample portrait path.');
await mkdir('.impeccable/review',{recursive:true});
await copyFile(path.resolve(input),'assets/before.png');
await browserTask(async({send,evaluate,navigate,pause,errors})=>{
  await send('Emulation.setDeviceMetricsOverride',{width:360,height:640,deviceScaleFactor:2,mobile:true});
  await navigate('http://127.0.0.1:4173/');
  for(let i=0;i<100;i++){if(await evaluate("Boolean(window.HwasaekPhotoEngine&&document.getElementById('photo-input'))"))break;await pause(200);}
  await evaluate("document.getElementById('onboarding-dialog')?.close()");
  await send('DOM.enable');const doc=await send('DOM.getDocument');const field=await send('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#photo-input'});
  await send('DOM.setFileInputFiles',{nodeId:field.nodeId,files:[path.resolve(input)]});
  let assessment;for(let i=0;i<900;i++){
    assessment=await evaluate("!sampleMode&&photoAssessment?{status:photoAssessment.status,code:photoAssessment.code,available:photoAssessment.available}:null");
    if(assessment&&assessment.status!=='loading')break;await pause(200);
  }
  console.log('Actual supplied portrait assessment:',JSON.stringify(assessment));
  if(assessment?.status!=='ready')throw new Error('Portrait analysis not ready: '+JSON.stringify(assessment));
  const result=await evaluate(`(()=>{
    const s=clone(initial);
    s.lip.color=lips.find(c=>c.name==='로즈')||lips.find(c=>c.family==='핑크')||lips[7];s.lip.intensity=62;s.lip.finish='gloss';
    s.blush.color=blushes.find(c=>c.name==='피치')||blushes.find(c=>c.family==='코랄')||blushes[9];s.blush.intensity=28;s.blush.size=58;
    s.eyes.color=shadows.find(c=>c.name==='샴페인')||shadows[24];s.eyes.intensity=32;
    s.eyes.liner=true;s.eyes.linerColor=MakeupPalettes.liner[1];s.eyes.linerThickness=32;s.eyes.linerLength=26;s.eyes.linerIntensity=55;
    s.hair.color=hairs.find(c=>c.name==='로즈 브라운');s.hair.intensity=48;
    s.eyes.lensColor=MakeupPalettes.lens.find(c=>c.name==='허니 브라운');s.eyes.lensIntensity=48;s.eyes.lensRing=18;
    if(!livePhoto.lensAvailable)throw new Error('Iris detection unavailable for supplied portrait');
    const outer=livePhoto.points[33],inner=livePhoto.points[133];
    const eyeWidth=Math.hypot(outer.x-inner.x,outer.y-inner.y);
    s.foundation.moles=[{x:(outer.x+(inner.x-outer.x)*.22)/livePhoto.base.width,y:(outer.y+(inner.y-outer.y)*.22+eyeWidth*.5)/livePhoto.base.height,size:30}];
    // Keep the app's own mark rendering, blending only its difference to soften it.
    const originalRender=livePhoto.render.bind(livePhoto);
    livePhoto.render=(target,settings)=>{
      originalRender(target,settings);
      if(!settings.foundation.moles.length)return;
      const withoutMark=document.createElement('canvas');
      originalRender(withoutMark,{...settings,foundation:{...settings.foundation,moles:[]}});
      const ctx=target.getContext('2d');ctx.save();ctx.globalAlpha=.38;ctx.drawImage(withoutMark,0,0);ctx.restore();
    };
    state=s;activeTab='lip';originalMode=false;comparisonMode=false;render();
    const canvas=document.createElement('canvas');livePhoto.render(canvas,state);
    return {png:canvas.toDataURL('image/png').split(',')[1],state:JSON.parse(JSON.stringify(state)),markOpacity:.62,width:canvas.width,height:canvas.height};
  })()`);
  await writeFile('assets/after.png',Buffer.from(result.png,'base64'));delete result.png;
  await evaluate("document.getElementById('toast').classList.remove('visible');window.scrollTo(0,0);new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");await pause(1200);
  await writeFile('assets/app-screen.png',Buffer.from((await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false})).data,'base64'));
  if(errors.length)console.log('Browser diagnostic messages:',errors);
  await writeFile('.impeccable/review/sample-render.json',JSON.stringify({source:'User-supplied promotional sample portrait, 2026-11-30',assessment,...result},null,2));
});
console.log('Updated actual renderer output and editing-screen sample.');
