(()=>{
'use strict';
const A=window.ak10,{page,picture,numbers,start,mark,btn,bind,row,names,prizes,has,award}=A.k;
const title=['Yön değiştir','Tepki ver','Sırayı hatırla','Hedefte kal','Eşlik et','Örüntüyü çöz'];
const tips=['Yukarı veya aşağı süzül. Kıpır’ın beyaz noktası kapının içinden geçsin.','Kırmızı uçurtmada yukarı uç veya Yakala’ya bas. Yıldızda bekle. Her denemeden sonra ortaya dön.','Önce üç ışığın yerini izle. Sonra üst, orta veya alt sıraya giderek aynı diziyi tekrarla.','Beyaz noktayı çiçeğin ortasında kısa süre tut. Çember tamamlanınca diğer çiçeğe geç.','Öndeki kuşun yüksekliğini izle. Kapı işaretinde onunla aynı yükseklikte ol.','Dizide sırada hangi sayı var? Doğru cevabın olduğu yüksekliğe uç.'];
A.world11=true;
A.worlds=()=>{
 page('Altı dünya','<div class="grid11">'+names.map((n,i)=>picture(i,n,(has(i)?'✓ ':'')+title[i],'world'+i)).join('')+'</div>'+row(btn('islandK','Uçan ada · '+names.filter((_,i)=>has(i)).length+' / 6'),btn('moreW','Keşfet')),goHome,'Rehabist Kıpır');
 names.forEach((_,i)=>bind('world'+i,()=>setup(i)));bind('islandK',()=>A.garden());bind('moreW',A.hub)
};
function setup(i,level=0,device=0){
 page(names[i],picture(i,title[i],tips[i])+'<div class="cols11">'+A.select('levelW','Tempo',['Sakin','Normal','Hızlı'],level)+A.pilot()+'</div><p class="small">Bir doğru yanıtla adan için kazanacağın parça <b>'+prizes[i].toLocaleLowerCase('tr')+'</b>.</p>'+row(btn('startW','Başla',true),btn('backW','Dünyalar')),A.worlds,'Durak '+(i+1)+' / 6');
 $('deviceX').value=device;bind('backW',A.worlds);bind('startW',()=>run(i,+$('levelW').value,A.pilotDevice()))
}
A.fast11=useHand=>run(0,0,useHand?'hand':'pad');
function run(i,level,device){
 const step=[4,3.2,2.6][level],total=i===2?3:6,demo=i===2?4.5:0,seconds=step*total+demo;
 const back=()=>setup(i,level,['pad','hand','head','tilt','motion'].indexOf(device)),pos=[.295,.5,.705];
 const seq=[0,2,1,0,2,1],rand=n=>Math.floor(Math.random()*n);
 if(i===2){seq[0]=rand(3);seq[1]=(seq[0]+1+rand(2))%3;seq[2]=(seq[1]+1+rand(2))%3}
 const should=[1,0,1,1,0,0],early=should.map(()=>.48+Math.random()*.72);
 for(let j=5;j;j--){const m=rand(j+1);[should[j],should[m]]=[should[m],should[j]]}
 const items=seq.map((_,j)=>{const s=rand(5)+1,d=1+rand(level+2),hit=rand(2);return {q:[s,s+d,s+d*2,'?'].join('   '),options:hit?[s+d*3+1,s+d*3]:[s+d*3,s+d*3+2],hit}});
 let ready=true,active=false,j=-1,done=false,hold=0,pressed=false,response='',caught=0,release=0,cue='';
 const f=t=>.5+.185*sin(t*(.84+.14*level))+.035*sin(2.1*t);
 function finish(g,ok){if(done)return;done=true;g.hit(ok);response=ok?'Tamam':'Bir daha deneyebilirsin'}
 start(i,{seconds,back,action:i===1?'Yakala':null,draw(g){
  const {t,c,w,h,u}=g,p=g.p[0],fs=clamp(u*.044,17,32),tt=t-demo,ix=min(total-1,Math.floor(tt/step)),phase=tt-ix*step;
  if(abs(p.y-.5)>.068||i===3&&abs(p.x-.5)>.068||g.action)active=true;
  if(g.interrupted)hold=0;
  if(tt<0){
   const id=Math.floor(t/1.5);for(let a=0;a<3;a++)A.ring(g,.5,pos[a],u*.083,a===seq[id]?goldRing:middleRing);
   mark(c,w*.5,h*pos[seq[id]],String(id+1),fs,true);g.hint('Işıkların sırasını izle');g.stat('İzle');return
  }
  if(j!==ix){
   if(j>=0&&!done)finish(g,i===1&&!should[j]&&!pressed);
   j=ix;hold=0;pressed=false;done=false;response=''
  }
  const r=clamp(u*(.108-.013*level),25,h*.133),y=pos[seq[j]],py=clamp(p.y,.16,.84),at=phase>=step-.36;
  let px=.235;
  if(i===0){
   for(let a=j;a<=min(5,j+1);a++)A.ring(g,px+.76*((a-j+1)*step-phase-.36)/step,pos[seq[a]],r,done&&a===j?middleRing:goldRing);
   if(at)finish(g,active&&abs(py-y)*h<=r);cue='Kapıdan geç'
  }else if(i===1){
   const v=phase-early[j],visible=v>=0&&phase<step-.28;
   if(visible&&!done){
    const x=w*(.67-.18*v/step);
    if(should[j])kiteK(c,x,.48*h,u*.39,t);else creature(c,x,.48*h,u*.215,t,0)
   }
   if(py>.465)ready=true;
   const lifted=ready&&py<.33;
   if(lifted)ready=false;
   if((g.action||lifted)&&!done){pressed=true;if(visible&&should[j])caught++;else release++;finish(g,!!(visible&&should[j]))}
   if(phase>=step-.28)finish(g,!should[j]&&!pressed);cue=ready?'Uçurtmada yukarı uç':'Ortaya dön'
  }else if(i===2){
   px=.49;for(const v of pos)A.ring(g,.49,v,u*.085,abs(py-v)<.095?goldRing:middleRing);
   if(at)finish(g,active&&abs(py-y)<.098);cue='Sıradaki ışığın yerine git'
  }else if(i===3){
   const x=[.32,.67,.59,.35,.71,.39][j],inside=Math.hypot((p.x-x)*w,(py-y)*h)<r;
   const limit=.38+.14*level;
   if(!done)hold=inside?hold+min(g.dt,.09):0;
   if(hold>=limit)finish(g,true);if(phase>step-.15)finish(g,false);
   for(let v=0;v<6;v++){const a=v*T/6;oval(c,x*w+cos(a)*r*.78,y*h+sin(a)*r*.78,r*.37,r*.37,'#ff83b5c2','#ffd6df',2)}
   oval(c,x*w,y*h,r*.57,r*.57,'#ffd572');c.beginPath();c.arc(w*x,h*y,r,-PI/2,T*clamp(hold/limit)-PI/2);c.strokeStyle='#fff';c.lineWidth=6;c.stroke();
   px=p.x;cue='Çiçeğin ortasında bekle'
  }else if(i===4){
   const v=f(t);const band=.115-.017*level;
   c.fillStyle='#ffdead30';c.fillRect(0,(v-band)*h,w,h*band*2);
   A.swim(g,.73,v,1.38,-1,-.16);A.ring(g,.45,v,band*h,abs(v-py)<=band?hitRing:middleRing);
   if(at)finish(g,active&&abs(v-py)<=band);cue='Öndeki kuşla aynı hizada kal'
  }else{
   const item=items[j],pick=py<.455?0:py>.565?1:-1;mark(c,w*.5,h*.208,item.q,fs);
   for(let m=0;m<2;m++)mark(c,w*.66,h*(m?.707:.405),String(item.options[m]),fs*1.23,done?item.hit===m:pick===m);
   if(at)finish(g,pick===item.hit);cue='Sonraki sayıyı seç'
  }
  A.swim(g,px,py,1.08,-1,0,'#fff');g.stat((j+1)+' / '+total);g.hint(response||cue)
 },end(g){
  if(!done)finish(g,i===1&&!should[j]&&!pressed);
  const earned=active&&(i===1?caught>0:g.score>0),first=earned&&award(i);
  const text=earned?(first?'Adana yeni bir parça geldi.':'Bu dünyayı yeniden tamamladın.'):i===1?'Adana parça eklemek için bir uçurtma yakala.':'Bir isabetle adana parça ekleyebilirsin.';
  const r=g.record(names[i]);if(prefs10.save)logIt10(r);
  page(names[i],picture(i,g.score+' / '+total+' doğru',text)+(i===1?'<p>'+caught+' uçurtma yakaladın. Hedef dışında '+release+' kez bastın.</p>':'')+row(btn('gardenW','Uçan ada',true),btn('nextW','Dünyalar'),btn('againW','Tekrar oyna')),A.worlds,'Uçuş tamamlandı');
  bind('gardenW',()=>A.garden(i));bind('nextW',A.worlds);bind('againW',back)
 }},device)
}
})();
