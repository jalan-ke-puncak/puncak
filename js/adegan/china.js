// CHINA: lari ke gerbang. Koper dilompati, rombongan tur dimintai jalan. d = jarak lari.
{const PJ=4600,FY=716,XA=84,XI=150,XT=150,JA=66,GV=1700,V0=495;let xiB,d,v,h,O,wk,fz,pt,sp,rb,kena,gg=0
const depan=()=>O.find(o=>!o.ok&&!o.lw&&o.d-d>-10&&o.d-d<250),bantu=()=>gg>=3
G.tambah({id:'cn',nama:'China',pendek:'China',judul:'Kejar pesawat!',cara:'Tekan Lompat untuk melewati koper. Tekan Permisi saat ada rombongan tur. Kalau nabrak, ulang dari awal.',beres:'Ketinggalan pesawat!',pesan:'Ketinggalan pesawat pun nggak apa-apa, asal ketinggalannya sama kamu.',atap:'#cfd9e0',balon:576,foto:'fcn',aksi:'Lompat',jeda:3600,img:['bd','cj','pl','kp0','kp1','kp2','rt','ca0','ca1','ca2','cao','cah','ci0','ci1','ci2','cio','cgh'],
siap(){d=0;v=0;h=[{h:0,v:0,t:0},{h:0,v:0,t:0}];O=[];wk=fz=pt=sp=rb=0;kena=null;let p=560,i=0;while(p<PJ-330){O.push({d:p,g:i%3==2,k:i%4%3});p+=(i<3?390:330)+Math.random()*90;i++}G.hitung(`Gerbang: ${PJ/10} m`);G.label('Lompat')},
mulai(){G.kata(gg>2?'Kali ini larinya pelan sedikit, ya.':'Ayo lari, pesawatnya mau berangkat!')},
tekan(){const o=depan();if(o&&o.g){if(o.d-d<235){o.ok=1;o.t=0;G.kata(['Permisi, permisi!','Maaf, numpang lewat!','Misi, buru-buru!'][Math.random()*3|0],1.3)}return}sp=.13},
gerak(t){wk+=t;v+=((bantu()?172:200+d*.008)-v)*Math.min(1,t*5);d+=v*t;fz+=t*v/190;sp-=t
 // Tokoh 2 melompat dulu, Tokoh 1 menyusul tepat saat koper sampai di kakinya
 if(sp>0&&!h[0].h&&!h[1].h&&!h[1].t){sp=0;h[0].v=V0;h[0].h=.1;h[1].t=JA/v}
 if(h[1].t>0&&(h[1].t-=t)<=0){h[1].t=0;h[1].v=V0;h[1].h=.1}
 for(const q of h)if(q.h>0){q.h+=q.v*t;q.v-=GV*t;if(q.h<=0)q.h=q.v=0}
 const o=depan();G.label(o&&o.g&&o.d-d<250?'Permisi':'Lompat')
 for(const o of O){if(o.ok){o.t=Math.min(1,(o.t||0)+t*4.5);continue}if(o.lw)continue;const s=o.d-d
  if(o.g?s<84:Math.abs(s)<24&&h[0].h<(bantu()?22:32)){kena=o;gg++;h[1].t=0;G.kata(o.g?'Aduh, nabrak orang!':'Aduh, kesandung koper!',1.4);G.gagal(o.g?'Nabrak rombongan!':'Kesandung koper!',o.g?'Tekan Permisi sebelum sampai ke rombongannya.':'Lompat saat kopernya sudah dekat kaki.');return}
  if(s<-30)o.lw=2}
 G.hitung(`Gerbang: ${Math.max(0,Math.ceil((PJ-d)/100)*10)} m`)
 if(d>=PJ){d=PJ;gg=0;for(const q of h)q.h=q.v=q.t=0;G.label('Lompat');G.menang('Yah… pesawatnya terbang duluan.')}},
gambar(x,w,t,st){const f=st=='menang',z=st=='gagal';if(f)pt+=t;if(z&&(rb+=t)){for(const q of h)if(q.h>0){q.h+=q.v*t;q.v-=GV*t;if(q.h<0)q.h=0}}x.fillStyle='#cfd9e0';x.fillRect(0,-200,390,300);x.drawImage(G.im.cj,-6,262,402,340)
 // pesawat di luar jendela: pelan-pelan maju, lalu lepas landas
 {const p=d/PJ,u=f?Math.max(0,pt-.2):0,X=30+p*110+u*u*46,Y=480-Math.max(0,u-.7)**2*62,r=-Math.min(.3,Math.max(0,u-.6)*.3);x.save();x.translate(X+90,Y+40);x.rotate(r);x.drawImage(G.im.pl,-90,-40,180,81);x.restore()}
 const k=-(d*.62%780);for(const o of[0,780])x.drawImage(G.im.bd,k+o,80,780.6,640)
 x.fillStyle='#d5dee4';x.fillRect(0,702,390,170);x.fillStyle='#c4d0d8';for(let i=-1;i<6;i++){const X=i*110-d%110;x.beginPath();x.moveTo(X+40,702);x.lineTo(X+90,702);x.lineTo(X+40,860);x.lineTo(X-24,860);x.fill()}x.fillStyle='#ffffff66';x.fillRect(0,702,390,4)
 const X=o=>o.d-d+XT,sh=(q,l)=>{x.fillStyle='#2a243333';x.beginPath();x.ellipse(q,FY+2,l,7,0,0,7);x.fill()}
 for(const o of O)if(o.g&&X(o)>-130&&X(o)<520){const r=o.ok?o.t:0,s=.86-.1*r,b=FY-r*74;x.globalAlpha=1;sh(X(o),r?0:70);x.drawImage(G.im.rt,X(o)-95*s,b-168*s+(r?0:Math.sin(w*7+o.d)*1.5),190*s,180*s)}
 const l=f&&!G.tenang&&pt>2?Math.abs(Math.sin(w*6))*9:0,hi=h[0].h,ha=h[1].h,a=f?(pt>2?'cah':'cao'):z?'cao':ha>0?'ca1':'ca'+(1+(fz*4|0)%2),i=f?(pt>2?'cgh':'cio'):z?'cio':hi>0?'ci2':'ci'+(2-(fz*4|0)%2)
 // tersandung: badan condong ke depan lalu tegak lagi
 const xi=XI+(f?14:0),mr=z?Math.sin(Math.min(1,rb*1.7)*3.14)*.42:0,tok=(k,X,hh,m)=>{sh(X,31-hh*.14);x.save();x.translate(X,FY-hh-l);x.rotate(m);G.spr(k,0,0,.84);x.restore()};G.arah(xi)
 tok(i,xi,hi,mr);tok(a,XA,ha,mr*.35)
 for(const o of O)if(!o.g&&X(o)>-60&&X(o)<460){const q=z&&o==kena?rb:0,e=Math.min(1,q*1.5);sh(X(o)+e*62,20);x.save();x.translate(X(o)+e*62,FY-25+e*6-Math.sin(e*3.14)*22);x.rotate(e*1.57);x.drawImage(G.im['kp'+o.k],-22,-31,44,57);x.restore()}
 if(st=='main'){const Y=778,W=212,X0=26,p=d/PJ;x.fillStyle='#23457e';x.beginPath();x.roundRect(X0-8,Y-17,W+16,34,17);x.fill();x.fillStyle='#ffffff40';x.fillRect(X0+6,Y-2,W-14,4);x.fillStyle='#ffd36b';x.fillRect(X0+6,Y-2,(W-14)*p,4);x.beginPath();x.arc(X0+6+(W-14)*p,Y,8,0,7);x.fill();x.drawImage(G.im.pl,X0+W-40,Y-13,50,22)}},
cek:()=>({n:Math.round(d),h:h[0].h+h[1].h+h[1].t,v,gg,d,o:(o=>o&&{g:o.g,s:o.d-d})(depan())})})}
