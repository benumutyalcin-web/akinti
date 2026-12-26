(()=>{
'use strict';
const A=window.ak10,{page,picture,numbers,start,mark,btn,bind,row,award}=A.k;
A.coach11=true;
const cols=(...a)=>'<div class="cols11">'+a.join('')+'</div>',sel=A.select,
check=(id,t,v)=>'<label class="check11"><input type="checkbox" id="'+id+'" '+(v?'checked':'')+'>'+t+'</label>',
pct=n=>n==null?'—':'%'+Math.round(100*n),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null,
sec=n=>n==null?'—':n.toFixed(2).replace('.',',')+' sn',deviceIndex=d=>['pad','hand','head','tilt','motion'].indexOf(d);
const regions=['Sol üst','Sağ üst','Sol alt','Sağ alt'],zones=['Tüm alan','Sol yarı','Sağ yarı','Üst yarı','Alt yarı'],ids=[[0,3,1,2],[0,2],[1,3],[0,1],[2,3]];
const config={zone:0,pace:0,range:0,hold:0,num:0,assist:true,plain:false,device:'pad'};
A.coach=()=>{
 const o=config;
 page('Kişisel parkur',picture(3,'Kapıda bekle','Noktayı kapının ortasına getir. Çemberi doldur.')+
 cols(sel('zone11','Hedef bölgesi',zones,o.zone),sel('range11','Hedef uzaklığı',['Yakın','Orta','Uzak'],o.range),sel('pace11','Hedef başına süre',['5 saniye','4 saniye','3 saniye'],o.pace),sel('hold11','Hedefte kalma',['0,25 saniye','0,5 saniye','1 saniye'],o.hold),sel('num11','Hedef sayısı',['8 hedef','12 hedef'],o.num),A.pilot())+
 check('assist11','İsabete göre hedef boyutu değişsin',o.assist)+check('plain11','Düz arka plan kullan',o.plain)+
 '<p class="small">Kamerada küçük hareketlerle oynamak için “Alanı ayarla”yı seç. Hedeflerin yeri ekranın sağına ve soluna göre belirlenir.</p>'+
 row(btn('begin11','Parkura başla',true),btn('more11','Keşfet')),goHome,'Birebir');
 $('deviceX').value=deviceIndex(o.device);bind('more11',A.hub);
 bind('begin11',()=>{
  for(const k of ['zone','range','pace','hold','num'])o[k]=+$(k+'11').value;
  for(const k of ['assist','plain'])o[k]=$(k+'11').checked;
  o.device=A.pilotDevice();coach({...o},ids[o.zone])
 })
};
function coach(o,order,focus=false){
 const n=o.num?12:8,step=5-o.pace,limit=[.25,.5,1][o.hold],dist=[.135,.195,.244][o.range],rows=[];
 let stopped=0,still=0,moved=false,last=-1,r=.101,streak=0,dwell=0,done=false,travel=0,x0,y0,prevT,px,py,arrived=null,ratio=null;
 function finish(g,ok){
  if(done||last<0)return;done=true;
  rows.push({id:order[last%order.length],ok:+ok,arrived,ratio,stopped,r:Math.round(r*1000)/10});
  g.hit(ok)
 }
 start(3,{quiet:o.plain,seconds:step*n,back:A.coach,draw(g){
  const {w,h,c,t,u}=g,p=g.p[0],k=min(n-1,Math.floor(t/step));
  if(k!==last){
   finish(g,false);
   if(last>=0&&o.assist){
    if(!rows.at(-1).ok){streak=0;r=min(.128,r+.015)}
    else if(++streak===2){r=max(.072,r-.009);streak=0}
   }
   last=k;done=false;moved=false;stopped=still=dwell=travel=0;arrived=ratio=null;x0=px=p.x;y0=py=p.y;prevT=t
  }
  const id=order[k%order.length],x=.5+((id%2)*2-1)*dist,y=.5+(id<2?-1:1)*dist;
  if(g.interrupted){dwell=still=0;prevT=t;px=p.x;py=p.y}
  const radius=max(23,r*u),inside=Math.hypot((p.x-x)*w,(p.y-y)*h)<=radius;
  if(!done){
   if(arrived===null&&(t-prevT>=.07||inside)){
    const distance=Math.hypot((p.x-px)*w,(p.y-py)*h);
    if(distance>u*.008){moved=true;still=0}
    else if(moved&&!inside){const old=still;still+=t-prevT;if(old<.36&&still>=.36)stopped++}
    travel+=distance;px=p.x;py=p.y;prevT=t;
    if(inside){arrived=t-step*k;const direct=Math.hypot((px-x0)*w,(py-y0)*h);if(direct>u*.04&&travel>0)ratio=clamp(direct/travel)}
   }
   dwell=inside?dwell+min(.09,g.dt):0;
   if(dwell>=limit)finish(g,true)
  }
  const a=w*x,b=h*y;
  oval(c,a,b,radius,radius,done?'#3ddcac66':'#30183770',done?'#79ffdf':'#ffdf9e',5);
  c.beginPath();c.arc(a,b,radius+6,-PI/2,T*clamp(dwell/limit)-PI/2);c.strokeStyle='#fff';c.lineWidth=5;c.stroke();
  A.swim(g,p.x,p.y,.88,-1,0,'#fff');g.stat((k+1)+' / '+n);
  g.hint(done?'Tamam':inside?'Noktayı burada tut':regions[id]+' · Kapıya git')
 },end(g){
  finish(g,false);if(g.score)award(3);
  const record=g.record(focus?'Tekrar rotası':'Kişisel parkur');if(prefs10.save)logIt10(record);
  const counts=ids[o.zone].map(id=>{const a=rows.filter(x=>x.id===id);return {id,rate:avg(a.map(x=>x.ok)),hits:a.filter(x=>x.ok).length,n:a.length,time:avg(a.filter(x=>x.arrived!==null).map(x=>x.arrived))}});
  const by=counts.slice().sort((a,b)=>a.rate-b.rate||(b.time||0)-(a.time||0)),target=by[0].id;
  const order2=[target,...by.slice(1).map(x=>x.id)],extra=order2.length===4&&by[0].rate<by[3].rate;
  if(extra)order2.splice(2,0,target);
  const first=rows.slice(0,n/2),second=rows.slice(n/2);
  const summarize=a=>a.filter(x=>x.ok).length+' / '+a.length;
  const time=a=>sec(avg(a.map(x=>x.arrived).filter(x=>x!==null)));
  const rate=avg(rows.map(x=>x.ratio).filter(x=>x!==null));
  page('Parkur özeti',numbers(['Hedef',g.score+' / '+n],['İlk temas',time(rows)],['Yol verimi',pct(rate)])+
  '<div class="zones11">'+counts.sort((a,b)=>a.id-b.id).map(x=>'<div>'+regions[x.id]+' <b>'+x.hits+' / '+x.n+'</b><meter min="0" max="1" value="'+x.rate+'"></meter></div>').join('')+'</div>'+
  '<p>İlk yarı <b>'+summarize(first)+'</b> · '+time(first)+'<br>İkinci yarı <b>'+summarize(second)+'</b> · '+time(second)+'</p>'+
  '<details><summary>Hareket akışı ve hesaplama</summary><p>Hedefe giderken '+rows.reduce((n,x)=>n+x.stopped,0)+' duraklama görüldü. Hareket başladıktan sonra ilk temasa kadar en az 0,36 saniye boyunca noktanın neredeyse sabit kalması bir duraklama sayılır. Kontrol biçimi ve kamera takibi bu sayıyı etkiler.</p><p>İlk temas, ulaşılan hedeflere giriş sürelerinin ortalaması. Yol verimi, ekrandaki düz mesafenin ilk temasa kadar izlenen yola oranı. Çok kısa yollar hesaba katılmaz. Çizgi, yeterli veri olmadığını gösterir. '+(o.assist?'İki isabette kapı küçüldü, kaçan hedeflerde büyüdü. ':'')+'Bunlar oyun verileridir. Klinik sonuç veya yorgunluk ölçümü için kullanılamaz.</p></details>'+
  '<h3>Nasıl hissettin?</h3>'+row(...['Rahattım','Yoruldum','Mola'].map((t,j)=>btn('eff'+j,t)))+
  '<p id="rec11">'+(extra?regions[target]+' bölgesi tekrar rotasında daha sık gelecek.':'Tekrar rotası '+regions[target].toLocaleLowerCase('tr')+' bölgesinden başlar.')+'</p>'+
  row(btn('next11','Tekrar rotası',true),btn('edit11','Ayarlar'),btn('csv11','CSV indir')),goHome,'Birebir · '+zones[o.zone]);
  let answer='';
  for(let j=0;j<3;j++)bind('eff'+j,()=>{
   answer=['Rahattım','Yoruldum','Mola'][j];
   for(let k=0;k<3;k++)$('eff'+k).setAttribute('aria-pressed',String(k===j));
   $('rec11').textContent=j?'Dilediğin kadar ara verebilirsin. Yeni tur kendiliğinden başlamaz.':'Hazır olduğunda tekrar rotasını deneyebilirsin.';
   $('next11').textContent=j===2?'Ana sayfa':'Tekrar rotası'
  });
  bind('edit11',A.coach);bind('next11',()=>answer==='Mola'?goHome():coach(o,order2,true));
  bind('csv11',()=>download5([['Hedef','Bölge','İsabet','İlk temas (sn)','Yol verimi (%)','Duraklama','Yarıçap (% kısa kenar)','Kontrol','Süre (sn)','Bekleme (sn)','Kişisel yanıt'],...rows.map((x,i)=>[i+1,regions[x.id],x.ok,x.arrived?.toFixed(2)??'',x.ratio===null?'':Math.round(x.ratio*100),x.stopped,x.r,g.device,step,limit,answer])],'parkur'))
 }},o.device)
}

const lessons=['Noktaları say','İlk harfi bul','Örüntüyü sürdür','Toplama yap'];
let lesson=0,speed=0,control=0;
A.learn=(paired=false)=>{
 page('Ders uçuşu',picture(5,'Yukarı mı, aşağı mı?','Kıpır’ı doğru cevaba götür. Süre bittiğinde ortadaysan soru boş kalır.')+
 cols(sel('lesson11','Etkinlik',lessons,lesson),sel('speed11','Düşünme süresi',['8 saniye','5 saniye','3 saniye'],speed),A.pilot())+
 '<p>Altı soruyu birlikte inceleyin. Öğrenci Kıpır’a yön verirken öğretmen soruyu sesli okuyabilir.</p>'+
 row(btn('go11','Birebir oyna',!paired),btn('twoLesson','Sırayla oyna',paired)),goHome,'Eğitim');
 $('deviceX').value=control;
 const go=two=>{
  lesson=+$('lesson11').value;speed=+$('speed11').value;control=+$('deviceX').value;
  const rng=n=>Math.floor(Math.random()*n),words=['Ayna','Bulut','Elma','Kedi','Orman','Lale','Rüzgâr','Nar','Martı','Güneş'],chars=['●','▲','■','◆'];
  const items=Array.from({length:6},(_,j)=>{
   let text,yes,no;const a=1+rng(5),b=1+rng(4);
   if(!lesson){text='● '.repeat(a).trim();yes=a;no=a===1?2:a-1}
   else if(lesson===1){text=words.splice(rng(words.length),1)[0];yes=text[0];no=words[rng(words.length)][0]}
   else if(lesson===2){const i=rng(4),l=chars[i],r=chars[(i+1+rng(3))%4];text=(j%2?l+' '+l+' '+r+' '+l+' '+l:l+' '+r+' '+l+' '+r)+'  ?';yes=j%2?r:l;no=j%2?l:r}
   else{text=a+' + '+b+' = ?';yes=a+b;no=yes+(rng(2)?1:-1)}
   const hit=rng(2);return {text,hit,opts:hit?[no,yes]:[yes,no]}
  });
  fly(items,A.pilotDevice(),two?1:0)
 };
 bind('go11',()=>go(false));bind('twoLesson',()=>go(true))
};
function fly(items,device,turn,previous=0){
 const think=[8,5,3][speed],step=think+1.36,answers=[];let j=-1,pick=-1;
 const back=A.learn;
 start(5,{seconds:step*6,back,draw(g){
  const {c,t,w,h,u}=g,id=min(5,Math.floor(t/step)),phase=t-id*step,p=g.p[0];
  if(id!==j){j=id;pick=-1}
  const q=items[j],select=p.y<.435?0:p.y>.565?1:-1,locked=phase>=think,fs=clamp(u*.056,18,38);
  if(locked&&answers.length===j){pick=select;answers.push(pick);g.hit(pick===q.hit)}
  mark(c,w*.5,h*.235,q.text,fs);
  for(let m=0;m<2;m++)mark(c,w*.66,h*(m?.7:.407),String(q.opts[m]),fs*1.25,locked?m===q.hit:m===select);
  A.swim(g,.29,p.y,.93,-1,0,'#fff');g.stat((turn?turn+'. · ':'')+(j+1)+' / 6');
  g.hint(locked?(pick===q.hit?'Doğru':(pick<0?'Boş · ':'')+'Cevap '+q.opts[q.hit]):lessons[lesson]+' · '+Math.ceil(think-phase)+' sn')
 },end(g){
  if(g.score)award(5);
  if(turn===1)return nextStudent(()=>fly(items,device,2,g.score),back);
  const lines=items.map((q,i)=>'<div>'+q.text+'<span>'+(q.opts[answers[i]]??'Boş')+' · '+(answers[i]===q.hit?'✓':'Yanıt '+q.opts[q.hit])+'</span></div>').join('');
  page(lessons[lesson],turn?picture(5,'Birlikte '+(g.score+previous)+' / 12','İki uçuş tamamlandı.'):'<div class="review11">'+lines+'</div>',goHome,turn?'İki öğrenci':g.score+' doğru · '+answers.filter(a=>a<0).length+' boş');
  box.insertAdjacentHTML('beforeend',row(btn('again11','Yeni sorular',true),btn('done11','Bitir')));bind('again11',back);bind('done11',goHome)
 }},device)
}
function nextStudent(go,back){
 page('Sıra ikinci öğrencide',picture(4,'Hazır olunca başla','Aynı sıra ve aynı süreyle oynayacaksın. Kamerayı yeniden ayarlayabilirsin.')+row(btn('second11','İkinci uçuş',true),btn('rest11','Bitir')),back,'İki öğrenci');
 bind('second11',go);bind('rest11',goHome)
}
A.pair=(camera=false)=>{
 page('İki öğrenci',picture(4,'Balonu kurtarın','Her yıldız balonu biraz daha yükseltir.')+
 cols(sel('pair11','Nasıl oynayacaksınız?',['Birlikte','Sırayla']),sel('time11','Yıldız başına süre',['6 saniye','4 saniye','3 saniye']),A.input(true))+
 '<p id="how11"></p>'+row(btn('together11','Başla',true),btn('school11','Ders uçuşu')),goHome,'Ortak görev');
 const dev=$('deviceX');dev.value=camera===true?1:0;
 function info(){
  const solo=+$('pair11').value;
  dev.options[0].textContent=solo?'Dokunma, fare veya oklar':'İki parmak veya W/S + ↑/↓';
  dev.options[1].textContent=solo?'Kamera · El':'Kamera · İki el';
  $('how11').textContent=solo?'Aynı altı yıldızı sırayla toplayın. İlk uçuş bitince ikinci öğrenci hazır olana kadar bekleyeceğiz.':+dev.value?'Yan yana durun. Her öğrenci kendi tarafında bir elini göstersin. Yıldızlarınızda aynı anda kısa süre bekleyin.':'Sol tarafta W ve S, sağda yukarı ve aşağı oklarını kullanın. Dokunmatik ekranda herkes kendi yarısına dokunsun. İki yıldızda aynı anda bekleyin.'
 }
 info();dev.onchange=$('pair11').onchange=info;bind('school11',()=>{A.learn(true)});
 bind('together11',()=>{
  const turn=+$('pair11').value,step=[6,4,3][+$('time11').value];
  rescue(turn,step,+dev.value?(turn?'hand':'both'):'pad')
 })
};
function rescue(turn,step,device,first=0){
 const left=[.32,.67,.38,.72,.3,.63],right=[.68,.33,.38,.28,.3,.63],back=()=>A.pair(device!=='pad');
 let prev=-1,done=false,hold=0;
 start(4,{dual:!turn,lanes:!turn,seconds:6*step,back,draw(g){
  const {t,w,h,c,u}=g,j=min(5,Math.floor(t/step)),r=clamp(h*.11,24,u*.144);
  if(j!==prev){if(prev>=0&&!done)g.hit(false);prev=j;hold=0;done=false}
  if(g.interrupted)hold=0;
  let sync=true;
  if(!turn){c.fillStyle='#fff6';c.fillRect(w*.5-1,h*.18,2,h*.62)}
  ballonK(c,.5*w,h*(.68-.36*(g.score+first)/(turn?12:6)),u*.19,t);
  for(let i=0;i<(turn?1:2);i++){
   const y=(i?right:left)[j],x=turn?.31:i?.76:.24,py=g.p[i].y,ok=abs(py-y)*h<r,col=i?'#ffe186':'#91ffeb';
   sync=sync&&ok;
   oval(c,x*w,y*h,r,r,ok?'#11876bc7':'#33204396',col,4);
   creature(c,w*x,h*y,r*.93,t,0);
   A.swim(g,x,py,.96,i?1:-1,0,col);
   if(!turn)mark(c,w*x,h*.18,String(i+1),clamp(u*.035,14,21),ok)
  }
  if(!done){hold=sync?hold+g.dt:0;if(hold>=.32){g.hit(true);done=true}}
  g.stat((j+1)+' / 6');g.hint(done?'Yıldız sizin!':sync?'Biraz bekle':turn?'Yıldıza git':'Yıldızlarda buluşun')
 },end(g){
  if(!done)g.hit(false);
  if(turn===1)return nextStudent(()=>rescue(2,step,device,g.score),back);
  if(first+g.score)award(4);
  page('Ortak uçuş',picture(4,(first+g.score)+' / '+(turn?12:6)+' yıldız',first+g.score?'Balon yükseldi. Adanıza bir göz atın.':'Hazır olunca bir daha deneyin.')+row(btn('retry11','Yeniden oyna',true),btn('tree11','Uçan ada')),goHome,'İki öğrenci');bind('retry11',back);bind('tree11',()=>A.garden())
 }},device)
}
})();
