(()=>{
const A=window.ak10;A.motion10=true;
let faceTask;
async function face(){
 if(faceTask)return faceTask;
 const {FilesetResolver,FaceDetector}=await import(cdn+'/vision_bundle.mjs');
 return faceTask=await FaceDetector.createFromOptions(await FilesetResolver.forVisionTasks(cdn+'/wasm'),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite'},runningMode:'VIDEO',minDetectionConfidence:.52})
}
A.sensor=(kind,feed,task,lanes=false)=>{
 const dual=kind==='both',headMode=kind==='head',basic=kind==='motion',field=basic?motionState():null,points=[{x:.5,y:.5},{x:.5,y:.5}],last=[-1e6,-1e6],sequence=[0,0],sample=document.createElement('canvas'),cx=sample.getContext('2d',{alpha:false,willReadFrequently:basic}),range=[null,null],raw=[null,null],cal=[[],[]];
 let at=-1000,stamp=-1,step=34,count=0,clock=0,hz=0,stopped=false,cost=0,edge=eco10()?512:736,calibration=false,live=false,dead=false;
 const track=feed.srcObject?.getVideoTracks?.()[0];
 const stale=(i,t)=>dead||stopped||feed.readyState<2||track?.readyState==='ended'||track?.muted||t-last[i]>clamp(step*2.6,170,335)||sequence[i]<2;
 const S={kind,points,raw,feed,spread:false,range,
  stop(){if(stopped)return;stopped=true;feed.srcObject?.getTracks().forEach(t=>t.stop());feed.srcObject=null;feed.remove?.();sample.width=sample.height=1},
  valid(t){return !stale(0,t)&&(!dual||!stale(1,t))},
  status(t){
   const msg=dead||track?.readyState==='ended'?'Kamera kesildi':S.valid(t)?basic?'Hareket açık':'Takip açık':headMode?'Yüzünü göster':basic?'Elini yukarı aşağı hareket ettir':!dual?'Elini göster':lanes?stale(0,t)&&stale(1,t)?'Her iki tarafta birer el gösterin':stale(0,t)?'Sol taraf elini göstersin':'Sağ taraf elini göstersin':'İki elini göster';
   return msg+(hz?' · '+hz+' ölçüm/sn':'')
  },
  fresh(i,t){return !stale(i,t)},
  start(){cal[0]=[];cal[1]=[];calibration=true},
  finish(){
   calibration=false;const temp=[];
   for(let i=0;i<(dual?2:1);i++){
    const arr=cal[i];if(arr.length<12)return false;
    const limit=key=>{const a=arr.map(p=>p[key]).sort((a,b)=>a-b),l=a[Math.floor(a.length*.06)],r=a[Math.floor(a.length*.94)];return r-l>=(headMode?.028:.041)?[l,r]:null};
    const x=limit('x'),y=limit('y');if(!y&&(lanes||!x))return false;temp.push({x,y})
   }
   temp.forEach((r,i)=>{range[i]=r;sequence[i]=0});return true
  },
  read(t){
   if(stopped||dead||t-at<step-1||feed.readyState<2||feed.currentTime===stamp||!feed.videoWidth||!feed.videoHeight)return;
   const before=performance.now();stamp=feed.currentTime;at=t;
   const s=min(1,edge/max(feed.videoWidth,feed.videoHeight)),w=basic?motionW:Math.round(s*feed.videoWidth),h=basic?motionH:Math.round(s*feed.videoHeight);
   if(sample.width!==w||sample.height!==h){sample.width=w;sample.height=h}
   let r,mp;try{
    if(basic){
     cx.setTransform(-1,0,0,1,w,0);cx.drawImage(feed,0,0,w,h);
     mp=processPixels(field,cx.getImageData(0,0,w,h).data,t*.001);
     if(!mp&&!field.confused&&field.anchor&&t*.001-field.lastActive<.55)mp=field.last
    }else{cx.drawImage(feed,0,0,w,h);r=task.detectForVideo(sample,performance.now())}
    S.errors=0
   }catch{S.errors=(S.errors||0)+1;if(S.errors>=6)dead=true;return}
   const took=performance.now()-before;cost=cost?mix(cost,took,.16):took;
   step=clamp(cost*2.25,eco10()?65:33,150);
   if(!clock)clock=t;count++;if(t-clock>=1000){
    hz=Math.round(count*1000/(t-clock));clock=t;count=0;
    if(cost>24&&edge>480)edge=max(448,edge-96);else if(cost<10&&edge<736&&!eco10())edge+=96
   }
   let list=basic?(mp?[mp]:[]):(headMode?(r.detections||[]).slice(0,1).map(d=>({x:1-d.keypoints?.[2]?.x,y:d.keypoints?.[2]?.y})):(r.landmarks||[]).map((hand,j)=>({
    x:1-(hand[5]?.x+hand[17]?.x+2*hand[9]?.x)*.25,y:(hand[5]?.y+hand[17]?.y+2*hand[9]?.y)*.25,id:r.handedness?.[j]?.[0]?.categoryName
   }))).filter(p=>p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1).slice(0,dual?2:1);
   if(dual){
    const dist=(p,i)=>!raw[i]||t-last[i]>650?abs(p.x-(i?.75:.25)):Math.hypot(p.x-raw[i].x,p.y-raw[i].y)+(p.id!==raw[i].id?.06:0);
    if(lanes){
     const slots=[null,null];
     for(const p of list){
      if(abs(p.x-.5)<.012)continue;
      const i=+(p.x>.5);if(!slots[i]||dist(p,i)<dist(slots[i],i))slots[i]=p
     }
     list=slots
    }else if(list.length===2){
     if(dist(list[0],1)+dist(list[1],0)<dist(list[0],0)+dist(list[1],1))list.reverse()
    }else if(list.length&&dist(list[0],1)<dist(list[0],0))list.unshift(null)
   }
   for(let i=0;i<(dual?2:1);i++){
    const p=list[i];if(!p){if(sequence[i]<2||t-last[i]>120)sequence[i]=0;continue}
    const dt=t-last[i],reset=dt>310||!sequence[i];last[i]=t;raw[i]=p;sequence[i]=reset?1:sequence[i]+1;
    if(calibration&&cal[i].length<250)cal[i].push(p);
    for(const k of ['x','y']){
     const lim=range[i]?.[k],v=clamp(lim?.length?(p[k]-lim[0])/(lim[1]-lim[0]):.5+(p[k]-.5)*(headMode?3.7:1.55));
     const gap=abs(v-points[i][k]),threshold=lim?.length?clamp(.00085/(lim[1]-lim[0]),.006,.022):.006;
     if(gap>threshold||reset)points[i][k]=mix(points[i][k],v,reset?1:1-exp(-min(dt,100)*(.007+min(.07,gap*.41))))
    }
   }
   S.spread=dual&&S.valid(t)&&abs(raw[0].x-raw[1].x)>.48
  }
 };return S
};
A.capture=async(spec,device,preferred='')=>{
 const pair=spec.lanes&&device==='both',dual=device==='both',what=device==='head'?'başını':dual?'ellerinizi':'elini';
 A.sheet('Kamerayı ayarla','<div id="lens11"><video id="feedX" autoplay muted playsinline></video><i id="dot011" hidden></i>'+(dual?'<i id="dot111" hidden></i>':'')+(pair?'<div id="line11"></div>':'')+'</div><div id="cameraSource11" hidden></div><p id="readX"  role="status">Kamera açılıyor…</p><p class="small">'+(device==='motion'?'Bu mod en belirgin hareketi izler. Sabit bir arka plan kullan. ':(pair?'Her öğrenci kendi tarafında bir elini göstersin. ':''))+'Küçük hareketler için “Alanı ayarla”yı seç'+(dual?'in':'')+' ve '+what+' rahatça yukarı, aşağı ve iki yana hareket ettir'+(dual?'in':'')+'. Görüntü bu cihazda işlenir.</p><div class="toolsX">'+A.btn('calX','Alanı ayarla')+A.btn('beginX','Başla',true)+A.btn('padX','Kamerasız oyna')+(!dual&&device!=='motion'?A.btn('basic11','Hareketle dene'):'')+'</div>',spec.back,'Hareket');
 const v=$('feedX'),begin=$('beginX'),cal=$('calX'),note=$('readX'),lens=$('lens11'),dots=[$('dot011'),$('dot111')];
 let s,raf,alive=true,until=0,local,feedback='',size='',last=-1;
 begin.disabled=cal.disabled=true;
 const lost=()=>{if(document.hidden&&alive)spec.back()};document.addEventListener('visibilitychange',lost);
 A.cleanup=()=>{A.cleanup=null;alive=false;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',lost);if(!s?.attached){if(s)s.stop();else local?.getTracks().forEach(t=>t.stop())}};
 if($('basic11')){
  $('basic11').hidden=true;$('basic11').onclick=()=>A.capture(spec,'motion',preferred)
 }
 const waitModel=setTimeout(()=>{if(alive&&!s&&local&&$('basic11')){$('basic11').hidden=false;note.textContent='Takip modeli henüz hazır değil. Kamera hareketiyle de oynayabilirsin.'}},5500);
 const clean=A.cleanup;A.cleanup=()=>{clearTimeout(waitModel);clean()};
 $('padX').onclick=()=>A.run(spec,null);
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Error();
  const access=video=>navigator.mediaDevices.getUserMedia({video,audio:false});
  try{local=await access({...(preferred?{deviceId:{exact:preferred}}:{facingMode:{ideal:'user'}}),width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:30}})}
  catch(e){if(!alive||!['OverconstrainedError','TypeError','ConstraintNotSatisfiedError'].includes(e.name))throw e;local=await access(true)}
  if(!alive){local.getTracks().forEach(t=>t.stop());return}
  v.srcObject=local;v.muted=true;await v.play();if(!alive)return;note.textContent='Hareket takibi yükleniyor…';
  navigator.mediaDevices.enumerateDevices?.().then(all=>{
   const cams=all.filter(x=>x.kind==='videoinput'&&x.deviceId);
   if(!alive||cams.length<2)return;
   const holder=$('cameraSource11'),active=local.getVideoTracks()[0]?.getSettings?.().deviceId;
   holder.hidden=false;holder.innerHTML=A.select('pickCam11','Kamera',cams.map((v,i)=>'Kamera '+(i+1)),Math.max(0,cams.findIndex(x=>x.deviceId===active)));
   const pick=$('pickCam11');cams.forEach((v,i)=>{if(v.label)pick.options[i].textContent=v.label});
   pick.onchange=()=>A.capture(spec,device,cams[+pick.value].deviceId)
  }).catch(()=>{});
  const task=device==='motion'?null:await (device==='head'?face():loadHand(dual?2:1));if(!alive)return;
  clearTimeout(waitModel);if($('basic11'))$('basic11').hidden=true;
  s=A.sensor(device,v,task,pair);
  cal.onclick=()=>{until=performance.now()+4500;s.start();feedback=''};
  begin.onclick=()=>{if(!until&&s.valid(performance.now()))A.run(spec,s)};
  const tick=t=>{
   if(!alive)return;
   s.read(t);if(s.errors>=6&&$('basic11'))$('basic11').hidden=false;if(until&&t>=until){feedback=s.finish()?' · Alan ayarlandı':' · Alan korunuyor. Tekrar deneyebilirsin.';until=0}
   if(size!==v.videoWidth+' × '+v.videoHeight&&v.videoHeight){size=v.videoWidth+' × '+v.videoHeight;lens.style.width='min(100%,'+Math.round(31*v.videoWidth/v.videoHeight)+'vh)'}
   if(t-last>33){
    last=t;
    dots.forEach((el,i)=>{if(!el)return;el.hidden=!s.fresh(i,t);if(!el.hidden){el.style.left=s.raw[i].x*100+'%';el.style.top=s.raw[i].y*100+'%'}})
   }
   labelIfChanged('readX',until?'Rahat hareket alanını göster · '+Math.ceil((until-t)/1000)+' sn':s.status(t)+' · '+size+feedback);
   cal.disabled=!!until||!s.valid(t);begin.disabled=cal.disabled;
   raf=requestAnimationFrame(tick)
  };raf=requestAnimationFrame(tick)
 }catch(e){local?.getTracks().forEach(t=>t.stop());clearTimeout(waitModel);if(alive){if(local&&$('basic11'))$('basic11').hidden=false;note.textContent=e.name==='NotAllowedError'?'Kamera izni kapalı. Tarayıcıdan izin verebilir veya kamerasız oynayabilirsin.':'Kamera veya takip modeli açılamadı. Kamerasız devam edebilirsin.';cal.hidden=begin.hidden=true}}
};
A.motion=(idx=0)=>{
 A.sheet('Hareket','<p>Kıpır’ın üzerindeki noktayı ışıklı kapının içine getir ve kısa süre bekle.</p><div class="routes">'+A.row('singleX','Tek el','Her yöne serbestçe uç.')+A.row('bothX','İki el, iki kuş','Sol ve sağ taraftaki kapılara aynı anda ulaş.')+A.row('headX','Baş hareketi','Burnunun konumuyla yön ver.')+'</div><div class="toolsX">'+A.btn('camX','Kamerayı aç',true)+A.btn('tryX','Kamerasız dene')+'</div><p class="small">Kamerasız oynarken parmağını veya ok tuşlarını kullan. İkinci Kıpır için iki parmağını ya da WASD ve ok tuşlarını birlikte kullan.</p>');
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
   g.stat(g.score+' / 8');g.hint(g.n>j?'Kapı tamam':dual?'İki kapıda birlikte bekle':'Noktayı kapının içinde tut')
  },end(g){if(g.n<8)g.hit(false);A.result(g.record(['Tek el','İki kuş','Baş hareketi'][idx]),'<p>8 hedeften '+g.score+' tanesine ulaştın.</p>'+A.btn('doneX','Tekrar oyna',true),back);$('doneX').onclick=()=>start(device)}},device)
 };
 $('camX').onclick=()=>start(['hand','both','head'][idx]);$('tryX').onclick=()=>start('pad')
}
})();
