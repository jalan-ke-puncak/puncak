// BUS: usir 7 kecoak pakai sandal. P = pemain, K = kecoak hidup, ks = bekas penyet.
{const R=Math.random;let P,K,n,mis,wk,ks,iw
const kec=(a,b)=>({x:a,y:b,a:R()*6.3,t:R(),m:0}),hit=()=>G.hitung(`Kecoak: ${n} dari 7`),bantu=()=>mis>=4||wk>32
// sandal mendarat di titik (78,-8) dari kaki; pukulan mengunci satu kecoak lalu tokoh maju pas ke arahnya
const SX=78,SY=-8
function tepuk(){if(P.s>0)return;const q=bantu()?1.5:1;let b=1;P.s=.44;P.k=0;P.tg=null
 for(const k of K){const e=((k.x-P.x-P.d*SX)/(44*q))**2+((k.y-P.y-SY)/(30*q))**2;if(e<b){b=e;P.tg=k}}}
function pukul(){const k=P.tg,kena=!!k;if(k){K=K.filter(o=>o!=k);ks.push({x:k.x,y:k.y,t:1});n++;P.tg=null}
 if(kena){mis=0;G.getar(35);hit()
  while(K.length<Math.min(n<2?2:3,7-n))K.push(kec(P.x>195?30:360,608+R()*70))
  if(n>=7){iw='i2';G.menang('Yeay! Hebat banget kamu!')}
  else G.kata(['Kena!','Mantap!','Itu masih ada, di bawah kursi!','Terus, terus!','Ih, yang itu terbang nggak?','Satu lagi!'][n-1]||'Kena!')}
 else if(++mis==4)G.kata('Pelan-pelan, aku bantu hadang!',2.6)}
G.tambah({id:'bus',nama:'Bus ke Malang',pendek:'bus Malang',judul:'Ada kecoak di bus!',cara:'Usir tujuh kecoak pakai sandal. Geser bulatan kiri untuk jalan, tekan Tepuk untuk memukul.',beres:'Bus aman!',pesan:'Naik bus bareng kecoak pun jadi cerita, asal bareng kamu.',atap:'#3d4562',foto:'fbus',joy:1,aksi:'Tepuk',img:['bg','a0','a1','a2','as','ah','i0','i2','r','rx'],
siap(){P={x:110,y:660,d:1,l:0,s:0,k:0};K=[kec(240,625),kec(330,670)];n=mis=wk=0;ks=[];iw='i0';hit()},
mulai(){G.kata('Aaa! Ada kecoak!')},tekan:tepuk,
gerak(t){wk+=t
 let a=G.J.x+(G.key.ArrowRight?1:0)-(G.key.ArrowLeft?1:0),b=G.J.y+(G.key.ArrowDown?1:0)-(G.key.ArrowUp?1:0),m=Math.hypot(a,b);if(m>1){a/=m;b/=m}
 if(P.s>0){a=b=0;P.s-=t;if(P.tg){const r=1-Math.exp(-t*26);P.x+=(P.tg.x-P.d*SX-P.x)*r;P.y+=(P.tg.y-SY-P.y)*r}if(P.s<.2&&!P.k){if(P.tg){P.x=P.tg.x-P.d*SX;P.y=P.tg.y-SY}P.k=1;pukul()}}
 if(!(P.s>0)){P.x=G.cl(P.x+a*175*t,34,356);P.y=G.cl(P.y+b*130*t,612,704)};if(Math.abs(a)>.15)P.d=a>0?1:-1;P.l=m>.12?P.l+t:0
 const v=bantu()?30:92+n*7
 for(const k of K){if(k==P.tg)continue;k.t-=t;if(k.t<0){k.a=R()*6.3;k.t=.5+R()*.9}
  const dx=k.x-P.x,dy=k.y-P.y,lari=!bantu()&&Math.hypot(dx,dy*1.4)<96;if(lari&&k.t<.55){k.a=Math.atan2(dy,dx)+(R()-.5);k.t=.75}
  k.x+=Math.cos(k.a)*v*(lari?1.75:1)*t;k.y+=Math.sin(k.a)*v*.6*t;k.m+=t
  if(k.x<26||k.x>364){k.x=G.cl(k.x,26,364);k.a=Math.PI-k.a}if(k.y<604||k.y>692){k.y=G.cl(k.y,604,692);k.a=-k.a}}
},
gambar(x,w,t,st){ks=ks.filter(k=>(k.t-=t)>0)
 x.drawImage(G.im.bg,-4,-4,398,852)
 const g=st=='main'&&!G.tenang?Math.sin(w*9)*1.6:0;G.spr(iw,306,533+g,.98,1,280)
 for(const k of ks){x.globalAlpha=G.cl(k.t*2,0,1);x.drawImage(G.im.rx,k.x-34,k.y-22,68,44);x.globalAlpha=1}
 const L=(K||[]).map(k=>[k.y,()=>{x.save();x.translate(k.x,k.y);x.rotate(k.a+Math.sin(k.m*26)*.12);x.drawImage(G.im.r,-35*.95,-25*.95,76,47.5);x.restore()}])
 const p=P||{x:110,y:640,d:1,l:0,s:0};L.push([p.y,()=>{const f=st=='menang'?'ah':p.s>0&&p.s<.27?'as':p.l?'a'+(1+(p.l*8|0)%2):'a0';x.fillStyle='#0003';x.beginPath();x.ellipse(p.x,p.y,34,7,0,0,7);x.fill();G.spr(f,p.x,p.y-(st=='menang'&&!G.tenang?Math.abs(Math.sin(w*7))*14:0),1.06,p.d)}])
 L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]())},
cek:()=>({n,P,K})})}
