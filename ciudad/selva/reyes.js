/* Los reyes de piedra: el puzle de la selva. Reglas y dibujo, con la forma de ciudad/retos.js. CIUREYES() lo apunta donde CIURETO lo busca: CIURETO('reyes',nivel,{snd,piel}).
   La losa de la que saltas se hunde. Cada vez que saltas, cada rey (K) da un paso hacia ti, por orden; si pisa un hueco, se cae. Si llega a tu losa, te pilla.
   Con todos los reyes caidos se abre el arco (M). Lo comprueba editor/herramientas/prueba_reyes.js. */
(()=>{'use strict';
const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],esta=(l,q)=>l.some(c=>ig(c,q)),sg=Math.sign;
const reyes={ancho:6,alto:8,frase:'Tu losa se hunde al saltar. Que los reyes caigan al agua, y sal por el arco.',
 niveles:{facil:['##MM##','...#..','......','....#.','..K...','......','#.....','..S...'],medio:['##MM##','#.#...','K.#...','......','......','..K...','.....#','..S...'],dificil:['##MM##','.#.K..','...#..','.K.K.#','......','#.....','....S.','.#....']},
 busca(n,c){const l=[];this.niveles[n].forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l},
 casa(q){const f=this.niveles[this.n][q[1]];return f&&f[q[0]]||'#'},
 hueco(s,q){return this.casa(q)==='#'||esta(s.o,q)},
 n:'facil',inicio(n){this.n=n;return{p:this.busca(n,'S')[0],t:0,k:this.busca(n,'K'),o:[],c:[]}},
 /* lo que hacen los reyes si saltas a q: [de,a,que] con que = 1 se cae, 2 te pilla */
 pasos(s,q){const o=s.o.concat([s.p]),v=s.k.map(k=>k),r=[];s.k.forEach((k,i)=>{const a=[k[0]+sg(q[0]-k[0]),k[1]+sg(q[1]-k[1])];if(ig(a,q)){r.push([k,a,2]);v[i]=a;return}if(v.some((w,j)=>j!==i&&w&&ig(w,a))||this.casa(a)==='M'){r.push([k,k,0]);return}const cae=this.casa(a)==='#'||esta(o,a);v[i]=cae?null:a;r.push([k,a,cae?1:0])});return r},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(q=>!this.hueco(s,q)&&!esta(s.k,q)&&(this.casa(q)!=='M'||!s.k.length))},
 puede(n,s,q){return esta(this.saltos(s),q)&&!this.pasos(s,q).some(r=>r[2]===2)},
 mueve(n,s,q){const r=this.pasos(s,q);return{p:q,t:s.t+1,o:s.o.concat([s.p]),k:r.filter(a=>a[2]!==1).map(a=>a[1]),c:r.filter(a=>a[2]===1).map(a=>a[1])}},
 gana(n,s){return!s.k.length&&this.casa(s.p)==='M'},
 clave(s){return s.p+'|'+s.k.join(' ')+'|'+s.o.map(String).sort().join(' ')}};
if(typeof window==='undefined'){module.exports=reyes;return}
const IM={},carga=()=>{if(IM.suelo)return;for(const k of['suelo','losa1','losa2','rey','rey-cae']){IM[k]=new Image();IM[k].src='ciudad/selva/'+k+'.webp?v=1'}},ya=i=>i&&i.complete&&i.naturalWidth;
const {min,max,sin,abs,PI,round}=Math,su=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
/* si te pillan, te quedas de piedra */
let PI_=null,PD=null;const piedra=i=>{if(PD===i&&PI_)return PI_;PD=i;PI_=i;try{const c=document.createElement('canvas'),q=c.getContext('2d');c.width=i.naturalWidth||i.width;c.height=i.naturalHeight||i.height;q.drawImage(i,0,0);const d=q.getImageData(0,0,c.width,c.height),a=d.data;for(let k=0;k<a.length;k+=4){const g=(a[k]*.3+a[k+1]*.6+a[k+2]*.1)*.62+34;a[k]=g;a[k+1]=g+3;a[k+2]=g}q.putImageData(d,0,0);PI_=c}catch(_){}return PI_};
let ult=null,tc=-9;
const dib={fondo:'#0b0d0b',choca:()=>true,
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,aviso,ganado}=e,an=C*6;if(s!==ult){ult=s;tc=T}
 x.fillStyle='#0b0d0b';x.fillRect(-10,-10,W+20,H+20);
 if(ya(IM.suelo)){const iw=C*8.4,ih=iw*IM.suelo.naturalHeight/IM.suelo.naturalWidth,a=X0+an/2-iw*.51,b=Y0+C*.95-ih*.15;x.drawImage(IM.suelo,a,b,iw,ih);
  if(a>2)for(const[p,d]of[[a,1],[a+iw,-1]]){const g=x.createLinearGradient(p,0,p+d*C*1.2,0);g.addColorStop(0,'#0b0d0b');g.addColorStop(1,'rgba(11,13,11,0)');x.fillStyle=g;x.fillRect(d>0?p-2:p-C*1.2,0,C*1.2+2,H)}
  for(const[p,d]of[[b,1],[b+ih,-1]]){const g=x.createLinearGradient(0,p,0,p+d*C);g.addColorStop(0,'#0b0d0b');g.addColorStop(1,'rgba(11,13,11,0)');x.fillStyle=g;x.fillRect(0,d>0?p-2:p-C,W,C+2)}}
 /* el agua del pantano */x.lineCap='round';for(let k=0;k<16;k++){const a=X0-C*.3+((k*137)%100)/100*an*1.05,b=Y0+C*1.2+((k*61)%100)/100*C*7,v=.5+.5*sin(T*1.1+k*2);x.strokeStyle='rgba(150,190,170,'+.16*v+')';x.lineWidth=2;x.beginPath();x.moveTo(a-C*.2,b);x.quadraticCurveTo(a,b-C*.07,a+C*.2,b);x.stroke()}
 const pa=anim?G.pasos(s,anim.b):aviso&&aviso.choca?G.pasos({...s,o:s.o},s.p):null,pillado=!!(aviso&&aviso.choca&&pa.some(r=>r[2]===2));
 /* las losas: flotan un poco; la que dejas se hunde */
 for(let j=1;j<8;j++)for(let i=0;i<6;i++){const q=[i,j];if(G.hueco(s,q)||anim&&ig(q,s.p)){const[a,b]=centro(q),v=anim&&ig(q,s.p)?su(u*1.3):1,g=x.createRadialGradient(a,b,0,a,b,C*.62);g.addColorStop(0,'rgba(58,132,122,'+.62*v+')');g.addColorStop(.7,'rgba(34,84,82,'+.5*v+')');g.addColorStop(1,'rgba(20,50,50,0)');x.fillStyle=g;x.fillRect(a-C*.5,b-C*.5,C,C);x.strokeStyle='rgba(176,226,208,'+(.3+.2*sin(T*1.6+i*2+j))*v+')';x.lineWidth=C*.035;for(const[c,e]of[[-.12,-.14],[.1,.12]]){x.beginPath();x.moveTo(a+(c-.2)*C,b+e*C);x.quadraticCurveTo(a+c*C,b+(e-.08+.03*sin(T*2+j))*C,a+(c+.2)*C,b+e*C);x.stroke()}}if(G.hueco(s,q))continue;const[a,b]=centro(q),h=anim&&ig(q,s.p)?su((u-.12)/.75):0,im=(i+j)%2?IM.losa2:IM.losa1,f=sin(T*1.2+i*1.7+j*2.3)*C*.012,z=C*(.95-.2*h);x.globalAlpha=.55*(1-h);x.fillStyle='#000';x.beginPath();x.roundRect(a-C*.46,b-C*.4+f,C*.92,C*.95,C*.1);x.fill();x.globalAlpha=1-h;if(ya(im)){x.save();x.translate(a,b+f+h*C*.14);x.rotate(h*.12+((i*3+j)%4)*PI/2*((i+j)%2));x.drawImage(im,-z/2,-z/2,z,z);x.restore();x.fillStyle='rgba(8,14,16,.3)';x.fillRect(a-z/2,b-z/2+f,z,z)}else{x.fillStyle=(i+j)%2?'#4a4d50':'#a39c86';x.fillRect(a-z/2,b-z/2+f,z,z)}x.globalAlpha=1}
 const onda=(q,v)=>{if(v<=0||v>=1)return;const[a,b]=centro(q);for(let k=0;k<3;k++){const w=v*1.25-k*.16;if(w<=0||w>1)continue;x.strokeStyle='rgba(190,225,205,'+(1-w)*.8+')';x.lineWidth=C*.05;x.beginPath();x.ellipse(a,b+C*.1,C*(.15+w*.5),C*(.09+w*.3),0,0,7);x.stroke()}};
 if(anim)onda(s.p,(u-.3)/.7);else if(s.o.length)onda(s.o[s.o.length-1],.7+(T-tc)*.9);
 /* el arco: cerrado mientras quede un rey */
 const abre=!s.k.length;for(const q of G.busca(nivel,'M')){const[a,b]=centro(q);if(abre){x.fillStyle='rgba(255,214,120,'+(.3+.16*sin(T*4))+')';x.fillRect(a-C*.5,b-C*.3,C,C*.78)}else{x.strokeStyle='rgba(20,22,20,.95)';x.lineWidth=C*.1;for(let k=0;k<3;k++){const p=a-C*.34+k*C*.34;x.beginPath();x.moveTo(p,b-C*.22);x.lineTo(p,b+C*.4);x.stroke()}x.strokeStyle='rgba(128,136,128,.8)';x.lineWidth=C*.045;for(let k=0;k<3;k++){const p=a-C*.35+k*C*.34;x.beginPath();x.moveTo(p,b-C*.22);x.lineTo(p,b+C*.4);x.stroke()}}}
 if(!aviso)marcas(G.saltos(s),'#ffd23f');
 /* de atras adelante: los reyes y tu */
 const F=[],rey=(a,b,g=0,al=1,ojos=0,im=IM.rey)=>{if(!ya(im))return;const h=C*1.42*im.naturalHeight/IM.rey.naturalHeight,w=h*im.naturalWidth/im.naturalHeight;x.globalAlpha=al*.4;x.fillStyle='#000';x.beginPath();x.ellipse(a,b+C*.34,C*.34,C*.12,0,0,7);x.fill();x.globalAlpha=al;x.save();x.translate(a,b+C*.42);x.rotate(g);x.drawImage(im,-w/2,-h,w,h);if(ojos){x.globalCompositeOperation='lighter';for(const d of[-1,1]){const p=x.createRadialGradient(d*w*.13,-h*.632,0,d*w*.13,-h*.632,C*.085);p.addColorStop(0,'rgba(120,225,255,'+ojos+')');p.addColorStop(1,'rgba(60,160,255,0)');x.fillStyle=p;x.fillRect(d*w*.13-C*.2,-h*.632-C*.2,C*.4,C*.4)}x.globalCompositeOperation='source-over'}x.restore();x.globalAlpha=1};
 s.k.forEach((k,i)=>{const r=pa&&pa[i],v=!r?0:anim?su((u-.3)/.62):r[2]===2?.62:0,q=r?[r[0][0]+(r[1][0]-r[0][0])*v,r[0][1]+(r[1][1]-r[0][1])*v]:k,[a,b]=centro(q),m=anim&&v>0&&v<1&&!(r&&ig(r[0],r[1]));F.push([q[1],()=>rey(a+(m?sin(u*44)*C*.02:0),b-(m?abs(sin(v*PI*2))*C*.09:0),m?sin(v*PI*4)*.07:0,1,(anim?.9:.35+.25*sin(T*2.4+i)))])});
 if(!anim&&!aviso)for(const c of s.c){const v=(T-tc)/1.05;if(v<1){const[a,b]=centro(c);F.push([c[1]-.1,()=>{x.save();x.beginPath();x.rect(a-C*1.6,b-C*2.6,C*3.2,C*3.02);x.clip();rey(a,b+su(v)*C*1.5,.1+v*.35,1-max(0,v-.7)/.3,0,IM['rey-cae']);x.restore();onda(c,v)}])}}
 const p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p);F.push([p[1]+.05,()=>figura(pillado?piedra(yo):yo,a,b-(anim?sin(u*PI)*C*.62:0),C*1.22)]);F.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]());
 x.textAlign='center';x.textBaseline='middle';
 if(aviso&&aviso.choca){x.font='900 '+round(C*.46)+'px Nunito,system-ui,sans-serif';x.lineWidth=6;x.strokeStyle='#0b120e';x.fillStyle='#dff3e6';const t=pillado?'¡De piedra!':'Sin salida';x.strokeText(t,W/2,Y0+C*4);x.fillText(t,W/2,Y0+C*4)}
 else if(!ganado){const n=s.k.length,t=n?(n===1?'Queda 1 rey en pie':'Quedan '+n+' reyes en pie'):'¡El arco está abierto!';x.font='800 '+round(max(13,C*.25))+'px Nunito,system-ui,sans-serif';const w=x.measureText(t).width+28,cy=min(H-92,Y0+C*8+C*.42);x.fillStyle=n?'rgba(16,24,20,.9)':'rgba(150,104,20,.95)';x.beginPath();x.roundRect(W/2-w/2,cy-15,w,30,15);x.fill();x.fillStyle='#fff';x.fillText(t,W/2,cy+1)}}};
window.CIUREYES=()=>{carga();(window.CIUPARQUEN=window.CIUPARQUEN||{}).reyes=reyes;(window.CIUPARQUED=window.CIUPARQUED||{}).reyes=dib};
})();
