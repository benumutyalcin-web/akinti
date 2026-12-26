(()=>{
 const A=window.ak10;A.mirror10=true;
 const modes=['Eş zamanlı','Gecikmeli','Ters yön','Hareket belleği','İki taraflı'];
 const desc=['Yandaki yunusun yüksekliğini takip et.','Diğer yunusu 1,5 saniye geriden takip et.','Yunus yükselince alçal, alçalınca yüksel.','Üç konumu izle. Sonra aynı sırayla üst, orta veya alt seviyeye git.','Sol ve sağ yunusları kendi halkalarında tut. İki elini veya WASD ve okları kullan.'];
 A.mirror=(i=0)=>{
  const back=()=>A.mirror(i);
  A.sheet('Ayna','<canvas class="tart" width="720" height="185" id="twins"></canvas>'+A.select('mirrorMode','Taklit biçimi',modes,i)+'<p id="modeDesc"></p><div id="inpX"></div><div class="toolsX">'+A.btn('goX','Başla',true)+'</div>');
  const c=ctx('twins');glow(c,380,70,360,'#00baa188');hoop(c,360,92,60,0);dolphin(c,180,94,260,1,-1);dolphin(c,543,94,260,1,1);
  function change(){i=+$('mirrorMode').value;$('modeDesc').textContent=desc[i];$('inpX').innerHTML=A.input(i===4)}
  $('mirrorMode').onchange=change;change();
  $('goX').onclick=()=>{
   const device=A.device(i===4),seq=Array.from({length:9},()=>Math.floor(Math.random()*3)),start=()=>{
    const wave=t=>.5+.21*sin(t*1.35)+.057*sin(t*2.4),dual=i===4;
    let dev=0,n=0,prior=-1;
    A.start({back,dual,seconds:i===3?27:21,draw(g){
     let t=g.t,c=g.c,y=wave(t),goal=i===1?wave(max(0,t-1.5)):i===2?1-y:y;
     const rad=min(g.h*.1,g.w*.147);
     const point=(px,py,k=0)=>A.swim(g,px,py,.91,k?1:-1,0,k?'#ffbe71':'#92ffe8');
     if(i===3){
      let block=min(2,Math.floor(t/9)),u=t-block*9,show=u<4.5,j=min(2,Math.floor((u%4.5)/1.5)),id=3*block+j;
      goal=.5+(seq[id]-1)*.235;
      for(const v of [.265,.5,.735])A.ring(g,show?.31:.68,v,rad,show&&v===goal?hitRing:middleRing);
      if(show)point(.31,goal);else point(.68,g.p[0].y,1);
      if(!show&&u%1.5>1.28&&prior!==id){g.hit(abs(g.p[0].y-goal)<.115);prior=id}
      g.hint((show?'İzle':'Tekrarla')+' · '+(j+1)+' / 3')
     }else{
      if(dual){
       const z=wave(1.2+t*.85);A.ring(g,.72,z,rad);A.ring(g,.28,y,rad);
       point(.28,g.p[0].y);point(.72,g.p[1].y,1);
       if(Math.floor(t)>=1){dev+=max(abs(g.p[0].y-y),abs(g.p[1].y-z));n++}
      }else{
       point(.26,y);point(.74,g.p[0].y,1);
       c.fillStyle='#ffffff40';c.fillRect(g.w/2,g.h*.17,1,g.h*.65);
       if(Math.floor(t)>=(i===1?2:1)){dev+=abs(g.p[0].y-goal);n++}
      }
      const k=Math.floor(t);if(k>prior){if(prior>=(i===1?2:1)&&n)g.hit(dev/n<.12);prior=k;n=dev=0}
      g.hint(i===1?'1,5 sn sonra aynı hareketi yap':dual?'İki halkayı da takip et':desc[i])
     }
     g.stat(g.score+' / '+g.n+' uyum')
    },end(g){A.result(g.record('Ayna · '+modes[i]),'<p>'+g.n+' karşılaştırmada '+g.score+' eşleşme.</p><p class="small">'+(i===3?'Her konumun sonunda yükseklik karşılaştırıldı.':'Her saniyedeki ortalama yükseklik farkı ekranın %12’sinden azsa eşleşme sayıldı.')+'</p><div class="toolsX">'+A.btn('againX','Tekrarla',true)+A.btn('endX','Mod seç')+'</div>',back);$('againX').onclick=start;$('endX').onclick=back}},device)
   };start()
  }
 }
})();
