// Log masuk Google dan sambungan Firebase. Dibina menjadi ../app.js, lihat README.
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithCredential,signOut,onAuthStateChanged,connectAuthEmulator} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,connectFirestoreEmulator,doc,collection,getDoc,onSnapshot,terminate,clearIndexedDbPersistence} from 'firebase/firestore';
import {pengurusanGuru} from './guru.js';

const CONFIG={apiKey:'AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU',authDomain:'rekod-ptsg.firebaseapp.com',projectId:'rekod-ptsg',storageBucket:'rekod-ptsg.firebasestorage.app',messagingSenderId:'905470858033',appId:'1:905470858033:web:c2e3ba4335b03154469610'};
// Nama app tersendiri: log masuk dan simpanan peranti tidak bercampur dengan app Rekod Bacaan di domain yang sama
const app=initializeApp(EMU?{...CONFIG,projectId:'demo-ptsg',apiKey:'demo'}:CONFIG,'pengurusan-guru'),auth=getAuth(app);
const db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080)}

const $=i=>document.getElementById(i),H=document.documentElement,KUNCI='pengurusanGuru_akaun';
const ingat={get(){try{return localStorage.getItem(KUNCI)}catch(e){return null}},set(v){try{v?localStorage.setItem(KUNCI,v):localStorage.removeItem(KUNCI)}catch(e){}}};
let me='',guru=[],unG=null,urus=null;
function gate(t,{login=false,out=false,again=false}={}){H.removeAttribute('data-masuk');$('gTxt').textContent=t;$('gIn').hidden=!login;$('gOut').hidden=!out;$('gAgain').hidden=!again}
const MSG={'auth/popup-closed-by-user':'Tetingkap log masuk ditutup. Cuba lagi.','auth/cancelled-popup-request':'Cuba lagi.','auth/popup-blocked':'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.','auth/network-request-failed':'Tiada internet. Sambungkan internet dan cuba lagi.','auth/unauthorized-domain':'Alamat app ini belum dibenarkan dalam Firebase (Authorized domains).'};
$('gIn').onclick=async()=>{$('gErr').textContent='';try{
  if(EMU)await signInWithCredential(auth,GoogleAuthProvider.credential(JSON.stringify({sub:self.__emel,email:self.__emel,email_verified:true})));
  else{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await signInWithPopup(auth,p)}
 }catch(e){$('gErr').textContent=MSG[e.code]||'Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ('+(e.code||'ralat')+')'}};
$('gAgain').onclick=()=>location.reload();
async function keluar(){
 if(urus?.pend()&&!$('outBtn').dataset.sure){$('outBtn').dataset.sure=1;$('hrMsg').textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}
 unG?.();urus?.henti();ingat.set(null);await signOut(auth);try{await terminate(db);await clearIndexedDbPersistence(db)}catch(e){}location.reload()}
$('gOut').onclick=$('outBtn').onclick=keluar;
function tolak(){unG?.();unG=null;urus?.henti();ingat.set(null);gate(me+' tiada akses. App ini hanya untuk akaun utama pusat.',{out:true,again:true})}
function mula(){if(unG)return;H.setAttribute('data-masuk','');$('akaun').textContent=me;ingat.set(me);urus??=pengurusanGuru({db,me,akses:()=>guru});
 unG=onSnapshot(collection(db,'guru'),q=>{guru=q.docs.map(d=>({emel:d.id,...d.data()}));urus.lukis()},()=>{});urus.tengok()}
onAuthStateChanged(auth,async u=>{
 if(!u){gate('Log masuk dengan akaun utama pusat.',{login:true});return}
 me=(u.email||'').toLowerCase();const ada=ingat.get()===me;if(ada)mula();else gate('Menyemak akses…',{out:true});
 // Hanya akaun utama boleh membaca sistem/utama (firestore.rules)
 try{const d=await getDoc(doc(db,'sistem','utama'));if(d.metadata.fromCache)throw{code:'unavailable'};mula()}
 catch(e){if(e.code==='permission-denied')tolak();else if(!ada)gate('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:true,again:true})}});
