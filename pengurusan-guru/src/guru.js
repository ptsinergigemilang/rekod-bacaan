// Pengurusan guru: maklumat, tugasan kelas, jadual, kehadiran dan guru ganti, bayaran, prestasi.
// Hanya untuk akaun utama. Semua data di data/<akaun utama>/{hrGuru,hrKelas,hrSesi,hrPrestasi,hrTetapan,hrCuti},
// iaitu laluan yang tidak boleh dibaca oleh guru mengikut firestore.rules.
import {doc,collection,query,where,onSnapshot,writeBatch} from 'firebase/firestore';

import {HINGGA_UMUM,NEGERI,UMUM} from './cuti-umum.js';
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
const STATUS={hadir:'Hadir',lewat:'Lewat',tidak:'Tidak hadir',batal:'Kelas batal'};

// Bintang daripada pelajar. hrPrestasi: satu rekod bagi setiap kali telefon dihulur, {guru,tarikh,n:[1 bintang … 5 bintang]}, tanpa nama pelajar
const BINTANG=['Tidak suka','Kurang suka','Biasa','Suka','Suka sangat'];
const PUSAT='Pusat Tuisyen Sinergi Gemilang';
const PAPAR=[['utama','Ringkasan'],['guru','Guru'],['jadual','Kelas & jadual'],['hadir','Kehadiran'],['bayar','Bayaran'],['prestasi','Prestasi'],['tetapan','Tetapan']];

/* --- surat pelantikan (PDF) --- */
const TERMA=['Bayaran dikira mengikut jam mengajar yang dihadiri, berdasarkan kadar sejam yang dinyatakan di atas.',
 'Sesi yang tidak dihadiri tidak dibayar. Jika kelas diambil oleh guru ganti, bayaran sesi itu diberikan kepada guru ganti.',
 'Kelas gabungan, iaitu beberapa tahap yang diajar serentak, dikira sebagai satu sesi.',
 'Tutor hendaklah memaklumkan pihak pusat seawal mungkin jika tidak dapat hadir, supaya guru ganti dapat diatur.',
 'Tutor hendaklah hadir tepat pada masanya dan membuat persediaan mengajar yang mencukupi.',
 'Maklumat pelajar dan ibu bapa adalah sulit dan tidak boleh didedahkan kepada pihak lain.',
 'Jadual kelas boleh dipinda mengikut keperluan pusat dengan makluman awal kepada tutor.',
 'Pelantikan ini boleh ditamatkan oleh mana-mana pihak dengan notis bertulis 14 hari.'];
const tkhP=s=>{const d=pd(s);return d.getDate()+' '+BL[d.getMonth()]+' '+d.getFullYear()};
let muatS=null;
const alatSurat=()=>muatS??=new Promise((ok,x)=>{const s=document.createElement('script');s.src='surat.js';s.onload=()=>ok(self.jspdf.jsPDF);s.onerror=()=>{muatS=null;s.remove();x(Error())};document.head.append(s)});
function buatSurat(jsPDF,D){const d=new jsPDF({unit:'mm',format:'a4'}),K=22,W=166,B=297;let y=0;
 const f=(b,z=11,c='#1b1a38')=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(z);d.setTextColor(c)};
 const ruang=h=>{if(y+h>B-22){d.addPage();y=24}};
 const tulis=(t,{b=0,z=11,x=K,w=W,jarak=3,c}={})=>{f(b,z,c);const h=z*.48;for(const l of d.splitTextToSize(String(t),w)){ruang(h);d.text(l,x,y);y+=h}y+=jarak};
 // kepala surat
 d.addImage(self.LOGO_SURAT,'JPEG',K,12,30,25.9);f(1,17,'#14573a');const NP=d.splitTextToSize(D.pusat,W-36);d.text(NP,K+36,20);
 f(0,9.5,'#45445e');{let a=26+(NP.length-1)*7;for(const l of[...d.splitTextToSize(D.alamatP||'',W-36),[D.telP&&'Tel: '+D.telP,D.emelP].filter(Boolean).join('   '),[D.webP,D.daftar&&'No. pendaftaran: '+D.daftar].filter(Boolean).join('   ')].flatMap(l=>l?d.splitTextToSize(l,W-36):[])){d.text(l,K+36,a);a+=4.4}y=Math.max(42,a)}
 d.setFillColor('#14573a');d.rect(K,y,W,1.1,'F');d.setFillColor('#f9ed12');d.rect(K,y+1.1,W,.7,'F');y+=11;
 f(0);d.text('Rujukan: '+D.ruj,K,y);d.text('Tarikh: '+tkhP(D.tarikh),K+W,y,{align:'right'});y+=11;
 tulis(D.nama,{b:1,jarak:.4});if(D.ic)tulis('No. KP: '+D.ic,{jarak:.4});if(D.alamat)for(const l of D.alamat.split('\n'))tulis(l,{jarak:.4});
 y+=6;tulis('Tuan/Puan,',{jarak:4});tulis('SURAT PELANTIKAN SEBAGAI '+D.jawatan.toUpperCase(),{b:1,z:12.5,jarak:4});
 tulis('Dengan hormatnya perkara di atas dirujuk.',{jarak:3.5});
 tulis(`2.  Sukacita dimaklumkan bahawa ${D.pusat} melantik tuan/puan sebagai ${D.jawatan} mulai ${tkhP(D.mula)}${D.tamat?' hingga '+tkhP(D.tamat):''}. Butiran pelantikan adalah seperti berikut:`,{jarak:4});
 const baris=(a,b)=>{f(0,10.5);const L=d.splitTextToSize(b,W-58);const h=Math.max(1,L.length)*5+3.4;ruang(h);d.setDrawColor('#cde3d7');d.setLineWidth(.25);d.line(K,y+h-4.6,K+W,y+h-4.6);f(1,10.5);d.text(a,K+1,y);f(0,10.5);d.text(L,K+56,y);y+=h+.8};
 baris('Jawatan',D.jawatan);if(D.subjek)baris('Subjek',D.subjek);baris('Tarikh mula',tkhP(D.mula));if(D.tamat)baris('Tarikh tamat',tkhP(D.tamat));for(const[a,b]of D.kadar)baris(a,b);y+=4;
 let n=3;if(D.kelas.length){ruang(24);tulis(`${n++}.  Kelas yang ditugaskan setakat tarikh surat ini:`,{jarak:2.5});
  const kep=()=>{d.setFillColor('#14573a');d.rect(K,y-4.6,W,6.8,'F');f(1,10,'#ffffff');d.text('Hari',K+2,y);d.text('Masa',K+28,y);d.text('Kelas',K+86,y);y+=7.4};kep();
  for(const[a,b,c]of D.kelas){f(0,10);const L=d.splitTextToSize(c,W-88),h=L.length*4.8+2.4;if(y+h>B-22){d.addPage();y=24;kep();f(0,10)}d.text(a,K+2,y);d.text(b,K+28,y);d.text(L,K+86,y);d.setDrawColor('#cde3d7');d.line(K,y+h-4.7,K+W,y+h-4.7);y+=h+.4}y+=5}
 ruang(20);tulis(`${n++}.  Pelantikan ini tertakluk kepada terma berikut:`,{jarak:2});
 D.terma.forEach((t,i)=>{f(0,10.5);const L=d.splitTextToSize(t,W-14);ruang(L.length*5);d.text(`(${String.fromCharCode(97+i%26)})`,K+4,y);d.text(L,K+13,y);y+=L.length*5+1.4});y+=3;
 tulis(`${n}.  Sila tandatangan ruangan penerimaan di bawah dan kembalikan satu salinan kepada pihak pusat. Kerjasama tuan/puan didahului dengan ucapan terima kasih.`,{jarak:5});
 ruang(48);tulis('Yang benar,',{jarak:18});d.setDrawColor('#1b1a38');d.setLineWidth(.3);d.line(K,y,K+70,y);y+=5;tulis(D.tt||'Nama:',{b:!!D.tt,jarak:.3});tulis(D.ttJ||'Jawatan:',{jarak:.3});tulis(D.pusat,{jarak:9});
 ruang(62);d.setDrawColor('#14573a');d.setLineWidth(.4);d.rect(K,y-2,W,56);y+=5;tulis('PENERIMAAN PELANTIKAN',{b:1,x:K+5,w:W-10,jarak:2});
 tulis(`Saya, ${D.nama}${D.ic?' (No. KP: '+D.ic+')':''}, menerima pelantikan ini dan bersetuju dengan terma yang dinyatakan di atas.`,{x:K+5,w:W-10,z:10.5,jarak:17});
 d.setDrawColor('#1b1a38');d.setLineWidth(.3);d.line(K+5,y,K+75,y);d.line(K+100,y,K+W-5,y);y+=5;f(0,10);d.text('Tandatangan',K+5,y);d.text('Tarikh',K+100,y);
 const m=d.getNumberOfPages();for(let i=1;i<=m;i++){d.setPage(i);f(0,8.5,'#6b6a80');d.text(D.ruj,K,B-10);d.text(`Muka surat ${i} daripada ${m}`,K+W,B-10,{align:'right'})}
 return d.output('blob')}

export function pengurusanGuru({db,me,akses}){
 const G={hrGuru:new Map(),hrKelas:new Map(),hrSesi:new Map(),hrPrestasi:new Map(),hrTetapan:new Map(),hrCuti:new Map()};
 const st={};const un={};
 const dariHash=()=>PAPAR.some(([k])=>k===location.hash.slice(1))?location.hash.slice(1):'utama';
 const pergi=k=>{papar=k;if(dariHash()!==k)location.hash=k;lukisKini();scrollTo(0,0)};
 let papar=dariHash(),tapis='aktif',jGuru='',hTarikh=kini(),bulan=kini().slice(0,7),hantarForm=null,tm=0,jCara='bulan',jBulan=kini().slice(0,7),jHari=kini();
 let batas=tambah(kini(),-100).slice(0,8)+'01'; // rekod sesi dimuat dari tarikh ini; dilanjutkan jika bulan lama dibuka
 // Tetapan: hrTetapan/pusat {nama,alamat,tel,emel,web,daftar} dan hrTetapan/surat {nama,jawatan,jawatanT,awalan,terma,bil}
 const tet=()=>{const P=G.hrTetapan.get('pusat')||{},T=G.hrTetapan.get('surat')||{};return{P:{...P,nama:P.nama||PUSAT,alamat:P.alamat??T.alamat??'',tel:P.tel??T.tel??'',daftar:P.daftar??T.daftar??'',negeri:NEGERI[P.negeri]?P.negeri:''},T:{...T,jawatan:T.jawatan||'Pengurus',jawatanT:T.jawatanT||'Tutor Sambilan',awalan:T.awalan||'PTSG/TUTOR',terma:T.terma?.length?T.terma:TERMA}}};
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

 // "Darjah 4 · English" + "Darjah 5 · English" = "Darjah 4, 5 · English"
 const pecah=n=>{const i=n.indexOf(' · ');return i<0?[n,'']:[n.slice(0,i),n.slice(i+3)]};
 const namaGab=N=>{if(N.length<2)return N[0]||'';const P=N.map(pecah),s=P[0][1];if(!s||P.some(x=>x[1].toLowerCase()!==s.toLowerCase()))return N.join(' + ');
  const T=P.map(x=>x[0].match(/^(.*\S) (\d+)$/));return (T.every(t=>t&&t[1]===T[0][1])?T[0][1]+' '+T.map(t=>t[2]).join(', '):P.map(x=>x[0]).join(', '))+' · '+s};
 // Slot mengajar seorang guru: kelas gabungan menjadi satu slot
 const slotGuru=(id,K)=>{const M=new Map();for(const h of SUSUN)for(const k of K)if(k.guru===id&&k.hari.includes(h)){const x=h+' '+k.mula+' '+k.tamat;(M.get(x)||M.set(x,{h,mula:k.mula,tamat:k.tamat,K:[]}).get(x)).K.push(k)}return[...M.values()]};
 // Kelas tanpa guru dengan subjek, hari dan masa yang sama seperti kelas guru ini
 const bolehGabung=(id,K)=>slotGuru(id,K).map(t=>({...t,C:K.filter(k=>!guru(k.guru)?.aktif&&k.guru!==id&&k.hari.length===1&&k.hari[0]===t.h&&sama(k,t)&&!/^private/i.test(k.nama)&&t.K.some(x=>pecah(x.nama)[1]&&pecah(x.nama)[1].toLowerCase()===pecah(k.nama)[1].toLowerCase()))})).filter(t=>t.C.length);
 // Sesi gabungan dipaparkan dan ditanda sebagai satu
 function kumpul(L){const M=new Map();for(const s of L){const k=s.luar||!s.guru?s.id:[s.tarikh,s.guru,s.mula,s.tamat,s.status,s.ganti].join('|');(M.get(k)||M.set(k,[]).get(k)).push(s)}
  return[...M.values()].map(X=>{const u=X.find(s=>!s.gabung)||X[0];return{...u,utama:u.id,id:X.map(s=>s.id).join(','),nama:namaGab(X.map(s=>s.nama)),bil:X.length}})}

 // Sesi pada satu tarikh: jadual biasa + rekod yang sudah ditanda (walaupun kelas kemudian diubah atau dipadam)
 // Cuti kelas: hrCuti {dari,hingga,sebab,kelas:[id]}; senarai kosong = semua kelas. Sesi menjadi "batal" kecuali jika sudah ditanda sendiri.
 // Cuti umum hanya untuk rujukan; kelas tidak dibatalkan sehingga "Tanda cuti" ditekan. Tanpa negeri: hanya cuti yang (hampir) seluruh negara.
 const umum=(a,z)=>{const n=tet().P.negeri;return UMUM.filter(u=>u.t>=a&&u.t<=z&&(!u.k||(n?u.k.includes(n):u.k.length>14)))};
 const cutiSemua=t=>[...G.hrCuti.values()].some(c=>c.dari<=t&&t<=c.hingga&&!c.kelas?.length);
 const cutiK=(t,id)=>{for(const c of G.hrCuti.values())if(c.dari<=t&&t<=c.hingga&&(!c.kelas?.length||c.kelas.includes(id)))return c.sebab||'Cuti';return''};
 function sesiHari(t,K=kelas(),R=null){const h=pd(t).getDay(),L=[],ada=new Set();R??=[...G.hrSesi].filter(([,r])=>r.tarikh===t);const M=new Map(R);
  const tambahS=(id,r,k)=>{const a=r?.status?r:k,s={id,tarikh:t,kelas:k?.id||r?.kelas||'',nama:r?.status?r.nama:k.nama,guru:a.guru||'',mula:a.mula,tamat:a.tamat,luar:!!r?.luar,ganti:r?.ganti||'',tanda:!!r?.status,tahap:tahapK(a)};
   s.cuti=!r?.status&&k?cutiK(t,k.id):'';s.status=r?.status||(s.cuti?'batal':'');s.jam=r&&r.mula===s.mula&&r.tamat===s.tamat?r.jam:tempoh(s.mula,s.tamat);
   s.ajar=s.status==='hadir'||s.status==='lewat'?s.guru:s.status==='tidak'?s.ganti:'';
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
 function simpanSesi(s,u,ok){const n={...s,...u},ajar=n.status==='hadir'||n.status==='lewat'?n.guru:n.status==='tidak'?n.ganti:'';
  const lama=G.hrSesi.get(s.id),kadar=!ajar?0:lama?.kadar&&lama.kadarGuru===ajar?lama.kadar:kadarG(guru(ajar),n.tahap);
  const d={tarikh:n.tarikh,kelas:n.kelas,nama:n.nama,guru:n.guru,mula:n.mula,tamat:n.tamat,status:n.status,ganti:n.ganti||'',tahap:n.tahap,jam:n.jam,kadar,kadarGuru:kadar?ajar:'',luar:n.luar};
  return b=>b.set(ref('hrSesi',s.id),d)}

 /* --- pilihan --- */
 const pilihG=(v,kosong,L=SG.filter(g=>g.aktif||g.id===v))=>`<option value="">${kosong}</option>`+L.map(g=>`<option value="${esc(g.id)}"${g.id===v?' selected':''}>${esc(g.nama)}${g.aktif?'':' (tidak aktif)'}</option>`).join('')+(v&&!guru(v)?`<option value="${esc(v)}" selected>Guru dipadam</option>`:'');
 function pilihGanti(s,H){const L=SG.filter(g=>(g.aktif&&g.id!==s.guru)||g.id===s.ganti);
  return `<select data-ganti="${esc(s.id)}" data-f="ganti${esc(s.id)}" aria-label="Guru ganti untuk ${esc(s.nama)}, ${tkh(s.tarikh)}"><option value="">Tiada guru ganti</option>`+L.map(g=>{const sibuk=H.some(x=>x.id!==s.id&&tindih(x,s)&&!(sama(x,s)&&x.guru===s.guru)&&(x.ajar===g.id||(!x.status&&x.guru===g.id)));
   return `<option value="${esc(g.id)}"${g.id===s.ganti?' selected':''}>${esc(g.nama)}${sibuk?' (ada kelas lain)':''}</option>`}).join('')+(s.ganti&&!guru(s.ganti)?`<option value="${esc(s.ganti)}" selected>Guru dipadam</option>`:'')+'</select>'}
 const stat=(n,t)=>`<div class="stat"><b>${n}</b><span>${t}</span></div>`;
 const tag=(t,c='')=>`<span class="htag ${c}">${t}</span>`;
 const waktu=s=>masa(s.mula)+' – '+masa(s.tamat);
 const kosong=t=>`<p class="card">${t}</p>`;

 /* --- paparan --- */
 const V={
 utama(){const t=kini(),H=sesiHari(t),K=kelas(),{L,baki}=gaji(t.slice(0,7)),akt=SG.filter(g=>g.aktif);
  const perluG=K.filter(k=>!guru(k.guru)?.aktif).length,tiadaK=akt.filter(g=>!kadarG(g)).length,B=[];
  if(baki)B.push([`${baki} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"','Tanda']);
  if(perluG)B.push([`${perluG} kelas perlu guru`,'data-papar="jadual"','Tugaskan']);
  if(tiadaK)B.push([`${tiadaK} guru aktif belum ada kadar sejam`,'data-papar="guru"','Lengkapkan']);
  if(!K.length)B.push(['Belum ada kelas dalam jadual','data-papar="jadual"','Tambah kelas']);
  return `<div class="stats">${stat(akt.length,'guru aktif')}${stat(H.filter(s=>s.status!=='batal').length,'kelas hari ini')}${stat(no(Math.round(L.reduce((a,x)=>a+x.jam,0)*100)/100),'jam mengajar bulan ini')}${stat(rm(L.reduce((a,x)=>a+x.sen,0)),'bayaran '+namaB(t.slice(0,7))+' setakat ini')}</div>
  <div class="hgrid" style="margin-top:24px">${B.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${B.map(([x,a,n])=>`<div class="hganti hlaku"><span>${x}</span><button class="hpaut" type="button" ${a}>${n}</button></div>`).join('')}</div></article>`:''}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${kumpul(H).map(s=>`<div class="hganti hlaku"><div><b>${esc(s.nama)}</b><div class="small">${waktu(s)} · ${esc(namaG(s.guru))}${s.ajar&&s.ajar!==s.guru?', diganti '+esc(namaG(s.ajar)):''}</div></div>${tag(s.cuti?'Cuti':STATUS[s.status]||'Belum ditanda',s.status==='hadir'?'ok':s.status==='tidak'?'me':s.status?'am':'')}</div>`).join('')||'<p class="small">Tiada kelas hari ini.</p>'}</div>${H.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':''}</article></div>`},
 guru(){const K=kelas(),akt=SG.filter(g=>g.aktif),tak=SG.length-akt.length,L=SG.filter(g=>tapis==='semua'||g.aktif===(tapis==='aktif'));
  return `<div class="stats">${stat(akt.length,'guru aktif')}${stat(tak,'guru tidak aktif')}${stat(K.length,'kelas')}${stat(K.filter(k=>!guru(k.guru)?.aktif).length,'kelas perlu guru')}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[['aktif','Aktif'],['tidak','Tidak aktif'],['semua','Semua']].map(([k,n])=>`<button type="button" data-tapis="${k}" data-f="t${k}" aria-pressed="${tapis===k}">${n}</button>`).join('')}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${L.map(g=>{const k=K.filter(x=>x.guru===g.id),T=slotGuru(g.id,K),j=T.reduce((a,x)=>a+tempoh(x.mula,x.tamat),0),B=g.aktif?bolehGabung(g.id,K):[];
   return `<article class="hkad"><div class="hkh"><h3>${esc(g.nama)}</h3>${g.aktif?tag('Aktif','ok'):tag('Tidak aktif')}</div>
   <dl><dt>Subjek</dt><dd>${esc(g.subjek)||'–'}</dd><dt>Telefon</dt><dd>${g.tel?`<a href="tel:${esc(g.tel.replace(/[^\d+]/g,''))}">${esc(g.tel)}</a>`:'–'}</dd><dt>Kadar sejam</dt><dd>${!kadarG(g)?'Belum ditetapkan':g.kadar&&g.kadarM&&g.kadar!==g.kadarM?`Rendah ${rm(Math.round(g.kadar*100))}<br>Menengah ${rm(Math.round(g.kadarM*100))}`:rm(Math.round(kadarG(g)*100))+' <span class="small">(rendah dan menengah)</span>'}</dd><dt>Kelas</dt><dd>${k.length?no(j)+' jam seminggu':'Belum ditugaskan'}</dd><dt>App bacaan</dt><dd>${g.akses?esc(g.emel):'Tiada'}</dd>${g.catatan?`<dt>Catatan</dt><dd>${esc(g.catatan)}</dd>`:''}</dl>
   ${T.length?`<div>${T.map(t=>`<div class="hganti hlaku"><div><b>${esc(namaGab(t.K.map(x=>x.nama)))}</b><div class="small">${HP[t.h]}, ${waktu(t)}</div></div>${t.K.length>1?tag('Gabung','am'):''}</div>`).join('')}</div>`:''}
   ${B.length?`<div class="hcad"><b>Boleh digabung</b>${B.map(t=>`<div><span>${esc(namaGab([...t.K,...t.C].map(x=>x.nama).sort(nama1)))}<span class="small">${HP[t.h]}, ${waktu(t)}</span></span><button class="btn sun" type="button" data-gabung="${esc(t.C.map(x=>x.id).join(','))}" data-g="${esc(g.id)}">Gabungkan</button></div>`).join('')}</div>`:''}
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${esc(g.id)}">${g.lengkap?'Edit':'Lengkapkan maklumat'}</button>${g.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${esc(g.id)}">Tugaskan kelas</button>${g.lengkap?`<button class="btn alt" type="button" data-borang="surat" data-id="${esc(g.id)}">Surat pelantikan</button>`:''}`:''}<button class="${g.aktif?'del':'btn'}" type="button" data-status="${esc(g.id)}">${g.aktif?'Nyahaktifkan':'Aktifkan semula'}</button></div></article>`}).join('')}</div>${L.length?'':kosong(SG.length?'Tiada guru dalam senarai ini.':'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},

 jadual(){const tukar=`<div class="hchip hcara" role="group" aria-label="Paparan jadual">${[['bulan','Bulan'],['minggu','Minggu']].map(([k,n])=>`<button type="button" data-cara="${k}" data-f="cara${k}" aria-pressed="${jCara===k}">${n}</button>`).join('')}</div>`;return tukar+(jCara==='bulan'?jadualBulan():V.jadualMinggu())},
 jadualMinggu(){const K=kelas(),L=K.filter(k=>!jGuru||(jGuru==='-'?!guru(k.guru)?.aktif:k.guru===jGuru));
  return `<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${jGuru==='-'?' selected':''}>Kelas perlu guru</option>${SG.map(g=>`<option value="${esc(g.id)}"${jGuru===g.id?' selected':''}>${esc(g.nama)}</option>`).join('')}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${L.length?`<div class="hminggu">${SUSUN.map(h=>{const D=L.filter(k=>k.hari.includes(h));return `<div class="hhari${D.length?'':' kos'}"><h3>${HP[h]}</h3>${D.map(k=>{const g=guru(k.guru),b=bertembung({...k,hari:[h]},K);return `<button type="button" class="hsesi" data-borang="kelas" data-id="${esc(k.id)}" aria-label="Edit ${esc(k.nama)}, ${HP[h]} ${waktu(k)}, ${esc(namaG(k.guru))}"><span class="small">${waktu(k)}</span><b>${esc(k.nama)}</b><span>${esc(namaG(k.guru))}</span>${k.guru&&!g?.aktif||!k.guru?tag('Perlu guru','me'):''}${b.length?tag('Bertindih','me'):''}${gabungan({...k,hari:[h]},K).length?tag('Gabungan','am'):''}</button>`}).join('')||'<p class="small">Tiada kelas</p>'}</div>`}).join('')}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:kosong(K.length?'Tiada kelas untuk pilihan ini.':'Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.')}`},

 hadir(){const L=sesiHari(hTarikh),R=kumpul(L),baki=R.filter(s=>!s.status&&guru(s.guru)?.aktif).length,akan=hTarikh>kini();
  return `<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">‹</button><input type="date" id="hhT" data-f="hhT" value="${hTarikh}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">›</button>${hTarikh!==kini()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':''}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${hariT(hTarikh)}</h2>${umum(hTarikh,hTarikh).map(u=>`<p>${tag('Cuti umum: '+esc(u.n),'me')}</p>`).join('')}${akan&&L.length?'<p class="small">Tarikh ini belum tiba. Jika guru sudah maklum tidak dapat hadir, tanda Tidak hadir dan pilih guru ganti awal.</p>':''}
  ${baki&&!akan?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${baki} yang belum ditanda sebagai hadir</button></div>`:''}
  ${R.map(s=>`<article class="hrow"><div class="hinfo"><span class="small">${waktu(s)}</span><b>${esc(s.nama)}</b><span>${esc(namaG(s.guru))} ${s.bil>1?tag('Gabung','am'):''}${s.cuti?tag('Cuti: '+esc(s.cuti),'me'):''}${s.luar?tag('Luar jadual'):''}${!s.tanda&&!guru(s.guru)?.aktif?tag('Perlu guru','me'):''}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${esc(namaG(s.guru))} untuk ${esc(s.nama)}">${Object.entries(STATUS).map(([k,n])=>`<button type="button" data-tanda="${k}" data-s="${esc(s.id)}" data-f="${k+esc(s.id)}" aria-pressed="${s.status===k}"${akan&&k!=='tidak'&&k!=='batal'?' disabled':''}>${n}</button>`).join('')}</div>
   <div class="hlagi">${s.status==='tidak'?`<div><span class="lbl">Guru ganti</span>${pilihGanti(s,L)}</div>`:''}${s.gabung?`<p class="small">${esc(namaG(s.ajar))}: kelas gabungan dengan ${esc(s.gabung)}. Bayaran dikira sekali sahaja.</p>`:s.ajar?`<div class="hjam"><label class="lbl" for="j${esc(s.id)}">Jam dibayar</label><input id="j${esc(s.id)}" data-jam="${esc(s.utama)}" data-f="j${esc(s.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${no(s.jam)}"></div><p class="small">${esc(namaG(s.ajar))}: ${s.kadar?`${no(s.jam)} jam × ${rm(Math.round(s.kadar*100))} = <b>${rm(s.sen)}</b>`:'kadar sejam belum ditetapkan'}</p>`:''}</div></div></article>`).join('')||kosong('Tiada kelas dalam jadual pada hari ini.')}`},

 bayar(){const{L,baki}=gaji(),B=[];const n=new Date();for(let i=0;i<24;i++){const d=new Date(n.getFullYear(),n.getMonth()-i,1);B.push(ymd(d).slice(0,7))}
  const T=L.reduce((a,x)=>[a[0]+x.n,a[1]+x.jam,a[2]+x.sen],[0,0,0]);
  return `<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${B.map(b=>`<option value="${b}"${b===bulan?' selected':''}>${namaB(b)}</option>`).join('')}</select></div>${L.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':''}</div>
  ${baki?`<p class="card"><b>${baki} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:''}
  ${L.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td><b>${esc(namaG(x.id))}</b></td><td>${x.n}</td><td>${x.ganti}</td><td>${no(x.jam)}</td><td><b>${rm(x.sen)}</b>${x.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':''}</td><td><button class="hpaut" type="button" data-butir="${esc(x.id)}">Butiran</button></td></tr>`).join('')}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${T[0]}</td><td>${L.reduce((a,x)=>a+x.ganti,0)}</td><td>${no(T[1])}</td><td><b>${rm(T[2])}</b></td><td></td></tr></tfoot></table>`:kosong('Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.')}
  <p class="small">Bayaran = jam mengajar yang dihadiri × kadar sejam. Guru yang tidak hadir tidak dibayar bagi sesi itu. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},

 prestasi(){const t=kini(),S=julat(tambah(t,-89),t),L=SG.filter(g=>g.aktif),pr=(a,b)=>b?Math.round(a/b*100)+'%':'–';
  return `<div class="hbar"><h2 class="hh2">Bintang daripada pelajar</h2>${L.length?'<button class="btn" type="button" data-borang="bintang">Minta bintang pelajar</button>':''}</div>
  <p class="small">Pilih guru, kemudian hulurkan telefon kepada pelajar. Pelajar hanya nampak skrin bintang, dan namanya tidak disimpan.</p>
  ${L.length?`<div class="hgrid">${L.map(g=>{const X=S.filter(s=>s.guru===g.id),h=X.filter(s=>s.status==='hadir').length,l=X.filter(s=>s.status==='lewat').length,x=X.filter(s=>s.status==='tidak').length,A=S.filter(s=>s.ajar===g.id),b=kiraB(g.id);
   return `<article class="hkad"><h3>${esc(g.nama)}</h3>${b.jum?`<div class="hbtg"><b>${b.purata.toFixed(1)}</b><div>${bintang(b.purata)}<span class="small">${b.jum} pelajar menilai</span></div></div>
   <div class="hbar5">${[5,4,3,2,1].map(k=>`<span>${k} ★</span><i><u style="width:${b.n[k-1]/b.jum*100}%"></u></i><span>${b.n[k-1]}</span>`).join('')}</div>`:'<p class="small">Belum ada bintang.</p>'}
   <dl class="hn"><dt>Kehadiran</dt><dd>${pr(h+l,h+l+x)}</dd><dt>Tepat masa</dt><dd>${pr(h,h+l)}</dd><dt>Jam mengajar</dt><dd>${no(A.reduce((a,s)=>a+s.kira,0))}</dd><dt>Kelas ganti diambil</dt><dd>${A.filter(s=>s.guru!==g.id&&!s.gabung).length}</dd></dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="bintang" data-id="${esc(g.id)}">Minta bintang</button>${b.jum?`<button class="hpaut" type="button" data-borang="rekodB" data-id="${esc(g.id)}">Lihat rekod</button>`:''}</div></article>`}).join('')}</div><p class="small">Bintang dikira daripada semua rekod. Kehadiran dan jam mengajar ialah untuk 90 hari lepas. Kelas batal tidak menjejaskan peratus kehadiran.</p>`:kosong('Belum ada guru aktif.')}`},

 tetapan(){const{P,T}=tet(),b=(a,x)=>`<dt>${a}</dt><dd>${x?esc(x).replace(/\n/g,'<br>'):'<span class="small">Belum diisi</span>'}</dd>`,kad=(t,s,f,isi)=>`<article class="hkad"><h3>${t}</h3><p class="small">${s}</p>${isi}<div class="acts"><button class="btn alt" type="button" data-borang="${f}">Ubah</button></div></article>`;
  return `<h2 class="hh2">Tetapan</h2><div class="hgrid">${kad('Maklumat pusat','Dipaparkan di atas app dan pada kepala surat.','pusat',`<dl>${b('Nama',P.nama)+b('Alamat',P.alamat)+b('Negeri',NEGERI[P.negeri])+b('Telefon',P.tel)+b('E-mel',P.emel)+b('Laman web',P.web)+b('No. daftar',P.daftar)}</dl>`)}
  ${kad('Surat pelantikan','Penandatangan dan butiran asas bagi setiap surat.','penanda',`<dl>${b('Ditandatangani oleh',T.nama)+b('Jawatan',T.jawatan)+b('Jawatan tutor',T.jawatanT)+b('Rujukan',ruj(T))}</dl>`)}
  ${kad('Terma pelantikan','Dimasukkan dalam setiap surat baharu.','terma',`<ol class="hterma">${T.terma.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`)}</div>
  <p class="small">Perubahan digunakan untuk surat baharu. Surat yang sudah dimuat turun tidak berubah.</p>`}};
 const ruj=T=>`${T.awalan}/${kini().slice(0,4)}/${String((T.bil||0)+1).padStart(3,'0')}`;
 const pilihJ=()=>`<div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${jGuru==='-'?' selected':''}>Kelas perlu guru</option>${SG.map(g=>`<option value="${esc(g.id)}"${jGuru===g.id?' selected':''}>${esc(g.nama)}</option>`).join('')}</select></div>`;
 // Kalendar bulan: sesi sebenar pada setiap tarikh, termasuk status kehadiran, guru ganti dan sesi luar jadual
 const barisU=u=>`<div class="hganti hlaku"><div><b>${esc(u.n)}</b><div class="small">${hariT(u.t)}${/Aidil|Arafah|Ramadan/.test(u.n)?' · boleh berubah ikut pengumuman':''}</div></div>${cutiSemua(u.t)?tag('Kelas cuti','me'):`<button class="btn alt" type="button" data-borang="cuti" data-tarikh="${u.t}" data-sebab="${esc(u.n)}">Tanda cuti</button>`}</div>`;
 function jadualBulan(){const a=jBulan+'-01',d=pd(a),z=ymd(new Date(d.getFullYear(),d.getMonth()+1,0)),t=kini(),M=new Map();
  for(const s of julat(a,z))if(!jGuru||(jGuru==='-'?!s.status&&!guru(s.guru)?.aktif:s.guru===jGuru||s.ganti===jGuru))(M.get(s.tarikh)||M.set(s.tarikh,[]).get(s.tarikh)).push(s);
  for(const[k,L]of M)M.set(k,kumpul(L));
  if(jHari.slice(0,7)!==jBulan)jHari=t.slice(0,7)===jBulan?t:a;
  const UB=umum(a,z),sel=[];for(let i=0;i<(d.getDay()+6)%7;i++)sel.push('<i></i>');
  for(let k=a;k<=z;k=tambah(k,1)){const L=M.get(k)||[],ada=L.filter(s=>s.status!=='batal').length,ct=L.some(s=>s.cuti),um=UB.filter(u=>u.t===k).map(u=>u.n).join(', ');sel.push(`<button type="button" data-tkh="${k}" data-f="t${k}" class="${um?'umum ':''}${k===t?'kini ':''}${L.length?'ada':''}" aria-pressed="${k===jHari}" aria-label="${hariT(k)}, ${ada?ada+' kelas':'tiada kelas'}${ct?', kelas cuti':''}${um?', cuti umum: '+esc(um):''}"><b>${+k.slice(8)}</b>${um?`<span class="nu">${esc(um)}</span>`:''}${L.length?`${ct?'<u>Cuti</u>':''}${ada?`<em>${ada}</em>`:''}${L.slice(0,3).map(s=>`<span class="${s.status==='batal'?'btl':''}">${masa(s.mula).split(' ')[0]} ${esc(s.nama)}</span>`).join('')}${L.length>3?`<span class="lg">+${L.length-3} lagi</span>`:''}`:''}</button>`)}
  const CB=[...G.hrCuti].filter(([,c])=>c.dari<=z&&c.hingga>=a).sort((x,y)=>nama1(x[1].dari,y[1].dari)),H=M.get(jHari)||[],jum=[...M.values()].reduce((n,L)=>n+L.filter(s=>s.status!=='batal').length,0);
  return `<div class="hbar">${pilihJ()}<div class="acts"><button class="btn alt" type="button" data-borang="cuti">Tanda cuti</button><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div></div>
  <div class="hblnh"><button class="btn alt" type="button" data-bln="-1" data-f="b-" aria-label="Bulan sebelum">‹</button><h2 class="hh2" aria-live="polite">${namaB(jBulan)}</h2><button class="btn alt" type="button" data-bln="1" data-f="b+" aria-label="Bulan selepas">›</button>${jBulan!==t.slice(0,7)?'<button class="hpaut" type="button" data-bln="0" data-f="b0">Bulan ini</button>':''}<span class="small">${jum} kelas dalam bulan ini</span></div>
  <div class="hkal"><div class="hkalh" aria-hidden="true">${SUSUN.map(h=>`<span>${HP[h].slice(0,3)}</span>`).join('')}</div><div class="hkalg">${sel.join('')}</div></div>
  <section class="hharian"><h3>Cuti umum ${namaB(jBulan)}</h3>${a.slice(0,4)>HINGGA_UMUM?`<p class="small">Cuti umum ${a.slice(0,4)} belum dimasukkan ke dalam app.</p>`:a<'2026-12'?'<p class="small">Cuti umum disediakan mulai Disember 2026.</p>':UB.map(barisU).join('')||'<p class="small">Tiada cuti umum.</p>'}
  ${tet().P.negeri?'':'<p class="card" style="margin:12px 0 0">Baru cuti seluruh negara dipaparkan. <button class="hpaut" type="button" data-borang="pusat">Pilih negeri</button></p>'}
  ${a.slice(0,4)<=HINGGA_UMUM&&a>='2026-12'?`<button class="hpaut" type="button" data-borang="umum">Senarai cuti umum ${HINGGA_UMUM}</button>`:''}</section>
  <section class="hharian"><div class="hkh"><h3>${hariT(jHari)}</h3>${H.length?'<button class="btn alt" type="button" data-kehadiran>Buka di Kehadiran</button>':''}</div>
  ${H.length?H.map(s=>`<div class="hganti hlaku"><div><b>${esc(s.nama)}</b><div class="small">${waktu(s)}</div><div>${esc(namaG(s.guru))}${s.ganti?` <span class="small">diganti oleh ${esc(namaG(s.ganti))}</span>`:''}</div></div><div>${s.cuti?tag('Cuti','me'):s.status?tag(STATUS[s.status],s.status==='hadir'?'ok':s.status==='lewat'?'am':'me'):s.bil>1?tag('Gabung','am'):''}</div></div>`).join(''):'<p class="small">Tiada kelas pada tarikh ini.</p>'}</section>
  ${CB.length?`<section class="hharian"><h3>Kelas yang cuti</h3>${CB.map(([id,c])=>`<div class="hganti hlaku"><div><b>${esc(c.sebab||'Cuti')}</b><div class="small">${c.dari===c.hingga?hariT(c.dari):tkh(c.dari)+' – '+tkh(c.hingga)}</div><div>${c.kelas?.length?esc(c.kelas.map(k=>G.hrKelas.get(k)?.nama).filter(Boolean).join(', '))||'Kelas dipadam':'Semua kelas'}</div></div><button class="btn alt" type="button" data-borang="cuti" data-id="${esc(id)}">Ubah</button></div>`).join('')}</section>`:''}
  <p class="small">Untuk mengubah hari, masa atau guru sesuatu kelas, buka paparan Minggu. Perubahan itu digunakan pada setiap minggu.</p>`}
 const kiraB=id=>{const n=[0,0,0,0,0];for(const p of G.hrPrestasi.values())if(p.guru===id)p.n?.forEach((x,i)=>n[i]+=x);const jum=n.reduce((a,b)=>a+b,0);return{n,jum,purata:jum?n.reduce((a,x,i)=>a+x*(i+1),0)/jum:0}};
 const bintang=p=>`<span class="hstar" role="img" aria-label="${p.toFixed(1)} daripada 5 bintang" style="--p:${p*20}%">★★★★★</span>`;

 /* --- skrin bintang untuk pelajar: menutup seluruh app sehingga butang keluar ditekan lama --- */
 let skrin=null;
 function mulaBintang(id){skrin={id:uid(),guru:id,tarikh:kini(),n:[0,0,0,0,0],pilih:0,terima:false};lukisB();const d=$('hrBtg');if(!d.open)d.showModal()}
 const simpanB=(s,ok)=>{const r={guru:s.guru,tarikh:s.tarikh,n:[...s.n]};tulis([x=>x.set(ref('hrPrestasi',s.id),r)],ok)};
 function lukisB(){const s=skrin;$('hrBtg').innerHTML=`<div class="bisi">${s.terima?`<div class="bbesar" aria-hidden="true">★</div><h2 id="hrBtgH">Terima kasih!</h2><p>Hulurkan telefon kepada pelajar seterusnya.</p><button class="btn sun" type="button" data-b="lagi">Pelajar seterusnya</button>`
  :`<h2 id="hrBtgH">Adakah anda suka belajar dengan ${esc(namaG(s.guru))}?</h2><div class="bpilih" role="group" aria-label="Pilih bintang">${BINTANG.map((n,i)=>`<button type="button" data-b="${i+1}" class="${i<s.pilih?'on':''}" aria-pressed="${s.pilih===i+1}" aria-label="${i+1} bintang, ${n}">★</button>`).join('')}</div><p class="bnama" role="status">${s.pilih?BINTANG[s.pilih-1]:'Tekan bintang'}</p><button class="btn sun" type="button" data-b="hantar"${s.pilih?'':' disabled'}>Hantar</button>`}</div>
  <div class="bkaki"><span>${s.n.reduce((a,b)=>a+b,0)} pelajar sudah menilai</span><button type="button" data-b="keluar">Tekan lama untuk keluar</button></div>`}
 {const d=$('hrBtg');let tk=0;const lepas=()=>{clearTimeout(tk);tk=0},tahan=()=>{if(!tk)tk=setTimeout(()=>{tk=0;const s=skrin,n=s.n.reduce((a,b)=>a+b,0);skrin=null;d.close();if(n)simpanB(s,`${n} penilaian pelajar disimpan.`);lukis()},1500)};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-b]')?.dataset.b,s=skrin;if(!s||!b||b==='keluar')return;
   if(b==='lagi'){s.terima=false;s.pilih=0}
   else if(b==='hantar'){if(!s.pilih||s.terima)return;s.n[s.pilih-1]++;s.terima=true;simpanB(s)}
   else s.pilih=+b;
   lukisB();d.querySelector(s.terima?'[data-b=lagi]':`[data-b="${s.pilih||1}"]`)?.focus()});
  d.addEventListener('pointerdown',e=>{if(e.target.closest('[data-b=keluar]'))tahan()});for(const x of['pointerup','pointercancel','pointerleave','keyup'])d.addEventListener(x,lepas);
  d.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-b=keluar]'))tahan()});
  d.addEventListener('contextmenu',e=>e.preventDefault());d.addEventListener('cancel',e=>e.preventDefault());d.addEventListener('close',()=>{if(skrin)d.showModal()})}
 const namaB=b=>BL[+b.slice(5)-1]+' '+b.slice(0,4);
 function gaji(bln=bulan){const t=kini(),a=bln+'-01',d=pd(a),z=ymd(new Date(d.getFullYear(),d.getMonth()+1,0)),S=julat(a,z<t?z:t),M=new Map();
  for(const s of S)if(s.ajar){const x=M.get(s.ajar)||M.set(s.ajar,{id:s.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(s.ajar);x.S.push(s);if(s.gabung)continue;x.n++;x.jam+=s.kira;x.sen+=s.sen;if(s.ajar!==s.guru)x.ganti++;if(!s.kadar)x.tiada++}
  const B=kumpul(S.filter(s=>!s.status&&s.tarikh<t));return{L:[...M.values()].sort((a,b)=>nama1(namaG(a.id),namaG(b.id))),baki:B.length,pertama:B[0]?.tarikh}}

 const lukis=()=>{clearTimeout(tm);tm=setTimeout(lukisKini,30)};
 function lukisKini(){if(!document.documentElement.hasAttribute('data-masuk'))return;SG=semua();
  const r=Object.values(st).find(s=>s.ralat),muat=Object.values(st).some(s=>!s.ok);
  $('hrStat').textContent=r?'Data guru tidak dapat dibaca ('+r.ralat+'). Buka semula app.':muat?(navigator.onLine?'Memuatkan data guru…':'Tiada internet. Data yang dipaparkan mungkin belum lengkap.'):'';
  $('hrPusat').textContent=tet().P.nama;
  $('hrGear').setAttribute('aria-current',papar==='tetapan'?'page':'false');
  $('hrTab').innerHTML=PAPAR.filter(([k])=>k!=='tetapan').map(([k,n])=>`<button type="button" data-papar="${k}" data-f="p${k}" ${papar===k?'aria-current="page"':''}>${n}</button>`).join('');
  {const a=document.querySelector('#hrTab [aria-current]'),n=$('hrTab');if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}
  const f=document.activeElement?.dataset?.f;$('hrIsi').innerHTML=V[papar]();
  if(f)[...document.querySelectorAll('#guru [data-f]')].find(e=>e.dataset.f===f)?.focus({preventScroll:true})}

 /* --- borang --- */
 const med=(id,l,h,c='')=>`<div class="${c}"><label class="lbl" for="${id}">${l}</label>${h}</div>`;
 const hariB=H=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${SUSUN.map(h=>`<label><input type="checkbox" name="hari" value="${h}"${H.includes(h)?' checked':''}><span>${HP[h]}</span></label>`).join('')}</fieldset>`;
 function buka(tajuk,isi,fn,padam=''){hantarForm=fn;$('hrDlg').innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${tajuk}</h2><div class="grid2">${isi}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${fn?'<button class="btn" type="submit">Simpan</button>':''}<button class="btn alt" type="button" data-tutup>${fn?'Batal':'Tutup'}</button>${padam}</div></form>`;if(!$('hrDlg').open)$('hrDlg').showModal()}
 const v=id=>$(id).value.trim();
 const ta=(i,x,n=2)=>`<textarea id="${i}" rows="${n}" maxlength="3000">${esc(x)}</textarea>`,in1=(i,x,s='')=>`<input id="${i}" maxlength="120" value="${esc(x)}" ${s}>`;
 const simpanT=(d,ok)=>tulis([b=>b.set(ref('hrTetapan','surat'),{...G.hrTetapan.get('surat'),...d})],ok);
 const F={
 guru(id){const g=guru(id)||{aktif:true};
  const kosongkan=id&&g.lengkap&&!g.akses&&![...G.hrKelas.values(),...G.hrSesi.values(),...G.hrPrestasi.values()].some(x=>x.guru===id||x.ganti===id);
  buka(id?'Maklumat guru':'Tambah guru',med('fN','Nama guru',`<input id="fN" required maxlength="60" value="${esc(g.nama)}">`,'full')+med('fT','Telefon',`<input id="fT" type="tel" maxlength="20" value="${esc(g.tel)}" placeholder="Contoh: 0123456789">`)+med('fS','Subjek diajar',`<input id="fS" maxlength="120" value="${esc(g.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+med('fM','Tarikh mula bekerja',`<input id="fM" type="date" value="${esc(g.mula)}">`,'full')
   +[['fK','Kadar sejam sekolah rendah (RM)',g.kadar,25],['fKM','Kadar sejam sekolah menengah (RM)',g.kadarM,35]].map(([i,l,n,c])=>med(i,l,`<input id="${i}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${n||''}" placeholder="Contoh: ${c}">`)).join('')+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'
   +med('fE','E-mel Google (pilihan)',`<input id="fE" type="email" autocapitalize="none" value="${esc(g.emel)}"${g.akses?' readonly':''} placeholder="nama@gmail.com">`,'full')
   +(g.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':`<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>`)
   +med('fC','Catatan (pilihan)',`<textarea id="fC" rows="2" maxlength="500">${esc(g.catatan)}</textarea>`,'full'),
  ()=>{const n=v('fN'),emel=v('fE').toLowerCase(),beri=!!$('fA')?.checked;if(!n)return'Isi nama guru.';
   if(emel&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(emel))return'E-mel tidak lengkap.';if(beri&&!emel)return'Isi e-mel Google untuk membenarkan log masuk.';
   if(emel&&SG.some(x=>x.id!==id&&x.emel===emel))return'E-mel ini sudah digunakan oleh guru lain.';if(beri&&emel===me)return'Ini akaun utama. Ia sudah ada akses.';
   const simpan={};for(const k of['ic','alamat','namaPenuh','rujukan'])if(g[k])simpan[k]=g[k];
   const d={...simpan,nama:n,tel:v('fT'),kadar:Math.round((+v('fK')||0)*100)/100,kadarM:Math.round((+v('fKM')||0)*100)/100,subjek:v('fS'),mula:v('fM'),emel,catatan:v('fC'),aktif:g.aktif},ops=[b=>b.set(ref('hrGuru',id||uid()),d)];
   if(beri||(g.akses&&n!==g.nama))ops.push(b=>b.set(doc(db,'guru',emel),{nama:n,aktif:g.aktif}));
   tulis(ops,`Maklumat ${n} disimpan.`+(beri?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${emel}.`:''));if(!id)tapis='aktif'},
  kosongkan?`<button class="del" type="button" data-padam="hrGuru" data-id="${esc(id)}">Padam guru</button>`:'')},

 pusat(){const{P}=tet();buka('Maklumat pusat',med('fN','Nama pusat',in1('fN',P.nama,'required'),'full')+med('fA','Alamat',ta('fA',P.alamat,3),'full')+med('fNg','Negeri (untuk cuti umum)',`<select id="fNg"><option value="">Pilih negeri</option>${Object.entries(NEGERI).sort((a,b)=>nama1(a[1],b[1])).map(([k,n])=>`<option value="${k}"${k===P.negeri?' selected':''}>${n}</option>`).join('')}</select>`,'full')+med('fT','Telefon',in1('fT',P.tel,'type="tel"'))+med('fE','E-mel (pilihan)',in1('fE',P.emel,'type="email"'))+med('fW','Laman web (pilihan)',in1('fW',P.web))+med('fD','No. pendaftaran (pilihan)',in1('fD',P.daftar)),
  ()=>{if(!v('fN'))return'Isi nama pusat.';tulis([b=>b.set(ref('hrTetapan','pusat'),{nama:v('fN'),alamat:v('fA'),tel:v('fT'),emel:v('fE'),web:v('fW'),daftar:v('fD'),negeri:v('fNg')})],'Maklumat pusat disimpan.')})},
 penanda(){const{T}=tet();buka('Surat pelantikan',med('fN','Nama penandatangan',in1('fN',T.nama),'full')+med('fJ','Jawatan penandatangan',in1('fJ',T.jawatan,'required'))+med('fT','Jawatan tutor',in1('fT',T.jawatanT,'required'))+med('fR','Awalan rujukan',in1('fR',T.awalan,'required'),'full')+'<p class="small full" style="margin:0">Tahun dan nombor surat ditambah sendiri selepas awalan.</p>',
  ()=>{if(!v('fJ')||!v('fT')||!v('fR'))return'Lengkapkan jawatan dan awalan rujukan.';simpanT({nama:v('fN'),jawatan:v('fJ'),jawatanT:v('fT'),awalan:v('fR').replace(/\/+$/,'')},'Tetapan surat disimpan.')})},
 terma(){const{T}=tet();buka('Terma pelantikan',med('fX','Satu baris untuk satu terma',ta('fX',T.terma.join('\n'),12),'full')+'<p class="small full" style="margin:0">Kosongkan semua untuk kembali kepada terma asal.</p>',
  ()=>simpanT({terma:v('fX').split('\n').map(x=>x.trim()).filter(Boolean)},'Terma disimpan.'))},

 surat(id){const g=guru(id),{P,T}=tet(),K=slotGuru(id,kelas()),tiada=[!P.alamat&&'alamat pusat',!P.tel&&'telefon pusat',!T.nama&&'nama penandatangan'].filter(Boolean);alatSurat().catch(()=>{});
  buka('Surat pelantikan: '+esc(g.nama),med('uN','Nama penuh tutor',in1('uN',g.namaPenuh||g.nama,'required'),'full')+med('uI','No. kad pengenalan (pilihan)',in1('uI',g.ic,'inputmode="numeric"'))+med('uJ','Jawatan',in1('uJ',T.jawatanT,'required'))+med('uA','Alamat tutor (pilihan)',ta('uA',g.alamat),'full')
   +med('uM','Mula bertugas',`<input id="uM" type="date" required value="${esc(g.mula||kini())}">`)+med('uH','Tamat (pilihan)','<input id="uH" type="date">')+med('uT','Tarikh surat',`<input id="uT" type="date" required value="${kini()}">`)+med('uR','No. rujukan',in1('uR',g.rujukan||ruj(T),'required'))
   +(K.length?`<label class="full hcek"><input type="checkbox" id="uK" checked><span>Sertakan jadual kelas (${K.length} sesi seminggu)</span></label>`:'')
   +(tiada.length?`<p class="card full" style="margin:0">Belum diisi: ${tiada.join(', ')}. <button class="hpaut" type="button" data-papar="tetapan">Buka Tetapan</button></p>`:''),
  ()=>{const kd=kadarG(g);if(!kd)return'Kadar sejam guru ini belum diisi. Isi dahulu di Edit.';const mula=v('uM'),tamat=v('uH');if(!v('uN')||!v('uJ')||!v('uR')||!mula||!v('uT'))return'Lengkapkan nama, jawatan, tarikh dan rujukan.';if(tamat&&tamat<mula)return'Tarikh tamat mesti selepas tarikh mula.';
   const sen=n=>rm(Math.round(n*100))+' sejam';
   const D={pusat:P.nama,alamatP:P.alamat.replace(/[\s,]*\n\s*/g,', '),telP:P.tel,emelP:P.emel,webP:P.web,daftar:P.daftar,tt:T.nama,ttJ:T.jawatan,terma:T.terma,ruj:v('uR'),tarikh:v('uT'),nama:v('uN'),ic:v('uI'),alamat:v('uA'),jawatan:v('uJ'),mula,tamat,subjek:g.subjek,
    kadar:g.kadar&&g.kadarM&&g.kadar!==g.kadarM?[['Kadar sekolah rendah',sen(g.kadar)],['Kadar sekolah menengah',sen(g.kadarM)]]:[['Kadar bayaran',sen(kd)]],
    kelas:$('uK')?.checked?K.map(t=>[HP[t.h],waktu(t),namaGab(t.K.map(x=>x.nama))]):[]};
   tulis([b=>b.update(ref('hrGuru',id),{namaPenuh:D.nama,ic:D.ic,alamat:D.alamat,rujukan:D.ruj}),...(g.rujukan?[]:[b=>b.set(ref('hrTetapan','surat'),{...G.hrTetapan.get('surat'),bil:(T.bil||0)+1})])],'Menyediakan surat…');
   alatSurat().then(J=>simpanFail(`Surat pelantikan ${D.nama.replace(/[^\p{L}\p{N} ]/gu,'')}.pdf`,buatSurat(J,D),'application/pdf')).catch(()=>nota('Surat tidak dapat dibuat. Semak internet, kemudian cuba lagi.'))});
  $('hrForm').querySelector('[type=submit]').textContent='Muat turun PDF'},

 tugas(id){const g=guru(id),K=kelas();if(!K.length){F.kelas('',id);return}
  buka('Tugaskan kelas kepada '+esc(g.nama),`<p class="small full" style="margin:0">Kelas pada hari dan masa yang sama menjadi kelas gabung, dan dibayar sekali.</p><fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${K.map(k=>`<label class="hcek"><input type="checkbox" name="kls" value="${esc(k.id)}"${k.guru===id?' checked':''}><span><b>${esc(k.nama)}</b><br><span class="small">${SUSUN.filter(h=>k.hari.includes(h)).map(h=>HP[h]).join(', ')}, ${waktu(k)}${k.guru===id?'':' · kini: '+esc(namaG(k.guru))}</span></span></label>`).join('')}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${esc(id)}">Tambah kelas baharu untuk guru ini</button></div>`,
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

 umum(){buka('Cuti umum '+HINGGA_UMUM+(tet().P.negeri?', '+NEGERI[tet().P.negeri]:''),`<div class="full">${umum(HINGGA_UMUM+'-01-01',HINGGA_UMUM+'-12-31').map(barisU).join('')}</div>`,null)},
 cuti(id,baru){const c=G.hrCuti.get(id)||baru||{dari:jHari,hingga:jHari,sebab:'',kelas:[]},P=new Set(c.kelas||[]);
  const senarai=()=>{for(const e of document.querySelectorAll('#hrForm [name=kls]'))P[e.checked?'add':'delete'](e.value);const a=v('fD'),b=v('fH'),D=new Set();if(a&&b>=a)for(let t=a,n=0;t<=b&&n<7;t=tambah(t,1),n++)D.add(pd(t).getDay());
   const K=kelas().filter(k=>P.has(k.id)||k.hari.some(h=>D.has(h))&&k.sejak<=b);$('fK').hidden=v('fS')!=='pilih';
   $('fK').innerHTML=`<legend class="lbl">Kelas pada tarikh itu</legend>${K.map(k=>`<label class="hcek"><input type="checkbox" name="kls" value="${esc(k.id)}"${P.has(k.id)?' checked':''}><span><b>${esc(k.nama)}</b><br><span class="small">${SUSUN.filter(h=>k.hari.includes(h)).map(h=>HP[h]).join(', ')}, ${waktu(k)} · ${esc(namaG(k.guru))}</span></span></label>`).join('')||'<p class="small">Tiada kelas pada tarikh ini.</p>'}`};
  buka(id?'Ubah cuti':'Tanda cuti',med('fD','Dari',`<input id="fD" type="date" required value="${esc(c.dari)}">`)+med('fH','Hingga',`<input id="fH" type="date" required value="${esc(c.hingga)}">`)+med('fX','Sebab',in1('fX',c.sebab,'placeholder="Contoh: Cuti umum"'),'full')+med('fS','Kelas yang cuti',`<select id="fS"><option value="">Semua kelas</option><option value="pilih"${P.size?' selected':''}>Pilih kelas tertentu</option></select>`,'full')
   +'<fieldset class="full hsenk" id="fK" hidden></fieldset><p class="small full" style="margin:0">Kelas yang cuti tidak dibayar dan tidak menjejaskan prestasi guru.</p>',
  ()=>{const dari=v('fD'),hingga=v('fH');senarai();if(!dari||!hingga)return'Isi tarikh.';if(hingga<dari)return'Tarikh hingga mesti sama atau selepas tarikh dari.';if(tambah(dari,366)<hingga)return'Cuti tidak boleh melebihi setahun.';
   const pilih=v('fS')==='pilih',K=pilih?[...P]:[];if(pilih&&!K.length)return'Pilih sekurang-kurangnya satu kelas.';
   perlu(dari);const n=[...G.hrSesi.values()].filter(s=>s.status&&!s.luar&&s.tarikh>=dari&&s.tarikh<=hingga&&(!K.length||K.includes(s.kelas))).length;
   tulis([b=>b.set(ref('hrCuti',id||uid()),{dari,hingga,sebab:v('fX'),kelas:K})],`Cuti disimpan.`+(n?` ${n} sesi yang sudah ditanda kehadirannya tidak berubah.`:''));jHari=dari;jBulan=dari.slice(0,7);perlu(jBulan+'-01')},
  id?`<button class="del" type="button" data-padam="hrCuti" data-id="${esc(id)}">Padam cuti</button>`:'');
  senarai();$('hrForm').onchange=e=>{if(e.target.id==='fD'&&v('fH')<v('fD'))$('fH').value=v('fD');if(['fD','fH','fS'].includes(e.target.id))senarai()}},

 luar(){buka('Sesi luar jadual',`<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>`+med('fN','Nama kelas',`<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">`,'full')+med('fG','Guru yang mengajar',`<select id="fG" required>${pilihG('','Pilih guru')}</select>`,'full')+pilihT('rendah')+med('fD','Tarikh',`<input id="fD" type="date" required max="${kini()}" value="${hTarikh>kini()?kini():hTarikh}">`,'full')+med('fM','Masa mula',`<input id="fM" type="time" required value="20:00">`)+med('fT','Masa tamat',`<input id="fT" type="time" required value="21:00">`),
  ()=>{const t=v('fD'),m=v('fM'),a=v('fT'),g=v('fG');if(!v('fN')||!g||!t)return'Lengkapkan semua maklumat.';if(t>kini())return'Pilih hari ini atau tarikh yang sudah lepas.';if(minit(a)<=minit(m))return'Masa tamat mesti selepas masa mula.';
   perlu(t);const s={id:t+'_x'+uid(),tarikh:t,kelas:'',nama:v('fN'),guru:g,tahap:v('fP'),mula:m,tamat:a,luar:true,ganti:'',jam:tempoh(m,a)};
   tulis([simpanSesi(s,{status:'hadir'})],'Sesi ditambah dan ditanda hadir.');hTarikh=t})},

 bintang(id){buka('Minta bintang pelajar',`<p class="small full" style="margin:0">Selepas tekan "Mula", hulurkan telefon kepada pelajar seorang demi seorang. Untuk keluar, tekan lama butang di bawah skrin.</p>`+med('fG','Guru yang dinilai',`<select id="fG" required>${pilihG(id,'Pilih guru')}</select>`,'full'),
  ()=>{const g=v('fG');if(!g)return'Pilih guru.';nota('');setTimeout(()=>mulaBintang(g))});$('hrForm').querySelector('[type=submit]').textContent='Mula'},

 rekodB(id){buka('Rekod bintang: '+esc(namaG(id)),`<div class="full">${[...G.hrPrestasi].filter(([,p])=>p.guru===id).sort((a,b)=>nama1(b[1].tarikh,a[1].tarikh)).map(([i,p])=>{const j=p.n.reduce((a,b)=>a+b,0);return `<div class="hganti"><div><b>${hariT(p.tarikh)}</b><div class="small">${j} pelajar · purata ${(p.n.reduce((a,x,k)=>a+x*(k+1),0)/j).toFixed(1)}</div></div><div class="hka"><button class="del" type="button" data-padam="hrPrestasi" data-id="${esc(i)}">Padam</button></div></div>`}).join('')}</div>`,null)}};

 $('hrDlg').addEventListener('submit',e=>{e.preventDefault();const r=hantarForm?.();if(r){$('hrErr').textContent=r;return}$('hrDlg').close();lukis()});

 /* --- tindakan --- */
 const cari=id=>sesiHari(id.slice(0,10)).find(s=>s.id===id),cariS=ids=>ids.split(',').map(cari).filter(Boolean);
 const pasti=(b,t)=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent=t;return false};
 async function simpanFail(nama,data,jenis){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:jenis}));a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);nota(nama+' dimuat turun.')}
 function muatCsv(){const q=x=>{let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'},{L}=gaji();
  const R=[['Guru','Tarikh','Kelas','Kadar bayaran','Masa','Kelas ganti','Jam','Kadar sejam (RM)','Jumlah (RM)','Catatan']];for(const x of L){for(const s of x.S)R.push([namaG(x.id),s.tarikh,s.nama,TAHAP[s.tahap],s.mula+' - '+s.tamat,s.ajar!==s.guru?'Ya, ganti '+namaG(s.guru):'',no(s.kira),s.kadar.toFixed(2),(s.sen/100).toFixed(2),s.gabung?'Gabungan dengan '+s.gabung:'']);R.push([namaG(x.id),'JUMLAH','','','','',no(x.jam),'',(x.sen/100).toFixed(2),''])}
  simpanFail(`bayaran-guru-${bulan}.csv`,'\ufeff'+R.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
 $('guru').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.type==='submit')return;const d=b.dataset;
  if('tutup'in d){$('hrDlg').close();return}
  if(d.borang){F[d.borang](d.id||'',d.g||(d.tarikh&&{dari:d.tarikh,hingga:d.tarikh,sebab:d.sebab,kelas:[]})||undefined);return}
  if(d.papar){if($('hrDlg').open)$('hrDlg').close();nota('');if(d.papar==='hadir')hTarikh=kini();pergi(d.papar);return}
  if(d.cara){jCara=d.cara;lukisKini();return}
  if(d.tkh){jHari=d.tkh;lukisKini();return}
  if('kehadiran'in d){hTarikh=jHari;perlu(hTarikh);nota('');pergi('hadir');return}
  if(d.bln){const x=pd(jBulan+'-01');x.setMonth(x.getMonth()+ +d.bln);jBulan=d.bln==='0'?kini().slice(0,7):ymd(x).slice(0,7);perlu(jBulan+'-01');lukisKini();return}
  if(d.tapis){tapis=d.tapis;lukisKini();return}
  if(d.hari){hTarikh=d.hari==='0'?kini():tambah(hTarikh,+d.hari);perlu(hTarikh);nota('');lukisKini();return}
  if(d.status){const g=guru(d.status);if(g.aktif&&!pasti(b,g.akses?'Pasti? Akses app bacaan juga dihentikan':'Pasti nyahaktifkan?'))return;const ops=[],a=!g.aktif;
   if(g.lengkap)ops.push(x=>x.update(ref('hrGuru',g.id),{aktif:a}));if(g.akses)ops.push(x=>x.set(doc(db,'guru',g.emel),{nama:g.nama,aktif:a}));
   const n=kelas().filter(k=>k.guru===g.id).length;tulis(ops,a?`${g.nama} kini aktif.`:`${g.nama} kini tidak aktif.`+(n?` ${n} kelasnya perlu ditugaskan kepada guru lain.`:''));return}
  if(d.padam){if(!pasti(b,'Pasti padam?'))return;tulis([x=>x.delete(ref(d.padam,d.id))],'Rekod dipadam.');if($('hrDlg').open)$('hrDlg').close();return}
  if(d.gabung){const I=d.gabung.split(','),N=I.map(i=>G.hrKelas.get(i)).filter(Boolean);if(N.length!==I.length)return;tulis(I.map(i=>x=>x.update(ref('hrKelas',i),{guru:d.g})),`Digabungkan untuk ${namaG(d.g)}: ${N.map(k=>k.nama).join(', ')}. Bayaran dikira sekali.`);return}
  if(d.tanda){const X=cariS(d.s),s=X[0],nm=namaGab(X.map(s=>s.nama));if(!s)return;
   const buang=s.tanda&&s.status===d.tanda;
   if(buang&&s.luar){if(!pasti(b,'Padam sesi ini?'))return;tulis([x=>x.delete(ref('hrSesi',s.id))],'Sesi luar jadual dipadam.');return}
   if(!s.guru&&(d.tanda==='hadir'||d.tanda==='lewat')){nota('Kelas ini belum ada guru. Tugaskan guru dahulu.');return}
   tulis(X.map(s=>simpanSesi(s,{status:buang?'':d.tanda})),buang?`Tanda untuk ${nm} dibuang.`:`${nm}: ${STATUS[d.tanda]}.`);return}
  if(b.id==='hSemua'){const L=sesiHari(hTarikh).filter(s=>!s.status&&guru(s.guru)?.aktif);if(L.length)tulis(L.map(s=>simpanSesi(s,{status:'hadir'})),`${kumpul(L).length} sesi ditanda hadir.`);return}
  if(b.id==='hBaki'){const t=gaji(papar==='utama'?kini().slice(0,7):bulan).pertama;if(t){hTarikh=t;pergi('hadir')}return}
  if(b.id==='hCsv'){muatCsv();return}
  if(d.butir){const x=gaji().L.find(y=>y.id===d.butir);if(x)buka(`${esc(namaG(x.id))}, ${namaB(bulan)}`,`<div class="full">${x.S.map(s=>`<div class="hganti"><div><b>${esc(s.nama)}</b><div class="small">${hariT(s.tarikh)}, ${waktu(s)}${s.ajar!==s.guru?' · ganti '+esc(namaG(s.guru)):''}</div></div><div class="hka">${s.gabung?`<div class="small">Gabungan,<br>dikira sekali</div>`:`<b>${rm(s.sen)}</b><div class="small">${no(s.jam)} jam × ${rm(Math.round(s.kadar*100))}</div>`}</div></div>`).join('')}<div class="hganti"><b>Jumlah (${no(x.jam)} jam)</b><b>${rm(x.sen)}</b></div></div>`,null)}});
 $('guru').addEventListener('change',e=>{const t=e.target,d=t.dataset;
  if(t.id==='hjG'){jGuru=t.value;lukisKini()}
  else if(t.id==='hbB'){bulan=t.value;perlu(bulan+'-01');lukisKini()}
  else if(t.id==='hhT'){if(t.value){hTarikh=t.value;perlu(hTarikh);nota('');lukisKini()}}
  else if(d.ganti){const X=cariS(d.ganti),nm=namaGab(X.map(s=>s.nama));if(X.length)tulis(X.map(s=>simpanSesi(s,{ganti:t.value})),t.value?`${namaG(t.value)} menggantikan ${nm} pada ${tkh(X[0].tarikh)}.`:`Guru ganti untuk ${nm} dibuang.`)}
  else if(d.jam){const s=cari(d.jam),n=parseFloat(t.value);if(!s||!(n>=0&&n<=24)){nota('Jam mesti antara 0 hingga 24.');lukisKini();return}tulis([simpanSesi(s,{jam:Math.round(n*100)/100})],`Jam dibayar untuk ${s.nama} disimpan.`)}});
 const tengok=()=>{mula();lukisKini()};
 addEventListener('hashchange',()=>{const k=dariHash();if(k!==papar){papar=k;nota('');$('hrDlg').close();lukisKini();scrollTo(0,0)}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)lukis()});addEventListener('online',lukis);addEventListener('offline',lukis);
 return{tengok,lukis,pend:()=>Object.values(st).some(s=>s.pend),henti(){Object.values(un).forEach(f=>f());for(const k in un)delete un[k]}}}
