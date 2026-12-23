// FILE KADO: foto, nama, dan surat diacak (AES-256) dengan kata sandi. Semua terjadi di HP, tidak ada yang dikirim.
const Kado=(()=>{const M=new TextEncoder().encode('KADO1'),N=600000,S=crypto.subtle
const rapi=s=>s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ')
const kunci=async(sandi,garam)=>S.deriveKey({name:'PBKDF2',salt:garam,iterations:N,hash:'SHA-256'},await S.importKey('raw',new TextEncoder().encode(rapi(sandi)),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
async function bungkus(isi,sandi){const g=crypto.getRandomValues(new Uint8Array(16)),v=crypto.getRandomValues(new Uint8Array(12));const c=await S.encrypt({name:'AES-GCM',iv:v},await kunci(sandi,g),new TextEncoder().encode(JSON.stringify(isi)));return new Blob([M,g,v,c],{type:'application/octet-stream'})}
const cek=b=>b.length>50&&M.every((x,i)=>b[i]==x)
const urai=async(b,k)=>JSON.parse(new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:b.slice(21,33)},k,b.slice(33))))
async function buka(b,sandi){if(!cek(b))throw Error('bukan-kado');const k=await kunci(sandi,b.slice(5,21));let isi;try{isi=await urai(b,k)}catch{throw Error('sandi-salah')}return{isi,k}}
// simpanan di HP: file tetap teracak, kuncinya tidak bisa disalin keluar
const db=()=>new Promise((o,e)=>{const r=indexedDB.open('jalan',1);r.onupgradeneeded=()=>r.result.createObjectStore('kado');r.onsuccess=()=>o(r.result);r.onerror=()=>e(r.error)})
const tx=async(m,f)=>{const d=await db();return new Promise((o,e)=>{const t=d.transaction('kado',m),q=f(t.objectStore('kado'));t.oncomplete=()=>{o(q.result);d.close()};t.onerror=t.onabort=()=>{e(t.error);d.close()}})}
return{bungkus,buka,cek,simpan:(b,k)=>tx('readwrite',s=>s.put({b,k},'isi')),async ambil(){const r=await tx('readonly',s=>s.get('isi'));return r?{isi:await urai(r.b,r.k),b:r.b}:null}}})()
