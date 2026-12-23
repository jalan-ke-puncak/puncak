// SHABU: angkat daging saat matang. Tiap daging: t 0..1 mentah, MIN..MAX pas, lewat itu gosong.
{const T=[[120,560],[200,540],[276,566],[156,626],[240,632]],MIN=.56;let D,n,mis,wk,fly,asap,jd
const bantu=()=>mis>=3||wk>38,max=()=>bantu()?.93:.8
const warna=t=>{const s=[[0,[226,116,116]],[.35,[205,120,98]],[.6,[150,86,50]],[.8,[112,58,32]],[1,[34,26,26]]];let i=1;while(i<4&&t>s[i][0])i++;const[a,p]=s[i-1],[b,q]=s[i],r=G.cl((t-a)/(b-a),0,1);return`rgb(${p.map((v,k)=>v+(q[k]-v)*r|0)})`}
const irisan=(x,px,py,t,r,s=1)=>{x.save();x.translate(px,py);x.rotate(r);x.scale(s,s*.78);x.beginPath();x.moveTo(-33,-6);x.bezierCurveTo(-30,-26,-8,-20,4,-24);x.bezierCurveTo(24,-28,38,-10,32,4);x.bezierCurveTo(30,22,10,18,-4,23);x.bezierCurveTo(-24,28,-37,12,-33,-6);x.fillStyle='#0006';x.save();x.translate(0,5);x.fill();x.restore();x.fillStyle=warna(t);x.fill();x.lineWidth=2;x.strokeStyle='#fff5';x.stroke()
 x.strokeStyle=t<.5?'#ffe3dc':t<.85?'#3d1d10':'#000';x.lineWidth=t<.5?3:3.4;x.globalAlpha=.75;x.beginPath();for(const a of[-16,0,16]){x.moveTo(a-6,-13);x.lineTo(a+5,13)}x.stroke();x.restore()}
const taruh=()=>{const k=T.filter(s=>!D.some(d=>d.s==s));if(k.length)D.push({s:k[Math.random()*k.length|0],t:0,v:.15+Math.random()*.045+n*.006,r:Math.random()*1.4-.7,m:0})}
G.tambah({id:'shabu',nama:'Shabu Hachi',pendek:'Shabu Hachi',judul:'Panggang bareng, yuk!',cara:'Ketuk daging saat garisnya masuk warna emas. Kecepatan masih mentah, kelamaan jadi gosong.',beres:'Kenyang!',pesan:'Dari dulu sampai sekarang, makan paling enak tetap yang bareng kamu.',atap:'#4a2d28',balon:254,foto:'fshabu',img:['sb','sm','s0','s1','s2','s3','s4'],
siap(){D=[];n=mis=wk=0;fly=[];asap=[];jd=.2;G.hitung('Daging: 0 dari 8')},
mulai(){G.kata('Aku laper, ayo panggang!')},
gerak(t){wk+=t;jd-=t;if(jd<0&&D.length<(n<2?2:3)&&n+D.length<8+1){taruh();jd=1.1}
 for(const d of D){d.m+=t;d.t+=d.v*t*(bantu()?.7:1);if(d.t>.5&&Math.random()<t*3)asap.push({x:d.s[0],y:d.s[1]-14,t:1})}
 D=D.filter(d=>{if(d.t<1.06)return 1;mis++;G.kata(mis==3?'Tenang, apinya aku kecilin!':'Yah, gosong!');for(let i=0;i<5;i++)asap.push({x:d.s[0]+i*8-16,y:d.s[1],t:1,g:1});return 0})},
ketuk(a,b){let k,m=52;for(const d of D){const e=Math.hypot(d.s[0]-a,(d.s[1]-b)*1.15);if(e<m){m=e;k=d}}if(!k)return
 if(k.t<MIN-.02){k.g=.3;G.kata('Masih mentah itu!',1.4);return}
 D=D.filter(d=>d!=k);if(k.t>max()+.03){mis++;G.kata(mis==3?'Tenang, apinya aku kecilin!':'Kelamaan, gosong!');return}
 const p=n%2;fly.push({x:k.s[0],y:k.s[1],t:0,r:k.r,q:k.t,p,i:n>>1});n++;G.getar(20);G.hitung(`Daging: ${n} dari 8`)
 if(n>=8){D=[];G.menang('Kenyang! Enak banget!')}else G.kata(['Pas banget!','Ini buat kamu.','Wah, juara!','Satu buat aku, ya.','Jangan sampai gosong!','Lagi, lagi!','Tinggal satu!'][n-1])},
gambar(x,w,t,st){x.drawImage(G.im.sb,0,0,390,844);const f=st=='menang',l=f&&!G.tenang?Math.abs(Math.sin(w*7))*10:0,o=mis&&D.some(d=>d.t>.9)
 G.spr(f?'s1':'s0',104,560-l,1.38);G.spr(f?'s3':o?'s4':'s2',286,560-l,1.38);x.drawImage(G.im.sm,0,0,390,844)
 for(const d of D){d.g>0&&(d.g-=t);const[a,b]=d.s,g=d.g>0?Math.sin(w*60)*4:0;irisan(x,a+g,b-Math.max(0,1-d.m*5)*40,d.t,d.r)
  const A=v=>-Math.PI/2+v/1.06*Math.PI*2,c=(u,v,s,l)=>{x.beginPath();x.arc(a,b,37,A(u),A(v));x.strokeStyle=s;x.lineWidth=l;x.stroke()},pas=d.t>=MIN&&d.t<=max()
  c(0,1.06,'#0009',8);c(MIN,max(),pas?'#ffe89a':'#c9973a',pas?9:6);const q=A(Math.min(d.t,1.06));x.fillStyle='#fff';x.beginPath();x.arc(a+Math.cos(q)*37,b+Math.sin(q)*37,7,0,7);x.fill();x.strokeStyle='#25222a';x.lineWidth=2;x.stroke()}
 asap=asap.filter(s=>{s.t-=t*.8;if(s.t<=0)return 0;x.globalAlpha=s.t*.3;x.fillStyle=s.g?'#777':'#fff';x.beginPath();x.arc(s.x+Math.sin(s.t*9)*6,s.y-(1-s.t)*80,8+(1-s.t)*14,0,7);x.fill();x.globalAlpha=1;return 1})
 for(const s of fly){s.t=Math.min(1,s.t+t*2.6);const r=s.t,X=(s.p?306:84)+[-20,18,-6,10][s.i],Y=768+[6,4,-8,-16][s.i];irisan(x,s.x+(X-s.x)*r,s.y+(Y-s.y)*r-Math.sin(r*3.14)*90,s.q,s.r,1-.12*r)}},
cek:()=>({n,mis,D:D.map(d=>({x:d.s[0],y:d.s[1],t:d.t}))})})}
