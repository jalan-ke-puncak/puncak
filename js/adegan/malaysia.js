// MALAYSIA: arahkan koin ke kiri atau kanan supaya jembatan tetap seimbang. ki/ka = isi tiap sisi.
{const PY=470,W=88,MAKS=9;let ki,ka,n,mis,wk,kn,sd,vs,jd,tk,ht,tg,kg=0
const beda=()=>ka-ki,bantu=()=>mis>=2||wk>45,hud=()=>G.hitung(`Kiri ${ki} · Kanan ${ka}`),titik=(u,v)=>({x:195+Math.cos(sd)*u-Math.sin(sd)*v,y:PY+Math.sin(sd)*u+Math.cos(sd)*v})
const baru=()=>{const d=Math.abs(beda());let v=[1,2,2,3,5][Math.random()*5|0];if(n>=9&&d)v=d;else if(d+v>MAKS+3)v=2;kn={v,x:195,y:186,p:0,s:0,t:0}}
const pilih=s=>{if(kn&&!kn.p&&kn.y<PY-46){kn.p=s;kn.s=kn.y;tk=.18;ht=s}}
const masuk=()=>{const s=kn.p,q=titik(s*46,0);kn.p<0?ki+=kn.v:ka+=kn.v;n++;for(let i=0;i<7;i++)tg.push({x:q.x,y:q.y-10,a:-Math.random()*3.14,t:1});vs+=s*.25;kn=null;jd=.35;G.getar(15);hud()
 const d=beda();if(n>=10&&!d){kn=null;G.menang('Pas, sama rata!');return}
 if(Math.abs(d)>MAKS){mis++;kg=1.5;const m=Math.min(ki,ka);jd=1.6;G.kata(mis==2?'Aku kasih tanda, ya!':'Aduh, miring! Ratakan lagi.');for(let i=0;i<9;i++)tg.push({x:titik(Math.sign(d)*W,0).x,y:PY,a:Math.random()*3,t:1.4,k:1});ki=ka=m;hud();return}
 if(!d)G.kata(['Seimbang!','Rata, mantap!','Pas banget!'][n%3],1.5);else if(Math.abs(d)>5)G.kata(d>0?'Kebanyakan di aku!':'Kebanyakan di kamu!',1.6);else if(n==9)G.kata('Dikit lagi, ratakan ya!')}
G.tambah({id:'my',nama:'Malaysia',pendek:'Malaysia',judul:'Bagi rata, ya!',cara:'Ketuk Kiri atau Kanan untuk mengarahkan koin. Jaga jembatannya jangan sampai miring.',beres:'Seimbang!',pesan:'Sedikit atau banyak, kalau dibagi berdua, jalannya tetap seimbang.',atap:'#4f93cf',balon:338,foto:'fmy',img:['mb','mj','ma0','ma1','ma2','mi0','mi1','mi2','kn'],
siap(){ki=ka=n=mis=wk=0;kn=null;sd=vs=0;jd=.5;tk=kg=0;ht=0;tg=[];hud()},
mulai(){G.kata('Bagi dua, yang adil ya.')},
ketuk(x,y){if(y>PY-250)pilih(x<195?-1:1)},
gerak(t){wk+=t;kg-=t;if(G.key.ArrowLeft)pilih(-1);if(G.key.ArrowRight)pilih(1);if(!kn&&(jd-=t)<0)baru()
 if(kn){if(!kn.p){kn.y+=(bantu()?92:118+n*4)*t;if(kn.y>=PY-46){const s=Math.sign(beda())||(Math.random()<.5?-1:1);kn.p=s;kn.s=kn.y}}
  else{kn.t+=t*2.5;const r=Math.min(1,kn.t),q=titik(kn.p*46,-10);kn.x=195+(q.x-195)*r;kn.y=kn.s+(q.y-kn.s)*r*r-Math.sin(r*3.14)*26;if(r>=1)masuk()}}},
gambar(x,w,t,st){x.drawImage(G.im.mb,0,0,390,844);const f=st=='menang';if(st!='awal'){const T=f?0:G.cl(beda()*.034,-.36,.36);vs+=((T-sd)*46-vs*6.5)*t;sd+=vs*t}
 // penyangga V seperti jembatan aslinya
 x.lineCap='round';for(const s of[-1,1]){x.strokeStyle='#6d878c';x.lineWidth=9;x.beginPath();x.moveTo(195,PY+26);x.lineTo(195+s*76,PY+142);x.stroke();x.strokeStyle='#dbe7e9';x.lineWidth=4;x.stroke()}x.fillStyle='#f0b93f';x.beginPath();x.arc(195,PY+24,13,0,7);x.fill();x.strokeStyle='#fffaf0';x.lineWidth=3;x.stroke()
 x.save();x.translate(195,PY);x.rotate(sd);x.drawImage(G.im.mj,-145,-26,290,60);const m=(kg>0||Math.abs(sd)>.17)&&!f?1:f?2:0,l=f&&!G.tenang?Math.abs(Math.sin(w*7))*9:0;x.save();x.beginPath();x.rect(-300,-400,600,403);x.clip();G.spr('ma'+m,-W-8,2-l,.72);G.spr('mi'+m,W+8,2-l,.72);x.restore()
 for(const[s,v]of[[-1,ki],[1,ka]]){const c=Math.min(18,Math.ceil(v/1.6));for(let i=0;i<c;i++)x.drawImage(G.im.kn,s*46-12+(i%2?6:-6)-1,-24-(i>>1)*7,24,26)}x.restore()
 if(kn){x.drawImage(G.im.kn,kn.x-24,kn.y-24,48,52);x.fillStyle='#6b4310';x.font='700 21px Poppins,system-ui,sans-serif';x.textAlign='center';x.fillText(kn.v,kn.x,kn.y+8);if(bantu()&&!kn.p&&beda()){const s=-Math.sign(beda()),X=kn.x+s*(44+Math.sin(w*8)*5);x.fillStyle='#ffd36b';x.strokeStyle='#fffaf0';x.lineWidth=3;x.beginPath();x.moveTo(X+s*18,kn.y);x.lineTo(X-s*6,kn.y-16);x.lineTo(X-s*6,kn.y+16);x.closePath();x.fill();x.stroke()}}
 tg=tg.filter(s=>{s.t-=t*1.9;if(s.t<=0)return 0;const r=(1-Math.min(1,s.t))*46;x.globalAlpha=Math.min(1,s.t);if(s.k)x.drawImage(G.im.kn,s.x+Math.cos(s.a)*r-10,s.y+(1.4-s.t)*190-10,22,24);else{x.fillStyle='#ffe08a';x.beginPath();x.arc(s.x+Math.cos(s.a)*r,s.y+Math.sin(s.a)*r,3.5,0,7);x.fill()}x.globalAlpha=1;return 1})
 if(st=='main'){tk-=t;for(const s of[-1,1]){const X=195+s*92,Y=764+(tk>0&&ht==s?5:0);x.fillStyle='#c9973a';x.beginPath();x.roundRect(X-80,730+6,160,74,37);x.fill();x.fillStyle='#ffd36b';x.beginPath();x.roundRect(X-80,Y-37,160,74,37);x.fill();x.fillStyle='#2a2433';x.font='600 19px Poppins,system-ui,sans-serif';x.textAlign='center';x.fillText(s<0?'Kiri':'Kanan',X-s*9,Y+7);const A=X+s*42;x.beginPath();x.moveTo(A+s*9,Y);x.lineTo(A-s*6,Y-9);x.lineTo(A-s*6,Y+9);x.fill()}}},
cek:()=>({n,ki,ka,mis,kn,ringan:beda()>0?-1:1})})}
