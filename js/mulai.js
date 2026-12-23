// MULAI: simpan offline, lalu buka kado (dari HP kalau sudah pernah, kalau belum minta filenya).
(async()=>{const $=i=>document.getElementById(i);G.buka()
const pesan=t=>{const n=$('simpan');n.textContent=t;n.hidden=false}
if('serviceWorker'in navigator&&location.protocol.startsWith('http')&&!window.KADO){navigator.serviceWorker.addEventListener('message',e=>{if(e.data=='siap'){pesan('Sudah tersimpan. Bisa dimainkan tanpa internet.');setTimeout(()=>$('simpan').hidden=true,5000)}})
 try{const baru=!navigator.serviceWorker.controller;if(baru)pesan('Menyimpan game ke HP…');await navigator.serviceWorker.register('sw.js')}catch{pesan('Belum tersimpan di HP. Coba muat ulang saat internet lancar.')}}
if(window.KADO)return
const g=$('gerbang'),pakai=k=>{window.KADO=k;g.hidden=true;G.peta()}
const unduh=async()=>{const r=await fetch('untukmu.kado',{cache:'no-store'});if(!r.ok)throw Error('belum');const b=new Uint8Array(await r.arrayBuffer());if(!Kado.cek(b))throw Error('belum');return b}
let b=null;const gagal=t=>{$('salah').textContent=t;$('salah').hidden=false},siap=()=>{$('info').textContent='Ketik kata sandinya untuk mulai.';$('ulang').hidden=true;$('sandi').hidden=false}
const minta=async()=>{$('peta').hidden=true;g.hidden=false;$('ulang').hidden=true;$('info').textContent='Mengambil kado…';try{b=await unduh();siap()}catch(e){$('info').textContent=e.message=='belum'?'Kadonya belum siap. Coba lagi nanti, ya.':'Kadonya belum terambil. Cek internet, lalu coba lagi.';$('ulang').hidden=false}}
$('ulang').onclick=minta
let ada=null;try{ada=await Kado.ambil()}catch{}
if(ada){pakai(ada.isi) // kadonya diganti pengirim? minta kata sandi yang baru
 unduh().then(n=>{if(G.st()=='peta'&&(n.length!=ada.b.length||n.some((x,i)=>x!=ada.b[i]))){b=n;$('peta').hidden=true;g.hidden=false;siap()}}).catch(()=>{})}else minta()
$('sandi').onsubmit=async e=>{e.preventDefault();const t=$('bukakado');if(t.disabled||!$('kata').value.trim())return;t.disabled=true;t.textContent='Membuka…';$('salah').hidden=true
 try{const{isi,k}=await Kado.buka(b,$('kata').value);try{await Kado.simpan(b,k);navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{pesan('Kado terbuka, tapi tidak bisa disimpan. Nanti ketik kata sandinya lagi.');setTimeout(()=>$('simpan').hidden=true,6000)}$('kata').value='';$('kata').blur();pakai(isi)}
 catch(x){gagal(x.message=='sandi-salah'?'Kata sandinya belum cocok. Cek ejaannya, lalu coba lagi.':'Kadonya tidak bisa dibuka. Beri tahu pengirimnya.')}t.disabled=false;t.textContent='Buka kado'}
})()
