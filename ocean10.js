(()=>{
const A=window.ak10;A.ocean10=true;
const names=['Rüzgâr bahçesi','Gece uçuşu','Dağ geçidi','Uçurtma vadisi','Kavuşma'];
const tales=[
 'Kıpır arkadaşlarını kaybetti. Altın kapılardan geçip bulutların üstüne çık.',
 'Karanlıkta üç ışık yanıyor. Sırayı hatırla ve aynı yolu izle.',
 'Dağ geçidinde rüzgâr yön değiştiriyor. Kıpır’ı kapıların ortasında tut.',
 'Vadide yıldızlar ve uçurtmalar var. Yalnızca kırmızı uçurtma gördüğünde Uyar’a veya boşluk tuşuna bas.',
 'Kuşlar göründü! Kapılardan geçerken pembe pervaneleri de say.'
];
const mood=['saturate(1.22)','brightness(.38) hue-rotate(28deg)','hue-rotate(-21deg)','brightness(.56) saturate(.84)','sepia(.31) saturate(1.3)'];
function whale(g,u){
 const {c,w,h,t}=g;ballonK(c,w*(1.25-u*1.5),h*(.82-.37*sin(PI*u)),min(w*.6,h*.72),t)
}
function fish(g,x,y,n,side=1){paperK(g.c,x,y,37*n,-side)}
function dust(g){
 if(reduce)return;
 for(let i=0;i<(g.lite?12:35);i++){
  const a=(g.t*.028+i*.38)%1;A.dot(g.c,(.5+.47*sin(i*84)+.026*cos(g.t+i))*g.w,g.h*(1-a),1+i%3*.58,'#defaff69')
 }
}
function reef(g,lit){
 const {c,w,h,t}=g;c.save();
 for(let i=0;i<9;i++){
  c.save();c.translate(w*(i+.5)/9,h*.996);const z=g.u*(.068+.076*abs(sin(i*13)));c.scale(z,z);c.rotate(reduce?0:.06*sin(.89*t+2*i));
  if(lit[i])glow(c,0,-.84,.98,i%2?'#42ffc567':'#ff77b47d');
  c.lineCap='round';const col=lit[i]?(i%2?'#66ffdd':'#ffa4c8'):'#0a3a56';
  path(c,'M0 0 L0 -1',null,col,.052);
  pinwheel(c,0,-1,.83,lit[i]?t:0,false,lit[i]?col:'#514f82');
  c.restore()
 }
 c.restore()
}
A.ocean=()=>{
 A.sheet('Rüzgâr bahçesi','<canvas id="whaleX" class="tart" width="744" height="248"></canvas><p>Yavaşça uç, kâğıt uçaklar sana yaklaşsın. Hızlanınca ışık izi bırak. Bir daire çizerek hortum oluştur.</p><p class="tenNote">Pervanelerin üzerinden geçerek onları aydınlat. Balonu çağırmak için iki elini aç veya ekrandaki düğmeyi kullan.</p>'+A.input(false,true)+'<div class="toolsX">'+A.btn('oceanStart','Uçuşa başla',true)+'</div>',A.home,'Süresiz keşif');
 const c=ctx('whaleX');glow(c,334,70,425,'#077691');whale({w:744,h:248,t:1,c},.53);
 for(let i=0;i<7;i++)fish({c,t:.5},494+i*22,91+sin(i)*30,1);
 $('oceanStart').onclick=()=>{
  const trail=[],lit=Array(9).fill(false),cycle=[],device=A.device(),shoal=Array.from({length:18},(_,i)=>({x:sin(i*7)*.48+.5,y:cos(i*12)*.4+.5}));
  let x=.5,y=.5,speed=0,side=-1,call=-100,vortex=-100,center,prev=-.1,lastFX=-2,opened=false;
  A.start({scene:2,action:'Balonu çağır',back:A.ocean,draw(g){
   const {w,h,t,c,dt}=g,p=g.p[0],dx=p.x-x,dy=p.y-y;
   speed=mix(speed,Math.hypot(dx,dy)/max(.001,dt),1-exp(-dt*6));if(abs(dx)>.0009)side=dx>0?-1:1;x=p.x;y=p.y;
   if((g.action||g.spread&&!opened)&&t-call>9){call=t;tone(105,.9)}
   opened=g.spread;
   if(y>.65){let i=Math.floor(x*9);if(!lit[i]){lit[i]=true;tone(465,.24)}}
   if(t-prev>.045){
    prev=t;cycle.push([x,y]);if(cycle.length>42)cycle.shift();
    if(speed>.32){trail.push({x,y,t});if(sound&&t-lastFX>.55){tone(305+speed*40,.17);lastFX=t}}
    if(cycle.length>14&&t-vortex>3){
     const cx=mean(cycle.map(p=>p[0])),cy=mean(cycle.map(p=>p[1]));let angle=0;
     for(let i=1;i<cycle.length;i++){
      const a=cycle[i],b=cycle[i-1],d=Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx);
      angle+=Math.atan2(sin(d),cos(d))
     }
     if(abs(angle)>5.2&&mean(cycle.map(p=>Math.hypot(p[0]-cx,p[1]-cy)))>.083){center={x:cx,y:cy};vortex=t;cycle.length=0;tone(192,.45)}
    }
   }
   dust(g);if(t-call<9)whale(g,(t-call)/9);
   if(t-vortex<3){
    c.save();c.translate(center.x*w,center.y*h);c.globalAlpha=sin((t-vortex)*PI/3);
    for(let i=0;i<72;i++){
     let a=i*.25+2.85*t,r=g.u*(.02+i/380);A.dot(c,cos(a)*r,sin(a)*r*.64,1+i*.05,'#84fff2cd')
    }c.restore()
   }
   reef(g,lit);
   while(trail.length&&t-trail[0].t>1.08)trail.shift();
   if(!reduce)for(let i=0;i<trail.length;i++){let q=trail[i],k=1-(t-q.t)/1.08;c.globalAlpha=k;A.dot(c,q.x*w,q.y*h,k*4,'#9afffb');if(!g.lite)glow(c,q.x*w,q.y*h,21,'#18f5ff58')}c.globalAlpha=1;
   for(let i=0;i<(g.lite?8:18);i++){
    let f=shoal[i],near=speed<.29,a=t*(.29+i*.011)+i*4.21;
    const tx=near?x+(.14+.04*cos(i))*cos(a):.5+.47*sin(a),ty=near?y+.14*sin(a):.5+.37*cos(a);
    f.x=mix(f.x,tx,1-exp(-dt*1.9));f.y=mix(f.y,ty,1-exp(-dt*1.6));fish(g,f.x*w,f.y*h,clamp(g.u/610,.64,1.58)*(.78+i%5*.12),tx>f.x?1:-1)
   }
   A.swim(g,x,y,1.05,side,clamp(dy*30,-.28,.28)*-side);
   g.stat('Rüzgâr bahçesi');g.hint(t-call<9?'Balon geçiyor':t-vortex<3?'Hortum':lit.every(Boolean)?'Bütün pervaneler yandı':t<7?'Bir daire çiz':t<15?'Pervanelerin üzerinden geç':'')
  }},device)
 }
};
A.story=(select=null)=>{
 const cleared=read10('tales',[]),i=select===null?min(4,[0,1,2,3,4,5].find(n=>!cleared.includes(n))):select;
 A.sheet('Kıpır’ın yolculuğu','<p>Kıpır, bulutların arasında arkadaşlarını arıyor.</p><div class="routes">'+names.map((n,j)=>A.row('chX'+j,(cleared.includes(j)?'✓ ':'')+(j+1)+'. '+n,j===i?tales[i]:['Hedefe ulaş','Sırayı hatırla','Rüzgâra karşı uç','Gölgeleri ayırt et','İki görevi birleştir'][j])).join('')+'</div>'+A.input()+'<div class="toolsX">'+A.btn('chapterX','Bölümü başlat',true)+'</div><p class="small">Her bölüm 18 saniye sürer. İstediğin bölümden başlayabilirsin.</p>',A.home,'Hikâye');
 names.forEach((_,j)=>{$('chX'+j).setAttribute('aria-pressed',String(i===j));$('chX'+j).onclick=()=>{const v=$('deviceX').value;A.story(j);$('deviceX').value=v}});
 $('chapterX').onclick=()=>chapter(i,A.device())
};
function chapter(i,device){
 const back=()=>A.story(i),seq=Array.from({length:3},(_,j)=>j===1?1:Math.random()>.5?0:2);
 if(seq[2]===seq[0])seq[2]=2-seq[0];
 const kinds=[true,false,true,false,true,false].sort(()=>Math.random()-.5),items=Array.from({length:10},(_,j)=>j===2||j!==4&&Math.random()<.48);
 let chosen=false,last=-1,early=0;
 A.start({scene:i+1,seconds:18,back,filter:mood[i],action:i===3?'Uyar':null,draw(g){
  const {w,h,t,c}=g,p=g.p[0],py=clamp(p.y+([2,4].includes(i)?.135*sin(t*1.59):0),.12,.88);
  dust(g);if(!i)reef(g,[1,0,1,0,0,0,1,0,1]);if(i===2||i===4)for(let k=0;k<8;k++)fish(g,((1+k*.16-t*.15)%1+1)%1*w,h*(.73+.09*cos(t+k)),g.u/740,-1);
  g.stat(names[i]+' · '+g.score);
  if(i===1){
   const show=t<4.5,j=show?Math.floor(t/1.5):min(2,Math.floor((t-4.5)/4.5)),goal=.5+.235*(seq[j]-1);
   for(const v of [.265,.5,.735]){
    const on=show&&v===goal;if(on)glow(c,w*.56,h*v,g.u*.22,'#61fff2dd');
    A.ring(g,.56,v,g.u*.088,on?hitRing:middleRing)
   }
   if(show&&last!==j){last=j;tone([360,510,685][seq[j]],.32)}
   if(!show&&g.n===j&&t>4.5+(j+1)*4.5-.45)g.hit(abs(py-goal)<.12);
   A.swim(g,show?.22:.56,py,.92,-1,0,'#fbfafd');g.hint((show?'Işıkları izle':'Sıradaki konuma git')+' · '+(j+1)+' / 3');return
  }
  if(i===3){
   const j=min(5,Math.floor(t/3)),u=t-j*3;
   if(j!==last){last=j;chosen=false}
   if(u>.25&&u<2.73){
    if(kinds[j])shark(c,u,.24,2.74,1.34);
    else creature(c,w*(1.12-(u-.25)*.5),h*.52,g.u*.22,t,0);
    if(g.action&&!chosen&&g.n===j){chosen=true;g.hit(kinds[j])}
   }else if(g.action&&u<=.25)early++;
   if(u>2.74&&g.n===j)g.hit(!kinds[j]);
   A.swim(g,.22,py,.9);g.hint(chosen?'Yanıt alındı':'Kırmızı uçurtma görünce uyar');return
  }
  if(i===4){
   const j=Math.floor(t/1.8);if(j<10&&t%1.8<1.38)creature(c,w*.53,h*.24,g.u*.126,t,items[j]?1:2);
   if(t>14){for(let k=0;k<3;k++)A.swim(g,1.2-(t-14)*.14+k*.1,.4+.13*k,.65+k*.13,1)}
  }
  const ys=[.46,.26,.53,.72,.36,.61,.3,.5];
  ys.forEach((v,j)=>{
   const diff=2+j*2.17-t;if(diff>3||diff<-.57)return;
   if(diff<=0&&g.n===j)g.hit(abs(v-py)<min(.115,w*.155/h));
   A.ring(g,.235+diff*.291,v,min(h*.115,w*.155),j<g.n?middleRing:goldRing)
  });
  A.swim(g,.235,py,.96,-1,0,'#fff');
  g.hint(i===4?'Kapılara gir ve pembeleri say':i===2?'Rüzgârı dengele':'Noktayı kapıdan geçir')
 },end(g){
  const r=g.record('Hikâye · '+names[i]);
  function report(){
   const done=read10('tales',[]);if(!done.includes(i))write10('tales',[...done,i]);
   const line=['Kıpır ilk geçidi buldu.','Karanlıkta bir çağrı duyuldu.','Arkadaşları vadiye yaklaşıyor.','Kıpır dağları aştı.','Kıpır arkadaşlarına kavuştu.'][i];
   A.result(r,'<p>'+line+'</p><p>'+r.h+' / '+r.n+' doğru'+(i===4?' · '+items.filter(Boolean).length+' pembe · Sayım hatası '+r.err:i===3?' · '+early+' erken yanıt':'')+'</p><div class="toolsX">'+A.btn('nextCh',i===4?'Bölümler':'Sonraki bölüm',true)+A.btn('retryCh','Yeniden oyna')+'</div>',back,names[i]);
   $('nextCh').onclick=()=>A.story(i===4?0:i+1);$('retryCh').onclick=()=>chapter(i,device)
  }
  if(i!==4)return report();
  A.sheet('Kaç pembe gördün?',A.select('totalX','Sayın',Array.from({length:11},(_,k)=>k))+A.btn('answerStory','Sürüyü bul',true),back,'Kavuşma');
  $('answerStory').onclick=()=>{r.err=abs(+$('totalX').value-items.filter(Boolean).length);report()}
 }},device)
}
})();
