(()=>{
'use strict';
const A=window.ak10;A.sinif=true;
const tasks=[
 ['Sessiz sayım','Pembe pervaneleri içinizden sayın. Tur bitince kaç tane gördüğünüzü söyleyin.','Kaç pembe pervane gördünüz?'],
 ['Tek alkış','Her pembe pervanede bir kez alkışlayın. Mavi çizgili görünce elleriniz dursun.','Kaç kez alkışlamak gerekiyordu?'],
 ['Kural değişiyor','Önce pembe pervaneleri sayın. 15. saniyeden sonra mavi çizgilileri sayın. İki sayıyı ayrı tutun.','Önce kaç pembe, sonra kaç mavi çizgili gördünüz?']
];
const sky='Rehabist Kıpır · Tek ekran';
A.classroom=(arg)=>{
 let picked=arg?.kind||0;
 A.sheet('Gözlem uçuşu','<p>Öğrenci Kıpır’ı kapılardan geçirsin. Öğretmen veya ikinci öğrenci pervaneleri izlesin. Tur sonunda rolleri değiştirin.</p>'+
 '<div class="choices" role="group" aria-label="Gözlem görevi">'+['Say','Alkışla','Değiştir'].map((s,i)=>'<button id="taskK'+i+'">'+s+'</button>').join('')+'</div>'+
 '<div class="kBrief"><canvas width="240" height="120" id="modelsK" aria-label="Pembe pervane ve mavi çizgili pervane"></canvas><p id="ruleK" aria-live="polite"></p></div>'+
 '<div class="toolsX">'+A.btn('flyK','Kamerasız başla',true)+A.btn('handK','El takibi')+'</div>'+
 '<p class="small">30 saniye · Fare, dokunma veya ok tuşlarıyla oynanır. Bu turda mikrofon kullanılmaz, sonuçlar kaydedilmez.</p>'+
 '<div class="toolsX">'+A.btn('sendK','Etkinlik bağlantısı')+A.btn('labK','Sunum araçları')+'</div>',goHome,sky);
 const sample=ctx('modelsK');pinwheel(sample,55,60,104,.26);pinwheel(sample,185,60,104,.26,true);
 function pick(i){
  picked=i;tasks.forEach((_,j)=>$('taskK'+j).setAttribute('aria-pressed',String(i===j)));
  $('ruleK').textContent=tasks[i][1]
 }
 tasks.forEach((_,i)=>$('taskK'+i).onclick=()=>pick(i));pick(picked);
 $('flyK').onclick=()=>flight(picked,'pad');$('handK').onclick=()=>flight(picked,'hand');
 $('labK').onclick=stage8;
 $('sendK').onclick=()=>{
  const url=A.url('?sinif=1&oyun='+picked);
  A.sheet('Etkinlik bağlantısı','<p>'+tasks[picked][0]+' doğrudan açılır. Bir başka öğretmenle paylaşabilir veya aynı oyunu başka bir cihazda açabilirsin.</p>'+A.qr(url)+'<div class="toolsX">'+A.btn('returnK','Sınıfa dön',true)+'</div>',()=>A.classroom({kind:picked}),sky);
  A.bindQR(url);$('returnK').onclick=()=>A.classroom({kind:picked})
 }
};
function flight(kind,device){
 const back=()=>A.classroom({kind});
 const colors=()=>{
  const count=2+Math.floor(Math.random()*3),arr=Array.from({length:6},(_,i)=>i<count);
  for(let j=5;j>0;j--){const r=Math.floor(Math.random()*(j+1));[arr[j],arr[r]]=[arr[r],arr[j]]}return arr
 };
 const plan=[...colors(),...colors()],ys=[.53,.38,.56,.70,.48,.32,.51,.68,.57,.40];
 const first=plan.slice(0,6).filter(Boolean).length,second=plan.slice(6).filter(Boolean).length;
 const text=kind===2?first+' pembe, '+(6-second)+' mavi çizgili':(first+second)+(kind===1?' alkış':' pembe pervane');
 let feedback='',until=0;
 A.start({classFlight:true,seconds:30,back,draw(g){
  const {w,h,c,t}=g,py=clamp(g.p[0].y,.17,.82),p=.235,r=min(h*.136,w*.174);
  for(let i=0;i<10;i++){
   const dt=3.8+i*2.7-t;if(dt>3.8||dt< -1.5)continue;
   const x=p+dt*.236,dy=ys[i];
   if(dt<=0&&g.n===i){
    const ok=abs(py-dy)*h<=r;
    g.hit(ok);feedback=ok?'Geçti':py<dy?'Biraz aşağı':'Biraz yukarı';until=t+.85
   }
   A.ring(g,x,dy,r,i>=g.n?goldRing:i===g.n-1&&feedback==='Geçti'?hitRing:middleRing)
  }
  A.swim(g,p,py,1.15,-1,0,'#fff');
  const part=t>=15?1:0,s=t-15*part-1.85,j=Math.floor(s/2.11);
  if(j>=0&&j<6&&s%2.11<1.65){
   const x=.56*w,y=h*.204,z=min(.146*h,.25*w);
   oval(c,x,y,z*.60,z*.60,'#211a44db','#fdf6fb8c',1.6);
   pinwheel(c,x,y,z,t,!plan[j+6*part])
  }
  g.stat((w>530?'Rehabist Kıpır   ·   ':'')+g.score+' / '+g.n+' kapı');
  const goal=kind===1?'Pembe görünce bir kez alkışla':kind===2&&part?'Şimdi mavi çizgilileri say':'Pembeleri say';
  g.hint(t<1.6?'Pilot hazır mı?':goal+(t<until?'  ·  '+feedback:''))
 },end(g){
  A.sheet(tasks[kind][2],'<p>Önce tahminlerinizi söyleyin.</p><div class="kReveal" id="answerK" hidden><strong>'+text+'</strong><p>Pilot '+g.n+' kapının '+g.score+' tanesinden geçti.</p></div>'+
   '<div class="toolsX">'+A.btn('revealK','Cevabı göster',true)+'</div><div class="toolsX">'+A.btn('retryK','Pilotu değiştir')+A.btn('backK','Görev seç')+'</div>',goHome,sky);
  $('revealK').onclick=()=>{$('answerK').hidden=false;$('revealK').hidden=true;$('answerK').setAttribute('tabindex',-1);$('answerK').focus()};
  $('retryK').onclick=()=>flight(kind,g.device==='hand'?'hand':'pad');$('backK').onclick=back
 }},device)
}
})();
