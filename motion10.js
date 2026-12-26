(()=>{
const A=window.ak10;A.motion10=true;
let faceTask;
async function face(){
 if(faceTask)return faceTask;
 const {FilesetResolver,FaceDetector}=await import(cdn+'/vision_bundle.mjs');
 return faceTask=await FaceDetector.createFromOptions(await FilesetResolver.forVisionTasks(cdn+'/wasm'),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite'},runningMode:'VIDEO',minDetectionConfidence:.52})
}
A.sensor=(kind,feed,task)=>{
 const dual=kind==='both',headMode=kind==='head',points=[{x:.5,y:.5},{x:.5,y:.5}],last=[-1e6,-1e6],sample=document.createElement('canvas'),cx=sample.getContext('2d',{alpha:false}),range=[null,null];
 let at=-1000,stamp=-1,step=50,count=0,clock=0,hz=0,stopped=false;
 const raw=[null,null],cal=[[],[]];let calibration=false;
 function distance(p,i){
  const old=raw[i];if(!old)return 2;
  return Math.hypot(p.x-old.x,p.y-old.y)+(p.id!==old.id?0.08:0)
 }
 const S={kind,points,raw,feed,spread:false,range,
  stop(){if(stopped)return;stopped=true;feed.srcObject?.getTracks().forEach(t=>t.stop());feed.srcObject=null;feed.remove?.();sample.width=sample.height=1},
  valid(t){return !stopped&&t-last[0]<460&&(!dual||t-last[1]<460)},
  status(t){return (S.valid(t)?(t-last[0]>230?'Takip zayıf':'Takip açık'):(dual?'İki elini göster':headMode?'Yüzünü göster':'Elini göster'))+(hz?' · '+hz+' kare/sn':'')},
  start(){cal[0]=[];cal[1]=[];calibration=true},
  finish(){calibration=false;for(let i=0;i<(dual?2:1);i++){
   const arr=cal[i];if(arr.length<8)return false;
   const limit=key=>{const a=arr.map(p=>p[key]).sort((a,b)=>a-b);let l=a[Math.floor(a.length*.05)],r=a[Math.floor(a.length*.95)];return r-l>(headMode?.038:.07)?[l,r]:null};
   const x=limit('x'),y=limit('y');if(!x&&!y)return false;range[i]={x,y}
  }return true},
  read(t){
   if(stopped||t-at<step||feed.readyState<2||feed.currentTime===stamp||!feed.videoWidth)return;
   stamp=feed.currentTime;at=t;
   const w=min(640,feed.videoWidth),h=Math.round(feed.videoHeight*w/feed.videoWidth);
   if(sample.width!==w||sample.height!==h){sample.width=w;sample.height=h}
   cx.drawImage(feed,0,0,w,h);const before=performance.now();let r;
   try{r=task.detectForVideo(sample,before)}catch{return}
   step=clamp((performance.now()-before)*2.1,eco10()?75:41,180);
   if(!clock)clock=t;count++;if(t-clock>1000){hz=Math.round(count*1000/(t-clock));clock=t;count=0}
   const list=headMode?r.detections.slice(0,1).map(d=>({x:1-d.keypoints[2].x,y:d.keypoints[2].y})):r.landmarks.map((hand,j)=>({x:1-(hand[5].x+hand[17].x+hand[9].x)/3,y:(hand[5].y+hand[17].y+hand[9].y)/3,id:r.handedness?.[j]?.[0]?.categoryName}));
   if(dual&&list.length===2){
    if(!raw[0]||!raw[1]||t-max(...last)>1200)list.sort((a,b)=>a.x-b.x);
    else if(distance(list[0],1)+distance(list[1],0)<distance(list[0],0)+distance(list[1],1))list.reverse()
   }
   if(dual&&list.length===1&&distance(list[0],1)<distance(list[0],0))list.unshift(null);
   list.forEach((p,i)=>{
    if(!p||(!dual&&i))return;
    const reset=t-last[i]>350;last[i]=t;raw[i]=p;if(calibration)cal[i].push(p);
    for(const k of ['x','y']){
     const lim=range[i]?.[k],v=clamp(lim?(p[k]-lim[0])/(lim[1]-lim[0]):.5+(p[k]-.5)*(headMode?3.7:1.55));
     const gap=abs(v-points[i][k]);if(gap>.009||reset)points[i][k]=mix(points[i][k],v,reset?1:clamp(.20+gap*3,.20,.9))
    }
   });
   S.spread=dual&&S.valid(t)&&abs(raw[0].x-raw[1].x)>.48
  }
 };return S
};
A.capture=async(spec,device)=>{
 A.sheet('Kamerayı ayarla','<video id="feedX" autoplay muted playsinline style="display:block;width:100%;max-height:30vh;transform:scaleX(-1);border-radius:19px;background:#04142b"></video><p id="readX">Kamera ve takip modeli açılıyor…</p><p class="small">Görüntü cihazında işlenir. Rahatça ulaşabildiğin sınırları ayarlamak için yukarı, aşağı ve iki yana hareket et.</p><div class="toolsX">'+A.btn('calX','Alanı ayarla')+A.btn('beginX','Başla',true)+A.btn('padX','Kamerasız oyna')+'</div>',spec.back,'Hareket');
 const v=$('feedX'),begin=$('beginX'),cal=$('calX'),note=$('readX');
 let s,raf,alive=true,until=0,local,feedback='';begin.disabled=cal.disabled=true;
 const lost=()=>{if(document.hidden&&alive)spec.back()};document.addEventListener('visibilitychange',lost);
 A.cleanup=()=>{A.cleanup=null;alive=false;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',lost);if(!s?.attached){s?.stop();local?.getTracks().forEach(t=>t.stop())}};
 $('padX').onclick=()=>A.run(spec,null);
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Error();
  local=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:30}},audio:false});
  if(!alive){local.getTracks().forEach(t=>t.stop());return}
  v.srcObject=local;v.muted=true;await v.play();
  const task=await (device==='head'?face():loadHand(device==='both'?2:1));if(!alive)return;
  s=A.sensor(device,v,task);
  cal.onclick=()=>{until=performance.now()+4500;s.start();feedback=''};
  begin.onclick=()=>{if(s.valid(performance.now()))A.run(spec,s)};
  const tick=t=>{
   if(!alive)return;
   s.read(t);if(until&&t>=until){feedback=s.finish()?' · Alan ayarlandı':' · Tekrar dene veya varsayılan alanı kullan';until=0}
   labelIfChanged('readX',until?'Rahat hareket alanını göster · '+Math.ceil((until-t)/1000)+' sn':s.status(t)+feedback);
   cal.disabled=!!until||!s.valid(t);begin.disabled=cal.disabled;
   raf=requestAnimationFrame(tick)
  };raf=requestAnimationFrame(tick)
 }catch(e){local?.getTracks().forEach(t=>t.stop());if(alive){note.textContent='Kamera veya takip modeli açılamadı. Kamera iznini ve bağlantını kontrol et.';cal.hidden=begin.hidden=true}}
};
A.motion=(idx=0)=>{
 A.sheet('Hareket','<p>Yunusun üzerindeki noktayı ışıklı halkanın içine getir ve kısa süre bekle.</p><div class="routes">'+A.row('singleX','Tek el','Her yöne serbestçe yüz.')+A.row('bothX','İki el, iki yunus','Sol ve sağ taraftaki halkalara aynı anda ulaş.')+A.row('headX','Baş hareketi','Burnunun konumuyla yön ver.')+'</div><div class="toolsX">'+A.btn('camX','Kamerayı aç',true)+A.btn('tryX','Kamerasız dene')+'</div><p class="small">Kamerasız oynarken parmağını veya ok tuşlarını kullan. İkinci yunus için iki parmağını ya da WASD ve ok tuşlarını birlikte kullan.</p>');
 const btns=['singleX','bothX','headX'],select=i=>{idx=i;btns.forEach((b,k)=>$(b).setAttribute('aria-pressed',String(k===i)))};
 btns.forEach((b,k)=>$(b).onclick=()=>select(k));select(idx);
 const start=device=>{
  let dwell=0;
  const dual=idx===1,back=()=>A.motion(idx);
  A.start({dual,seconds:24,back,draw(g){
   const j=min(7,Math.floor(g.t/3)),rad=max(24,g.u*.086);let on=true;
   for(let i=0;i<(dual?2:1);i++){
    const p=g.p[i],q={x:dual?.25+i*.5+.124*cos(j*2+i):.5+.31*sin(j*2.4+.6),y:.5+.243*cos(j*3.73+i*2.4)};
    if(dual)p.x=clamp(p.x,i?.53:.06,i?.94:.47);
    const inside=Math.hypot((p.x-q.x)*g.w/.76,(p.y-q.y)*g.h)<rad;on=on&&inside;
    A.ring(g,q.x,q.y,rad,inside||g.n>j&&g.won?hitRing:goldRing);A.swim(g,p.x,p.y,dual?.68:.88,i?1:-1,0,i?'#faab65':'#73ffe0')
   }
   if(g.n<j){g.hit(false);dwell=0;g.won=false}
   if(g.n===j){dwell=on?dwell+g.dt:0;if(dwell>.25){g.hit(true);dwell=0;g.won=true}}
   g.stat(g.score+' / 8');g.hint(g.n>j?'Halka tamam':dual?'İki halkada birlikte bekle':'Noktayı halkanın içinde tut')
  },end(g){if(g.n<8)g.hit(false);A.result(g.record(['Tek el','İki yunus','Baş hareketi'][idx]),'<p>8 hedeften '+g.score+' tanesine ulaştın.</p>'+A.btn('doneX','Tekrar oyna',true),back);$('doneX').onclick=()=>start(device)}},device)
 };
 $('camX').onclick=()=>start(['hand','both','head'][idx]);$('tryX').onclick=()=>start('pad')
}
})();
