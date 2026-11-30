import {writeFile,mkdir} from 'node:fs/promises';
import {browserTask} from './browser.mjs';
await mkdir('.impeccable/review',{recursive:true});
await browserTask(async({send,evaluate,navigate})=>{
  await navigate('http://127.0.0.1:4174/');
  for(const [name,size] of [['before',960],['after',960],['app-screen',540]]){
    const encoded=await evaluate(`(async()=>{const image=new Image();image.src='/assets/${name}.png';await image.decode();const canvas=document.createElement('canvas');canvas.width=${size};canvas.height=Math.round(image.height*${size}/image.width);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/webp',.88).split(',')[1]})()`);
    await writeFile(`assets/${name}.webp`,Buffer.from(encoded,'base64'));
  }
  await send('Emulation.setDeviceMetricsOverride',{width:1200,height:630,deviceScaleFactor:1,mobile:false});
  await send('Page.setDocumentContent',{frameId:(await send('Page.getFrameTree')).frameTree.frame.id,html:`<!doctype html><html lang="ko"><head><base href="http://127.0.0.1:4174/"><link rel="stylesheet" href="styles.css"><style>body{width:1200px;height:630px;background:#f2eafa;display:flex;align-items:center;overflow:hidden}main{padding-left:75px;width:710px;position:relative;z-index:2}.brand{margin-bottom:44px}.brand span{font-size:40px}h1{font-size:57px;line-height:1.45;letter-spacing:-3px;color:#341e4c}h1 em{color:#5b21b6}p{margin-top:25px;font-family:Arial,sans-serif;font-size:23px;color:#756880}.portrait{position:absolute;right:30px;bottom:0;height:550px;width:490px;object-fit:cover;border-radius:260px 260px 0 0}.label{position:absolute;right:55px;bottom:25px;background:#5b21b6;color:white;padding:10px 18px;border-radius:30px;font-size:18px}</style></head><body><main><div class="brand"><img src="assets/logo.svg" width="56" height="56" alt=""><span>화색<small>HWASAEK</small></span></div><h1>내 얼굴로 찾는,<br><em>나에게 어울리는 색.</em></h1><p>내 사진으로 메이크업 · 헤어 컬러 미리보기</p></main><img class="portrait" src="assets/after.webp" alt=""><span class="label">Android 출시 준비 중</span></body></html>`});
  await evaluate("Promise.all([document.fonts.ready,...Array.from(document.images).map(i=>i.decode())])");
  await writeFile('assets/social.png',Buffer.from((await send('Page.captureScreenshot',{format:'png'})).data,'base64'));
});
console.log('Optimized existing app images and generated HTML social preview.');
