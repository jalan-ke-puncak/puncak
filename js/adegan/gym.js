// GYM: tekan Angkat saat penanda ada di zona emas. h = tinggi barbel 0..1.
{let n,mis,wk,m,h,naik,goy,ke;const FY=664,SK=1.08,lebar=()=>mis>=3||wk>38?.3:.19-n*.006,TY=l=>FY+(l-115)*SK
const cek=()=>Math.abs(pos()-.5)<lebar()/2,pos=()=>.5-.5*Math.cos(m)
G.tambah({id:'gym',nama:'Tempat gym',pendek:'gym',judul:'Angkat bareng!',cara:'Barbelnya berat kalau sendirian. Tekan Angkat saat penanda putih ada di kotak emas.',beres:'Kuat berdua!',pesan:'Yang berat jadi lebih ringan, kalau diangkat berdua.',atap:'#2a2b31',balon:404,foto:'fgym',aksi:'Angkat',img:['gb','ga0','ga1','ga2','gi0','gi1','gi2'],
siap(){n=mis=wk=0;m=0;h=0;naik=0;goy=0;ke=[];G.hitung('Angkatan: 0 dari 8')},
mulai(){G.kata('Barengan ya. Satu, dua…')},
gerak(t){wk+=t;goy-=t;if(naik>0){naik-=t}else m+=t*(2.1+n*.13)},
tekan(){if(naik>0||goy>0)return;if(cek()){n++;naik=.95;m=0;G.getar(30);G.hitung(`Angkatan: ${n} dari 8`);for(let i=0;i<8;i++)ke.push({x:195+(Math.random()-.5)*230,y:TY(-60),a:Math.random()*6.3,t:1})
  if(n>=8)G.menang('Kita kuat banget!');else G.kata(['Naik!','Kompak!','Terus, terus!','Setengah jalan!','Jangan nyerah!','Sedikit lagi!','Satu lagi!'][n-1],1.2)}
 else{mis++;goy=.55;G.kata(mis==3?'Aku bantu lebih kuat, ya!':'Belum kompak, ulang!',1.6)}},
gambar(x,w,t,st){x.drawImage(G.im.gb,0,0,390,844);const f=st=='menang',tj=f||naik>.18?1:0;h+=(tj-h)*(1-Math.exp(-t*13))
 const g=goy>0&&!G.tenang?Math.sin(w*42)*5*goy:0,k=h>.72?2:h>.25?1:0,b=TY(k==2?-84:k==1?-24:42)+(k==0?-h*20:0)
 x.fillStyle='#0005';for(const p of[128,262]){x.beginPath();x.ellipse(p,FY,38,8,0,0,7);x.fill()}
 G.spr('ga'+k,128+g*.4,FY,SK);G.spr('gi'+k,262+g*.4,FY,SK)
 x.save();x.translate(195,b);x.rotate(g*.012);x.lineCap='round';x.strokeStyle='#0005';x.lineWidth=9;x.beginPath();x.moveTo(-180,4);x.lineTo(180,4);x.stroke();x.strokeStyle='#d3d7e0';x.lineWidth=8;x.beginPath();x.moveTo(-182,0);x.lineTo(182,0);x.stroke()
 for(const s of[-1,1])for(const[a,r,c]of[[143,46,'#e8652c'],[158,38,'#3b6fc0'],[171,28,'#f4f1ea']]){x.fillStyle='#0005';x.beginPath();x.roundRect(s*a-7,-r+4,14,r*2,6);x.fill();x.fillStyle=c;x.beginPath();x.roundRect(s*a-7,-r,14,r*2,6);x.fill();x.strokeStyle='#fff5';x.lineWidth=1.2;x.stroke()}
 for(const[p,c]of[[-67,'#bd8058'],[67,'#ecc3a2']])for(const s of[-1,1]){const d=(k==2?49:k==1?52:39)*SK;x.fillStyle=c;x.beginPath();x.roundRect(p+s*d-7,-8,14,16,7);x.fill();x.strokeStyle='#0003';x.lineWidth=1;x.stroke()}
 x.restore();ke=ke.filter(s=>{s.t-=t*1.6;if(s.t<=0)return 0;x.globalAlpha=s.t;x.strokeStyle='#ffd36b';x.lineWidth=4;x.beginPath();const r=(1-s.t)*50;x.moveTo(s.x+Math.cos(s.a)*r,s.y+Math.sin(s.a)*r);x.lineTo(s.x+Math.cos(s.a)*(r+12),s.y+Math.sin(s.a)*(r+12));x.stroke();x.globalAlpha=1;return 1})
 if(st=='main'){const X=24,Y=773,W=218,L=lebar()*W,p=X+pos()*W;x.fillStyle='#14151a';x.beginPath();x.roundRect(X-6,Y-24,W+12,48,24);x.fill();x.strokeStyle='#fff6';x.lineWidth=2;x.stroke();x.fillStyle=cek()?'#ffe89a':'#d9a53e';x.beginPath();x.roundRect(X+W/2-L/2,Y-18,L,36,8);x.fill();x.fillStyle='#fff';x.beginPath();x.roundRect(p-5,Y-28,10,56,5);x.fill();x.strokeStyle='#14151a';x.stroke()}},
cek:()=>({n,mis,naik,goy,pas:cek()})})}
