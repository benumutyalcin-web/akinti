(()=>{
const A=window.ak10;A.log10=true;
const escape=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const date=d=>new Date(d).toLocaleDateString('tr-TR',{month:'short',day:'numeric'});
function recent(rows,ref){
 const d=new Date(ref);d.setHours(0,0,0,0);
 return Array.from({length:7},(_,i)=>{
  const day=new Date(d);day.setDate(day.getDate()-6+i);
  const a=rows.filter(r=>new Date(r.when).toDateString()===day.toDateString());
  return [day,a.reduce((s,r)=>s+r.ms,0),a.length]
 })
}
A.progress=(idx=0)=>{
 if(typeof idx!=='number')idx=0;
 const rows=read10('log',[]),r=rows[idx];
 const note='<p class="small">Yalnızca bu tarayıcıda son 80 tur saklanır. Silinen cihaz verileri geri gelmez. Bunlar oyun ölçümleridir.</p>';
 A.sheet('Gelişimim','<div class="tenPrefs"><label><input id="optinX" type="checkbox" '+(prefs10.save?'checked':'')+'><span>Bu cihazda kaydet<small>Skor, zorluk ve oyundaki konumlar. Kamera görüntüsü saklanmaz.</small></span></label></div>'+
 (r?'<h3>Son 7 gün</h3><canvas id="weekX" class="tart" width="740" height="188" aria-label="Günlük oyun süresi"></canvas>'+
 A.select('pastX','Geçmiş turlar',rows.map(x=>date(x.when)+' · '+escape(x.name)),idx)+
 '<div class="tenNote">'+r.ms+' sn'+(r.effort?' · Zorluk '+r.effort+'/5':'')+'<br>'+(r.n?'Hareket ve hedefler · '+r.h+' / '+r.n:'Serbest etkinlik')+(r.err!=null?'<br>Sayım hatası · '+r.err:'')+'</div><h3>Hareket yoğunluğu</h3><canvas id="heatX" class="tart" width="660" height="233"></canvas><p class="small">'+(r.id!=null?'Soldan sağa tur süresi, yukarıdan aşağıya yunusun yüksekliği.':'İlk yunusun oyun alanındaki konumu.')+' Açık tonlar daha uzun kaldığın bölgeler.</p>'+
 (r.tag&&r.trace?.length?A.btn('raceX','Önceki yüzüşümle yarış',true):'<p class="small">Kendi izinle yarışmak için Stüdyo’da bir tur tamamla.</p>'):'<p id="noLogX">'+(prefs10.save?'Bir oyun tamamladığında sonuçlarını burada görebilirsin.':'Gelişimini izlemek istersen kaydı aç. Aynı cihazı sınıfta paylaşırken kapalı tutabilirsin.')+'</p>')+note+(rows.length?A.btn('clearX','Geçmişi temizle'):''),A.home,'Akıntı');
 $('optinX').onchange=e=>{prefs10.save=e.target.checked;if(!write10('prefs',prefs10))toast('Tarayıcı kayda izin vermedi.');if(!r)A.progress()};
 if(!r)return;
 $('pastX').onchange=e=>A.progress(+e.target.value);
 const wc=ctx('weekX'),days=recent(rows,Date.now()),peak=max(1,...days.map(a=>a[1]));
 days.forEach(([day,secs,count],i)=>{
  const x=57+104*i,h=secs/peak*102;wc.fillStyle=count?'#67e5db':'#44566d';wc.fillRect(x-23,139-h,46,max(h,2));
  wc.textAlign='center';wc.font='500 20px system-ui';wc.fillStyle='#fff';wc.fillText(secs+' sn',x,127-h);wc.fillText(date(day),x,173)
 });
 const hc=ctx('heatX'),p=max(1,...r.heat);r.heat.forEach((v,i)=>{hc.fillStyle='rgba(98,255,222,'+(.08+.92*sqrt(v/p))+')';hc.fillRect((i%6)*110+2,Math.floor(i/6)*39+1,106,35)});
 if($('raceX'))$('raceX').onclick=async()=>{
  try{await need10('studio10');if(!$('raceX'))return;
   A.sheet('Kendi izinle yarış','<p>Aynı parkurda önceki yüzüşün soluk bir yunus olarak görünecek.</p>'+A.input()+A.btn('raceStart','Başla',true),()=>A.progress(idx),'Stüdyo');$('raceStart').onclick=()=>A.race(r.tag,A.device(),A.progress,r)
  }catch{toast('Stüdyo açılamadı.')}
 };
 $('clearX').onclick=()=>{A.sheet('Geçmiş silinsin mi?','<p>Bu cihazdaki '+rows.length+' oyun kaydı silinecek. Kaydettiğin parkur kalır.</p><div class="toolsX">'+A.btn('noX','Vazgeç')+A.btn('yesX','Geçmişi sil')+'</div>',A.progress);$('noX').onclick=()=>A.progress();$('yesX').onclick=()=>{write10('log',[]);last10=null;A.progress()}}
}
})();
