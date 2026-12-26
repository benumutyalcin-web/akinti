(()=>{
'use strict';
const A=window.ak10={dive10:true};
const style=document.createElement('style');style.textContent=`
#box .dept{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:15px 0 6px}
#box .dept button{display:flex;align-items:flex-start;justify-content:flex-start;flex-direction:column;gap:4px;padding:13px 16px;text-align:left;white-space:normal;min-width:0;background:#ffffff0a;color:#f7fbff;border:1px solid #ffffff16;border-radius:18px;overflow:hidden}
#box .dept button:hover,#box .routes button:hover{background-color:#1b3f5d}
#box .dept button.heroX{position:relative;grid-column:span 2;justify-content:center;min-height:137px;background:linear-gradient(90deg,#062749 2%,#00274785 55%,transparent),var(--reefX) center 45%/cover}
#box .heroX canvas{position:absolute;right:1%;top:50%;width:47%;height:auto;transform:translateY(-50%)}
#box .heroX span,#box .heroX b{position:relative;max-width:59%;text-shadow:0 2px 5px #031930}
#box .dept svg{color:#79e8dc;margin-bottom:5px}#box .dept b{font-size:1.09rem;line-height:1.2;letter-spacing:-.02em}#box .dept .heroX b{font-size:1.6rem}
#box .dept span,#box button.route10 span{font-size:.89rem;line-height:1.32;color:#c6d9ec;font-weight:420}
#box .routes{display:grid;gap:6px;margin:14px 0}#box button.route10{height:auto;display:flex;text-align:left;flex-direction:column;align-items:flex-start;gap:4px;padding:13px 15px;color:white;border-radius:14px;background:#fff1;white-space:normal}
#box button.route10[aria-pressed=true]{border-color:#67eedd;background:#19727750}
#box .tenSelect{display:grid;gap:6px;color:#d7eaff;margin-top:14px;font-size:15px;font-weight:540}
#box .tenSelect select{width:100%;max-width:100%;font-size:16px;height:46px;padding:0 36px 0 13px;color:#f1faff;background-color:#061b31;border:1px solid #45607a;border-radius:13px;color-scheme:dark}
#box .tart{display:block;border-radius:18px;width:100%;height:auto;margin:14px 0;background:#00162e;touch-action:none}
#box .qrX{max-width:min(230px,60vw);background:#fff;border-radius:13px;margin:14px auto;display:block;width:100%;height:auto}
#box .tenNote{border-left:2px solid #4debcc;color:#dcecf9;padding:4px 14px;font-size:15px;line-height:1.48;margin:12px 0}
#box .toolsX{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-top:14px}#box .toolsX button{flex:1;min-height:44px;white-space:normal}
#box .readX{display:flex;align-items:center;gap:9px}#box .readX input{min-width:0;flex:1}
#diveX{position:fixed;inset:0;z-index:120;touch-action:none;user-select:none;overflow:hidden;background:#012244}
#diveX .abyss{position:absolute;inset:0;background:linear-gradient(180deg,#001627b0,transparent 28%,#0520432b 70%,#00091ccc),var(--reefX) center / cover}
#diveX #playX{position:absolute;width:100%;height:100%;inset:0;touch-action:none;cursor:crosshair}
#diveX .rackX,#diveX .lowX{position:absolute;left:max(12px,env(safe-area-inset-left),3%);right:max(12px,env(safe-area-inset-right),3%);display:flex;gap:7px;align-items:center;pointer-events:none}
#diveX .rackX{top:max(12px,env(safe-area-inset-top),3%)}
#diveX .lowX{bottom:max(12px,env(safe-area-inset-bottom),3%);justify-content:center;flex-wrap:wrap}
#diveX button,#diveX .hudX{border-radius:28px;background:#03172bcc;border:1px solid #c9ffff32;padding:9px 16px;color:white;display:flex;gap:9px;align-items:center;min-height:43px;font-size:clamp(14px,1.5vw,17px)}
#diveX .hudX{font-variant-numeric:tabular-nums;font-weight:560;min-width:0}
#diveX button{pointer-events:auto;justify-content:center}
#diveX #statX{margin-right:auto}#diveX #hintX{font-weight:500;line-height:1.25;max-width:min(94%,660px);text-align:center}
#diveX #soundX,#diveX #pauseX{height:44px;width:44px;padding:0}
#diveX #holdX{position:absolute;inset:0;display:grid;place-items:center;background:#001325b8;overflow:auto}
#diveX .holdBox{max-width:450px;width:90%;text-align:center;padding:20px;background:#102139;border-radius:25px}
#diveX .holdBox button{width:100%;margin-top:10px}#diveX .holdBox button:first-of-type{background:white;color:#022337}
#diveX .lowX button{background:#1b5363ed}
#diveX [hidden],#diveX .hudX:empty{display:none!important}
#diveX #sigX{position:absolute;top:max(68px,calc(env(safe-area-inset-top) + 50px));left:4%;font-size:14px;text-shadow:0 1px 4px black;pointer-events:none}
#diveX .trackX{height:3px;position:absolute;left:0;right:0;top:0;background:#ffffff1a}#diveX .trackX i{display:block;height:100%;background:#70f5ee;transform-origin:left}
@media(max-width:480px){#box .dept{gap:7px}#box .dept button{padding:11px}#box .dept span{font-size:.83rem}#box .dept b{font-size:1rem}#diveX .rackX{gap:4px}#diveX .hudX{padding:6px 10px;font-size:13px}#box .dept button.heroX{min-height:113px}#diveX #soundX,#diveX #pauseX{width:39px;height:39px}}
@media(max-height:480px){#diveX .lowX{bottom:5px}#diveX .rackX{top:6px}#diveX .hudX{min-height:34px;padding:6px 10px}#diveX .lowX button{min-height:35px;padding:5px 10px}}
`;document.head.append(style);
A.clear=()=>{A.cleanup?.();A.cleanup=null};
A.sheet=(title,html,back=A.home,over='Rehabist Kıpır',wide=false)=>{
 panel('custom',head(over,title)+html,wide);$('dismiss').onclick=back
};
A.btn=(id,txt,strong=false)=>'<button id="'+id+'" class="'+(strong?'primary':'soft')+'">'+txt+'</button>';
A.row=(id,n,d)=>'<button class="route10" id="'+id+'"><b>'+n+'</b><span>'+d+'</span></button>';
A.select=(id,n,list,idx=0)=>'<label class="tenSelect">'+n+'<select id="'+id+'">'+list.map((s,i)=>'<option value="'+i+'"'+(i===idx?' selected':'')+'>'+s+'</option>').join('')+'</select></label>';
A.home=()=>open10('hub');
A.moreK=()=>{
 const items=[['ocean','Rüzgâr bahçesi','Kâğıt uçakları peşine tak.'],['classroom','Gözlem uçuşu','Biri uçsun, diğeri saysın.','classroom'],['story','Hikâye','Kıpır’ı arkadaşlarına ulaştır.','waves'],['motion','Hareket','İki elinle uç veya başınla yön ver.','hand9'],['mirror','Ayna','Diğer kuşu takip et.','duo'],['lab','Laboratuvar','Üç kısa deney yap.','lab'],['studio','Stüdyo','Parkurunu çiz ve paylaş.','tune'],['progress','Gelişimim','Bu cihazdaki turları incele.','gauge']];
 A.sheet('Keşfet','<div class="dept">'+items.map(([k,n,d,i])=>'<button id="d'+k+'" class="'+(i?'':'heroX')+'">'+(i?ic(i,24):'<canvas width="440" height="198" id="dArt"></canvas>')+'<b>'+n+'</b><span>'+d+'</span></button>').join('')+'</div>',goHome,'Rehabist Kıpır');
 const c=ctx('dArt');dolphin(c,217,103,343,.43,1,-.06);dolphin(c,354,154,130,.6,1,-.1);
 items.forEach(([k])=>$('d'+k).onclick=()=>open10(k))
};
A.qr=(url)=>'<canvas class="qrX" width="540" height="540" id="qrTen"></canvas><div class="readX"><input id="urlTen" aria-label="Paylaşım bağlantısı" readonly>'+A.btn('copyTen','Kopyala')+'</div>';
A.bindQR=url=>{
 try{paintQR('qrTen',url)}catch{$('qrTen').hidden=true}
 $('urlTen').value=url;$('copyTen').onclick=async()=>{try{await navigator.clipboard.writeText(url);if($('copyTen'))$('copyTen').textContent='Kopyalandı'}catch{$('urlTen').select();toast('Seçilen bağlantıyı kopyala.')}}
};
A.url=hash=>(location.protocol==='file:'?'https://rehabist-kipir.umut-yal-n-a-7518.chatgpt.site/':new URL('./',location.href).href)+hash;
A.input=(two=false,both=false)=>A.select('deviceX','Kontrol',two?['İki parmak veya WASD + oklar','Kamera · İki el']:['Dokunma, fare veya oklar','Kamera · El','Kamera · Baş',...(both?['Kamera · İki el']:[])]);
A.device=(two=false)=> (two?['pad','both']:['pad','hand','head','both'])[+$('deviceX').value]||'pad';
A.pilot=()=>A.select('deviceX','Kontrol',['Dokunma, fare veya oklar','Kamera · El','Kamera · Baş','Telefon · Eğim','Kamera · Hareket']);
A.pilotDevice=()=>['pad','hand','head','tilt','motion'][+$('deviceX').value]||'pad';
A.tilt11=async spec=>{
 const DO=window.DeviceOrientationEvent;
 A.sheet('Eğimle uçuş','<p>Telefonu rahat bir açıda tut. Ortala’ya dokun. Öne ve arkaya eğerek yüksekliği, sağa ve sola eğerek yönü değiştir.</p><div class="level11"><i id="ball11"></i></div>'+A.select('scale11','Hassasiyet',['Normal','Küçük hareketler','Geniş hareketler'])+'<p id="status11" role="status">Sensör bekleniyor…</p><div class="toolsX">'+A.btn('center11','Ortala')+A.btn('fly11','Başla',true)+A.btn('manual11','Dokunarak oyna')+'</div>',spec.back,'Telefon sensörü');
 const b=$('ball11'),begin=$('fly11'),center=$('center11'),status=$('status11'),select=$('scale11');
 let alive=true,stopped=false,raf=0,base=null,latest=null,last=-1e6,timer,rotation=null,span=23;
 begin.disabled=center.disabled=true;
 const angle=()=>((window.screen?.orientation?.angle??window.orientation??0)+360)%360;
 const delta=(a,b)=>(a-b+540)%360-180;
 const on=e=>{
  if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
  const t=performance.now(),rot=angle(),k=rot*PI/180;
  const d=clamp(t-last,1,120);
  latest=[e.gamma,e.beta];
  if(!base||rot!==rotation){base=latest;rotation=rot;S.points[0]={x:.5,y:.5}}
  last=t;
  const a=delta(latest[0],base[0]),q=delta(latest[1],base[1]);
  for(const [key,value] of [['x',a*cos(k)+q*sin(k)],['y',q*cos(k)-a*sin(k)]]){
   const v=clamp(.5+(abs(value)<.65?0:value)/(2*span));
   S.points[0][key]=mix(S.points[0][key],v,1-exp(-d*.036))
  }
 };
 const S={kind:'tilt',points:[{x:.5,y:.5}],spread:false,read(){},valid:t=>!stopped&&!!latest&&t-last<650,
  status(t){return S.valid(t)?'Eğim açık':'Sensör bekleniyor'},
  stop(){stopped=true;window.removeEventListener('deviceorientation',on)}
 };
 const lost=()=>{if(document.hidden&&alive)spec.back()};document.addEventListener('visibilitychange',lost);
 A.cleanup=()=>{alive=false;A.cleanup=null;clearTimeout(timer);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',lost);if(!S.attached)S.stop()};
 $('manual11').onclick=()=>A.run(spec,null);
 center.onclick=()=>{base=latest;S.points[0]={x:.5,y:.5}};
 select.onchange=()=>{span=[23,12,35][+select.value]};
 begin.onclick=()=>{if(S.valid(performance.now()))A.run(spec,S)};
 try{
  if(!DO||typeof DO.requestPermission==='function'&&await DO.requestPermission()!=='granted')throw Error();
  if(!alive)return;
  window.addEventListener('deviceorientation',on);
  let age=0;
  const tick=t=>{
   if(!alive)return;if(!age)age=t;
   const valid=S.valid(t);
   begin.disabled=center.disabled=!valid;
   b.style.left=100*S.points[0].x+'%';b.style.top=100*S.points[0].y+'%';
   labelIfChanged('status11',valid?'Eğim algılandı. Noktayı hareket ettirmeyi dene.':t-age>3500?'Sensör yanıt vermedi. Dokunarak oynayabilirsin.':'Sensör bekleniyor…');
   raf=requestAnimationFrame(tick)
  };raf=requestAnimationFrame(tick)
 }catch{if(alive)status.textContent='Eğime erişilemiyor. Dokunarak oynayabilirsin.'}
};

A.start=(spec,device=A.device(!!spec.dual))=>{
 if(device==='pad')return A.run(spec,null);if(device==='tilt')return A.tilt11(spec);
 const code=++launchSerial10;
 need10('motion10').then(()=>{if(code===launchSerial10)A.capture(spec,device)}).catch(()=>toast('Kamera bileşeni yüklenemedi. Kamerasız oynayabilirsin.'))
};
A.dot=(c,x,y,r,col='#fff')=>{c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=col;c.fill()};
A.swim=(g,x,y,size=1,face=-1,tilt=0,col='')=>{
 const z=min(g.w*.27,g.h*.18)*size,px=x*g.w,py=y*g.h;
 if(!reduce&&col){
  const v=g.p[face===1&&g.dual?1:0];
  if(v){const old=v.lastY??y;v.pitch=mix(v.pitch||0,clamp((y-old)/max(.001,g.dt)*.37,-.38,.38),1-exp(-g.dt*8));v.lastY=y;tilt+=-face*v.pitch}
 }
 swimmer7(g.c,px,py,z,g.t*1.5,face,tilt);
 if(col){A.dot(g.c,px,py,6,'#021d3a');A.dot(g.c,px,py,4.3,col)}
};
A.ring=(g,x,y,r,paint=goldRing)=>hoop(g.c,x*g.w,y*g.h,r,g.t,0,.05,.76,paint);
A.err=(g,a,b)=>Math.hypot((a.x-b.x)*g.w,(a.y-b.y)*g.h);
A.result=(r,html,back,title=r.name)=>{
 if(prefs10.save)logIt10(r);
 A.sheet(title,html,back,'Tur sonucu');if(prefs10.save&&last10===r)rating10(r)
};
// Environmental sound effects, synthesized on demand in the game's audio context.
let noise=null;
function waterFX(mode){
 if(!sound||!ac||ac.state!=='running')return;
 if(!noise){
  noise=ac.createBuffer(1,Math.floor(ac.sampleRate*1.6),ac.sampleRate);
  const d=noise.getChannelData(0);let v=0;
  for(let j=0;j<d.length;j++){v=v*.954+(Math.random()-.5)*.075;d[j]=v}
 }
 const t=ac.currentTime,n=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();
 n.buffer=noise;f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(445+mode*70,t+.57);f.frequency.linearRampToValueAtTime(112,t+1.55);
 v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.28,t+.47);v.gain.exponentialRampToValueAtTime(.001,t+1.57);
 n.connect(f);f.connect(v);v.connect(ac.destination);n.start(t);n.stop(t+1.59)
}
A.run=(spec,sensor)=>{
 if(sensor)sensor.attached=true;
 setState('dive');layer.hidden=true;box.innerHTML='';shell.inert=true;
 const root=document.createElement('section');root.id='diveX';if(spec.classFlight)root.className='kFly';root.innerHTML='<div class="abyss"></div><canvas id="playX" aria-label="Oyun alanı" tabindex="0"></canvas><div class="trackX"><i id="barX"></i></div><div class="rackX"><div id="statX" class="hudX"></div><div id="ttlX" class="hudX"></div><button id="soundX"></button><button id="pauseX" aria-label="Duraklat">'+ic('pause')+'</button></div><div id="sigX"></div><div class="lowX"><div class="hudX" id="hintX"></div>'+(spec.action?A.btn('actX',spec.action):'')+'</div><div id="holdX" hidden><div class="holdBox"><h2 id="whyX">Duraklatıldı</h2>'+A.btn('resumeX','Devam et')+A.btn('switchX','Kamerasız devam et')+A.btn('leaveX','Turdan çık')+'</div></div>';
 document.body.append(root);
 if(sensor?.feed){
  const v=sensor.feed;
  v.style.cssText='position:absolute;bottom:max(12px,env(safe-area-inset-bottom));right:12px;width:min(14vw,125px);max-height:12vh;border-radius:12px;pointer-events:none;transform:scaleX(-1);opacity:.82';
  v.setAttribute('aria-hidden','true');root.querySelector('.abyss').after(v);v.play().catch(()=>{})
 }
 const canvas=$('playX'),c=canvas.getContext('2d'),back=root.querySelector('.abyss'),input={},finger=new Map(),ctrl=new AbortController(),listen=(e,k,fn)=>e.addEventListener(k,fn,{signal:ctrl.signal});
 if(sensor?.kind==='tilt'){$('switchX').textContent='Dokunarak devam et'}
 const g={w:0,h:0,c,t:0,dt:0,p:[{x:.5,y:.5},{x:.75,y:.5}],aim:[{x:spec.dual?.25:.5,y:.5},{x:.75,y:.5}],sensor,back,heat:Array(36).fill(0),trace:[],score:0,n:0,device:sensor?.kind||'pad',held:false,alive:true,action:false,dual:!!spec.dual,
 hint:s=>labelIfChanged('hintX',s),stat:s=>labelIfChanged('statX',s),
 hit(ok){g.n++;if(ok){g.score++;buzz10();tone(658,.11)}else tone(155,.09)},
 record(name){return {name,h:g.score,n:g.n,ms:Math.round(g.t),device:g.device,heat:g.heat,trace:g.trace,level:spec.level||0,tag:spec.tag||''}}};
 g.p[0].x=g.aim[0].x;
 let raf,prev=0,next=0,slowX=0,framesX=0,measureAt=0,holdLoss=0,lastStore=-1;
 let prevDpr=dpr;
 const size=()=>{
  g.w=innerWidth;g.h=innerHeight;g.lite=light()||slowX>0;
  const limit=turbo8()||slowX>1?700000:g.lite?1150000:power==='detail'?8294400:2100000;
  dpr=min(window.devicePixelRatio||1,sqrt(limit/(g.w*g.h)),3840/max(g.w,g.h));g.u=min(g.w,g.h);fit(c,g.w,g.h,dpr);
 };
 function cleanup(){
  if(!g.alive)return;
  g.alive=false;A.cleanup=null;cancelAnimationFrame(raf);ctrl.abort();sensor?.stop();root.remove();clearFins7();releaseRings();dpr=prevDpr;screenKey='';A.game=null;resize()
 }
 A.cleanup=cleanup;A.game=g;size();
 function muteIcon(){const b=$('soundX');b.innerHTML=ic(sound?'on':'off');b.setAttribute('aria-label',sound?'Sesi kapat':'Sesi aç')}
 muteIcon();$('soundX').onclick=()=>{toggleSound();muteIcon()};
 function pauseX(msg='Duraklatıldı'){
  if(g.held||!g.alive)return;
  g.held=true;g.interrupted=true;cancelAnimationFrame(raf);finger.clear();for(const k in input)delete input[k];$('holdX').hidden=false;$('whyX').textContent=msg;
  $('switchX').hidden=!g.sensor;$('resumeX').focus()
 }
 function resume(){if(!g.alive||!g.held)return;g.held=false;$('holdX').hidden=true;prev=next=holdLoss=measureAt=framesX=0;raf=requestAnimationFrame(draw);canvas.focus()}
 $('pauseX').onclick=()=>pauseX();$('resumeX').onclick=resume;$('leaveX').onclick=()=>{cleanup();spec.back()};
 $('switchX').onclick=()=>{g.sensor?.stop();g.sensor=null;g.device='mixed';$('sigX').textContent='';resume()};
 if($('actX'))$('actX').onclick=()=>g.action=true;
 listen(window,'resize',size);listen(document,'visibilitychange',()=>{if(document.hidden){pauseX();if(g.sensor){g.sensor.stop();g.sensor=null;g.device='mixed';$('whyX').textContent='Takip durdu. Dokunarak devam edebilirsin.';$('switchX').hidden=true;$('sigX').textContent=''}}});
 listen(window,'pagehide',()=>{pauseX();g.sensor?.stop()});
 listen(window,'keydown',e=>{
  if(e.key==='Escape'){e.stopImmediatePropagation();if(g.held)resume();else pauseX();return}
  if(g.held||e.target.tagName==='BUTTON'&&e.key===' ')return;
  const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)){e.preventDefault();input[k]=true;if(k===' '&&!e.repeat)g.action=true}
 });
 listen(window,'keyup',e=>{delete input[e.key.toLowerCase()]});
 listen(window,'blur',()=>{for(const k in input)delete input[k]});
 const move=e=>{
  if(g.held||g.sensor)return;
  if(!finger.has(e.pointerId)&&e.pointerType!=='mouse')return;
  const x=clamp(e.clientX/g.w),i=spec.dual?(finger.get(e.pointerId)??(x<.5?0:1)):0;
  g.aim[i].x=x;g.aim[i].y=clamp(e.clientY/g.h);g.spread=finger.size>1&&abs(g.aim[0].x-g.aim[1].x)>.36
 };
 listen(canvas,'pointerdown',e=>{canvas.setPointerCapture?.(e.pointerId);finger.set(e.pointerId,spec.dual&&e.clientX>=g.w/2?1:0);move(e);if(finger.size>1)g.action=true});
 listen(canvas,'pointermove',move);
 for(const ev of ['pointercancel','pointerup','lostpointercapture'])listen(canvas,ev,e=>{finger.delete(e.pointerId);g.spread=false});
 function control(g,ts){
  if(g.sensor){
   const s=g.sensor;s.read(ts);
   const q=s.status(ts);labelIfChanged('sigX',q);
   if(!s.valid(ts)){if(!holdLoss){holdLoss=ts;g.action=false;measureAt=framesX=0;g.interrupted=true}if(ts-holdLoss>3000)pauseX(g.sensor.kind==='tilt'?'Eğim algılanamıyor.':'Takip kesildi. Yeniden kadraja gir.');return false}
   if(holdLoss)g.dt=0;holdLoss=0;g.spread=s.spread;g.aim=s.points
  }else{
   const drive=(p,u,d,l,r)=>{p.x=clamp(p.x+((input[r]?1:0)-(input[l]?1:0))*g.dt*.68);p.y=clamp(p.y+((input[d]?1:0)-(input[u]?1:0))*g.dt*.84)};
   drive(g.aim[0],'w','s','a','d');drive(g.aim[spec.dual?1:0],'arrowup','arrowdown','arrowleft','arrowright')
  }
  for(let i=0;i<(spec.dual?2:1);i++){
   const p=g.p[i],q=g.aim[i],k=1-exp(-g.dt*(g.sensor?36:24));p.x=mix(p.x,clamp(q.x,.055,.945),k);p.y=mix(p.y,clamp(q.y,.14,.86),k)
  }return true
 }
 function draw(ts){
  if(!g.alive||g.held)return;
  raf=requestAnimationFrame(draw);
  if(ts+1.1<next)return;
  const cap=1000/(slowX?min(60,fps10()):fps10());next=(ts-next>cap||!next?ts:next)+cap;
  const elapsedK=prev?clamp((ts-prev)/1000,0,spec.timed?.17:1.1):0;g.dt=min(.09,elapsedK);prev=ts;
  if(!control(g,ts)){g.action=false;return}
  g.t+=spec.timed||spec.classFlight?elapsedK:g.dt;
  if(sound&&g.ambient&&g.t>(g.flux||0)){g.flux=g.t+2+Math.random()*3;waterFX(g.ambient)}
  if(!measureAt)measureAt=ts;
  if(++framesX&&ts-measureAt>1750){lastFps=Math.round(1000*framesX/(ts-measureAt));if(power==='auto'&&!eco10()&&lastFps<37&&slowX<2){slowX++;size()}measureAt=ts;framesX=0}
  if((prefs10.save||spec.track)&&g.t-lastStore>=.095){
   lastStore=g.t;const p=g.p[0];g.heat[Math.floor(p.y*6)*6+Math.floor(p.x*6)]++;
   if(g.trace.length<720&&spec.track)g.trace.push([Math.round(p.x*255),Math.round(p.y*255)])
  }
  c.clearRect(0,0,g.w+1,g.h+1);c.save();spec.draw(g);c.restore();g.action=false;g.interrupted=false;
  if(!g.alive)return;
  if(spec.seconds){labelIfChanged('ttlX',Math.ceil(max(0,spec.seconds-g.t))+' sn');$('barX').style.transform='scaleX('+clamp(g.t/spec.seconds)+')'}
  if(g.done||spec.seconds&&g.t>=spec.seconds){cleanup();spec.end(g)}
 }
 if(!spec.seconds)$('barX').hidden=true;
 if(spec.scene)g.ambient=spec.scene;

 if(spec.quiet)back.style.background='linear-gradient(145deg,#222445,#242241 70%,#302448)';
 else if(spec.world!=null){
  const i=spec.world,f='bg'+i;
  const paint=()=>{if(g.alive)back.style.background='linear-gradient(#17153170,transparent 30%,#120c270f 63%,#140f3796),url('+(A[f]||small11[i])+') center center / cover'};
  paint();if(!A[f])need10(f).then(paint).catch(()=>{})
 }
 if(spec.filter)back.style.filter=spec.filter;
 canvas.focus();raf=requestAnimationFrame(draw)
};
})();
