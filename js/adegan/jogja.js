// JOGJA: jatuhkan lapisan candi tepat di atas lapisan sebelumnya. geser = posisi tiap lapisan terhadap tengah.
{const L=[250,222,194,166,136,104,72],TG=29,DS=640;let n,mis,wk,m,geser,jt,rb,kl
const bantu=()=>mis>=3||wk>45,tol=()=>bantu()?44:27,tinggi=k=>DS-k*TG,GY=()=>Math.max(214,tinggi(n)-190),ayun=()=>Math.sin(m)*(n<2?96:118)
const batu=(x,k,cx,dy,r=0)=>{x.save();x.translate(cx,dy);x.rotate(r);if(k<6)x.drawImage(G.im['l'+k],-(L[k]+20)/2,-50,L[k]+20,60);else x.drawImage(G.im.l6,-46,-96,92,106);x.restore()}
G.tambah({id:'jogja',nama:'Jogja',pendek:'Jogja',judul:'Susun candinya!',cara:'Batunya berayun dari atas. Tekan Taruh saat posisinya pas di tengah susunan.',beres:'Candinya jadi!',pesan:'Candi disusun satu-satu, sabar, sampai berdiri kokoh. Kayak kita.',atap:'#5b6fa8',balon:708,samping:1,foto:'fjogja',aksi:'Taruh',img:['jb','ja0','ja1','ja2','ji0','ji1','ji2','l0','l1','l2','l3','l4','l5','l6'],
siap(){n=mis=wk=0;m=-1.2;geser=[];jt=rb=null;kl=[];G.hitung('Lapisan: 0 dari 7')},
mulai(){G.kata('Pelan-pelan aja nyusunnya.')},
gerak(t){wk+=t;if(jt){jt.v+=1500*t;jt.y+=jt.v*t;const D=tinggi(n);if(jt.y>=D){const b=n?geser[n-1]:0,d=jt.x-195-b;if(Math.abs(d)<=tol()){const pas=Math.abs(d)<8;geser.push(b*.6+(pas?0:d*.3));for(let i=0;i<(pas?16:9);i++)kl.push({x:195+geser[n]+(Math.random()-.5)*L[n],y:D,vx:(Math.random()-.5)*120,t:1,e:pas});n++;jt=null;m=Math.random()<.5?-1.4:1.7;G.getar(pas?40:22);G.hitung(`Lapisan: ${n} dari 7`)
    if(n>=7)G.menang('Wah, candinya jadi!');else G.kata(pas?['Pas banget di tengah!','Rapi banget!','Jago!'][n%3]:['Mantap, lagi!','Makin tinggi!','Sudah kelihatan candinya!','Dikit lagi sampai puncak!','Naik terus!','Tinggal stupanya!'][n-1])}
   else{mis++;rb={k:n,x:jt.x,y:jt.y,vx:d>0?130:-130,vy:-120,r:0,s:d>0?1:-1};jt=null;m=0;G.kata(mis==3?'Aku bantu tahan dari bawah, ya!':'Yah, meleset. Ulang lagi!')}}}
 else if(!rb)m+=t*(bantu()?1.35:1.75+n*.12);if(rb&&rb.y>930)rb=null},
tekan(){if(jt||rb)return;jt={x:195+ayun(),y:GY(),v:60}},
gambar(x,w,t,st){x.drawImage(G.im.jb,0,0,390,844);const f=st=='menang',l=f&&!G.tenang?Math.abs(Math.sin(w*7))*12:0
 x.fillStyle='#0004';x.beginPath();x.ellipse(195,DS+3,142,11,0,0,7);x.fill();x.fillStyle='#8a817a';x.beginPath();x.roundRect(60,DS-5,270,11,3);x.fill()
 geser.forEach((g,k)=>batu(x,k,195+g,tinggi(k)))
 if(st!='menang'&&n<7){if(!jt&&!rb){const a=195+(st=='main'?ayun():0),y=GY(),h=n<6?30:64;x.strokeStyle='#6b4a2f';x.lineWidth=3;x.beginPath();x.moveTo(195,-140);x.lineTo(a,y-h-26);const s=Math.min(L[n]*.36,70);x.moveTo(a,y-h-26);x.lineTo(a-s,y-h+6);x.moveTo(a,y-h-26);x.lineTo(a+s,y-h+6);x.stroke();x.fillStyle='#ffd36b';x.beginPath();x.arc(a,y-h-26,6,0,7);x.fill();batu(x,n,a,y)}else if(jt)batu(x,n,jt.x,jt.y)}
 if(rb){rb.vy+=900*t;rb.x+=rb.vx*t;rb.y+=rb.vy*t;rb.r+=rb.s*2.4*t;batu(x,rb.k,rb.x,rb.y,rb.r)}
 kl=kl.filter(s=>{s.t-=t*1.7;if(s.t<=0)return 0;s.x+=s.vx*t;x.globalAlpha=s.t*.8;x.fillStyle=s.e?'#ffe08a':'#e2d8cc';x.beginPath();x.arc(s.x,s.y-(1-s.t)*26,s.e?4:7,0,7);x.fill();x.globalAlpha=1;return 1})
 for(const p of[64,170]){x.fillStyle='#0003';x.beginPath();x.ellipse(p,812,34,7,0,0,7);x.fill()}
 G.spr(f?'ja1':rb?'ja2':'ja0',64,812-l,.98);G.spr(f?'ji1':rb?'ji2':'ji0',170,812-l,.98)},
cek:()=>({n,mis,pas:!jt&&!rb&&Math.abs(ayun()-(n?geser[n-1]:0))<tol()*.6})})}
