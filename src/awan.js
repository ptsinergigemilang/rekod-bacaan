// Log masuk Google + simpanan dalam talian (Firebase). Dibina menjadi ../awan.js, lihat README.
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithCredential,signOut,onAuthStateChanged,connectAuthEmulator} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,connectFirestoreEmulator,doc,collection,getDoc,getDocs,setDoc,onSnapshot,writeBatch,deleteField,FieldPath,terminate,clearIndexedDbPersistence} from 'firebase/firestore';

const CONFIG={apiKey:'AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU',authDomain:'rekod-ptsg.firebaseapp.com',projectId:'rekod-ptsg',storageBucket:'rekod-ptsg.firebasestorage.app',messagingSenderId:'905470858033',appId:'1:905470858033:web:c2e3ba4335b03154469610'};
const app=initializeApp(EMU?{...CONFIG,projectId:'demo-ptsg',apiKey:'demo'}:CONFIG),auth=getAuth(app);
const db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080)}

const APP=self.APP,$=i=>document.getElementById(i),H=document.documentElement;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k){try{return JSON.parse(localStorage.getItem('rekodAwan_'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('rekodAwan_'+k,JSON.stringify(v))}catch(e){}}};
const canon=v=>Array.isArray(v)?'['+v.map(canon)+']':v&&typeof v==='object'?'{'+Object.keys(v).sort().filter(k=>v[k]!==undefined).map(k=>JSON.stringify(k)+':'+canon(v[k]))+'}':JSON.stringify(v??null);
const plain=v=>JSON.parse(JSON.stringify(v));
const SEMUA='*';
let me='',nama='',utama=false,ruang='',guru=[],unG=null;
const S=new Map(); // e-mel -> {tet:Map, murid:Map, siap, pend, un}

/* --- skrin log masuk --- */
function gate(t,{login=false,out=false,again=false}={}){H.removeAttribute('data-masuk');$('gTxt').textContent=t;$('gIn').hidden=!login;$('gOut').hidden=!out;$('gAgain').hidden=!again}
const MSG={'auth/popup-closed-by-user':'Tetingkap log masuk ditutup. Cuba lagi.','auth/cancelled-popup-request':'Cuba lagi.','auth/popup-blocked':'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.','auth/network-request-failed':'Tiada internet. Sambungkan internet dan cuba lagi.','auth/unauthorized-domain':'Alamat app ini belum dibenarkan dalam Firebase (Authorized domains).'};
$('gIn').onclick=async()=>{$('gErr').textContent='';try{
  if(EMU)await signInWithCredential(auth,GoogleAuthProvider.credential(JSON.stringify({sub:self.__emel,email:self.__emel,email_verified:true})));
  else{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await signInWithPopup(auth,p)}
 }catch(e){$('gErr').textContent=MSG[e.code]||'Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ('+(e.code||'ralat')+')'}};
$('gAgain').onclick=()=>location.reload();
async function keluar(){
 if(([...S.values()].some(s=>s.pend)||penjPend)&&!$('outBtn').dataset.sure){$('outBtn').dataset.sure=1;$('outMsg').textContent='Ada rekod yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan sekali lagi untuk keluar dan membuang rekod itu.';return}
 for(const e of[...S.keys()])henti(e);unG?.();unP?.();for(const k of['saya','ruang','siap','pindah'])try{localStorage.removeItem('rekodAwan_'+k)}catch(e){}
 await signOut(auth);try{await terminate(db);await clearIndexedDbPersistence(db)}catch(e){}location.reload()}
$('gOut').onclick=$('outBtn').onclick=keluar;

async function peranan(){ // 'utama' | 'guru' | 'tiada' | 'peraturan'; lempar ralat jika tiada internet
 try{await getDoc(doc(db,'sistem','utama')).then(d=>{if(d.metadata.fromCache)throw{code:'unavailable'}});return'utama'}catch(e){if(e.code!=='permission-denied')throw e}
 try{const d=await getDoc(doc(db,'guru',me));if(d.metadata.fromCache)throw{code:'unavailable'};if(d.exists()&&d.data().aktif===true){nama=d.data().nama||'';return'guru'}return'tiada'}catch(e){if(e.code==='permission-denied')return'peraturan';throw e}}
function tolak(p){for(const e of[...S.keys()])henti(e);unG?.();unP?.();unG=unP=null;LS.set('saya',null);
 gate(p==='peraturan'?'Pangkalan data belum dibuka. Pentadbir perlu menampal peraturan akses di Firebase (Firestore › Rules).':`${me} belum dibenarkan. Beri e-mel ini kepada pentadbir pusat untuk ditambah, kemudian tekan "Cuba lagi".`,{out:true,again:true})}
onAuthStateChanged(auth,async u=>{
 if(!u){gate('Log masuk dengan akaun Google yang didaftarkan oleh pusat.',{login:true});return}
 me=(u.email||'').toLowerCase();const c=LS.get('saya'),ada=c&&c.me===me;
 if(ada){nama=c.nama;mula(c.p)}else gate('Menyemak akses…',{out:true});
 try{const p=await peranan();if(p!=='utama'&&p!=='guru'){tolak(p);return}
  LS.set('saya',{me,p,nama});if(!ada)mula(p);else if((p==='utama')!==utama)location.reload()}
 catch(e){if(!ada)gate('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:true,again:true})}});

/* --- langganan data --- */
function henti(e){S.get(e)?.un.forEach(f=>f());S.delete(e)}
function langgan(e){if(S.has(e))return;const s={tet:new Map(),murid:new Map(),pend:false,un:[]},st={};S.set(e,s);
 const pernah=(LS.get('siap')||[]).includes(e);
 for(const c of['tet','murid'])s.un.push(onSnapshot(collection(db,'data',e,c),{includeMetadataChanges:true},q=>{
   s[c]=new Map(q.docs.map(d=>[d.id,d.data()]));st[c]={ok:pernah||!q.metadata.fromCache,pend:q.metadata.hasPendingWrites};
   s.pend=!!(st.tet?.pend||st.murid?.pend);
   if(st.tet?.ok&&st.murid?.ok&&!s.siap){s.siap=true}
   if(st.tet&&st.murid&&!q.metadata.fromCache){const a=LS.get('siap')||[];if(!a.includes(e))LS.set('siap',[...a,e])}
   jadual()},err=>{if(err.code==='permission-denied')peranan().then(p=>{if(p!=='utama'&&p!=='guru')tolak(p)}).catch(()=>{});else $('status').textContent='Ralat sambungan. Buka semula app.'}))}
let tm=0;const jadual=()=>{clearTimeout(tm);tm=setTimeout(papar,60)};

/* --- dokumen <-> data app --- */
function mentah(e){const s=S.get(e),o={...(s.tet.get('utama')||{}),p:{}};
 const P=k=>o.p[k]??={k12:1,k2:1,students:[],logs:[]};
 for(const[id,d]of s.tet)if(id.startsWith('p_'))Object.assign(P(id.slice(2)),d);
 const M=[...s.murid.values()].filter(d=>d.s&&d.p).sort((a,b)=>(a.o||0)-(b.o||0));
 for(const d of M){const q=P(d.p);q.students.push(d.s);q.logs.push(...Object.values(d.r||{}));if(d.h)(q.hd??={})[d.s.id]=d.h}
 for(const k in o.p)o.p[k].logs.sort((a,b)=>(a.o||0)-(b.o||0));
 return o}
// Nama dan telefon penjaga disimpan di data/<akaun utama>/penjaga/<e-mel guru>, di luar capaian guru
let penj=new Map(),penjOk=false,penjPend=false,unP=null;
const bersih=e=>{const r=APP.clean(mentah(e));if(utama){const m=penj.get(e)||{};for(const d of Object.values(r.p))for(const s of d.students){const g=m[s.id];if(g){s.parent=g.parent||s.parent;s.phone=g.phone||s.phone}}}return r};
const tanpaP=s=>utama?{...s,parent:'',phone:''}:s;
const refP=e=>doc(db,'data',me,'penjaga',e);
function langganP(){const pernah=(LS.get('siap')||[]).includes('penjaga');
 unP=onSnapshot(collection(db,'data',me,'penjaga'),{includeMetadataChanges:true},q=>{penj=new Map(q.docs.map(d=>[d.id,d.data().m||{}]));penjPend=q.metadata.hasPendingWrites;
  if(pernah||!q.metadata.fromCache)penjOk=true;if(!q.metadata.fromCache){const a=LS.get('siap')||[];if(!a.includes('penjaga'))LS.set('siap',[...a,'penjaga']);pindahSemua()}jadual()},()=>{})}
// Alihkan maklumat penjaga yang masih ada dalam dokumen guru
function pindah(e,murid){const g=penj.get(e)||{},m={},ops=[];
 for(const[id,d]of murid){const s=d.s;if(!d.p||!s?.id||!(s.parent||s.phone))continue;const o=m[s.id]||g[s.id]||{};
  m[s.id]={parent:o.parent||s.parent||'',phone:o.phone||s.phone||''};
  ops.push(b=>b.set(doc(db,'data',e,'murid',id),{s:{parent:'',phone:''}},{mergeFields:[new FieldPath('s','parent'),new FieldPath('s','phone')]}));murid.set(id,{...d,s:{...s,parent:'',phone:''}})}
 if(!ops.length)return;penj.set(e,{...g,...m});
 ops.unshift(b=>b.set(refP(e),{m},{mergeFields:Object.keys(m).map(x=>new FieldPath('m',x))}));hantarOps(ops)}
let sibuP=false;
async function pindahSemua(){if(sibuP||!penjOk||!guru.length)return;sibuP=true;
 try{for(const g of guru){const a=LS.get('pindah')||[];if(a.includes(g.emel))continue;const q=await getDocs(collection(db,'data',g.emel,'murid'));if(q.metadata.fromCache)break;
  pindah(g.emel,new Map(q.docs.map(d=>[d.id,d.data()])));LS.set('pindah',[...a,g.emel])}}catch(e){}sibuP=false}
function hantarOps(ops){for(let i=0;i<ops.length;i+=200){const b=writeBatch(db);ops.slice(i,i+200).forEach(f=>f(b));b.commit().catch(x=>{$('status').textContent=x.code==='permission-denied'?'Rekod ditolak: akses akaun ini telah berubah.':'Rekod tidak dapat dihantar ('+x.code+').'})}}
function rata(R){const m=new Map();m.set('tet/utama',{teacher:R.teacher||'',school:R.school||'',cp:R.cp||[],since:R.since||null});
 for(const k in R.p||{}){const{students=[],logs=[],hd={},...x}=R.p[k];m.set('tet/p_'+k,{classes:x.classes||[],mats:x.mats||[],jad:x.jad||[],k12:x.k12?1:0,k2:x.k2?1:0});
  const g={};for(const l of logs)(g[l.sid]??={})[l.id]=l;
  for(const s of students)m.set('murid/'+encodeURIComponent(k+'__'+s.id),{p:k,s,r:g[s.id]||{},h:hd[s.id]||{}})}
 return m}
function gabung(){const o={cp:[],p:{}},G=[],sama=new Map(),hs=d=>d.lv?.length===1&&d.lv[0]==='Kehadiran sahaja';
 [...S.keys()].forEach((e,i)=>{const r=bersih(e),n=namaG(e),t=c=>c?c+' · '+n:'';const ke={};for(const d of r.cp){const nm=d.name.toLowerCase();if(hs(d)&&sama.has(nm)){ke[d.id]=sama.get(nm);continue}if(hs(d))sama.set(nm,d.id);o.cp.push(d);G.push(n)}
  for(const k in r.p){const d=r.p[k],q=o.p[ke[k]||k]??={k12:1,k2:1,classes:[],mats:[],jad:[],students:[],logs:[]};
   q.classes.push(...(d.classes||[]).map(t));q.jad.push(...(d.jad||[]).map(j=>({...j,c:t(j.c)})));for(const m of d.mats||[])if(!q.mats.includes(m))q.mats.push(m);
   for(const s of d.students)q.students.push({...s,id:i+'~'+s.id,cls:t(s.cls)});for(const l of d.logs)q.logs.push({...l,id:i+'~'+l.id,sid:i+'~'+l.sid});for(const x in d.hd||{})(q.hd??={})[i+'~'+x]=d.hd[x]}});
 const N=o.cp.map(d=>d.name.toLowerCase());o.cp=o.cp.map((d,i)=>N.indexOf(N[i])===N.lastIndexOf(N[i])?d:{...d,name:d.name+' · '+G[i]});
 return APP.clean(o)}
const namaG=e=>e===me&&utama?'Saya':guru.find(g=>g.emel===e)?.nama||e;

// Jumlah murid setiap guru, mengikut turutan yang sama seperti awalan id dalam gabung()
function ringkas(){return[...S.keys()].map(e=>{const r=bersih(e),pr=APP.progs(r),V=Object.entries(r.p).filter(([,d])=>d.students.length);
 return{emel:e,saya:e===me,nama:namaG(e),aktif:e===me||!!guru.find(g=>g.emel===e)?.aktif,n:new Set(V.flatMap(([,d])=>d.students.map(s=>s.id))).size,kelas:Object.values(r.p).reduce((a,d)=>a+(d.classes||[]).length,0),prog:V.map(([k,d])=>[pr[k].name,d.students.length])}})}
let papSiap='';
function papar(){const L=[...S.values()];if(!L.length||!L.every(s=>s.siap)||(utama&&!penjOk)){if(H.hasAttribute('data-masuk'))$('status').textContent='Memuatkan…';else gate('Memuatkan rekod…',{out:true});return}
 if(utama)for(const[e,s]of S)pindah(e,s.murid);
 const R=ruang===SEMUA?gabung():bersih(ruang);APP.ringkas=ruang===SEMUA?ringkas():null;if(ruang!==SEMUA)R.teacher||=ruang===me?nama:namaG(ruang);
 const baru=papSiap!==ruang;
 if(baru||canon([...rata(R)])!==canon([...rata(APP.R)]))APP.set(R,baru);
 if(baru){papSiap=ruang;H.toggleAttribute('data-lihat',ruang===SEMUA)}
 H.setAttribute('data-masuk','');APP.tab();keadaan();tawar()}
function keadaan(){const p=([...S.values()].some(s=>s.pend)||penjPend);
 $('status').textContent=ruang===SEMUA?'Paparan semua guru. Pilih seorang guru untuk mencatat atau mengubah.':p?(navigator.onLine?'Menghantar…':'Tiada internet. Rekod akan dihantar apabila bersambung.'):navigator.onLine?'Disimpan dalam talian':'Tiada internet. Cikgu masih boleh mencatat.'}
addEventListener('online',()=>papSiap&&keadaan());addEventListener('offline',()=>papSiap&&keadaan());

/* --- simpan: hantar perbezaan sahaja, supaya dua peranti tidak saling memadam --- */
let ot=0;const turut=()=>ot=Math.max(ot+1,Date.now());
function simpan(){if(ruang===SEMUA||papSiap!==ruang)return;const e=ruang,s=S.get(e);if(!s?.siap)return;
 const lama=rata(bersih(e)),baru=rata(APP.R),ops=[];
 for(const[k,v]of baru){const a=lama.get(k),[c,id]=k.split('/'),ref=doc(db,'data',e,c,id);
  if(c==='tet'){if(!a||!s.tet.has(id)||canon(a)!==canon(v)){const d=plain(v);ops.push(b=>b.set(ref,d));s.tet.set(id,d)}continue}
  const old=s.murid.get(id),d={},f=[],r={},hh={},ah=a?.h||{},kh={...old?.h};
  for(const x in v.h)if(ah[x]!==v.h[x]){hh[x]=kh[x]=v.h[x];f.push(new FieldPath('h',x))}
  for(const x in ah)if(!v.h[x]){hh[x]=deleteField();delete kh[x];f.push(new FieldPath('h',x))}
  if(!a){d.p=v.p;d.o=turut();f.push('p','o')}
  if(!a||canon(tanpaP(a.s))!==canon(tanpaP(v.s))){d.s=plain(tanpaP(v.s));f.push('s')}
  for(const x in v.r)if(!a||!a.r[x]||canon(a.r[x])!==canon(v.r[x])){r[x]={...plain(v.r[x]),o:old?.r?.[x]?.o||turut()};f.push(new FieldPath('r',x))}
  const buang=a?Object.keys(a.r).filter(x=>!v.r[x]):[];
  if(!f.length&&!buang.length)continue;
  const kini={...old,...d,r:{...old?.r,...r},h:kh};if(Object.keys(hh).length)d.h=hh;for(const x of buang){delete kini.r[x];r[x]=deleteField();f.push(new FieldPath('r',x))}
  if(Object.keys(r).length)d.r=r;
  ops.push(b=>b.set(ref,d,{mergeFields:f}));s.murid.set(id,kini)}
 for(const k of lama.keys())if(!baru.has(k)){const[c,id]=k.split('/');ops.push(b=>b.delete(doc(db,'data',e,c,id)));s[c].delete(id)}
 if(utama){const g=penj.get(e)||{},k={...g},m={};const ada=new Set();
  for(const v of baru.values())if(v.s){const i=v.s.id,n={parent:v.s.parent||'',phone:v.s.phone||''};ada.add(i);if((g[i]||n.parent||n.phone)&&canon(g[i])!==canon(n))m[i]=k[i]=n}
  for(const v of lama.values())if(v.s&&!ada.has(v.s.id)&&g[v.s.id]){m[v.s.id]=deleteField();delete k[v.s.id]}
  const f=Object.keys(m).map(x=>new FieldPath('m',x));if(f.length){penj.set(e,k);ops.push(b=>b.set(refP(e),{m},{mergeFields:f}))}}
 if(!ops.length){keadaan();return}
 s.pend=true;keadaan();
 hantarOps(ops)}

/* --- masukkan rekod lama yang masih dalam peranti --- */
function lamaP(){try{if(localStorage.getItem('rekodBacaan_naik'))return null;const o=APP.clean(JSON.parse(localStorage.getItem('rekodBacaan')));return!o.sample&&APP.cnt(o)[0]?o:null}catch(e){return null}}
function tawar(){const o=ruang===me&&lamaP();$('naikBar').hidden=!o;if(o){const[a,b]=APP.cnt(o);$('naikTxt').textContent=`Peranti ini ada ${a} murid dan ${b} rekod lama yang belum ada dalam akaun.`}}
const selesaiN=()=>{try{localStorage.setItem('rekodBacaan_naik',me)}catch(e){}$('naikBar').hidden=true};
$('naikNo').onclick=selesaiN;
$('naikYa').onclick=()=>{const o=lamaP();if(!o||ruang!==me)return;const R=APP.R;
 for(const d of o.cp)if(!R.cp.some(x=>x.id===d.id))R.cp.push(d);
 for(const k in o.p){const a=o.p[k],q=R.p[k]??={k12:a.k12,k2:a.k2,students:[],logs:[]};
  if(!q.students.length){q.k12=a.k12;q.k2=a.k2}
  for(const f of['classes','mats']){const l=a[f]||(f==='classes'?[...new Set(a.students.map(s=>s.cls).filter(Boolean))]:[]);q[f]=[...new Set([...(q[f]||[]),...l])]}
  q.jad=[...(q.jad||[]),...(a.jad||[]).filter(j=>!(q.jad||[]).some(x=>x.c===j.c))];
  const I=new Set(q.students.map(s=>s.id)),J=new Set(q.logs.map(l=>l.id));
  q.students.push(...a.students.filter(s=>!I.has(s.id)));q.logs.push(...a.logs.filter(l=>!J.has(l.id)));q.hd??={};for(const x in a.hd||{})q.hd[x]={...a.hd[x],...q.hd[x]}}
 if(o.teacher&&(!R.teacher||R.teacher===nama))R.teacher=o.teacher;R.since??=o.since;
 APP.set(R,true);simpan();selesaiN()};

/* --- akaun utama: pilih ruang dan urus guru --- */
function pilih(r){if(r!==SEMUA&&r!==me&&!guru.some(g=>g.emel===r))r=me;ruang=r;papSiap='';LS.set('ruang',r);
 const mahu=r===SEMUA?[me,...guru.map(g=>g.emel)]:[r];for(const e of[...S.keys()])if(!mahu.includes(e))henti(e);
 if(r===SEMUA){const m=new Map(S);S.clear();for(const e of mahu)if(m.has(e))S.set(e,m.get(e));}
 mahu.forEach(langgan);$('ruang').value=r;jadual()}
function senarai(){$('ruang').innerHTML=`<option value="${esc(me)}">Kelas saya</option>`+(guru.length?`<option value="*">Semua guru</option>`:'')+guru.map(g=>`<option value="${esc(g.emel)}">${esc(g.nama||g.emel)}${g.aktif?'':' (dihentikan)'}</option>`).join('');$('ruang').value=ruang;
 $('gList').innerHTML=guru.map(g=>`<div class="grow"><div><b>${esc(g.nama)}</b><div class="small">${esc(g.emel)} · ${g.aktif?'aktif':'akses dihentikan'}</div></div><button class="btn alt" type="button" data-guru="${esc(g.emel)}">${g.aktif?'Hentikan akses':'Beri semula akses'}</button></div>`).join('')||'<p class="small">Belum ada guru. Tambah guru pertama di bawah.</p>'}
$('ruang').onchange=()=>pilih($('ruang').value);
$('gForm').onsubmit=async e=>{e.preventDefault();const emel=$('gEmel').value.trim().toLowerCase(),n=$('gNama').value.trim().slice(0,60),m=$('gMsg');
 if(!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(emel)){m.textContent='E-mel tidak lengkap.';return}
 if(emel===me){m.textContent='Ini akaun utama. Ia sudah ada akses.';return}
 if(guru.some(g=>g.emel===emel)){m.textContent='E-mel ini sudah ada dalam senarai.';return}
 setDoc(doc(db,'guru',emel),{nama:n,aktif:true}).catch(()=>{m.textContent='Tidak dapat menambah guru. Cuba lagi.'});
 $('gForm').reset();m.textContent=`${n} ditambah. Hantar pautan app, dan minta log masuk dengan ${emel}.`};
$('gList').onclick=e=>{const b=e.target.closest('[data-guru]');if(!b)return;const g=guru.find(x=>x.emel===b.dataset.guru);
 if(g.aktif&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Pasti hentikan?';return}
 setDoc(doc(db,'guru',g.emel),{nama:g.nama||'',aktif:!g.aktif}).catch(()=>{$('gMsg').textContent='Tidak dapat mengubah akses. Cuba lagi.'});$('gMsg').textContent=g.aktif?`Akses ${g.nama} dihentikan. Rekodnya masih boleh dilihat di sini.`:`${g.nama} boleh log masuk semula.`};

function mula(p){utama=p==='utama';H.toggleAttribute('data-guru',!utama);$('akaun').textContent=me+(utama?' (akaun utama)':'');$('ruangBox').hidden=$('guruCard').hidden=!utama;
 APP.simpan=simpan;gate('Memuatkan rekod…',{out:true});
 if(!utama){ruang=me;langgan(me);return}
 langganP();
 let kali=0;unG=onSnapshot(collection(db,'guru'),q=>{guru=q.docs.map(d=>({emel:d.id,...d.data()})).sort((a,b)=>(a.nama||'').localeCompare(b.nama||''));
  if(!kali++||ruang===SEMUA){if(!ruang)ruang=LS.get('ruang')||me;senarai();pilih(ruang)}else senarai();pindahSemua()},()=>{})}
