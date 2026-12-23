// THAILAND: geser kain untuk menangkap koin yang ditiup angin. cx = tengah kain.
// kain: setengah lebar LK, permukaannya melengkung; koin mendarat di permukaan itu, meluncur ke tengah, lalu menumpuk
{const FY=780,JML=15,LK=61,JR=98,S=.77,YT=FY-67*S,RK=17;let cx,tj,n,mis,wk,K,jd,an,at,jl,md,kp,gr
const lendut=()=>26+Math.sin(md/.26*3.14)*15,kain=d=>{const u=(d+LK)/(2*LK);return YT-5+2*u*(1-u)*(lendut()+5)}
const bantu=()=>mis>=5||wk>40,acak=()=>Math.random()
G.tambah({id:'th',nama:'Thailand',pendek:'Thailand',judul:'Awas, uangnya terbang!',cara:'Geser jari ke kiri atau kanan. Tangkap koinnya pakai kain yang kalian pegang berdua.',beres:'Terkumpul lagi!',pesan:'Uang bisa dicari lagi. Yang susah dicari itu kamu.',atap:'#2f9db0',balon:618,foto:'fth',img:['tb','ta0','ta1','ta2','ta4','ti0','ti1','ti2','ti4','kn','mg'],
siap(){cx=tj=195;n=mis=wk=0;K=[];jd=.2;an=30;at=2.5;jl=0;md=0;kp=[];gr=Array.from({length:9},()=>({x:acak()*390,y:170+acak()*430,l:30+acak()*50,v:.7+acak()*.7}));G.hitung(`Koin: 0 dari ${JML}`)},
mulai(){G.kata('Eh, uang kita terbang!')},
ketuk(x){tj=x},seret(x){tj=x},
gerak(t){wk+=t;if(G.key.ArrowLeft)tj=cx-60;if(G.key.ArrowRight)tj=cx+60;tj=G.cl(tj,132,258);const d=G.cl(tj-cx,-300*t,300*t);cx+=d;jl=Math.abs(d)>.4?jl+t:0
 if((at-=t)<0){an=(acak()<.5?-1:1)*(34+acak()*(bantu()?14:52));at=2.6+acak()*1.8}
 if((jd-=t)<0&&K.filter(k=>!k.c&&!k.j).length<5){jd=bantu()?1.15:.98-n*.012;const g=n>3&&acak()<.13;K.push({x:110+acak()*170,y:96,vx:0,vy:g?150:104+acak()*46+n*1.6,r:acak()*6,g})}
 md=Math.max(0,md-t);K=K.filter(k=>{
  if(k.c){k.c+=t;k.d*=Math.exp(-t*9);k.x=cx+k.d;k.y=kain(k.d)-RK+5;return k.c<1.42} // sudah di kain
  if(k.j){k.j-=t;return k.j>0} // jatuh di pasir
  k.vx+=(an*.85-k.vx)*t*1.4;if(k.x<150)k.vx+=(150-k.x)*t*5;if(k.x>240)k.vx-=(k.x-240)*t*5
  k.x=G.cl(k.x+(k.vx+Math.sin(wk*3+k.r)*16)*t,92,298);const y0=k.y;k.y+=k.vy*(bantu()?.8:1)*t;const d=k.x-cx,yk=kain(d)-RK+5
  if(Math.abs(d)<LK-6&&k.y>=yk&&y0<=yk+7){const v=k.g?3:1;k.c=1;k.d=d;k.y=yk;n=Math.min(JML,n+v);mis=0;md=.26;kp.push({x:k.x,y:yk-22,t:1,v});G.getar(k.g?35:14);G.hitung(`Koin: ${n} dari ${JML}`)
   if(n>=JML)G.menang('Yeay, lengkap lagi!');else if(k.g)G.kata('Mangga! Dapat bonus tiga.');else if([4,7,10,13].includes(n))G.kata({4:'Kompak banget kita!',7:'Setengah lagi!',10:'Anginnya kencang!',13:'Dikit lagi!'}[n]);return 1}
  if(k.y>FY-4){k.y=FY-4;k.j=.7;if(!k.g&&++mis==5)G.kata('Pelan-pelan, anginnya mulai reda.')}return 1})},
gambar(x,w,t,st){x.drawImage(G.im.tb,0,0,390,844);const f=st=='menang',s=S
 x.lineCap='round';for(const g of gr){if(!G.tenang)g.x+=an*2.6*g.v*t;if(g.x>450)g.x=-60;if(g.x<-60)g.x=450;x.strokeStyle='#fff';x.globalAlpha=G.cl(Math.abs(an)/130,.16,.6);x.lineWidth=2.6;const d=Math.sign(an);x.beginPath();x.moveTo(g.x-d*g.l,g.y);x.quadraticCurveTo(g.x-d*g.l*.4,g.y-7,g.x,g.y);x.quadraticCurveTo(g.x+d*13,g.y+4,g.x+d*8,g.y-9);x.stroke()}x.globalAlpha=1
 G.arah(cx+JR);const j=jl?1+(jl*8|0)%2:0,l=f&&!G.tenang?Math.abs(Math.sin(w*7))*12:0;for(const q of[-1,1]){x.fillStyle='#0003';x.beginPath();x.ellipse(cx+q*JR,FY,31,7,0,0,7);x.fill()}
 G.spr('ta'+(f?4:j),cx-JR,FY-l,s);G.spr('ti'+(f?4:j?3-j:0),cx+JR,FY-l,s)
 const koin=k=>{x.save();x.translate(k.x,k.y);if(k.j)x.globalAlpha=Math.min(1,k.j*2.5);if(k.g){x.rotate(k.c||k.j?0:Math.sin(w*4+k.r)*.3);x.drawImage(G.im.mg,-27,-21,54,41)}else{const r=k.c||k.j?1:.35+.65*Math.abs(Math.cos(w*3.4+k.r));if(k.j)x.scale(1,.45);else x.rotate(k.c?k.d*.012:Math.sin(w*3+k.r)*.35);x.scale(r,1);x.drawImage(G.im.kn,-18,-18,36,39)}x.restore()}
 for(const k of K)if(k.j)koin(k)
 if(!f){const a=cx-LK,b=cx+LK,y=YT,h=lendut(),tp=Math.min(7,n-K.reduce((s,k)=>s+(k.c?k.g?3:1:0),0)),yt=kain(0)
  for(let i=0;i<tp;i++)x.drawImage(G.im.kn,cx-13+[0,-15,15,-8,8,-22,22][i],yt-(i<3||i>4?19:29),26,28)
  for(const k of K)if(k.c)koin(k)
  const p=new Path2D(`M${a} ${y-5}Q${cx} ${y+h} ${b} ${y-5}L${b} ${y+11}Q${cx} ${y+h+30} ${a} ${y+11}Z`);x.fillStyle='#0003';x.save();x.translate(0,5);x.fill(p);x.restore();x.fillStyle='#c4472f';x.fill(p);x.save();x.clip(p);x.strokeStyle='#fff1d6';x.lineWidth=4;for(let i=-60;i<=60;i+=15){x.beginPath();x.moveTo(cx+i,y-12);x.lineTo(cx+i,y+90);x.stroke()}x.strokeStyle='#f0bf4c';x.lineWidth=3;x.beginPath();x.moveTo(a,y+4);x.quadraticCurveTo(cx,y+h+16,b,y+4);x.stroke();x.restore();x.strokeStyle='#fff7';x.lineWidth=1.4;x.stroke(p)
  for(const[q,c]of[[a,'#bd8058'],[b,'#ecc3a2']]){x.fillStyle=c;x.beginPath();x.arc(q,y+2,6.5,0,7);x.fill()}}
 for(const k of K)if(!k.c&&!k.j)koin(k)
 kp=kp.filter(q=>{q.t-=t*1.5;if(q.t<=0)return 0;x.globalAlpha=q.t;x.fillStyle='#fffaf0';x.strokeStyle='#8c5a16';x.lineWidth=5;x.lineJoin='round';x.font='700 22px Poppins,system-ui,sans-serif';x.textAlign='center';x.strokeText('+'+q.v,q.x,q.y-(1-q.t)*46);x.fillText('+'+q.v,q.x,q.y-(1-q.t)*46);x.globalAlpha=1;return 1})},
cek:()=>({n,mis,cx,K:K.filter(k=>!k.c&&!k.j).map(k=>({x:k.x,y:k.y,vx:k.vx}))})})}
