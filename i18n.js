(function(){
// "Teks Indonesia|English". Akhiran * = cocokkan awal kalimat saja.
const T=`Kembali ke Beranda|Back to Home
Tentang|About
Peta SLC|SLC Map
Fokus Kami|Our Focus
Aktivitas|Activities
Ilmu agronomi untuk|Agronomy science for
petani yang lebih maju.|more advanced farmers.
TechAg adalah divisi*|TechAg is the Technical Agronomy division of Syngenta Indonesia. We turn field science into real solutions: supporting farmers, building capacity and driving sustainable productivity.
Kenali TechAg|Meet TechAg
Lihat fokus kami|See our focus
Wilayah kerja di seluruh*|Working regions across Indonesia
Dari uji lapang hingga*|From field trials to farmer recommendations
Tentang TechAg|About TechAg
Dekat dengan lahan,|Close to the field,
relevan untuk petani.|relevant to farmers.
Kami bekerja di garis*|We work on the front line of Indonesian agriculture, connecting research, products and best practices so every recommendation can be applied in the field.
Dengan pendekatan berbasis*|With a data-driven approach and field experience, TechAg helps farmers make better decisions, season after season.
Technical Agronomy — jembatan*|Technical Agronomy: the bridge between Syngenta innovation and real needs in the field.
Rekomendasi berbasis bukti|Evidence-based recommendations
Setiap solusi diuji*|Every solution is tested and validated in real field conditions before wider use.
Pendampingan petani|Farmer support
Berjalan bersama petani*|Working with farmers and field partners to build better cultivation practices.
Jejak Lapangan|Field Footprint
Peta wilayah kerja &|Working regions &
Arahkan kursor atau klik*|Hover or click an SLC point on the map to see its profile, Google Maps links and activity photos.
Peta Lokasi SLC Indonesia|SLC Locations in Indonesia
Disorot|Highlighted
Reset Tampilan|Reset View
Regional wilayah kerja aktif*|Active working regions across Indonesia
Komoditas fokus*|Focus commodities: corn, rice, horticulture and more
Pendekatan dari perencanaan*|An approach spanning planning, field trials and evaluation
Tujuan: produktivitas*|Goal: sustainably growing farmer productivity
Apa yang kami|What we
kerjakan.|do.
Tiga pilar kerja*|Three TechAg pillars delivering real value to farmers and Indonesian agriculture.
Solusi Agronomi|Agronomy Solutions
Mengembangkan dan memvalidasi*|Developing and validating targeted cultivation recommendations by crop, region and field challenge.
Uji & Validasi Lapang|Field Trial & Validation
Pengembangan Kapasitas|Capacity Building
Membangun pengetahuan*|Building the knowledge of farmers, field teams and partners through training, field schools and mentoring.
Insight Berbasis Data|Data-Driven Insights
Mengubah data kegiatan*|Turning activity data and field results into insights for faster, sharper planning.
Perencanaan & Evaluasi|Planning & Evaluation
Cara Kami Bekerja|How We Work
Dari rencana, ke lahan, ke dampak.|From plan, to field, to impact.
Setiap kegiatan TechAg*|Every TechAg activity answers real field needs: measurable, coordinated and focused on results for farmers.
Rencanakan|Plan
— susun kalender*|— build a clear agronomy activity calendar across regions.
Eksekusi|Execute
— jalankan uji*|— run field trials, crop tours and capacity programs with partners.
Evaluasi|Evaluate
— tangkap pembelajaran*|— capture field learnings for next season's recommendations.
Satu portal untuk|One portal for
alat kerja tim.|team tools.
Akses cepat ke dashboard*|Quick access to the dashboards used for activity planning and field risk monitoring.
Perencanaan Aktivitas|Activity Planning
Kalender terpusat*|A central calendar of TechAg activities across regions: crop tours, microsegments, field schools and more.
Monitoring Risiko|Risk Monitoring
Dashboard monitoring iklim*|Microclimate and corn pest & disease risk monitoring at SLC Probolinggo for early warning.
Operasional SLC|SLC Operations
Ringkasan operasional seluruh*|Operational summary of every SLC: brand completion, area, events, visitors, tools and inventory.
Tumbuh Bersama|Growing Together
Membangun pertanian*|Building a more resilient Indonesian agriculture.
TechAg terus berkolaborasi*|TechAg keeps collaborating with teams and field partners to deliver agronomy solutions that matter to farmers.
Kunjungi Syngenta Indonesia|Visit Syngenta Indonesia
Navigasi|Navigation
Tautan|Links
Kontak|Contact
Belum ada foto|No photos yet
Penanggung Jawab|Person in Charge
Ketinggian|Altitude
Koordinat|Coordinates
Wilayah|Province
Buka di Google Maps ↗|Open in Google Maps ↗
Pilih foto|Choose photo
Belum diisi|Not filled in yet
Update kondisi SLC bulanan|Monthly SLC condition update
Kondisi Saung|Saung (Hut) Condition
Kondisi Photobooth|Photobooth Condition
Taman|Garden
Fasilitas|Facilities
Kondisi lahan|Field condition
Catatan bulan ini|Notes for this month
+ Tambah Baris|+ Add Row
Simpan Perubahan|Save Changes
Simpan ke SLC*|`.split('\n').map(l=>l.split('|'));
let lang='en';try{lang=localStorage.getItem('techag_lang')||'en'}catch(e){}
const norm=s=>s.replace(/\s+/g,' ').trim();
function find(k){for(const [a,b] of T){
  if(a.endsWith('*')){const p=a.slice(0,-1);if(k.startsWith(p))return b||k.replace('Simpan ke','Save to')}else if(k===a)return b}}
function apply(o,key){
  const cur=o[key];if(cur==null)return;
  const store='_i18n_'+key, out='_out_'+key;
  if(o[store]===undefined||cur!==o[out])o[store]=cur;
  const orig=o[store], en=lang==='en'&&find(norm(orig));
  const next=en?orig.match(/^\s*/)[0]+en+orig.match(/\s*$/)[0]:orig;
  o[out]=next;if(next!==cur)o[key]=next;
}
function walk(n){
  if(n.nodeType===3){if(!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode&&n.parentNode.nodeName))apply(n,'nodeValue');return}
  if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.nodeName))return;
  if(n.placeholder)apply(n,'placeholder');
  n.childNodes.forEach(walk);
}
function start(){
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:12px;bottom:12px;z-index:99999;display:flex;background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:3px;box-shadow:0 4px 14px rgba(0,0,0,.18)';
  const btns=['en','id'].map(c=>{const b=document.createElement('button');b.type='button';b.textContent=c.toUpperCase();
    b.onclick=()=>{lang=c;try{localStorage.setItem('techag_lang',c)}catch(e){}paint();walk(document.body)};bar.append(b);return b});
  function paint(){document.documentElement.lang=lang;btns.forEach(b=>b.style.cssText='border:0;border-radius:999px;padding:6px 12px;font-weight:700;cursor:pointer;background:'+(b.textContent.toLowerCase()===lang?'#004896;color:#fff':'transparent;color:#334155'))}
  document.body.append(bar);paint();walk(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?walk(m.target):m.addedNodes.forEach(walk)))
    .observe(document.body,{subtree:true,childList:true,characterData:true});
}
document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start();
})();
