(()=>{
const A=window.ak10;A.studio10=true;
const lengths=[15,30,45,60],tasks=['Halkalara ulaş','Pembe denizanalarını say','Mavi çizgilileri say'],alphabet='0123456789abcdefghijklmnopqrstu';
const preset='1004e93j6qflp8o',valid=s=>/^[0-3][0-2][0-2](?:[0-9a-u]{2}){1,12}$/.test(s);
const parse=s=>{let a=[];for(let i=3;i<s.length;i+=2)a.push({x:alphabet.indexOf(s[i]),y:alphabet.indexOf(s[i+1])});return a};
const encode=(t,k,d,points)=>''+t+k+d+points.map(p=>alphabet[p.x]+alphabet[p.y]).join('');
A.route=s=>valid(s)?A.studio(s,true):A.sheet('Parkur açılamadı','<p>Bağlantı eksik. Parkuru gönderen kişiden kodu tekrar iste.</p>');
A.studio=(data,shared=false)=>{
 let s=data||read10('studio',preset);if(!valid(s))s=preset;
 const pts=parse(s);
 A.sheet(shared?'Paylaşılan parkur':'Stüdyo','<p>'+ (shared?'Numaralı hedefleri sırayla takip et.':'Halka eklemek için denize dokun. Taşımak için sürükle. En fazla 12 halka ekleyebilirsin.')+'</p><canvas id="editX" width="860" height="419" class="tart" aria-label="Parkur düzenleyici"></canvas><div id="toolsStudio" class="toolsX">'+A.btn('undoX','Sonuncuyu sil')+A.btn('allX','Temizle')+A.btn('saveX','Kaydet')+'</div><div class="dept">'+A.select('lengthX','Süre',lengths.map(s=>s+' sn'),+s[0])+A.select('noiseX','Çeldirici',['Yok','Az','Çok'],+s[2])+'</div>'+A.select('taskX','Görev',tasks,+s[1])+A.input()+'<p id="statusX" class="small"></p><div class="toolsX">'+A.btn('startStudio','Oyna',true)+A.btn('shareX','QR ile paylaş')+'</div>',A.home,'Akıntı',true);
 const cv=$('editX'),c=ctx('editX');
 if(shared){$('toolsStudio').hidden=true;for(const k of ['lengthX','noiseX','taskX'])$(k).disabled=true}
 const pos=p=>[43+p.x*25.8,36+p.y*11.55],redraw=()=>{
  c.fillStyle='#00213c';c.fillRect(0,0,860,419);glow(c,610,39,560,'#006b8499');
  for(let j=0;j<=30;j+=3)for(let i=0;i<=30;i+=3)A.dot(c,...pos({x:j,y:i}),2,'#ebfffd56');
  c.beginPath();pts.forEach(p=>c.lineTo(...pos(p)));c.lineWidth=3;c.strokeStyle='#cbf6ff89';c.setLineDash([7,7]);c.stroke();c.setLineDash([]);
  pts.forEach((p,i)=>{const [x,y]=pos(p);A.dot(c,x,y,27,'#ffd675');A.dot(c,x,y,22,'#061d39');c.font='bold 25px system-ui';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,x,y)});
  s=encode($('lengthX').value,$('taskX').value,$('noiseX').value,pts);
  $('statusX').textContent=pts.length?pts.length+' halka · Hedef başına '+(lengths[+s[0]]/pts.length).toFixed(1).replace('.',',')+' sn':'Oynamak için en az bir halka ekle.';
  for(const k of ['shareX','startStudio','saveX','undoX'])$(k).disabled=!pts.length
 };
 let selected=-1;
 const move=e=>{if(selected<0)return;const b=cv.getBoundingClientRect();pts[selected]={x:clamp(Math.round(((e.clientX-b.left)*860/b.width-43)/25.8),0,30),y:clamp(Math.round(((e.clientY-b.top)*419/b.height-36)/11.55),0,30)};redraw()};
 if(!shared){
  cv.onpointerdown=e=>{
   const b=cv.getBoundingClientRect();cv.setPointerCapture(e.pointerId);
   selected=pts.findIndex(p=>{const [x,y]=pos(p);return Math.hypot(x-(e.clientX-b.left)*860/b.width,y-(e.clientY-b.top)*419/b.height)<35});
   if(selected===-1&&pts.length<12)selected=pts.length;move(e)
  };
  cv.onpointermove=move;cv.onpointerup=cv.onpointercancel=()=>selected=-1
 }
 $('undoX').onclick=()=>{pts.pop();redraw()};$('allX').onclick=()=>{pts.length=0;redraw()};
 $('saveX').onclick=()=>toast(write10('studio',s)?'Parkur bu cihazda saklandı.':'Parkur kaydedilemedi.');
 for(const k of ['lengthX','taskX','noiseX'])$(k).onchange=redraw;redraw();
 const back=()=>A.studio(s,shared);
 $('shareX').onclick=()=>{const url=A.url('#park='+s);A.sheet('Parkuru paylaş',A.qr(url)+A.btn('backStudio','Parkura dön'),back,'Stüdyo');A.bindQR(url);$('backStudio').onclick=back};
 $('startStudio').onclick=()=>A.race(s,A.device(),back)
};
A.race=(s,device,back,old)=>{
 if(!valid(s))return A.route('');
 const pts=parse(s),seconds=lengths[+s[0]],k=+s[1],noise=+s[2],n=pts.length;
 const count=k?Math.floor(seconds/2.4):0,items=Array.from({length:count},(_,j)=>((j*11+s.charCodeAt(3))%7<3?1:2));
 const goal=items.filter(a=>a===k).length;
 const start=()=>A.start({seconds,track:true,tag:s,back,draw(g){
  const t=g.t,idx=min(n-1,Math.floor(t*n/seconds)),p=g.p[0],c=g.c;
  if(g.n<idx)g.hit(false);
  const q=pts[idx],x=.13+.74*q.x/30,y=.229+.533*q.y/30,r=max(24,g.u*.088);
  const inside=Math.hypot((p.x-x)*g.w/.76,(p.y-y)*g.h)<r;
  if(g.n===idx&&inside)g.hit(true);
  for(let j=0;j<noise*3;j++)creature(c,((j*.32+t*.13)%1)*g.w,(.55+.25*sin(t+j*2))*g.h,g.u*.055,t,0);
  if(old?.trace.length){const a=old.trace[min(old.trace.length-1,Math.floor(t*old.trace.length/seconds))];c.globalAlpha=.42;A.swim(g,a[0]/255,a[1]/255,.8);c.globalAlpha=1}
  A.ring(g,x,y,r,g.n>idx?hitRing:goldRing);
  c.font='bold 19px system-ui';c.fillStyle='white';c.textAlign='center';c.fillText(idx+1,g.w*x,g.h*y-r-7);
  A.swim(g,p.x,p.y,.85,-1,0,'#72fff8');g.stat(g.score+' / '+n);g.hint(tasks[k]);
  if(k){const j=Math.floor(t/2.4);if(j<count&&t%2.4<1.65)creature(c,g.w*.77,g.h*.48,g.u*.13,t,items[j])}
 },end(g){
  if(g.n<n)g.hit(false);
  const r=g.record('Stüdyo');
  const show=()=>{A.result(r,'<p>'+r.h+' / '+n+' halka'+(k?' · Sayım hatası '+r.err+' · Gerçek '+goal:'')+'</p>'+(old?'<p>Önceki turda '+old.h+' halka.</p>':'')+'<div class="toolsX">'+A.btn('goAgain','Yeniden yüz',true)+A.btn('parkBack','Parkura dön')+'</div>',back);$('goAgain').onclick=start;$('parkBack').onclick=back};
  if(!k)return show();
  A.sheet(k===1?'Kaç pembe gördün?':'Kaç çizgili gördün?',A.select('answerX','Sayın',Array.from({length:count+1},(_,i)=>i))+A.btn('finishX','Sonucu gör',true),back,'Stüdyo');$('finishX').onclick=()=>{r.err=abs(+$('answerX').value-goal);show()}
 }},device);start()
};
})();
