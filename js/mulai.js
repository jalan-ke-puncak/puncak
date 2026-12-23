// MULAI: simpan offline, lalu buka kado (dari HP kalau sudah pernah, kalau belum minta filenya).
(async()=>{const $=i=>document.getElementById(i);G.buka()
const pesan=t=>{const n=$('simpan');n.textContent=t;n.hidden=false}
if('serviceWorker'in navigator&&location.protocol.startsWith('http')&&!window.KADO){navigator.serviceWorker.addEventListener('message',e=>{if(e.data=='siap'){pesan('Sudah tersimpan. Bisa dimainkan tanpa internet.');setTimeout(()=>$('simpan').hidden=true,5000)}})
 try{const baru=!navigator.serviceWorker.controller;if(baru)pesan('Menyimpan game ke HP…');await navigator.serviceWorker.register('sw.js')}catch{pesan('Belum tersimpan di HP. Coba muat ulang saat internet lancar.')}}
if(window.KADO)return
const pakai=k=>{window.KADO=k;$('gerbang').hidden=true;G.peta()}
try{const k=await Kado.ambil();if(k)return pakai(k)}catch{}
const g=$('gerbang'),L=$('langkah'),ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1),pasang=matchMedia('(display-mode:standalone)').matches||navigator.standalone;$('peta').hidden=true;g.hidden=false
if(!pasang)L.textContent=ios?'Supaya tersimpan lama: ketuk tombol Bagikan di Safari, pilih Tambah ke Layar Utama, lalu buka dari ikonnya. Baru pilih kadonya di sana.':'Supaya tersimpan lama: buka menu Chrome, pilih Tambahkan ke layar utama, lalu buka dari ikonnya.';else L.hidden=true
let b=null;const gagal=t=>{$('salah').textContent=t;$('salah').hidden=false}
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('salah').hidden=true;try{b=new Uint8Array(await f.arrayBuffer())}catch{return gagal('Filenya tidak bisa dibaca. Coba simpan dulu ke HP, lalu pilih lagi.')}
 if(!Kado.cek(b)){b=null;return gagal('Itu bukan file kado. Pilih file yang namanya berakhiran .kado')}L.hidden=true;$('pilih').textContent='Ganti file';$('sandi').hidden=false;$('kata').focus()}
$('pilih').onclick=()=>$('file').click()
$('sandi').onsubmit=async e=>{e.preventDefault();const t=$('bukakado');if(t.disabled||!$('kata').value.trim())return;t.disabled=true;t.textContent='Membuka…';$('salah').hidden=true
 try{const{isi,k}=await Kado.buka(b,$('kata').value);try{await Kado.simpan(b,k);navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{pesan('Kado terbuka, tapi tidak bisa disimpan. Nanti pilih filenya lagi.');setTimeout(()=>$('simpan').hidden=true,6000)}$('kata').value='';$('kata').blur();pakai(isi)}
 catch(x){gagal(x.message=='sandi-salah'?'Kata sandinya belum cocok. Cek ejaannya, lalu coba lagi.':'Kadonya tidak bisa dibuka. Minta kirim ulang filenya.')}t.disabled=false;t.textContent='Buka kado'}
})()
