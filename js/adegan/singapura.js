// SINGAPURA: tahan Jalan untuk melangkah, lepas di dekat bangku untuk istirahat berdua. d = jarak, e = tenaga 0..1.
{const PJ=3000,B=[470,980,1500,2010,2540],LT=742,PX=150;let d,e,mis,wk,ja,dd,cp,fz,lk,ds
const campur=(a,b,r)=>a.map((v,i)=>v+(b[i]-v)*r|0),langit=(s,p)=>{let i=1;while(i<s.length-1&&p>s[i][0])i++;return`rgb(${campur(s[i-1][1],s[i][1],G.cl((p-s[i-1][0])/(s[i][0]-s[i-1][0]),0,1))})`}
const dekat=()=>B.find(b=>Math.abs(b-d)<62),angka=()=>(d/PJ*20000/100|0)*100
G.tambah({id:'sg',nama:'Singapura',pendek:'Singapura',judul:'Jalan seharian!',cara:'Tahan Jalan untuk melangkah. Lepas di dekat bangku supaya kalian bisa istirahat.',beres:'20.000 langkah!',pesan:'Capek keliling seharian, tapi maunya tetap jalan sama kamu.',atap:'#5b8fc4',balon:476,foto:'fsg',aksi:'Jalan',img:['k0','k1','bk','pa0','pa1','pa2','pa3','pa4','pad','pi0','pi1','pi2','pi3','pi4','pid'],
siap(){d=0;e=1;mis=wk=fz=0;ja=0;dd=null;cp=0;lk=new Set;ds=0;G.hitung('Langkah: 0')},
mulai(){G.kata('Yuk, keliling kota!')},tekan(){ja=1},lepas(){ja=0},
gerak(t){wk+=t;if(cp>0){cp-=t;e=Math.min(1,e+t*.16);if(cp<=0)G.kata('Oke, lanjut pelan-pelan.')}
 const b=dekat();if(ja&&cp<=0){dd=null;d+=t*146;fz+=t;e-=t*(mis>1?.17:.225);const o=B.find(b=>b-d>0&&b-d<150&&!lk.has(b));if(o&&e<.55){lk.add(o);G.kata('Itu ada bangku, duduk yuk!',1.8)}
   if(e<=0){e=0;mis++;cp=2.3;G.kata('Aduh, kakiku pegal…',2.3)}
   if(d>=PJ){d=PJ;ja=0;G.menang('Capek, tapi seru banget!')}}
 else if(cp<=0){if(b){if(dd!=b){dd=b;G.kata(['Enaknya duduk sama kamu.','Pinjam bahumu sebentar.','Minum dulu, ya.','Lihat, mataharinya turun.','Lampunya cantik banget.'][B.indexOf(b)],2.4)}e=Math.min(1,e+t*.62)}else e=Math.min(1,e+t*.07)}
 G.hitung('Langkah: '+angka().toLocaleString('id-ID'))},
gambar(x,w,t,st){const p=d/PJ,ml=G.cl((p-.55)/.35,0,1);ds+=((dd||0)-ds)
 const g=x.createLinearGradient(0,-60,0,560);g.addColorStop(0,langit([[0,[91,143,196]],[.45,[110,130,190]],[.7,[62,58,120]],[1,[20,26,62]]],p));g.addColorStop(1,langit([[0,[214,234,246]],[.45,[255,206,150]],[.7,[240,130,110]],[1,[58,66,122]]],p));x.fillStyle=g;x.fillRect(0,-260,390,860)
 if(ml>0){x.fillStyle='#fff';for(let i=0;i<34;i++){x.globalAlpha=ml*(.4+.5*Math.abs(Math.sin(i*7+w*(G.tenang?0:1.2))));x.fillRect((i*97)%390,(i*53)%250+20,2.2,2.2)}x.globalAlpha=1}
 x.fillStyle=ml>.6?'#fdf0c4':'#fff3cf';x.beginPath();x.arc(300-p*30,ml>.6?150+(1-ml)*200:150+p*430,30,0,7);x.fill()
 const k=-(d*.13%780);for(const o of[0,780]){x.drawImage(G.im.k0,k+o,266,780,300);if(ml>0){x.globalAlpha=ml;x.drawImage(G.im.k1,k+o,266,780,300);x.globalAlpha=1}}
 const a=x.createLinearGradient(0,564,0,664);a.addColorStop(0,langit([[0,[104,158,170]],[.5,[190,140,130]],[1,[36,52,104]]],p));a.addColorStop(1,langit([[0,[64,118,138]],[.5,[110,90,120]],[1,[20,30,66]]],p));x.fillStyle=a;x.fillRect(0,564,390,132)
 x.strokeStyle='#fff';x.lineWidth=2;for(let i=0;i<16;i++){x.globalAlpha=.16+.12*Math.sin(w*2+i);const X=((i*83-d*.25)%430+430)%430-20;x.beginPath();x.moveTo(X,576+(i*29)%80);x.lineTo(X+26,576+(i*29)%80);x.stroke()}x.globalAlpha=1
 for(let i=0;i<3;i++){const X=((i*190+60-d*.2+w*5)%520+520)%520-60,Y=592+i*12;x.fillStyle='#d9493c';x.beginPath();x.moveTo(X,Y-36);x.lineTo(X+20,Y);x.lineTo(X,Y);x.fill();x.fillStyle='#22242c';x.beginPath();x.moveTo(X-3,Y-30);x.lineTo(X-13,Y);x.lineTo(X-3,Y);x.fill();x.fillStyle='#fffaf0';x.beginPath();x.roundRect(X-17,Y+2,42,6,3);x.fill()}
 // pagar dan papan
 x.strokeStyle='#cfd3da';x.lineWidth=5;x.beginPath();x.moveTo(0,634);x.lineTo(390,634);x.moveTo(0,676);x.lineTo(390,676);x.stroke();x.lineWidth=4;for(let i=-1;i<7;i++){const X=i*70-d%70;x.beginPath();x.moveTo(X,632);x.lineTo(X,700);x.stroke()}
 x.fillStyle=langit([[0,[205,152,98]],[.55,[186,126,84]],[1,[104,78,84]]],p);x.fillRect(0,694,390,160);x.strokeStyle='#0002';x.lineWidth=2;for(let i=-2;i<12;i++){const X=i*46-d%46;x.beginPath();x.moveTo(X+18,694);x.lineTo(X-24,850);x.stroke()}
 for(const b of B){const X=PX+(b-d);if(X>-110&&X<500){const q=!ja&&dekat()==b||(b-d<150&&b-d>-62&&st=='main');if(q){x.fillStyle='#ffe08a';x.globalAlpha=.4+.2*Math.sin(w*6);x.beginPath();x.ellipse(X,LT-6,92,17,0,0,7);x.fill();x.globalAlpha=1}x.drawImage(G.im.bk,X-80,LT-96,160,92);
   if(ml<.97||1){x.strokeStyle='#3c3f4a';x.lineWidth=5;x.beginPath();x.moveTo(X+104,LT-8);x.lineTo(X+104,560);x.stroke();if(ml>.1){x.globalAlpha=ml*.35;x.fillStyle='#ffe08a';x.beginPath();x.arc(X+104,552,34,0,7);x.fill();x.globalAlpha=1}x.fillStyle=ml>.1?'#ffe9a8':'#f4f1ea';x.beginPath();x.arc(X+104,552,12,0,7);x.fill()}}}
 const f=st=='menang',l=f&&!G.tenang?Math.abs(Math.sin(w*7))*12:0,s=.92
 if(dd&&!ja&&!f&&st=='main'){const X=PX+(dd-d);G.spr('pad',X-36,LT+4,s,1,280);G.spr('pid',X+36,LT+4,s,1,280)}
 else{const j=ja&&cp<=0?1+(fz*7|0)%2:0,n=f?4:cp>0?3:j,i=f?4:cp>0?3:j?3-j:0;for(const q of[PX-44,PX+44]){x.fillStyle='#0003';x.beginPath();x.ellipse(q,LT+2,32,7,0,0,7);x.fill()}const r=cp>0?6:0;G.spr('pa'+n,PX-44,LT-l+r,s);G.spr('pi'+i,PX+44,LT-l+r,s)}
 if(st=='main'){const X=24,Y=790,W=212;x.fillStyle='#14151a';x.beginPath();x.roundRect(X-5,Y-17,W+10,34,17);x.fill();x.strokeStyle='#fff6';x.lineWidth=2;x.stroke();x.fillStyle=e>.5?'#ffd36b':e>.22?'#f0974a':'#e2503f';x.beginPath();x.roundRect(X,Y-12,Math.max(24,W*e),24,12);x.fill();x.fillStyle=e>.4?'#2a2433':'#fff';x.font='600 14px Poppins,system-ui,sans-serif';x.textAlign='left';x.fillText('Tenaga',X+(e>.4?14:Math.max(32,W*e+10)),Y+5)}},
cek:()=>({n:angka(),d,e,mis,ja,cp,dekat:dekat()||0,B})})}
