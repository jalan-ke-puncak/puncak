// INTI: layar, gambar, lampu, balon kata, tombol, alur antar tempat. Tiap tempat ada di folder adegan/.
const G=(()=>{
// urutan perjalanan; yang belum ada di daftar tampil redup di peta
const RUTE=[['shabu','Shabu Hachi'],['gym','Tempat gym'],['bus','Bus ke Malang'],['jogja','Jogja'],['sg','Singapura'],['my','Malaysia'],['th','Thailand'],['cn','China'],['badai','Badai terakhir']]
const $=i=>document.getElementById(i),c=$('c'),x=c.getContext('2d'),im={},daftar=[],J={x:0,y:0,id:null},key={}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches
let S=1,oy=0,H=844,now=null,st='peta',last=0,bt=0,sh=0,beres=new Set
try{beres=new Set(JSON.parse(localStorage.getItem('jalan')||'[]'))}catch{}
const muat=n=>Promise.all(n.map(k=>im[k]?im[k].siap:(im[k]=new Image,im[k].siap=new Promise((o,e)=>{im[k].onload=o;im[k].onerror=()=>{delete im[k];e()}}),im[k].src=(k[0]=='f'?'foto/':'img/')+k+'.webp',im[k].siap)))
function ukur(){if(document.activeElement&&document.activeElement.tagName=='INPUT')return;const w=Math.min(innerWidth,innerHeight*390/740),d=Math.min(devicePixelRatio||1,2.5);$('g').style.width=w+'px';S=w/390;$('g').style.setProperty('--s',Math.min(S,1.15));$('g').classList.toggle('pendek',innerHeight/S<800);H=innerHeight/S;oy=H-844;c.width=w*d;c.height=innerHeight*d;x.setTransform(S*d,0,0,S*d,0,0);if(st=='peta')titik();if(now)$('bub').style.top=((now.balon||326)+oy)*S+'px'}
const lampu=b=>$('lam').innerHTML=RUTE.map(([k],i)=>`<i class="${beres.has(k)?'on':''} ${b==i?'baru':''}"></i>`).join('')
const kata=(t,d=2.2)=>{$('bub').textContent=t;$('bub').classList.remove('h');bt=d},diam=()=>{$('bub').classList.add('h');bt=0}
const kataA=t=>{kata(t);$('bub').style.right=(390-XK)*S+'px'},XK=246,label=t=>{if($('aksi').textContent!=t)$('aksi').textContent=t}
const hitung=t=>$('hit').textContent=t,getar=n=>{if(n>19)sh=tenang?0:.2;navigator.vibrate&&navigator.vibrate(n)}
const spr=(k,px,py,s,d=1,h=240)=>{x.save();x.translate(px,py);x.scale(s*d,s);x.drawImage(im[k],-75,-230,170,h);x.restore()}
const w390=()=>390*S-$('bub').offsetWidth-8
function kontrol(a){$('joy').hidden=!(a&&now.joy);$('aksi').hidden=!(a&&now.aksi);if(now&&now.aksi)$('aksi').textContent=now.aksi;$('hit').hidden=!a}
// titik tempat mengikuti jalan di gunung
const JL=document.createElementNS('http://www.w3.org/2000/svg','path');JL.setAttribute('d','M180 830C120 760 330 740 250 660C200 612 300 590 268 520C252 480 270 440 262 345')
const pos=RUTE.map((_,i)=>{const y=806-i*54;let a=0,b=JL.getTotalLength();for(let k=0;k<20;k++){const m=(a+b)/2;JL.getPointAtLength(m).y>y?a=m:b=m}return{x:JL.getPointAtLength(a).x,y}})
const tuju=()=>{const i=RUTE.findIndex(([k])=>!beres.has(k));return i<0?8:i}
// kado asli: tempat dibuka berurutan. Contoh: semua terbuka supaya gampang dicoba
const tutup=i=>window.KADO&&!KADO.contoh&&i>tuju()
function titik(){const T=tuju();$('tmp').innerHTML=RUTE.map(([k,n],i)=>{const a=daftar.findIndex(d=>d.id==k),ok=beres.has(k),p=pos[i];return`<button data-i="${a}" ${a<0||tutup(i)?'disabled':''} class="${ok?'ok':''} ${i==T?'kini':''} ${p.x>120?'kiri':''}" style="left:${p.x*S}px;top:${(p.y+oy)*S}px"><b>${ok?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10l4 4 8-9" stroke="#fff" stroke-width="3" fill="none"/></svg>':i+1}</b><span>${n}</span></button>`}).join('')}
function peta(){now=null;st='peta';$('surat').hidden=true;diam();kontrol(false);$('awal').hidden=$('akhir').hidden=true;$('peta').hidden=false;$('peta').querySelector('p').textContent=beres.size>=9?'Badainya sudah reda. Terima kasih sudah sampai sini.':'Badainya memang panjang. Tapi di puncak, ada yang menunggu.';$('nama').textContent='';lampu();titik()}
// hujan dan petir di halaman awal
const R=Math.random,hj=Array.from({length:130},()=>({x:R()*430,y:R()*950-110,v:560+R()*380,p:12+R()*13}));let kl=1.6,pt=null
function badai(w,t){if(im.peta&&im.peta.complete)x.drawImage(im.peta,0,0,390,844)
 if(beres.size>=9){x.globalCompositeOperation='soft-light';x.fillStyle='#ffb35c';x.fillRect(0,-200,390,1100);x.globalCompositeOperation='screen';x.fillStyle='rgba(255,170,96,.5)';x.fillRect(0,-200,390,1100);x.globalCompositeOperation='source-over';muat(['cah','cgh']).catch(()=>{});const q=pos[8];for(const[k,o]of[['cah',34],['cgh',64]])if(im[k]&&im[k].complete)spr(k,q.x+o,q.y+16-(tenang?0:Math.abs(Math.sin(w*2.4))*3),.31);return}
 if(!tenang&&(kl-=t)<0){kl=3.2+R()*3.6;let X=40+R()*310,Y=96;const g=[[X,Y]],c=[];while(Y<300+R()*90){X+=(R()-.5)*62;Y+=22+R()*26;g.push([X,Y]);if(R()<.3)c.push([[X,Y],[X+(R()-.5)*70,Y+30],[X+(R()-.5)*110,Y+62]])}pt={g,c,t:.62}}
 if(pt){pt.t-=t;const a=cl(pt.t/.45,0,1);x.fillStyle=`rgba(214,226,255,${a*.26})`;x.fillRect(0,-200,390,1100);const gr=(p,l,s)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.lineWidth=l;x.strokeStyle=s;x.stroke()};x.globalAlpha=a;x.lineJoin=x.lineCap='round';for(const p of[pt.g,...pt.c]){const u=p==pt.g?1:.5;gr(p,16*u,'#ffe08a40');gr(p,6*u,'#ffe08a');gr(p,2.4*u,'#fff')}x.globalAlpha=1;if(pt.t<=0)pt=null}
 const T=tuju(),q=pos[T],ay=tenang?0:Math.sin(w*2)*1.5;if(im.py&&im.py.complete)x.drawImage(im.py,Math.max(q.x,(pos[T+1]||q).x)+20,q.y-66+ay,64,84)
 x.strokeStyle='#dce6f5';x.lineWidth=1.6;x.lineCap='round';for(let i=0;i<hj.length;i++){const h=hj[i];if(!tenang){h.y+=h.v*t;h.x-=h.v*t*.29;if(h.y>850){h.y=-130-R()*60;h.x=R()*600}}x.globalAlpha=.2+(h.v-560)/380*.42;x.beginPath();x.moveTo(h.x,h.y);x.lineTo(h.x-h.p*.29,h.y+h.p);x.stroke()}x.globalAlpha=1}
async function masuk(i,b){const a=daftar[i],t=b&&b.innerHTML;if(b){b.disabled=true;(b.querySelector('span')||b).textContent='Menyiapkan…'}
 try{await muat([...a.img,a.foto])}catch{if(b){b.disabled=false;(b.querySelector('span')||b).textContent='Gagal dimuat, ketuk lagi'}return}
 if(b){b.disabled=false;b.innerHTML=t}
 now=a;st='awal';$('bub').style.right='';$('bub').classList.toggle('samping',!!a.samping);a.siap();ukur();diam();kontrol(false);$('peta').hidden=$('akhir').hidden=true;$('nama').textContent=a.nama;lampu();const l=$('awal');l.querySelector('h1').textContent=a.judul;l.querySelector('p').textContent=a.cara;$('mul').textContent='Mulai';l.hidden=false}
function mulai(){now.siap();st='main';$('awal').hidden=$('akhir').hidden=true;kontrol(true);now.mulai&&now.mulai()}
// kalah: berhenti sebentar, lalu tawarkan ulang dari awal
function gagal(j,p){const a=now;st='gagal';getar(60);kontrol(false);setTimeout(()=>{if(now!=a||st!='gagal')return;diam();const l=$('awal');l.querySelector('h1').textContent=j;l.querySelector('p').textContent=p;$('mul').textContent='Ulang dari awal';l.hidden=false},1500)}
function menang(t){const a=now,i=daftar.indexOf(a);st='menang';beres.add(a.id);try{localStorage.setItem('jalan',JSON.stringify([...beres]))}catch{}kata(t,9)
 setTimeout(()=>{if(now!=a||st!='menang')return;if(a.tamat){lampu(8);diam();kontrol(false);$('nama').textContent='';surat();return}lampu(RUTE.findIndex(([k])=>k==a.id));diam();kontrol(false);const l=$('akhir');const as=(window.KADO&&KADO.foto||{})[a.id];l.querySelector('img').src=/^data:image\/jpeg;base64,/.test(as||'')?as:'foto/'+a.foto+'.webp';l.querySelector('small').textContent=as?a.nama:window.KADO&&KADO.contoh?'Foto contoh. Nanti foto asli muncul di sini.':a.nama;l.querySelector('h1').textContent=a.beres;l.querySelector('p').textContent=a.pesan;$('lan').textContent=daftar[i+1]?'Lanjut ke '+daftar[i+1].pendek:'Kembali ke peta';l.hidden=false},a.jeda||1700)}
// surat penutup; isinya dari KADO
function surat(){const k=window.KADO||{},s=$('isi');s.textContent='';const e=(g,t,c)=>{const n=document.createElement(g);n.textContent=t;if(c)n.className=c;s.append(n)};e('h2',k.untuk?`Untuk ${k.untuk},`:'Untuk kamu,');for(const p of k.surat||[])e('p',p);if(k.tutup)e('p',k.tutup,'ttd');if(k.dari)e('p',k.dari,'nm');$('surat').className='lay';$('surat').hidden=false}
function putar(w){w/=1e3;const t=Math.min(w-last,.05);last=w;x.fillStyle=now?now.atap:'#333d56';x.fillRect(0,0,390,H);x.save();x.translate(0,oy);sh-=t;if(sh>0){x.translate(195,420);x.scale(1.025,1.025);x.translate(-195+(Math.random()-.5)*7,-420+(Math.random()-.5)*5)}
 if(now){if(st=='main')now.gerak(t);if(bt>0&&(bt-=t)<=0)diam();now.gambar(x,w,t,st)}else badai(w,t)
 x.restore();requestAnimationFrame(putar)}
const j=$('joy'),jb=j.firstChild,js=e=>{const r=j.getBoundingClientRect();let a=(e.clientX-r.left-r.width/2)/(r.width*.38),b=(e.clientY-r.top-r.height/2)/(r.width*.38),m=Math.hypot(a,b);if(m>1){a/=m;b/=m}J.x=a;J.y=b;jb.style.transform=`translate(${a*36}px,${b*36}px)`},lepas=()=>{J.id=null;J.x=J.y=0;jb.style.transform=''}
j.onpointerdown=e=>{J.id=e.pointerId;j.setPointerCapture(e.pointerId);js(e)};j.onpointermove=e=>{if(e.pointerId==J.id)js(e)};j.onpointerup=j.onpointercancel=e=>{if(e.pointerId==J.id)lepas()}
const aksi=()=>{if(st!='main'||!now.tekan)return;$('aksi').classList.add('d');setTimeout(()=>$('aksi').classList.remove('d'),110);now.tekan()}
const henti=()=>{if(now&&now.lepas)now.lepas()}
$('aksi').onpointerdown=e=>{e.preventDefault();try{$('aksi').setPointerCapture(e.pointerId)}catch{}aksi()};$('aksi').onpointerup=$('aksi').onpointercancel=$('aksi').onlostpointercapture=henti;$('aksi').oncontextmenu=e=>e.preventDefault()
c.onpointerdown=e=>{if(st!='main'||!now.ketuk)return;const r=c.getBoundingClientRect();now.ketuk((e.clientX-r.left)/S,(e.clientY-r.top)/S-oy)}
c.onpointermove=e=>{if(st!='main'||!now.seret||(e.pointerType=='mouse'&&!e.buttons))return;const r=c.getBoundingClientRect();now.seret((e.clientX-r.left)/S)}
addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){key[e.key]=1;e.preventDefault()}if(e.key==' '&&st=='main'){e.preventDefault();if(!e.repeat)aksi()}});addEventListener('keyup',e=>{key[e.key]=0;if(e.key==' ')henti()})
addEventListener('blur',()=>{for(const k in key)key[k]=0;lepas();henti()});addEventListener('resize',ukur)
$('buka').onclick=()=>{$('surat').classList.add('buka');$('kertas').scrollTop=0;$('kertas').focus({preventScroll:true})};$('tutup').onclick=peta
$('mul').onclick=$('lagi').onclick=mulai;$('lan').onclick=e=>{const i=daftar.indexOf(now)+1;daftar[i]?masuk(i,e.currentTarget):peta()}
$('tmp').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)masuk(+b.dataset.i,b)}
return{peta,gagal,label,kataA,arah:X=>{$('bub').style.right=cl((390-X)*S-$('bub').offsetWidth*.27-12*S,8,w390())+'px'},x,im,J,key,cl,tenang,spr,kata,hitung,getar,menang,daftar,tambah:a=>daftar.push(a),st:()=>st,now:()=>now,buka(){ukur();muat(['peta','py']).catch(()=>{});peta();requestAnimationFrame(putar)}}
})()
