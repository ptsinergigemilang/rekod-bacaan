// Pengurusan guru: maklumat, tugasan kelas, jadual, kehadiran, cuti dan ganti, bayaran, prestasi.
// Hanya untuk akaun utama. Semua data di data/<akaun utama>/{hrGuru,hrKelas,hrCuti,hrSesi,hrPrestasi},
// iaitu laluan yang tidak boleh dibaca oleh guru mengikut firestore.rules.
import {doc,collection,query,where,onSnapshot,writeBatch} from 'firebase/firestore';

const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const kini=()=>ymd(new Date());
const tambah=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const HP=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],SUSUN=[1,2,3,4,5,6,0];
const BL=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
const tkh=s=>{const d=pd(s);return d.getDate()+' '+BL[d.getMonth()].slice(0,3)+' '+d.getFullYear()};
const hariT=s=>HP[pd(s).getDay()]+', '+tkh(s);
const minit=m=>{const[a,b]=(m||'0:0').split(':').map(Number);return a*60+b};
const masa=m=>{const[h,n]=m.split(':').map(Number);return (h%12||12)+'.'+String(n).padStart(2,'0')+(h<12?' pagi':h<14?' tengah hari':h<19?' petang':' malam')};
const tempoh=(a,b)=>Math.round((minit(b)-minit(a))/60*100)/100;
const no=n=>String(Math.round(n*100)/100);
const rm=sen=>'RM '+(sen/100).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const nama1=(a,b)=>(a||'').localeCompare(b||'');
const STATUS={hadir:'Hadir',lewat:'Lewat',tidak:'Tidak hadir',cuti:'Cuti',batal:'Kelas batal'};
const JENIS=['Cuti sakit','Cuti kecemasan','Cuti tahunan','Lain-lain'];
const NILAI={masa:'Ketepatan masa',sedia:'Persediaan mengajar',libat:'Penglibatan murid',maju:'Kemajuan murid',komu:'Komunikasi dengan pusat'};
const PAPAR=[['utama','Ringkasan'],['guru','Guru'],['jadual','Kelas & jadual'],['hadir','Kehadiran'],['cuti','Cuti & ganti'],['bayar','Bayaran'],['prestasi','Prestasi']];

export function pengurusanGuru({db,me,akses}){
 const G={hrGuru:new Map(),hrKelas:new Map(),hrCuti:new Map(),hrSesi:new Map(),hrPrestasi:new Map()};
 const st={};const un={};
 const dariHash=()=>PAPAR.some(([k])=>k===location.hash.slice(1))?location.hash.slice(1):'utama';
 const pergi=k=>{papar=k;if(dariHash()!==k)location.hash=k;lukisKini();scrollTo(0,0)};
 let papar=dariHash(),tapis='aktif',jGuru='',hTarikh=kini(),bulan=kini().slice(0,7),pGuru='',hantarForm=null,tm=0;
 let batas=tambah(kini(),-100).slice(0,8)+'01'; // rekod sesi dimuat dari tarikh ini; dilanjutkan jika bulan lama dibuka
 const ref=(c,id)=>doc(db,'data',me,c,id);

 /* --- data --- */
 function dengar(c){un[c]?.();st[c]={ok:false,pend:false};const k=collection(db,'data',me,c);
  un[c]=onSnapshot(c==='hrSesi'?query(k,where('tarikh','>=',batas)):k,{includeMetadataChanges:true},q=>{
   G[c]=new Map(q.docs.map(d=>[d.id,d.data()]));st[c]={ok:!q.metadata.fromCache,pend:q.metadata.hasPendingWrites};lukis()},
   e=>{st[c]={ok:false,pend:false,ralat:e.code};lukis()})}
 const perlu=t=>{if(t<batas){batas=t.slice(0,8)+'01';if(un.hrSesi)dengar('hrSesi')}};
 function mula(){if(!un.hrGuru)Object.keys(G).forEach(dengar)}
 const nota=t=>{$('hrMsg').textContent=t};
 function tulis(ops,ok){const b=writeBatch(db);ops.forEach(f=>f(b));if(ok)nota(ok);
  b.commit().catch(e=>nota(e.code==='permission-denied'?'Ditolak: akaun ini tiada akses untuk mengubah data guru.':'Tidak dapat menyimpan ('+e.code+'). Cuba lagi.'))}

 /* Senarai guru: maklumat di hrGuru digabung dengan senarai akses app Rekod Bacaan (Tetapan > Guru).
    Jika guru ada akses app Rekod Bacaan, status akses itulah status aktifnya, supaya tidak wujud dua status berbeza. */
 function semua(){const A=new Map(akses().map(g=>[g.emel,g])),L=[];
  for(const[id,d]of G.hrGuru){const a=d.emel&&A.get(d.emel);if(a)A.delete(d.emel);L.push({...d,id,akses:!!a,aktif:a?!!a.aktif:d.aktif!==false,lengkap:true})}
  for(const a of A.values())L.push({id:a.emel,emel:a.emel,nama:a.nama||a.emel,akses:true,aktif:!!a.aktif,lengkap:false});
  return L.sort((a,b)=>nama1(a.nama,b.nama))}
 let SG=[];const guru=id=>SG.find(g=>g.id===id),namaG=id=>guru(id)?.nama||(id?'Guru dipadam':'Belum ditugaskan');
 const kelas=()=>[...G.hrKelas].map(([id,k])=>({...k,id,hari:k.hari||[]})).sort((a,b)=>nama1(a.mula,b.mula)||nama1(a.nama,b.nama));
 const cutiPada=(g,t)=>[...G.hrCuti.values()].find(c=>c.guru===g&&c.dari<=t&&t<=c.hingga);
 const tindih=(a,b)=>minit(a.mula)<minit(b.tamat)&&minit(b.mula)<minit(a.tamat);
 // Dua kadar: kadar = sekolah rendah, kadarM = sekolah menengah. Jika satu sahaja diisi, ia digunakan untuk kedua-duanya.
 const TAHAP={rendah:'Sekolah rendah',menengah:'Sekolah menengah'};
 const tahapK=k=>TAHAP[k.tahap]?k.tahap:/tingkatan|menengah/i.test(k.nama||'')?'menengah':'rendah';
 const kadarG=(g,t)=>(t==='menengah'?g?.kadarM||g?.kadar:g?.kadar||g?.kadarM)||0;
 const pilihT=t=>med('fP','Kadar bayaran',`<select id="fP">${Object.entries(TAHAP).map(([k,n])=>`<option value="${k}"${k===t?' selected':''}>${n}</option>`).join('')}</select>`,'full');
 // Kelas gabungan: guru, hari, masa mula dan masa tamat yang sama. Dibenarkan, dan dibayar sekali sahaja.
 const sama=(a,b)=>a.mula===b.mula&&a.tamat===b.tamat;
 const serentak=(k,L)=>k.guru?L.filter(x=>x.id!==k.id&&x.guru===k.guru&&x.hari.some(h=>k.hari.includes(h))&&tindih(x,k)):[];
 const bertembung=(k,L)=>serentak(k,L).filter(x=>!sama(x,k)),gabungan=(k,L)=>serentak(k,L).filter(x=>sama(x,k));

 // Sesi pada satu tarikh: jadual biasa + rekod yang sudah ditanda (walaupun kelas kemudian diubah atau dipadam)
 function sesiHari(t,K=kelas(),R=null){const h=pd(t).getDay(),L=[],ada=new Set();R??=[...G.hrSesi].filter(([,r])=>r.tarikh===t);const M=new Map(R);
  const tambahS=(id,r,k)=>{const a=r?.status?r:k,s={id,tarikh:t,kelas:k?.id||r?.kelas||'',nama:r?.status?r.nama:k.nama,guru:a.guru||'',mula:a.mula,tamat:a.tamat,luar:!!r?.luar,ganti:r?.ganti||'',tanda:!!r?.status,tahap:tahapK(a)};
   s.status=r?.status||(cutiPada(s.guru,t)?'cuti':'');s.jam=r&&r.mula===s.mula&&r.tamat===s.tamat?r.jam:tempoh(s.mula,s.tamat);
   s.ajar=s.status==='hadir'||s.status==='lewat'?s.guru:s.status==='tidak'||s.status==='cuti'?s.ganti:'';
   s.kadar=r?.kadar&&r.kadarGuru===s.ajar?r.kadar:kadarG(guru(s.ajar),s.tahap);s.sen=s.ajar?Math.round(s.jam*s.kadar*100):0;ada.add(id);L.push(s)};
  for(const k of K)if(k.hari.includes(h)&&(!k.sejak||k.sejak<=t)){const id=t+'_'+k.id;tambahS(id,M.get(id),k)}
  for(const[id,r]of R)if(!ada.has(id)&&r.status)tambahS(id,r,null);
  L.sort((a,b)=>nama1(a.mula,b.mula)||nama1(a.nama,b.nama));
  // kira = jam yang dikira untuk bayaran; dalam kelas gabungan, hanya sesi dengan kadar tertinggi dikira
  for(const s of L){const u=s.ajar?L.filter(x=>x.ajar===s.ajar&&sama(x,s)).reduce((a,x)=>x.kadar>a.kadar?x:a):s;s.gabung=u===s?'':u.nama;s.kira=s.ajar&&u===s?s.jam:0;if(u!==s)s.sen=0}
  return L}
 function julat(a,b){const K=kelas(),I=new Map(),L=[];for(const e of G.hrSesi){const t=e[1].tarikh;if(t>=a&&t<=b)(I.get(t)||I.set(t,[]).get(t)).push(e)}
  for(let t=a;t<=b;t=tambah(t,1))L.push(...sesiHari(t,K,I.get(t)||[]));return L}

 // Kadar disimpan bersama sesi, supaya perubahan kadar tidak mengubah bayaran lama
 function simpanSesi(s,u,ok){const n={...s,...u},ajar=n.status==='hadir'||n.status==='lewat'?n.guru:n.status==='tidak'||n.status==='cuti'?n.ganti:'';
  if(!s.tanda&&u.status===undefined)n.status=''; // cuti dari senarai cuti kekal mengikut senarai itu
  const lama=G.hrSesi.get(s.id),kadar=!ajar?0:lama?.kadar&&lama.kadarGuru===ajar?lama.kadar:kadarG(guru(ajar),n.tahap);
  const d={tarikh:n.tarikh,kelas:n.kelas,nama:n.nama,guru:n.guru,mula:n.mula,tamat:n.tamat,status:n.status,ganti:n.ganti||'',tahap:n.tahap,jam:n.jam,kadar,kadarGuru:kadar?ajar:'',luar:n.luar};
  return b=>b.set(ref('hrSesi',s.id),d)}

 /* --- pilihan --- */
 const pilihG=(v,kosong,L=SG.filter(g=>g.aktif||g.id===v))=>`<option value="">${kosong}</option>`+L.map(g=>`<option value="${esc(g.id)}"${g.id===v?' selected':''}>${esc(g.nama)}${g.aktif?'':' (tidak aktif)'}</option>`).join('')+(v&&!guru(v)?`<option value="${esc(v)}" selected>Guru dipadam</option>`:'');
 function pilihGanti(s,H){const L=SG.filter(g=>(g.aktif&&g.id!==s.guru)||g.id===s.ganti);
  return `<select data-ganti="${esc(s.id)}" data-f="ganti${esc(s.id)}" aria-label="Guru ganti untuk ${esc(s.nama)}, ${tkh(s.tarikh)}"><option value="">Tiada guru ganti</option>`+L.map(g=>{const sibuk=H.some(x=>x.id!==s.id&&tindih(x,s)&&!(sama(x,s)&&x.guru===s.guru)&&(x.ajar===g.id||(!x.status&&x.guru===g.id))),c=cutiPada(g.id,s.tarikh);
   return `<option value="${esc(g.id)}"${g.id===s.ganti?' selected':''}>${esc(g.nama)}${c?' (sedang cuti)':sibuk?' (ada kelas lain)':''}</option>`}).join('')+(s.ganti&&!guru(s.ganti)?`<option value="${esc(s.ganti)}" selected>Guru dipadam</option>`:'')+'</select>'}
 const stat=(n,t)=>`<div class="stat"><b>${n}</b><span>${t}</span></div>`;
 const tag=(t,c='')=>`<span class="htag ${c}">${t}</span>`;
 const waktu=s=>masa(s.mula)+' – '+masa(s.tamat);
 const kosong=t=>`<p class="card">${t}</p>`;

 /* --- paparan --- */
 const V={
 utama(){const t=kini(),H=sesiHari(t),K=kelas(),{L,baki}=gaji(t.slice(0,7)),akt=SG.filter(g=>g.aktif),C=[...G.hrCuti.values()].filter(c=>c.hingga>=t&&c.dari<=tambah(t,7)).sort((a,b)=>nama1(a.dari,b.dari));
  const perluG=K.filter(k=>!guru(k.guru)?.aktif).length,tiadaK=akt.filter(g=>!kadarG(g)).length,B=[];
  if(baki)B.push([`${baki} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"','Tanda']);
  if(perluG)B.push([`${perluG} kelas perlu guru`,'data-papar="jadual"','Tugaskan']);
  if(tiadaK)B.push([`${tiadaK} guru aktif belum ada kadar sejam`,'data-papar="guru"','Lengkapkan']);
  if(!K.length)B.push(['Belum ada kelas dalam jadual','data-papar="jadual"','Tambah kelas']);
  return `<div class="stats">${stat(akt.length,'guru aktif')}${stat(H.length,'kelas hari ini')}${stat(akt.filter(g=>cutiPada(g.id,t)).length,'guru cuti hari ini')}${stat(rm(L.reduce((a,x)=>a+x.sen,0)),'bayaran '+namaB(t.slice(0,7))+' setakat ini')}</div>
  <div class="hgrid" style="margin-top:24px">${B.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${B.map(([x,a,n])=>`<div class="hganti hlaku"><span>${x}</span><button class="hpaut" type="button" ${a}>${n}</button></div>`).join('')}</div></article>`:''}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${H.map(s=>`<div class="hganti hlaku"><div><b>${esc(s.nama)}</b><div class="small">${waktu(s)} · ${esc(namaG(s.guru))}${s.ajar&&s.ajar!==s.guru?', diganti '+esc(namaG(s.ajar)):''}</div></div>${tag(STATUS[s.status]||'Belum ditanda',s.status==='hadir'?'ok':s.status==='tidak'?'me':s.status?'am':'')}</div>`).join('')||'<p class="small">Tiada kelas hari ini.</p>'}</div>${H.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':''}</article>
  <article class="hkad"><h3>Cuti dalam 7 hari</h3><div>${C.map(c=>`<div class="hganti hlaku"><div><b>${esc(namaG(c.guru))}</b><div class="small">${hariT(c.dari)}${c.hingga>c.dari?' hingga '+hariT(c.hingga):''}</div></div>${tag(esc(c.jenis),'am')}</div>`).join('')||'<p class="small">Tiada cuti.</p>'}</div><div class="acts"><button class="btn alt" type="button" data-papar="cuti">Urus cuti</button></div></article></div>`},
 guru(){const K=kelas(),akt=SG.filter(g=>g.aktif),tak=SG.length-akt.length,L=SG.filter(g=>tapis==='semua'||g.aktif===(tapis==='aktif')),t=kini();
  return `<div class="stats">${stat(akt.length,'guru aktif')}${stat(tak,'guru tidak aktif')}${stat(K.length,'kelas')}${stat(K.filter(k=>!guru(k.guru)?.aktif).length,'kelas perlu guru')}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[['aktif','Aktif'],['tidak','Tidak aktif'],['semua','Semua']].map(([k,n])=>`<button type="button" data-tapis="${k}" data-f="t${k}" aria-pressed="${tapis===k}">${n}</button>`).join('')}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${L.map(g=>{const k=K.filter(x=>x.guru===g.id),j=[...new Set(k.flatMap(x=>x.hari.map(h=>h+' '+x.mula+' '+x.tamat)))].reduce((a,x)=>a+tempoh(...x.split(' ').slice(1)),0),c=cutiPada(g.id,t);
   return `<article class="hkad"><div class="hkh"><h3>${esc(g.nama)}</h3>${g.aktif?tag('Aktif','ok'):tag('Tidak aktif')}${c?tag('Cuti hari ini','am'):''}</div>
   <dl><dt>Subjek</dt><dd>${esc(g.subjek)||'–'}</dd><dt>Telefon</dt><dd>${g.tel?`<a href="tel:${esc(g.tel.replace(/[^\d+]/g,''))}">${esc(g.tel)}</a>`:'–'}</dd><dt>Kadar sejam</dt><dd>${!kadarG(g)?'Belum ditetapkan':g.kadar&&g.kadarM&&g.kadar!==g.kadarM?`Rendah ${rm(Math.round(g.kadar*100))}<br>Menengah ${rm(Math.round(g.kadarM*100))}`:rm(Math.round(kadarG(g)*100))+' <span class="small">(rendah dan menengah)</span>'}</dd><dt>Kelas</dt><dd>${k.length?k.map(x=>esc(x.nama)).join(', ')+` <span class="small">(${no(j)} jam seminggu)</span>`:'Belum ditugaskan'}</dd><dt>App bacaan</dt><dd>${g.akses?esc(g.emel):'Tiada'}</dd>${g.catatan?`<dt>Catatan</dt><dd>${esc(g.catatan)}</dd>`:''}</dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${esc(g.id)}">${g.lengkap?'Edit':'Lengkapkan maklumat'}</button>${g.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${esc(g.id)}">Tugaskan kelas</button>`:''}<button class="${g.aktif?'del':'btn'}" type="button" data-status="${esc(g.id)}">${g.aktif?'Nyahaktifkan':'Aktifkan semula'}</button></div></article>`}).join('')}</div>${L.length?'':kosong(SG.length?'Tiada guru dalam senarai ini.':'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},

 jadual(){const K=kelas(),L=K.filter(k=>!jGuru||(jGuru==='-'?!guru(k.guru)?.aktif:k.guru===jGuru));
  return `<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${jGuru==='-'?' selected':''}>Kelas perlu guru</option>${SG.map(g=>`<option value="${esc(g.id)}"${jGuru===g.id?' selected':''}>${esc(g.nama)}</option>`).join('')}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${L.length?`<div class="hminggu">${SUSUN.map(h=>{const D=L.filter(k=>k.hari.includes(h));return `<div class="hhari${D.length?'':' kos'}"><h3>${HP[h]}</h3>${D.map(k=>{const g=guru(k.guru),b=bertembung({...k,hari:[h]},K);return `<button type="button" class="hsesi" data-borang="kelas" data-id="${esc(k.id)}" aria-label="Edit ${esc(k.nama)}, ${HP[h]} ${waktu(k)}, ${esc(namaG(k.guru))}"><span class="small">${waktu(k)}</span><b>${esc(k.nama)}</b><span>${esc(namaG(k.guru))}</span>${k.guru&&!g?.aktif||!k.guru?tag('Perlu guru','me'):''}${b.length?tag('Bertindih','me'):''}${gabungan({...k,hari:[h]},K).length?tag('Gabungan','am'):''}</button>`}).join('')||'<p class="small">Tiada kelas</p>'}</div>`}).join('')}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:kosong(K.length?'Tiada kelas untuk pilihan ini.':'Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.')}`},

 hadir(){const L=sesiHari(hTarikh),baki=L.filter(s=>!s.status&&guru(s.guru)?.aktif).length,akan=hTarikh>kini();
  return `<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">‹</button><input type="date" id="hhT" data-f="hhT" value="${hTarikh}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">›</button>${hTarikh!==kini()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':''}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${hariT(hTarikh)}</h2>${akan&&L.length?'<p class="small">Tarikh ini belum tiba. Guru ganti boleh dipilih awal bagi guru yang cuti.</p>':''}
  ${baki&&!akan?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${baki} yang belum ditanda sebagai hadir</button></div>`:''}
  ${L.map(s=>`<article class="hrow"><div class="hinfo"><span class="small">${waktu(s)}</span><b>${esc(s.nama)}</b><span>${esc(namaG(s.guru))} ${s.luar?tag('Luar jadual'):''}${!s.tanda&&s.status==='cuti'?tag('Dalam senarai cuti','am'):''}${!s.tanda&&!guru(s.guru)?.aktif?tag('Perlu guru','me'):''}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${esc(namaG(s.guru))} untuk ${esc(s.nama)}">${Object.entries(STATUS).map(([k,n])=>`<button type="button" data-tanda="${k}" data-s="${esc(s.id)}" data-f="${k+esc(s.id)}" aria-pressed="${s.status===k}"${akan&&k!=='cuti'&&k!=='batal'?' disabled':''}>${n}</button>`).join('')}</div>
   <div class="hlagi">${s.status==='tidak'||s.status==='cuti'?`<div><span class="lbl">Guru ganti</span>${pilihGanti(s,L)}</div>`:''}${s.gabung?`<p class="small">${esc(namaG(s.ajar))}: kelas gabungan dengan ${esc(s.gabung)}. Bayaran dikira sekali sahaja.</p>`:s.ajar?`<div class="hjam"><label class="lbl" for="j${esc(s.id)}">Jam dibayar</label><input id="j${esc(s.id)}" data-jam="${esc(s.id)}" data-f="j${esc(s.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${no(s.jam)}"></div><p class="small">${esc(namaG(s.ajar))}: ${s.kadar?`${no(s.jam)} jam × ${rm(Math.round(s.kadar*100))} = <b>${rm(s.sen)}</b>`:'kadar sejam belum ditetapkan'}</p>`:''}</div></div></article>`).join('')||kosong('Tiada kelas dalam jadual pada hari ini.')}`},

 cuti(){const t=kini(),L=[...G.hrCuti].map(([id,c])=>({...c,id})).sort((a,b)=>nama1(b.dari,a.dari)),akan=L.filter(c=>c.hingga>=t).reverse(),lepas=L.filter(c=>c.hingga<t);
  const baris=(c,buka)=>{const hr=Math.round((pd(c.hingga)-pd(c.dari))/864e5)+1;let S=[];
   if(buka){const a=c.dari<t?t:c.dari,had=tambah(a,59),b=c.hingga<had?c.hingga:had;const H=julat(a,b);S=H.filter(s=>s.guru===c.guru&&s.status==='cuti').map(s=>[s,H.filter(x=>x.tarikh===s.tarikh)])}
   return `<article class="hkad"><div class="hkh"><h3>${esc(namaG(c.guru))}</h3>${tag(esc(c.jenis),'am')}${c.dari<=t&&t<=c.hingga?tag('Sedang cuti','me'):''}</div><p>${hariT(c.dari)}${hr>1?' hingga '+hariT(c.hingga):''} <span class="small">(${hr} hari)</span></p>${c.sebab?`<p class="small">${esc(c.sebab)}</p>`:''}
   ${buka?`<h4>Kelas ganti</h4>${S.map(([s,H])=>`<div class="hganti"><div><b>${esc(s.nama)}</b><div class="small">${hariT(s.tarikh)}, ${waktu(s)}</div></div>${pilihGanti(s,H)}</div>`).join('')||'<p class="small">Tiada kelas terlibat.</p>'}`:''}
   <div class="acts"><button class="btn alt" type="button" data-borang="cuti" data-id="${esc(c.id)}">Edit</button><button class="del" type="button" data-padam="hrCuti" data-id="${esc(c.id)}">Padam</button></div></article>`};
  return `<div class="hbar"><h2 class="hh2">Cuti semasa dan akan datang</h2><button class="btn" type="button" data-borang="cuti">Rekod cuti</button></div>${akan.length?`<div class="hgrid">${akan.map(c=>baris(c,true)).join('')}</div>`:kosong('Tiada guru bercuti.')}
  ${lepas.length?`<h2 class="hh2" style="margin-top:28px">Cuti lepas</h2><div class="hgrid">${lepas.map(c=>baris(c,false)).join('')}</div>`:''}`},

 bayar(){const{L,baki}=gaji(),B=[];const n=new Date();for(let i=0;i<24;i++){const d=new Date(n.getFullYear(),n.getMonth()-i,1);B.push(ymd(d).slice(0,7))}
  const T=L.reduce((a,x)=>[a[0]+x.n,a[1]+x.jam,a[2]+x.sen],[0,0,0]);
  return `<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${B.map(b=>`<option value="${b}"${b===bulan?' selected':''}>${namaB(b)}</option>`).join('')}</select></div>${L.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':''}</div>
  ${baki?`<p class="card"><b>${baki} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:''}
  ${L.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td><b>${esc(namaG(x.id))}</b></td><td>${x.n}</td><td>${x.ganti}</td><td>${no(x.jam)}</td><td><b>${rm(x.sen)}</b>${x.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':''}</td><td><button class="hpaut" type="button" data-butir="${esc(x.id)}">Butiran</button></td></tr>`).join('')}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${T[0]}</td><td>${L.reduce((a,x)=>a+x.ganti,0)}</td><td>${no(T[1])}</td><td><b>${rm(T[2])}</b></td><td></td></tr></tfoot></table>`:kosong('Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.')}
  <p class="small">Bayaran = jam dibayar × kadar sejam guru yang mengajar. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},

 prestasi(){const t=kini(),S=julat(tambah(t,-89),t),P=[...G.hrPrestasi].map(([id,p])=>({...p,id})).sort((a,b)=>nama1(b.tarikh,a.tarikh)),L=SG.filter(g=>g.aktif),pr=(a,b)=>b?Math.round(a/b*100)+'%':'–';
  const R=P.filter(p=>!pGuru||p.guru===pGuru);
  return `<div class="hbar"><h2 class="hh2">Ringkasan 90 hari lepas</h2><button class="btn" type="button" data-borang="prestasi">Tambah penilaian</button></div>
  ${L.length?`<table class="stack"><thead><tr><th>Guru</th><th>Kehadiran</th><th>Tepat masa</th><th>Jam mengajar</th><th>Kelas ganti diambil</th><th>Penilaian terkini</th></tr></thead><tbody>${L.map(g=>{const X=S.filter(s=>s.guru===g.id),h=X.filter(s=>s.status==='hadir').length,l=X.filter(s=>s.status==='lewat').length,x=X.filter(s=>s.status==='tidak').length,A=S.filter(s=>s.ajar===g.id),p=P.find(p=>p.guru===g.id);
   return `<tr><td><b>${esc(g.nama)}</b></td><td>${pr(h+l,h+l+x)}</td><td>${pr(h,h+l)}</td><td>${no(A.reduce((a,s)=>a+s.kira,0))}</td><td>${A.filter(s=>s.guru!==g.id&&!s.gabung).length}</td><td>${p?purata(p)+' / 5':'Belum dinilai'}</td></tr>`}).join('')}</tbody></table><p class="small">Cuti dan kelas batal tidak menjejaskan peratus kehadiran.</p>`:kosong('Belum ada guru aktif.')}
  <div class="hbar" style="margin-top:28px"><h2 class="hh2">Rekod penilaian</h2><div class="hsel"><label class="lbl" for="hpG">Guru</label><select id="hpG" data-f="hpG">${pilihG(pGuru,'Semua guru',SG)}</select></div></div>
  ${R.length?`<div class="hgrid">${R.map(p=>`<article class="hkad"><div class="hkh"><h3>${esc(namaG(p.guru))}</h3>${tag(purata(p)+' / 5','ok')}</div><p class="small">${tkh(p.tarikh)}</p><dl class="hn">${Object.entries(NILAI).map(([k,n])=>`<dt>${n}</dt><dd>${p.nilai?.[k]||'–'} / 5</dd>`).join('')}</dl>${p.catatan?`<p style="white-space:pre-line">${esc(p.catatan)}</p>`:''}<div class="acts"><button class="btn alt" type="button" data-borang="prestasi" data-id="${esc(p.id)}">Edit</button><button class="del" type="button" data-padam="hrPrestasi" data-id="${esc(p.id)}">Padam</button></div></article>`).join('')}</div>`:kosong('Belum ada penilaian.')}`}};
 const purata=p=>{const v=Object.values(p.nilai||{}).filter(Boolean);return v.length?(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1):'–'};
 const namaB=b=>BL[+b.slice(5)-1]+' '+b.slice(0,4);
 function gaji(bln=bulan){const t=kini(),a=bln+'-01',d=pd(a),z=ymd(new Date(d.getFullYear(),d.getMonth()+1,0)),S=julat(a,z<t?z:t),M=new Map();
  for(const s of S)if(s.ajar){const x=M.get(s.ajar)||M.set(s.ajar,{id:s.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(s.ajar);x.S.push(s);if(s.gabung)continue;x.n++;x.jam+=s.kira;x.sen+=s.sen;if(s.ajar!==s.guru)x.ganti++;if(!s.kadar)x.tiada++}
  const B=S.filter(s=>!s.status&&s.tarikh<t);return{L:[...M.values()].sort((a,b)=>nama1(namaG(a.id),namaG(b.id))),baki:B.length,pertama:B[0]?.tarikh}}

 const lukis=()=>{clearTimeout(tm);tm=setTimeout(lukisKini,30)};
 function lukisKini(){if(!document.documentElement.hasAttribute('data-masuk'))return;SG=semua();
  const r=Object.values(st).find(s=>s.ralat),muat=Object.values(st).some(s=>!s.ok);
  $('hrStat').textContent=r?'Data guru tidak dapat dibaca ('+r.ralat+'). Buka semula app.':muat?(navigator.onLine?'Memuatkan data guru…':'Tiada internet. Data yang dipaparkan mungkin belum lengkap.'):'';
  $('hrTab').innerHTML=PAPAR.map(([k,n])=>`<button type="button" data-papar="${k}" data-f="p${k}" ${papar===k?'aria-current="page"':''}>${n}</button>`).join('');
  {const a=document.querySelector('#hrTab [aria-current]'),n=$('hrTab');if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}
  const f=document.activeElement?.dataset?.f;$('hrIsi').innerHTML=V[papar]();
  if(f)[...document.querySelectorAll('#guru [data-f]')].find(e=>e.dataset.f===f)?.focus({preventScroll:true})}

 /* --- borang --- */
 const med=(id,l,h,c='')=>`<div class="${c}"><label class="lbl" for="${id}">${l}</label>${h}</div>`;
 const hariB=H=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${SUSUN.map(h=>`<label><input type="checkbox" name="hari" value="${h}"${H.includes(h)?' checked':''}><span>${HP[h]}</span></label>`).join('')}</fieldset>`;
 function buka(tajuk,isi,fn,padam=''){hantarForm=fn;$('hrDlg').innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${tajuk}</h2><div class="grid2">${isi}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${fn?'<button class="btn" type="submit">Simpan</button>':''}<button class="btn alt" type="button" data-tutup>${fn?'Batal':'Tutup'}</button>${padam}</div></form>`;if(!$('hrDlg').open)$('hrDlg').showModal()}
 const v=id=>$(id).value.trim();
 const F={
 guru(id){const g=guru(id)||{aktif:true};
  const kosongkan=id&&g.lengkap&&!g.akses&&![...G.hrKelas.values(),...G.hrSesi.values(),...G.hrCuti.values(),...G.hrPrestasi.values()].some(x=>x.guru===id||x.ganti===id);
  buka(id?'Maklumat guru':'Tambah guru',med('fN','Nama guru',`<input id="fN" required maxlength="60" value="${esc(g.nama)}">`,'full')+med('fT','Telefon',`<input id="fT" type="tel" maxlength="20" value="${esc(g.tel)}" placeholder="Contoh: 0123456789">`)+med('fS','Subjek diajar',`<input id="fS" maxlength="120" value="${esc(g.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+med('fM','Tarikh mula bekerja',`<input id="fM" type="date" value="${esc(g.mula)}">`,'full')
   +[['fK','Kadar sejam sekolah rendah (RM)',g.kadar,25],['fKM','Kadar sejam sekolah menengah (RM)',g.kadarM,35]].map(([i,l,n,c])=>med(i,l,`<input id="${i}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${n||''}" placeholder="Contoh: ${c}">`)).join('')+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'
   +med('fE','E-mel Google (pilihan)',`<input id="fE" type="email" autocapitalize="none" value="${esc(g.emel)}"${g.akses?' readonly':''} placeholder="nama@gmail.com">`,'full')
   +(g.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':`<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>`)
   +med('fC','Catatan (pilihan)',`<textarea id="fC" rows="2" maxlength="500">${esc(g.catatan)}</textarea>`,'full'),
  ()=>{const n=v('fN'),emel=v('fE').toLowerCase(),beri=!!$('fA')?.checked;if(!n)return'Isi nama guru.';
   if(emel&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(emel))return'E-mel tidak lengkap.';if(beri&&!emel)return'Isi e-mel Google untuk membenarkan log masuk.';
   if(emel&&SG.some(x=>x.id!==id&&x.emel===emel))return'E-mel ini sudah digunakan oleh guru lain.';if(beri&&emel===me)return'Ini akaun utama. Ia sudah ada akses.';
   const d={nama:n,tel:v('fT'),kadar:Math.round((+v('fK')||0)*100)/100,kadarM:Math.round((+v('fKM')||0)*100)/100,subjek:v('fS'),mula:v('fM'),emel,catatan:v('fC'),aktif:g.aktif},ops=[b=>b.set(ref('hrGuru',id||uid()),d)];
   if(beri||(g.akses&&n!==g.nama))ops.push(b=>b.set(doc(db,'guru',emel),{nama:n,aktif:g.aktif}));
   tulis(ops,`Maklumat ${n} disimpan.`+(beri?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${emel}.`:''));if(!id)tapis='aktif'},
  kosongkan?`<button class="del" type="button" data-padam="hrGuru" data-id="${esc(id)}">Padam guru</button>`:'')},

 tugas(id){const g=guru(id),K=kelas();if(!K.length){F.kelas('',id);return}
  buka('Tugaskan kelas kepada '+esc(g.nama),`<fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${K.map(k=>`<label class="hcek"><input type="checkbox" name="kls" value="${esc(k.id)}"${k.guru===id?' checked':''}><span><b>${esc(k.nama)}</b><br><span class="small">${SUSUN.filter(h=>k.hari.includes(h)).map(h=>HP[h]).join(', ')}, ${waktu(k)}${k.guru===id?'':' · kini: '+esc(namaG(k.guru))}</span></span></label>`).join('')}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${esc(id)}">Tambah kelas baharu untuk guru ini</button></div>`,
  ()=>{const S=new Set([...document.querySelectorAll('#hrForm [name=kls]:checked')].map(e=>e.value)),U=K.filter(k=>S.has(k.id)!==(k.guru===id)),B=K.map(k=>({...k,guru:S.has(k.id)?id:k.guru===id?'':k.guru}));
   for(const k of B)if(k.guru===id){const x=bertembung(k,B)[0];if(x)return`Masa bertindih: ${k.nama} dan ${x.nama}.`}
   if(U.length)tulis(U.map(k=>b=>b.update(ref('hrKelas',k.id),{guru:S.has(k.id)?id:''})),`Tugasan kelas ${g.nama} dikemas kini.`)})},

 kelas(id,g0=''){const k=kelas().find(x=>x.id===id)||{hari:[],guru:g0||(jGuru==='-'?'':jGuru),mula:'20:00',tamat:'21:00',sejak:kini()};
  buka(id?'Edit kelas':'Tambah kelas',med('fN','Nama kelas',`<input id="fN" required maxlength="60" value="${esc(k.nama)}" placeholder="Contoh: Phonics A">`,'full')+med('fG','Guru',`<select id="fG">${pilihG(k.guru,'Belum ditugaskan')}</select>`,'full')+pilihT(tahapK(k))+hariB(k.hari)+med('fM','Masa mula',`<input id="fM" type="time" required value="${k.mula}">`)+med('fT','Masa tamat',`<input id="fT" type="time" required value="${k.tamat}">`)+med('fS','Kelas bermula pada',`<input id="fS" type="date" required value="${esc(k.sejak)}">`)+(id?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),
  ()=>{const d={nama:v('fN'),guru:v('fG'),tahap:v('fP'),hari:[...document.querySelectorAll('#hrForm [name=hari]:checked')].map(e=>+e.value),mula:v('fM'),tamat:v('fT'),sejak:v('fS')};
   if(!d.nama)return'Isi nama kelas.';if(!d.hari.length)return'Pilih sekurang-kurangnya satu hari.';if(minit(d.tamat)<=minit(d.mula))return'Masa tamat mesti selepas masa mula.';
   const x=bertembung({...d,id},kelas())[0];if(x)return`${namaG(d.guru)} sudah ada kelas ${x.nama} pada masa ini (${waktu(x)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;
   const y=gabungan({...d,id},kelas());tulis([b=>b.set(ref('hrKelas',id||uid()),d)],`Kelas ${d.nama} disimpan.`+(y.length?` Kelas gabungan dengan ${y.map(x=>x.nama).join(', ')}, bayaran dikira sekali.`:''));jGuru='';pergi('jadual')},
  id?`<button class="del" type="button" data-padam="hrKelas" data-id="${esc(id)}">Padam kelas</button>`:'')},

 luar(){buka('Sesi luar jadual',`<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>`+med('fN','Nama kelas',`<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">`,'full')+med('fG','Guru yang mengajar',`<select id="fG" required>${pilihG('','Pilih guru')}</select>`,'full')+pilihT('rendah')+med('fD','Tarikh',`<input id="fD" type="date" required max="${kini()}" value="${hTarikh>kini()?kini():hTarikh}">`,'full')+med('fM','Masa mula',`<input id="fM" type="time" required value="20:00">`)+med('fT','Masa tamat',`<input id="fT" type="time" required value="21:00">`),
  ()=>{const t=v('fD'),m=v('fM'),a=v('fT'),g=v('fG');if(!v('fN')||!g||!t)return'Lengkapkan semua maklumat.';if(t>kini())return'Pilih hari ini atau tarikh yang sudah lepas.';if(minit(a)<=minit(m))return'Masa tamat mesti selepas masa mula.';
   perlu(t);const s={id:t+'_x'+uid(),tarikh:t,kelas:'',nama:v('fN'),guru:g,tahap:v('fP'),mula:m,tamat:a,luar:true,ganti:'',jam:tempoh(m,a)};
   tulis([simpanSesi(s,{status:'hadir'})],'Sesi ditambah dan ditanda hadir.');hTarikh=t})},

 cuti(id){const c=G.hrCuti.get(id)||{dari:kini(),hingga:kini(),jenis:JENIS[0]};
  buka(id?'Edit cuti':'Rekod cuti',med('fG','Guru',`<select id="fG" required>${pilihG(c.guru||'','Pilih guru')}</select>`,'full')+med('fD','Dari',`<input id="fD" type="date" required value="${c.dari}">`)+med('fH','Hingga',`<input id="fH" type="date" required value="${c.hingga}">`)+med('fJ','Jenis cuti',`<select id="fJ">${JENIS.map(j=>`<option${j===c.jenis?' selected':''}>${j}</option>`).join('')}</select>`,'full')+med('fS','Sebab (pilihan)',`<input id="fS" maxlength="200" value="${esc(c.sebab)}">`,'full'),
  ()=>{const d={guru:v('fG'),dari:v('fD'),hingga:v('fH'),jenis:v('fJ'),sebab:v('fS')};if(!d.guru)return'Pilih guru.';if(d.hingga<d.dari)return'Tarikh "Hingga" mesti sama atau selepas "Dari".';
   if([...G.hrCuti].some(([i,x])=>i!==id&&x.guru===d.guru&&x.dari<=d.hingga&&d.dari<=x.hingga))return'Guru ini sudah ada rekod cuti pada tarikh tersebut.';
   tulis([b=>b.set(ref('hrCuti',id||uid()),d)],`Cuti ${namaG(d.guru)} disimpan. Pilih guru ganti bagi kelas yang terlibat.`)})},

 prestasi(id){const p=G.hrPrestasi.get(id)||{tarikh:kini(),guru:pGuru,nilai:{}};
  buka(id?'Edit penilaian':'Tambah penilaian',med('fG','Guru',`<select id="fG" required>${pilihG(p.guru||'','Pilih guru')}</select>`)+med('fD','Tarikh',`<input id="fD" type="date" required value="${p.tarikh}">`)+Object.entries(NILAI).map(([k,n])=>med('fn_'+k,n,`<select id="fn_${k}" required><option value="">Pilih</option>${[[5,'Cemerlang'],[4,'Baik'],[3,'Memuaskan'],[2,'Perlu dibaiki'],[1,'Lemah']].map(([x,t])=>`<option value="${x}"${p.nilai?.[k]===x?' selected':''}>${x} – ${t}</option>`).join('')}</select>`)).join('')+med('fC','Catatan (pilihan)',`<textarea id="fC" rows="3" maxlength="1000">${esc(p.catatan)}</textarea>`,'full'),
  ()=>{const d={guru:v('fG'),tarikh:v('fD'),nilai:Object.fromEntries(Object.keys(NILAI).map(k=>[k,+v('fn_'+k)])),catatan:v('fC')};if(!d.guru)return'Pilih guru.';tulis([b=>b.set(ref('hrPrestasi',id||uid()),d)],`Penilaian ${namaG(d.guru)} disimpan.`)})}};

 $('hrDlg').addEventListener('submit',e=>{e.preventDefault();const r=hantarForm?.();if(r){$('hrErr').textContent=r;return}$('hrDlg').close();lukis()});

 /* --- tindakan --- */
 const cari=id=>sesiHari(id.slice(0,10)).find(s=>s.id===id);
 const pasti=(b,t)=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent=t;return false};
 function muatCsv(){const q=x=>{let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'},{L}=gaji();
  const R=[['Guru','Tarikh','Kelas','Kadar bayaran','Masa','Kelas ganti','Jam','Kadar sejam (RM)','Jumlah (RM)','Catatan']];for(const x of L){for(const s of x.S)R.push([namaG(x.id),s.tarikh,s.nama,TAHAP[s.tahap],s.mula+' - '+s.tamat,s.ajar!==s.guru?'Ya, ganti '+namaG(s.guru):'',no(s.kira),s.kadar.toFixed(2),(s.sen/100).toFixed(2),s.gabung?'Gabungan dengan '+s.gabung:'']);R.push([namaG(x.id),'JUMLAH','','','','',no(x.jam),'',(x.sen/100).toFixed(2),''])}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+R.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=`bayaran-guru-${bulan}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
 $('guru').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.type==='submit')return;const d=b.dataset;
  if('tutup'in d){$('hrDlg').close();return}
  if(d.borang){F[d.borang](d.id||'',d.g);return}
  if(d.papar){nota('');if(d.papar==='hadir')hTarikh=kini();pergi(d.papar);return}
  if(d.tapis){tapis=d.tapis;lukisKini();return}
  if(d.hari){hTarikh=d.hari==='0'?kini():tambah(hTarikh,+d.hari);perlu(hTarikh);nota('');lukisKini();return}
  if(d.status){const g=guru(d.status);if(g.aktif&&!pasti(b,g.akses?'Pasti? Akses app bacaan juga dihentikan':'Pasti nyahaktifkan?'))return;const ops=[],a=!g.aktif;
   if(g.lengkap)ops.push(x=>x.update(ref('hrGuru',g.id),{aktif:a}));if(g.akses)ops.push(x=>x.set(doc(db,'guru',g.emel),{nama:g.nama,aktif:a}));
   const n=kelas().filter(k=>k.guru===g.id).length;tulis(ops,a?`${g.nama} kini aktif.`:`${g.nama} kini tidak aktif.`+(n?` ${n} kelasnya perlu ditugaskan kepada guru lain.`:''));return}
  if(d.padam){if(!pasti(b,'Pasti padam?'))return;tulis([x=>x.delete(ref(d.padam,d.id))],'Rekod dipadam.');if($('hrDlg').open)$('hrDlg').close();return}
  if(d.tanda){const s=cari(d.s);if(!s)return;if(!s.tanda&&s.status===d.tanda){nota('Guru ini dalam senarai cuti. Ubah rekodnya di Cuti & ganti.');return}
   const buang=s.tanda&&s.status===d.tanda;
   if(buang&&s.luar){if(!pasti(b,'Padam sesi ini?'))return;tulis([x=>x.delete(ref('hrSesi',s.id))],'Sesi luar jadual dipadam.');return}
   if(!s.guru&&(d.tanda==='hadir'||d.tanda==='lewat')){nota('Kelas ini belum ada guru. Tugaskan guru dahulu.');return}
   tulis([simpanSesi(s,{status:buang?'':d.tanda})],buang?`Tanda untuk ${s.nama} dibuang.`:`${s.nama}: ${STATUS[d.tanda]}.`);return}
  if(b.id==='hSemua'){const L=sesiHari(hTarikh).filter(s=>!s.status&&guru(s.guru)?.aktif);if(L.length)tulis(L.map(s=>simpanSesi(s,{status:'hadir'})),`${L.length} sesi ditanda hadir.`);return}
  if(b.id==='hBaki'){const t=gaji(papar==='utama'?kini().slice(0,7):bulan).pertama;if(t){hTarikh=t;pergi('hadir')}return}
  if(b.id==='hCsv'){muatCsv();return}
  if(d.butir){const x=gaji().L.find(y=>y.id===d.butir);if(x)buka(`${esc(namaG(x.id))}, ${namaB(bulan)}`,`<div class="full">${x.S.map(s=>`<div class="hganti"><div><b>${esc(s.nama)}</b><div class="small">${hariT(s.tarikh)}, ${waktu(s)}${s.ajar!==s.guru?' · ganti '+esc(namaG(s.guru)):''}</div></div><div class="hka">${s.gabung?`<div class="small">Gabungan,<br>dikira sekali</div>`:`<b>${rm(s.sen)}</b><div class="small">${no(s.jam)} jam × ${rm(Math.round(s.kadar*100))}</div>`}</div></div>`).join('')}<div class="hganti"><b>Jumlah (${no(x.jam)} jam)</b><b>${rm(x.sen)}</b></div></div>`,null)}});
 $('guru').addEventListener('change',e=>{const t=e.target,d=t.dataset;
  if(t.id==='hjG'){jGuru=t.value;lukisKini()}
  else if(t.id==='hpG'){pGuru=t.value;lukisKini()}
  else if(t.id==='hbB'){bulan=t.value;perlu(bulan+'-01');lukisKini()}
  else if(t.id==='hhT'){if(t.value){hTarikh=t.value;perlu(hTarikh);nota('');lukisKini()}}
  else if(d.ganti){const s=cari(d.ganti);if(s)tulis([simpanSesi(s,{ganti:t.value})],t.value?`${namaG(t.value)} menggantikan ${s.nama} pada ${tkh(s.tarikh)}.`:`Guru ganti untuk ${s.nama} dibuang.`)}
  else if(d.jam){const s=cari(d.jam),n=parseFloat(t.value);if(!s||!(n>=0&&n<=24)){nota('Jam mesti antara 0 hingga 24.');lukisKini();return}tulis([simpanSesi(s,{jam:Math.round(n*100)/100})],`Jam dibayar untuk ${s.nama} disimpan.`)}});
 const tengok=()=>{mula();lukisKini()};
 addEventListener('hashchange',()=>{const k=dariHash();if(k!==papar){papar=k;nota('');$('hrDlg').close();lukisKini();scrollTo(0,0)}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)lukis()});addEventListener('online',lukis);addEventListener('offline',lukis);
 return{tengok,lukis,pend:()=>Object.values(st).some(s=>s.pend),henti(){Object.values(un).forEach(f=>f());for(const k in un)delete un[k]}}}
