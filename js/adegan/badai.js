// BADAI: babak 1 Tokoh 1 sendirian (ketuk Maju, angin mendorong balik), babak 2 dijemput dan bergandengan (tahan).
{const PJ=2150,FY=628,XA=118,S=.95,GD=96*S,B1=620;let d,v,wk,bb,tj,an,at,fz,hl,kt,kj,mn,kn,rn,lt,kf,kl2
const LN=[[.02,'Aku di sini. Pegang tanganku.'],[.24,'Enam tahun ini kayak badai, ya.'],[.46,'Tapi kita tetap jalan.'],[.68,'Lihat, sudah mulai terang.'],[.86,'Sedikit lagi, bareng-bareng.']]
const r2=()=>bb<2?0:G.cl((d-kj)/(PJ-kj),0,1),mix=(a,b,r)=>`rgb(${a.map((q,i)=>q+(b[i]-q)*r|0)})`
G.tambah({id:'badai',nama:'Badai terakhir',pendek:'badai terakhir',judul:'Badai terakhir',cara:'Puncaknya sudah kelihatan. Ketuk Maju terus untuk melawan angin.',beres:'',pesan:'',atap:'#2b3550',balon:470,foto:'pk',aksi:'Maju',tamat:1,jeda:3000,img:['tg','pk','ca0','ca1','ca2','cao','cah','cg0','cg1','cg2','cgh'],
siap(){d=0;v=0;wk=fz=0;bb=1;tj=0;an=.4;at=2.4;hl=0;kt=0;kj=0;mn=0;kn=0;lt=2;kf=[];kl2=0;rn=Array.from({length:120},()=>({x:Math.random()*560,y:Math.random()*980-130,v:620+Math.random()*420}));G.hitung('Menuju puncak');G.label('Maju')},
mulai(){},
tekan(){if(bb==1){v=Math.min(185,v+88);fz+=.24}else hl=1},lepas(){hl=0},
gerak(t){wk+=t;at-=t;if(at<0){an=an>.6?.3:1;at=an>.6?1.1:1.9}
 if(bb==1){const db=26+an*60+d*.05;v+=(-db-v)*Math.min(1,t*3.4);d=G.cl(d+v*t,0,B1+30);if(kn==0&&wk>4){kn=1;G.kataA('Anginnya kencang sekali…')}
  if(d>=B1||wk>18){bb=1.5;tj=0;v=0;G.label('…');G.kata('Tunggu! Aku turun ke sana!',2)}}
 else if(bb==1.5){tj+=t;if(tj>1.9){bb=2;kj=d;hl=0;G.label('Tahan')}}
 else{const p=r2();v+=((hl?132:0)-v)*Math.min(1,t*5);d+=v*t;if(v>8)fz+=t*3.1;while(kt<LN.length&&p>=LN[kt][0]){G.kata(LN[kt][1],2.6);kt++}
  G.hitung(p>.6?'Hampir sampai':p<.05?'Tahan untuk jalan bareng':'Bareng-bareng');if(d>=PJ){d=PJ;hl=0;mn=0;G.menang('Kita sampai.')}}},
gambar(x,w,t,st){const f=st=='menang',p=f?1:r2(),k=1-p,W=G.tenang?0:w;if(f)mn+=t
 const g=x.createLinearGradient(0,-80,0,640);g.addColorStop(0,mix([34,42,68],[236,128,88],p));g.addColorStop(.6,mix([88,102,130],[251,186,112],p));g.addColorStop(1,mix([126,140,164],[255,230,176],p));x.fillStyle=g;x.fillRect(0,-260,390,1130)
 // matahari terbit makin tinggi begitu berdua
 {const Y=560-p*250;x.globalAlpha=.25+p*.6;const q=x.createRadialGradient(300,Y,10,300,Y,190);q.addColorStop(0,'#fff6cf');q.addColorStop(1,'#ffe08a00');x.fillStyle=q;x.fillRect(100,Y-200,400,400);x.globalAlpha=G.cl(p*1.8,0,1);x.fillStyle='#fffbe2';x.beginPath();x.arc(300,Y,46,0,7);x.fill();x.globalAlpha=1}
 // awan
 for(let i=0;i<6;i++){const X=((i*137-d*.12-W*(14*k+3))%560+560)%560-90,Y=[92,150,214,120,262,60][i];x.fillStyle=mix([58,70,98],[255,232,206],p);x.globalAlpha=.92-p*.25;x.beginPath();x.ellipse(X,Y,72,22,0,0,7);x.ellipse(X-26,Y-15,30,24,0,0,7);x.ellipse(X+20,Y-20,36,30,0,0,7);x.fill()}x.globalAlpha=1
 {const q=-(d*.3%780);for(const o of[0,780])x.drawImage(G.im.tg,q+o,FY-240,780.6,430);x.fillStyle=mix([40,50,78],[255,190,120],p);x.globalAlpha=.5-p*.32;x.fillRect(0,FY-250,390,500);x.globalAlpha=1}
 const ka=x.createLinearGradient(0,FY+40,0,860);ka.addColorStop(0,mix([96,110,136],[255,226,180],p).replace(')',',0)').replace('rgb','rgba'));ka.addColorStop(1,mix([58,70,98],[250,190,130],p));x.fillStyle=ka;x.fillRect(0,FY+40,390,240)
 // jembatan kaca
 const gy=st=='main'&&!G.tenang?Math.sin(w*2.1)*3*k*(.5+an):0,D=FY+gy,off=d%130;x.strokeStyle='#e8eef2';x.lineWidth=2;x.globalAlpha=.85;for(let i=-1;i<5;i++){const X=i*130-off;for(const s of[-1,1]){x.beginPath();x.moveTo(X+65+s*0,D-330);x.lineTo(X+65+s*60,D-6);x.moveTo(X+65,D-330);x.lineTo(X+65+s*30,D-6);x.stroke()}}x.lineWidth=5;x.beginPath();x.moveTo(-5,D-330);x.lineTo(395,D-330);x.stroke();x.globalAlpha=1
 x.fillStyle=mix([120,176,186],[200,240,234],p);x.beginPath();x.moveTo(-5,D-8);x.lineTo(395,D-8);x.lineTo(395,D+24);x.lineTo(-5,D+24);x.fill();x.strokeStyle='#ffffffb0';x.lineWidth=2.5;for(let i=-1;i<9;i++){const X=i*52-d%52;x.beginPath();x.moveTo(X+14,D-8);x.lineTo(X,D+24);x.stroke()}x.fillStyle='#e9f1f3';x.fillRect(-5,D+22,400,9);x.fillStyle='#7ff0a0';x.fillRect(-5,D-11,400,4)
 // papan di ujung
 {const X=XA+110+(PJ-d);if(X<460&&!f){x.fillStyle='#8a4b34';x.fillRect(X-3,D-92,7,86);x.fillStyle='#3b6fc0';x.strokeStyle='#fffaf0';x.lineWidth=2;x.beginPath();x.roundRect(X-44,D-128,88,38,6);x.fill();x.stroke();x.fillStyle='#fff';x.font='600 17px Poppins,system-ui,sans-serif';x.textAlign='center';x.fillText("I'll wait",X,D-103)}}
 // tokoh
 {const jl=bb==1?v>25:v>8,q=jl?1+(fz*2|0)%2:0,gs=bb==1&&an>.6&&!G.tenang?Math.sin(w*34)*1.6:0,mr=bb==1?-.05-.07*an:0;x.fillStyle='#1b203430';x.beginPath();x.ellipse(XA,D,34,6,0,0,7);x.fill();x.save();x.translate(XA+gs,D+1);x.rotate(-mr);G.spr(bb==1&&an>.6&&v<0?'cao':p>.62?'cah':'ca'+q,0,0,S);x.restore()
  if(bb>1&&!f){const u=bb==1.5?G.cl((tj-.35)/1.35,0,1):1,e=1-(1-u)**2,X=XA+GD+(1-e)*270,z=bb==1.5&&u<1?1+(w*7|0)%2:q;x.fillStyle='#1b203430';x.beginPath();x.ellipse(X,D,34,6,0,0,7);x.fill();G.spr(p>.62?'cgh':'cg'+(z?3-z:0),X,D+1,S);if(bb==2){x.fillStyle='#ecc3a2';x.strokeStyle='#0002';x.beginPath();x.arc(XA+GD/2,D+1-67*S,8,0,7);x.fill();x.stroke()}G.arah(X)}}
 // hujan, angin, kilat memudar
 if(k>.02&&!f){x.strokeStyle='#dce6f5';x.lineCap='round';x.lineWidth=1.7;rn.forEach((h,i)=>{if(i>rn.length*k)return;if(!G.tenang){h.y+=h.v*t;h.x-=h.v*t*(.5+an*.5);if(h.y>860||h.x<-30){h.y=-140-Math.random()*500*(Math.random()<.5);h.x=Math.random()*760}}x.globalAlpha=.28+.3*k;x.beginPath();x.moveTo(h.x,h.y);x.lineTo(h.x-12*(.5+an*.5),h.y+20);x.stroke()})
  x.lineWidth=2.6;x.globalAlpha=an*k*.55;for(let i=0;i<7;i++){const X=((i*91-W*520)%560+560)%560-80,Y=330+(i*67)%260;x.beginPath();x.moveTo(X+70,Y);x.quadraticCurveTo(X+30,Y-9,X,Y);x.stroke()}x.globalAlpha=1

  if(kl2>0){kl2-=t;x.fillStyle=`rgba(220,230,255,${Math.max(0,kl2)*.5*k})`;x.fillRect(0,-200,390,1100)}else if(!G.tenang&&k>.3&&Math.random()<t*.22)kl2=.5}
 if(f){const a=G.cl((mn-.9)/1.3,0,1);x.globalAlpha=a;x.drawImage(G.im.pk,0,0,390,844);if(a>.3&&!G.tenang){while(kf.length<46)kf.push({x:Math.random()*390,y:-120-Math.random()*500,v:46+Math.random()*50,r:Math.random()*6,c:['#ffd36b','#fff','#e8604c','#4467d2'][Math.random()*4|0]});for(const q of kf){q.y+=q.v*t;q.r+=t*2;if(q.y>560){q.y=-120;q.x=Math.random()*390}x.save();x.translate(q.x+Math.sin(q.r)*10,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-3,-5,6,10);x.restore()}}x.globalAlpha=1}},
cek:()=>({n:Math.round(d),d,bb,hl,v})})}
