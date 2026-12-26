(()=>{
const A=window.ak10;A.lab10=true;
const names=['Kör tahmin','Beklenti','Öğrenme ve transfer'],desc=['Aynı rotayı iki kez yüz. Bir turda pembe denizanalarını da say. Sınıf iki kaydı izleyip saydığın turu bulsun.','İki kısa parkuru tamamla, her birinin zorluğunu değerlendir. Etiketlerle ilgili bir ayrıntıyı sonuçta açıklayacağız.','Aynı parkuru üç kez yüz. Son kez yeni bir rotayı dene.'];
A.lab=()=>{
 A.sheet('Sınıf deneyleri','<div class="routes">'+names.map((n,i)=>A.row('labX'+i,n,desc[i])).join('')+'</div>'+A.input()+'<p class="small">Denemeler 12 saniye sürer. Sonuçlar bu oyunla sınırlıdır.</p>',A.home,'Akıntı Lab');
 names.forEach((_,i)=>$('labX'+i).onclick=()=>experiment(i,A.device()))
};
const rota=[.29,.65,.41,.74,.32,.54],transfer=[.71,.35,.59,.26,.68,.46];
function experiment(i,device){
 const trials=[],k=i===2?4:2,flip=Math.random()<.5;
 function promptTrial(){
  const j=trials.length,dual=i===0&&j===Number(flip),kind=dual?'Halkalara gir ve pembe denizanalarını say.':'Altın halkalara gir.';
  const title=i===1?(j?'Zor parkur':'Kolay parkur'):i===2&&j===3?'Yeni rota':'Tur '+(j+1)+' / '+k;
  A.sheet(title,'<p>'+kind+'</p><p class="small">Yunusu yukarı aşağı hareket ettir.'+(i===0?' Oylama sırasında yalnızca hareket izi gösterilecek.':'')+'</p>'+A.btn('beginLabX','Turu başlat',true),A.lab,names[i]);
  $('beginLabX').onclick=()=>{
   const course=i===2&&j===3?transfer:rota,items=Array.from({length:8},(_,k)=>k===1||k!==4&&Math.random()<.48);
   const spec={seconds:12,track:true,back:A.lab,draw(g){
    const {w,h,t,p,c}=g,py=p[0].y;g.stat(g.score+' / 6');g.hint(kind);
    course.forEach((y,m)=>{
     const u=1.9+1.85*m-t;if(u>2.15||u<-.6)return;
     if(u<=0&&g.n===m)g.hit(abs(py-y)<min(.099,w*.135/h));
     A.ring(g,.23+u*.39,y,min(h*.099,w*.135),g.n>m?middleRing:goldRing)
    });
    A.swim(g,.23,py,1,-1,0,'#80fff3');
    if(dual&&t<11.2){const id=Math.floor(t/1.4);if(t%1.4<1.1)creature(c,w*.64,h*.24,g.u*.106,t,items[id]?1:2)}
   },end(g){
    const r=g.record(names[i]+' · '+title);r.dual=dual;r.actual=items.filter(Boolean).length;trials.push(r);
    const next=()=>{logIt10(r);if(trials.length<k)promptTrial();else if(!i)blind(trials);else report()};
    if(dual||i===1){
     const count=dual?9:5;
     A.sheet(dual?'Kaç pembe gördün?':'Bu tur ne kadar zordu?',(dual?'':'<p>1 çok kolay, 5 çok zor</p>')+'<div class="toolsX">'+Array.from({length:count},(_,a)=>A.btn('ansX'+a,a+(dual?0:1))).join('')+'</div>',A.lab,names[i]);
     for(let a=0;a<count;a++)$('ansX'+a).onclick=()=>{if(dual){r.guess=a;r.err=abs(a-r.actual)}else r.effort=a+1;next()}
    }else next()
   }};
   A.start(spec,device)
  }
 }
 function report(){
  const note=i===1?'İki parkur aynıydı. Yalnızca etiketleri değişti. Sıra, alıştırma ve beklenti sonucu birlikte etkileyebilir.':'Son rota ilk rotanın dikey yansımasıydı. Son iki turda isabet nasıl değişti? Tek denemeyle kalıcı öğrenme gösterilemez.';
  A.sheet(i===1?'Aynı parkur, iki etiket':'Tekrar ve yeni rota','<p>'+note+'</p><div class="routes">'+trials.map((r,j)=>'<div class="tenNote">'+(i===1?(j?'Zor':'Kolay'):(j===3?'Yeni rota':'Tekrar '+(j+1)))+' · '+r.h+'/6 halka'+(r.effort?' · Zorluk '+r.effort+'/5':'')+'</div>').join('')+'</div>'+A.btn('labBack','Deneyler',true),A.lab,names[i]);
  $('labBack').onclick=A.lab
 }
 promptTrial()
}
function blind(rows){
 const samples=Math.random()<.5?rows:rows.slice().reverse(),winner=samples[0].dual?0:1,answer=samples[winner];
 const key=randKey(14),url=A.url('#oy='+key);
 A.sheet('Hangi turda saydı?','<canvas class="tart" width="790" height="225" id="blindX" aria-label="A ve B hareket izleri"></canvas><div class="toolsX">'+A.btn('animX','Tekrar oynat')+A.btn('voteA','A · 0')+A.btn('voteB','B · 0')+A.btn('showX','Açıkla',true)+'</div><div id="secretX"><p id="wireX" role="status">Telefonla katılım açılıyor…</p>'+A.qr(url)+'<p class="small">Telefonla oy için internet gerekir. El kaldıranların oylarını A ve B düğmeleriyle ekleyebilirsin. Hareket izleri bu ekranda kalır.</p></div>',A.lab,'Kör tahmin',true);
 const c=ctx('blindX'),votes=[0,0],seen=new Set();let peer,alive=true,closed=false,raf;
 function chart(progress=1){
  c.clearRect(0,0,790,225);c.lineWidth=3;
  samples.forEach((r,i)=>{
   const base=113*i,tx='#'+(i?'ffd58b':'71f6df');c.fillStyle=tx;c.font='bold 28px system-ui';c.fillText(i?'B':'A',19,base+65);
   rota.forEach((v,k)=>oval(c,58+(1.9+k*1.85)*59,base+v*109,7,11,null,'#ffffff77',2));
   c.strokeStyle=tx;c.beginPath();let x=0,y=0;
   for(let j=0;j<max(1,Math.floor(r.trace.length*progress));j++){x=58+j*708/(r.trace.length-1);y=base+r.trace[j][1]*109/255;c.lineTo(x,y)}c.stroke();A.dot(c,x,y,5,tx)
  })
 }
 function add(i){if(!closed){votes[i]++;$('vote'+(i?'B':'A')).textContent=(i?'B':'A')+' · '+votes[i]}}
 chart();$('animX').onclick=()=>{cancelAnimationFrame(raf);let t=performance.now();const run=n=>{if(!alive)return;let p=clamp((n-t)/6000);chart(p);if(p<1)raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run)};
 $('voteA').onclick=()=>add(0);$('voteB').onclick=()=>add(1);A.bindQR(url);
 A.cleanup=()=>{alive=false;cancelAnimationFrame(raf);peer?.destroy();A.cleanup=null};
 function fail(){if(alive&&!closed)$('wireX').textContent='Telefon bağlantısı yok. Oyları A ve B düğmelerinden ekle.'}
 try{
  peer=peer5('vote'+key);
  peer.on('open',()=>{if(alive&&!closed)$('wireX').textContent='Kodu okut ve telefonundan A veya B’yi seç.'});peer.on('error',fail);
  peer.on('connection',link=>link.on('data',m=>{
   if(!alive||closed||!m||![0,1].includes(m.i)||!/^[a-z0-9]{12}$/.test(m.k)||seen.size>=200)return;
   if(!seen.has(m.k)){add(m.i);seen.add(m.k)}link.send('ok')
  }))
 }catch{fail()}
 $('showX').onclick=()=>{
  closed=true;peer?.destroy();$('showX').disabled=$('voteA').disabled=$('voteB').disabled=true;
  $('secretX').innerHTML='<h3>Çift görev · '+(winner?'B':'A')+'</h3><p>'+votes[winner]+' doğru tahmin · '+(votes[0]+votes[1])+' oy</p><p>A turunda '+samples[0].h+', B turunda '+samples[1].h+' halka. '+answer.actual+' pembe denizanası vardı, oyuncu '+answer.guess+' saydı.</p><p class="small">Hangi hareket size ipucu verdi? Bir turun daha önce oynanması sonucu etkilemiş olabilir.</p>'+A.btn('labBack','Deneyler');$('labBack').onclick=A.lab
 }
}
A.vote=key=>{
 if(!/^[a-z0-9]{14}$/.test(key))return A.lab();
 A.sheet('Hangi turda saydı?','<p>Sınıf ekranındaki iki hareket izine bak. Seçimin isimsiz olarak sınıf ekranına iletilir.</p><div class="toolsX">'+A.btn('aX','A',true)+A.btn('bX','B',true)+'</div><p id="vStatus" role="status"></p>',goHome,'Kör tahmin');
 let client,alive=true,timer;const k=read10('vote'+key,null)||randKey(12);write10('vote'+key,k);
 A.cleanup=()=>{alive=false;client?.destroy();clearTimeout(timer);A.cleanup=null};
 const disable=b=>$('aX').disabled=$('bX').disabled=b;
 function fail(){if(!alive)return;clearTimeout(timer);$('vStatus').textContent='Oda yanıt vermedi. Sunucunun oyları henüz açtığından emin ol.';disable(false)}
 function vote(i){
  disable(true);$('vStatus').textContent='Bağlanıyor…';timer=setTimeout(fail,10000);
  try{client?.destroy();client=peer5(randKey(15));client.on('error',fail);client.on('open',()=>{
   const link=client.connect('akinti5-vote'+key,{reliable:true});link.on('open',()=>link.send({k,i}));link.on('data',v=>{if(v==='ok'&&alive){clearTimeout(timer);$('vStatus').textContent='Oy alındı. Her cihazın ilk oyu sayılır.';client.destroy()}})
  })}catch{fail()}
 }
 $('aX').onclick=()=>vote(0);$('bX').onclick=()=>vote(1)
}
})();
