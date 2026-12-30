/* La marea: el puzle de la playa. Reglas y dibujo, con la forma de ciudad/retos.js. CIUMAREA() lo apunta donde CIURETO lo busca: CIURETO('marea',nivel,{snd,piel}).
   Pisas las huellas (H) y llegas a la escalera (M). Cada dos saltos la ola se queda una fila, de abajo arriba. Si se lleva una huella sin pisar, vuelta a empezar.
   Lo comprueba editor/herramientas/prueba_marea.js. */
(()=>{'use strict';
const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1],esta=(l,q)=>l.some(c=>ig(c,q));
const marea={ancho:6,alto:8,cada:2,frase:'Pisa las huellas antes que la ola y llega a la escalera.',
 niveles:{facil:['##MM##','......','.....#','#.....','......','#.H.H.','...#..','.S....'],medio:['##MM##','..#.#.','......','......','#H.H#.','......','..H#..','#..S#.'],dificil:['##MM##','..#...','...##.','#....#','..H...','.#H...','...H..','#...S.']},
 busca(n,c){const l=[];this.niveles[n].forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l},
 huellas(n){return this.busca(n,'H')},
 agua(t){return this.alto-Math.floor(t/this.cada)}, /* primera fila inundada */
 perdida(n,s){return this.huellas(n).some(h=>h[1]>=this.agua(s.t)&&!esta(s.h,h))},
 n:'facil',inicio(n){this.n=n;return{p:this.busca(n,'S')[0],t:0,h:[]}},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(([x,y])=>x>=0&&y>=0&&x<6&&y<8&&this.niveles[this.n][y][x]!=='#')},
 puede(n,s,q){return!this.perdida(n,s)&&esta(this.saltos(s),q)&&q[1]<this.agua(s.t+1)},
 mueve(n,s,q){return{p:q,t:s.t+1,h:esta(this.huellas(n),q)&&!esta(s.h,q)?s.h.concat([q]):s.h}},
 gana(n,s){return s.p[1]===0&&s.h.length===this.huellas(n).length},
 clave(s){return s.p+'|'+s.t+'|'+s.h.map(String).sort().join(' ')}};
if(typeof window==='undefined'){module.exports=marea;return}
const IM={},carga=()=>{if(IM.suelo)return;for(const k of['suelo','roca1','roca2','huella']){IM[k]=new Image();IM[k].src='ciudad/playa/'+k+'.webp?v=1'}},ya=i=>i&&i.complete&&i.naturalWidth;
const {min,max,sin,cos,abs,PI,round}=Math;
const dib={fondo:'#1d1712',choca:()=>true,
pinta(e){const{x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,aviso,ganado}=e,an=C*6;
 x.fillStyle='#1d1712';x.fillRect(-10,-10,W+20,H+20);
 if(ya(IM.suelo)){const iw=an/.9,ih=iw*IM.suelo.naturalHeight/IM.suelo.naturalWidth;x.drawImage(IM.suelo,X0+an/2-iw*.497,Y0+C*.96-ih*.157,iw,ih);
  if(X0>iw*.06){for(const[a,b]of[[X0+an/2-iw*.5,1],[X0+an/2+iw*.5,-1]]){const g=x.createLinearGradient(a-b,0,a+b*C*1.1,0);g.addColorStop(0,'#1d1712');g.addColorStop(1,'rgba(29,23,18,0)');x.fillStyle=g;x.fillRect(b>0?a-2:a-C*1.1,0,C*1.1+2,H)}}
  const yi=max(0,Y0+C*.96-ih*.157),g=x.createLinearGradient(0,yi,0,yi+C*1.1);g.addColorStop(0,'#1d1712');g.addColorStop(1,'rgba(29,23,18,0)');x.fillStyle=g;x.fillRect(0,yi-1,W,C*1.1+1)}
 /* el nivel del agua sube con el salto */
 const f0=G.agua(s.t),f1=anim?G.agua(s.t+1):f0,fil=f0+(f1-f0)*u,sube=(s.t+1)%G.cada===0,HU=G.huellas(nivel);
 for(let j=1;j<8;j++)for(let i=0;i<6;i++){const[a,b]=centro([i,j]),k=G.niveles[nivel][j][i];if(k==='#'){const r=(i*7+j*3)%2?IM.roca1:IM.roca2;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(a+C*.05,b+C*.12,C*.44,C*.36,0,0,7);x.fill();if(ya(r)){x.save();x.translate(a,b);if((i+j)%3===0)x.scale(-1,1);x.drawImage(r,-C*.45,-C*.43,C*.9,C*.86);x.restore()}continue}
  x.fillStyle=(i+j)%2?'rgba(255,232,190,.075)':'rgba(0,0,0,.13)';x.beginPath();x.roundRect(a-C*.46,b-C*.46,C*.92,C*.92,C*.12);x.fill()}
 /* la meta: los dos primeros escalones */
 for(const q of G.busca(nivel,'M')){const[a,b]=centro(q),l=s.h.length===HU.length;x.fillStyle='rgba(255,214,120,'+(l?.3+.16*sin(T*4):.1)+')';x.fillRect(a-C*.48,b-C*.46,C*.96,C*.92)}
 for(const h of HU){const[a,b]=centro(h),hecha=esta(s.h,h);if(!hecha){const g=x.createRadialGradient(a,b,0,a,b,C*.62);g.addColorStop(0,'rgba(255,214,110,'+(.5+.2*sin(T*3.4+h[0]))+')');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(a-C*.7,b-C*.7,C*1.4,C*1.4)}
  if(ya(IM.huella)){x.globalAlpha=hecha?.55:1;x.drawImage(IM.huella,a-C*.4,b-C*.4,C*.8,C*.8);x.globalAlpha=1}
  if(hecha){x.strokeStyle='#8ff0a8';x.lineWidth=C*.09;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(a-C*.16,b);x.lineTo(a-C*.03,b+C*.14);x.lineTo(a+C*.2,b-C*.16);x.stroke()}}
 /* la fila que se va a llevar la proxima ola */
 if(sube&&!anim&&!ganado&&f0>1){const y=Y0+(f0-1)*C,q=.5+.5*sin(T*5);x.fillStyle='rgba(120,200,230,'+(.12+.12*q)+')';x.fillRect(X0,y,an,C);x.strokeStyle='rgba(190,235,250,'+(.4+.5*q)+')';x.lineWidth=2.5;x.setLineDash([C*.2,C*.14]);x.lineDashOffset=-T*20;x.beginPath();x.moveTo(X0,y+2);x.lineTo(X0+an,y+2);x.stroke();x.setLineDash([])}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)),'#ffd23f');
 const p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p),pie=()=>figura(yo,a,b-(anim?sin(u*PI)*C*.62:0),C*1.22),mojado=aviso&&aviso.choca;if(!mojado)pie();
 /* el mar, con tres labios de espuma */
 const lam=anim&&f1<f0?sin(u*PI)*C*.5:0,base=Y0+fil*C-lam+sin(T*1.6)*C*.09+(fil>=8?C*.34:C*.04);const Y=(X,k)=>base+k*C*.24+sin(X/C*1.5+T*1.5+k)*C*.07+sin(X/C*3.7-T*1.1+k*2)*C*.035;
 const borde=k=>{x.beginPath();x.moveTo(-12,Y(-12,k));for(let X=0;X<=W+12;X+=8)x.lineTo(X,Y(X,k))};borde(0);x.lineTo(W+12,H+12);x.lineTo(-12,H+12);x.closePath();const g=x.createLinearGradient(0,base,0,base+C*3);g.addColorStop(0,'rgba(38,92,112,.82)');g.addColorStop(.35,'rgba(20,62,84,.95)');g.addColorStop(1,'#0a2536');x.fillStyle=g;x.fill();
 for(const[k,c,w]of[[0,'rgba(236,248,250,.95)',C*.1],[.5,'rgba(210,236,242,.5)',C*.05],[1.3,'rgba(190,226,236,.28)',C*.04]]){borde(k);x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.stroke()}
 if(mojado){const[q,r]=centro(s.p),v=min(1,(T-aviso.t)/.9);if(s.p[1]>=G.agua(s.t)){figura(yo,q,r+v*C*.5,C*1.22,1-v);for(let k=0;k<3;k++){x.strokeStyle='rgba(220,245,250,'+(1-v)+')';x.lineWidth=3;x.beginPath();x.ellipse(q,r+C*.3,C*(.3+v*(.5+k*.3)),C*(.12+v*(.2+k*.1)),0,0,7);x.stroke()}}else pie();
  x.font='900 '+round(C*.44)+'px Nunito,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle='#0b1a24';x.fillStyle='#c8f0ff';const t=G.perdida(nivel,s)?'La ola borró una huella':s.p[1]>=G.agua(s.t)?'¡Te pilló la ola!':'Sin salida';x.strokeText(t,W/2,Y0+C*3.5);x.fillText(t,W/2,Y0+C*3.5)}
 /* lo que falta para la siguiente ola */
 if(!ganado&&!mojado){const n=G.cada-s.t%G.cada,t=n===1?'La ola sube en el próximo salto':'La ola sube en '+n+' saltos';x.font='800 '+round(max(13,C*.25))+'px Nunito,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';const w=x.measureText(t).width+28,cy=min(H-92,Y0+C*8+C*.42);x.fillStyle=n===1?'rgba(170,60,40,.94)':'rgba(10,26,38,.88)';x.beginPath();x.roundRect(W/2-w/2,cy-15,w,30,15);x.fill();x.fillStyle='#fff';x.fillText(t,W/2,cy+1)}}};
window.CIUMAREA=()=>{carga();(window.CIUPARQUEN=window.CIUPARQUEN||{}).marea=marea;(window.CIUPARQUED=window.CIUPARQUED||{}).marea=dib}})();
