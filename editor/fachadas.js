// fachadas.js: casas por trozos. CASA(ki,kj,pisos,semilla,imperfeccion,IM) -> {c,w,h,x,y}
(()=>{'use strict';
const HX=96,HY=48,B=48,F=88,G=112,E=1.22,Q=.75,NE='#15101f';
const azar=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// pared, piedra (marcos), madera (ventanas)
const PA=[['#a8553f','#d9c3a5','#3c4a45'],['#8d4a44','#cbb8a6','#2d2b38'],['#c08a5e','#eadcc0','#57392c'],['#d8cbb2','#f3ecdc','#3f4e5c'],['#7a6a72','#c9bfc4','#2b2a36'],['#5f7a76','#dfe0cf','#f0ead8'],['#b98f94','#f1e2dc','#5a3f4b'],['#8c8f77','#e4dfc6','#3b3f34'],['#6b6f8f','#d5d6e4','#efe9dc'],['#c9a24f','#f3e4bd','#4c3a2e'],['#914f63','#e3cbcb','#2f2430'],['#e0d9d2','#b9aea8','#7c3b34'],['#4f5563','#a9a7ae','#c8b78e']];
const ES=['ladrillo','arcos','almacen','oficina','pintada','balcones'];
const LET=['CAFÉ','PAN','LIBROS','FLORES','DISCOS','RELOJES','ALFIL','GAMBITO','DELI','ENROQUE','SASTRE','BAR 64','PEÓN','TORRE','24 H','RADIO','HERRERO','TÉ','SOPA','ZAPATOS','PIANOS','MAPAS','QUESOS','BARBERO','JUGUETES','LLAVES','FOTO','DULCES','VINOS','LANAS','IMPRENTA','CERÁMICA','LA DAMA','OCHO'],TO=[['#b8433a','#efe3cf'],['#2f6f5a','#efe3cf'],['#3b5a9a','#e9e4d8'],['#c98434','#f0e2c4'],['#7b3f86','#eadcec'],['#33323f','#c9b06a'],['#a93f63','#a93f63'],['#2c6a78','#2c6a78']],NEO=['#ff6a8d','#ffd35a','#6de0ff','#8dffb0','#ff9a4d','#d69cff'];
const ficha=(s,t)=>{const r=azar(s*7919+13);const e=Math.floor(r()*ES.length);return{e,p:Math.floor(r()*PA.length),pi:t??3+Math.floor(r()*5),r}};
const mez=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=p(a),C=p(b);return'#'+A.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(C[i]-v)*t))).toString(16).padStart(2,'0')).join('')};
const R=(c,x,y,w,h,f,l)=>{c.fillStyle=f;c.fillRect(x,y,w,h);if(l){c.lineWidth=l;c.strokeStyle=NE;c.strokeRect(x,y,w,h)}};
function pared(c,w,h,e,p,r,im){const b=PA[p][0];R(c,0,0,w,h,b);const lad=(x0,y0,x1,y1,b)=>{for(let y=y0,k=0;y<y1;y+=7.4,k++)for(let x=x0-(k%2?8:0);x<x1;x+=16){const u=r();if(u<.5){c.fillStyle=mez(b,u<.25?'#000000':'#ffffff',.05+u*.32);c.fillRect(Math.max(x0,x)+.6,y+.6,Math.min(x1,x+16)-Math.max(x0,x)-1.2,6.2)}}c.strokeStyle=mez(b,'#1a1020',.35);c.lineWidth=.7;c.globalAlpha=.5;c.beginPath();for(let y=y0;y<y1;y+=7.4){c.moveTo(x0,y);c.lineTo(x1,y)}c.stroke();c.globalAlpha=1};
  if(e==0||e==1||e==2&&p%2)lad(0,0,w,h,b);
  else if(e==3){for(let y=0,k=0;y<h;y+=22,k++)for(let x=-(k%2?24:0);x<w;x+=48){c.fillStyle=mez(b,r()<.5?'#000000':'#ffffff',r()*.12);c.fillRect(x,y,47,21)}c.strokeStyle=mez(b,'#1a1020',.4);c.lineWidth=.8;c.globalAlpha=.5;for(let y=0;y<h;y+=22){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.globalAlpha=1}
  else{for(let k=0;k<w*h/2600;k++){c.fillStyle=mez(b,r()<.5?'#000000':'#ffffff',.07);c.globalAlpha=.6;c.beginPath();c.ellipse(r()*w,r()*h,8+r()*34,4+r()*16,0,0,7);c.fill()}c.globalAlpha=1;
    // desconchones: asoma el ladrillo
    for(let k=0;k<im*w/140;k++){const x=r()*w,y=r()*h,a=9+r()*20;c.save();c.beginPath();for(let q=0;q<9;q++){const t=q/9*6.28,d=a*(.6+r()*.6);c[q?'lineTo':'moveTo'](x+Math.cos(t)*d*1.3,y+Math.sin(t)*d)}c.closePath();c.strokeStyle=mez(b,'#1a1020',.5);c.lineWidth=1.6;c.stroke();c.clip();R(c,x-60,y-60,120,120,'#8a4a3b');lad(Math.max(0,x-40),y-40,Math.min(w,x+40),y+40,'#8a4a3b');c.restore()}}
  // parches de otro ladrillo y chorretones
  if(e<2)for(let k=0;k<im*w/220;k++)if(r()<.6){const x=Math.floor(r()*w/16)*16,y=Math.floor(r()*h/7.4)*7.4;lad(x,y,Math.min(w,x+32+r()*48),y+7.4*(3+Math.floor(r()*6)),mez(b,r()<.5?'#e9d2bb':'#40222a',.32))}
  for(let k=0;k<(1+im)*w/90;k++){const x=r()*w,y=r()*h*.8,l=30+r()*110,g=c.createLinearGradient(0,y,0,y+l);g.addColorStop(0,'rgba(24,14,34,.34)');g.addColorStop(1,'rgba(24,14,34,0)');c.fillStyle=g;c.fillRect(x,y,3+r()*11,l)}}
function cristal(c,x,y,w,h,r,L,pl,forma){ // ventana ya con hueco; L = lista de luces
  const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#5f7ea6');g.addColorStop(.5,'#38507a');g.addColorStop(1,'#26365c');c.save();forma(c);c.fillStyle=g;c.fill();c.clip();c.fillStyle='rgba(190,215,240,.22)';c.beginPath();c.moveTo(x+w*.55,y);c.lineTo(x+w*.85,y);c.lineTo(x+w*.3,y+h);c.lineTo(x,y+h);c.fill();
  const u=r(),v=r(),z=r(),q=r();if(v<.3){R(c,x,y,w,h*(.2+z*.4),'#d9d0bd');}else if(v<.5){c.fillStyle=['#a45b62','#cfc4ae','#5b7a86'][Math.floor(z*3)];c.fillRect(x,y,w*.26,h);c.fillRect(x+w*.74,y,w*.26,h)}c.restore();
  if(u<pl)L.push(c=>{c.save();forma(c);const f=z<.68?['#ffe9ab','#f3a94a']:z<.86?['#ffd2a0','#d9764a']:z<.95?['#bfe3ff','#4f86d8']:['#ffc4ec','#b659c9'],g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,f[0]);g.addColorStop(1,f[1]);c.fillStyle=g;c.fill();c.clip();c.fillStyle='rgba(70,30,40,.62)';
    if(v<.3){c.fillStyle='rgba(120,60,40,.4)';c.fillRect(x,y,w,h*(.2+z*.4))}else if(v<.5){c.fillStyle='rgba(130,50,50,.55)';c.fillRect(x,y,w*.24,h);c.fillRect(x+w*.76,y,w*.24,h)}
    if(q<.1){c.beginPath();c.arc(x+w*.5,y+h*.62,w*.17,0,7);c.fill();c.beginPath();c.moveTo(x+w*.36,y+h*.7);c.lineTo(x+w*.64,y+h*.7);c.lineTo(x+w*.78,y+h);c.lineTo(x+w*.22,y+h);c.fill()}
    else if(q<.2){for(let k=0;k<5;k++){c.beginPath();c.ellipse(x+w*(.3+k*.1),y+h*(.72+(k%2)*.07),w*.07,h*.16,(k-2)*.35,0,7);c.fill()}c.fillRect(x+w*.34,y+h*.84,w*.32,h*.2)}
    else if(q<.27){c.fillRect(x+w*.3,y+h*.78,w*.4,h*.3);c.beginPath();c.arc(x+w*.36,y+h*.75,w*.12,0,7);c.fill();c.fillRect(x+w*.27,y+h*.64,w*.05,h*.1);c.fillRect(x+w*.4,y+h*.64,w*.05,h*.1)}
    c.restore()});return u<pl}
function ventana(c,x,y,e,P,r,L,pl,im,ancho){const pd=P[1],md=P[2];let w=24,h=50,vx=x+(B-w)/2,vy=y+20;const mar=(f)=>{L.push(f);f(c)};
  if(e==2){w=ancho*B-16;h=60;vx=x+8;vy=y+14}
  const roto=r()<.03*im&&e!=2,fo=e==1?c=>{c.beginPath();c.moveTo(vx,vy+h);c.lineTo(vx,vy+w/2);c.arc(vx+w/2,vy+w/2,w/2,Math.PI,0);c.lineTo(vx+w,vy+h);c.closePath()}:c=>{c.beginPath();c.rect(vx,vy,w,h)};
  // marco de piedra
  if(e==0){R(c,vx-5,vy-9,w+10,9,pd,1.3);R(c,vx+w/2-4,vy-12,8,12,mez(pd,'#ffffff',.2),1.1)}if(e==1){c.beginPath();c.arc(vx+w/2,vy+w/2,w/2+6,Math.PI,0);c.lineTo(vx+w+6,vy+h);c.lineTo(vx-6,vy+h);c.closePath();c.fillStyle=pd;c.fill();c.lineWidth=1.3;c.strokeStyle=NE;c.stroke();R(c,vx+w/2-4,vy-9,8,11,mez(pd,'#ffffff',.25),1)}
  if(e==3){R(c,vx-3,vy-4,w+6,h+8,mez(pd,'#000000',.12),1.2)}if(e==4){R(c,vx-4,vy-4,w+8,h+8,pd,1.2)}if(e==5)R(c,vx-3,vy-3,w+6,h+6,pd,1.2);
  if(roto){fo(c);c.fillStyle='#1c1826';c.fill();for(let k=0;k<3;k++){c.save();c.translate(vx+w/2,vy+10+k*16);c.rotate((r()-.5)*.3);R(c,-w/2-4,-5,w+8,10,'#8b6a48',1.2);c.restore()}}
  else{const on=cristal(c,vx,vy,w,h,r,L,pl,fo);mar(c=>{c.strokeStyle=on?mez(md,'#20101a',.45):md;c.lineWidth=2.6;fo(c);c.stroke();c.beginPath();if(e==2){const n=Math.round(w/14);for(let k=1;k<n;k++){c.moveTo(vx+w*k/n,vy);c.lineTo(vx+w*k/n,vy+h)}for(let k=1;k<4;k++){c.moveTo(vx,vy+h*k/4);c.lineTo(vx+w,vy+h*k/4)}c.lineWidth=1.7}else{c.moveTo(vx,vy+h*.5);c.lineTo(vx+w,vy+h*.5);if(e==1||e==4||e==5){c.moveTo(vx+w/2,vy);c.lineTo(vx+w/2,vy+h)}c.lineWidth=2}c.stroke();fo(c);c.lineWidth=1;c.strokeStyle=NE;c.stroke()})}
  if(e!=5&&e!=2)R(c,vx-6,vy+h,w+12,5,pd,1.2);if(e==2)R(c,x+4,vy+h,ancho*B-8,6,pd,1.2);
  if(e==4)for(const s of[-1,1]){const X=s<0?vx-13:vx+w+3;R(c,X,vy-1,10,h+2,md,1.2);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();for(let k=5;k<h;k+=5){c.moveTo(X+2,vy+k);c.lineTo(X+8,vy+k)}c.stroke()}
  if(e==5)return;const u=r();if(u<.09&&e!=2){R(c,vx+2,vy+h-15,w-4,15,'#b9bac2',1.3);c.strokeStyle='#5d5f6b';c.lineWidth=1;c.beginPath();for(let k=3;k<13;k+=3){c.moveTo(vx+5,vy+h-15+k);c.lineTo(vx+w-5,vy+h-15+k)}c.stroke()}
  else if(u<.2&&e!=2){R(c,vx-3,vy+h-1,w+6,7,'#7c4a35',1.2);for(let k=0;k<7;k++){c.fillStyle=['#5b8a4c','#79a85d','#d8607a','#f0c24e'][Math.floor(r()*4)];c.beginPath();c.arc(vx-1+k*(w+2)/6,vy+h-3-r()*4,3.4,0,7);c.fill()}}}
function bajo(c,w,H,P,r,L,im,neo,cara){ // trozos de planta baja
  const y=H-G,n=Math.max(1,Math.round(w/96)),HX=w/n;R(c,0,y-7,w,8,P[1],1.4);let a=0,por=r()<.75?Math.floor(r()*n):-1;const zo=mez(P[1],'#6a5f70',.45);
  while(a<n){const u=r();let k=a==por?1:Math.min(n-a,u<.45?1:2);if(a<por&&a+k>por)k=por-a;const x=a*HX,W=k*HX;
    if(a==por){R(c,x+6,y+4,HX-12,G-4,P[1],1.4);R(c,x+20,y+22,HX-40,G-34,mez(P[2],'#6b2d2d',.4),1.6);const vi=c=>{const g=c.createLinearGradient(0,y+22,0,y+44);g.addColorStop(0,'#ffe7a8');g.addColorStop(1,'#eaa24c');c.fillStyle=g;c.fillRect(x+25,y+27,HX-50,15);c.lineWidth=1.2;c.strokeStyle=NE;c.strokeRect(x+25,y+27,HX-50,15)};vi(c);L.push(vi);c.strokeStyle=NE;c.lineWidth=1.3;c.beginPath();c.moveTo(x+HX/2,y+46);c.lineTo(x+HX/2,H-12);c.stroke();for(const q of[0,1])R(c,x+(q?HX/2+4:25),y+50,HX/2-29,26,'rgba(0,0,0,.22)',1);c.fillStyle='#e2b953';c.beginPath();c.arc(x+HX/2-4,y+76,2.2,0,7);c.fill();for(let q=0;q<3;q++)R(c,x+14-q*4,H-15+q*5,HX-28+q*8,5.4,mez('#c6bcb8','#000000',q*.08),1.2);
      for(const q of[11,HX-11])L.push(c=>{const g=c.createRadialGradient(x+q,y+36,0,x+q,y+36,20);g.addColorStop(0,'rgba(255,214,130,.95)');g.addColorStop(.25,'rgba(255,190,100,.5)');g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(x+q-20,y+16,40,40)});}
    else if(u<.09+.045*im){ // persiana cerrada con pintadas
      R(c,x+4,y+4,W-8,G-4,zo,1.4);R(c,x+10,y+14,W-20,G-20,'#8d8f9b',1.6);c.strokeStyle='rgba(30,28,46,.4)';c.lineWidth=1.2;c.beginPath();for(let q=y+20;q<H-8;q+=6){c.moveTo(x+11,q);c.lineTo(x+W-11,q)}c.stroke();if(r()<.75){const f=NEO[Math.floor(r()*6)];c.save();c.beginPath();c.rect(x+10,y+14,W-20,G-20);c.clip();c.strokeStyle=mez(f,'#30203a',.15);c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.beginPath();let X=x+18,Y=H-30;c.moveTo(X,Y);for(let q=0;q<5*k;q++){const X2=X+8+r()*9;c.quadraticCurveTo(X+2,Y-30-r()*16,X2,H-28-r()*24);X=X2;Y=H-30+r()*8}c.stroke();c.lineWidth=1.4;c.strokeStyle='#fff4';c.stroke();c.restore()}}
    else if(u<.17+.055*im){ // muro con carteles
      R(c,x+2,H-20,W-4,20,zo,1.2);for(let q=0;q<Math.floor(W/42);q++)if(r()<.8){const X=x+8+q*42+r()*5,Y=y+24+r()*8,f=NEO[Math.floor(r()*6)];c.save();c.translate(X,Y);c.rotate((r()-.5)*.09);R(c,0,0,28,40,mez(f,'#efe6d4',.45),1.2);c.fillStyle='rgba(30,20,50,.75)';if(q%2){c.beginPath();c.arc(14,13,6,0,7);c.fill();c.fillRect(9,18,10,8);c.fillRect(6,27,16,4)}else{c.fillRect(5,6,18,4);c.fillRect(5,14,12,3);c.fillRect(5,20,15,3)}c.restore()}}
    else{ // tienda
      const t=TO[Math.floor(r()*TO.length)],al=r(),ne=NEO[Math.floor(r()*6)],tx=LET[Math.floor(r()*LET.length)],ma=mez(t[0],'#1c1420',.42);R(c,x+3,y+2,W-6,G-2,ma,1.5);R(c,x+3,H-15,W-6,15,mez(ma,'#ffffff',.12),1.3);const pu=W>HX?x+W-32:x+W-32,X=x+9,Wv=W-45,Y=y+34,Hv=G-52;
      L.push(c=>{const g=c.createLinearGradient(0,Y,0,Y+Hv);g.addColorStop(0,'#fff0bd');g.addColorStop(1,'#f0a24c');for(const[a,b,d,e]of[[X,Y,Wv,Hv],[pu,Y,22,Hv+14]]){c.fillStyle=g;c.fillRect(a,b,d,e);c.lineWidth=1.8;c.strokeStyle=NE;c.strokeRect(a,b,d,e)}c.save();c.beginPath();c.rect(X,Y,Wv,Hv);c.clip();const z=azar(Math.floor(x+al*999)+cara*77);c.fillStyle='rgba(110,46,40,.5)';c.fillRect(X,Y+Hv*.42,Wv,3);for(let q=X+5;q<X+Wv-6;q+=9+z()*6){const l=6+z()*13;c.fillStyle=['#a8443c','#2f6f5a','#3b5a9a','#7b3f86','#7a4a2c'][Math.floor(z()*5)]+'cc';if(z()<.35){c.beginPath();c.arc(q+4,Y+Hv-5,4.5+z()*3,0,7);c.fill()}else c.fillRect(q,Y+Hv-l,6+z()*3,l);c.fillRect(q,Y+Hv*.42-l*.55,5+z()*2,l*.55)}c.restore();c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.moveTo(X+Wv*.7,Y);c.lineTo(X+Wv*.85,Y);c.lineTo(X+Wv*.6,Y+Hv);c.lineTo(X+Wv*.45,Y+Hv);c.fill();c.strokeStyle=ma;c.lineWidth=2.4;c.beginPath();for(let q=1;q<k;q++){c.moveTo(X+Wv*q/k,Y);c.lineTo(X+Wv*q/k,Y+Hv)}c.moveTo(pu+3,Y+Hv*.7);c.lineTo(pu+19,Y+Hv*.7);c.stroke()});
      const le=(c,f,b)=>{c.font='800 19px "Arial Rounded MT Bold",Nunito,ui-rounded,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';const m=Math.min(1,(W-18)/c.measureText(tx).width);c.save();c.translate(x+W/2,y+15);c.scale(m,1);if(b){c.shadowColor=f;c.shadowBlur=9;c.fillStyle=f;c.fillText(tx,0,0);c.shadowBlur=3;c.fillStyle='#fff';c.globalAlpha=.55;c.fillText(tx,0,0)}else{c.fillStyle=f;c.fillText(tx,0,0)}c.restore()};
      if(r()<.45&&neo.q-->0)L.push(c=>{R(c,x+6,y+4,W-12,22,'#17121f',1.4);le(c,ne,1)});else L.push(c=>{R(c,x+6,y+4,W-12,22,mez(t[0],'#120c1c',.25),1.4);le(c,'#ffe6ae')});
      if(al<.62)L.push(c=>{const A=x+4,D=W-8,n=Math.round(D/13),bt=D/n;for(let q=0;q<n;q++){c.fillStyle=mez(q%2?t[1]:t[0],'#1a1236',.22);c.beginPath();c.moveTo(A+q*bt,y+27);c.lineTo(A+q*bt+bt+.4,y+27);c.lineTo(A+q*bt+bt+.4,y+45);c.arc(A+q*bt+bt/2,y+45,bt/2,0,Math.PI);c.fill()}c.fillStyle='rgba(10,6,30,.25)';c.fillRect(A,y+40,D,6);c.strokeStyle=NE;c.lineWidth=1.3;c.strokeRect(A,y+27,D,18)})}
    a+=k}}
function escalera(c,x,y0,pis,r){c.strokeStyle='#17131f';for(let k=0;k<pis;k++){const y=y0+k*F+78,X=x+2,W=B*2-4;c.fillStyle='rgba(10,6,26,.3)';c.fillRect(X+6,y+3,W,10);c.fillStyle='#1b1624';c.fillRect(X,y,W,4);c.lineWidth=1.3;c.beginPath();c.moveTo(X,y-20);c.lineTo(X+W,y-20);for(let q=0;q<=W;q+=6){c.moveTo(X+q,y-20);c.lineTo(X+q,y)}c.stroke();if(k<pis-1){const d=k%2;c.lineWidth=2;c.beginPath();c.moveTo(X+(d?W-14:14),y);c.lineTo(X+(d?24:W-24),y+F);c.moveTo(X+(d?W-24:24),y);c.lineTo(X+(d?14:W-14),y+F);c.stroke();c.lineWidth=1;c.beginPath();for(let q=0;q<9;q++){const t=q/9,a=(d?W-24:14)+(d?-(W-38):(W-38))*t;c.moveTo(X+a,y+F*t);c.lineTo(X+a+10,y+F*t)}c.stroke()}
    if(r()<.3)for(let q=0;q<4;q++){c.fillStyle=['#d8d3e0','#c96a6a','#6a8fc9','#e2c46a'][Math.floor(r()*4)];c.fillRect(X+12+q*17,y-18,10,12+r()*5)}}}
function hiedra(c,x,h,w,r){for(let k=0;k<190;k++){const t=r(),y=h-t*t*h*.95;const X=x+(r()-.5)*w*(1-t*.6)+Math.sin(y*.03)*9;c.fillStyle=['#3f6b3c','#54864a','#6d9c55','#2f5232'][Math.floor(r()*4)];c.beginPath();c.ellipse(X,y,4.6,3.2,r()*3,0,7);c.fill()}}
function fachada(cx,n,pis,f,im,cara,suelo,neo,r,al){ // al = alto total; dibuja en plano con el origen arriba a la izquierda
  const P=PA[f.p],w=n*B,e=f.e,L=[],c=cx,cor=30,b=suelo?G:0;
  c.save();c.beginPath();c.rect(0,0,w,al);c.clip();pared(c,w,al,e,f.p,r,im);
  if(cara&&f.mural&&n>=4){c.save();c.globalAlpha=.55;c.fillStyle='#efe2c6';c.font='900 34px Georgia,serif';c.textAlign='center';c.restore()}
  const pl=f.luz;for(let k=0;k<pis;k++){const y=cor+k*F;if(e==3){for(let q=0;q<=n;q+=2)R(c,q*B-5,y-4,10,F+4,P[1],1.2);R(c,0,y+F-8,w,6,mez(P[1],'#000000',.18),1)}if(e==2)R(c,0,y+F-5,w,5,mez(P[1],'#000000',.1),1);
    if(e==4&&k==pis-1)R(c,0,y+F-6,w,6,P[1],1.2);for(let q=0;q<n;q++){if(e==2){const W=Math.min(2,n-q);ventana(c,q*B,y,e,P,r,L,pl,im,W);q+=W-1}else{if(im&&r()<.02*im&&e<2)continue;ventana(c,q*B,y,e,P,r,L,pl,im,1)}}
    if(e==5)for(let q=0;q<n;q+=2){const X=q*B+4,W=Math.min(2,n-q)*B-8,Y=y+70;L.push(c=>{c.fillStyle='rgba(150,150,180,.0)';});R(c,X,Y,W,7,mez(P[1],'#000000',.15),1.4);c.strokeStyle='#221c2b';c.lineWidth=1.3;c.beginPath();c.moveTo(X,Y-17);c.lineTo(X+W,Y-17);for(let a=0;a<=W;a+=5.5){c.moveTo(X+a,Y-17);c.lineTo(X+a,Y)}c.stroke();const u=r();if(u<.35)for(let a=0;a<5;a++){c.fillStyle=['#5b8a4c','#79a85d','#d8607a'][a%3];c.beginPath();c.arc(X+8+a*7,Y-18-r()*4,4.5,0,7);c.fill()}else if(u<.6)for(let a=0;a<4;a++){c.fillStyle=['#d8d3e0','#c96a6a','#6a8fc9','#e2c46a'][Math.floor(r()*4)];c.fillRect(X+W-50+a*12,Y-16,9,13)}}}
  // cornisa
  const pd=P[1];if(f.cor==0){R(c,0,0,w,12,pd,1.4);R(c,0,12,w,8,mez(pd,'#000000',.25),1.2);for(let x=6;x<w;x+=16)R(c,x,13,6,13,mez(pd,'#000000',.1),1)}else if(f.cor==1){R(c,0,0,w,7,pd,1.3);for(let x=0;x<w;x+=12)R(c,x,7,6,7,mez(pd,'#000000',.15),.9)}else if(f.cor==2){R(c,0,0,w,22,mez(pd,'#000000',.08),1.4);for(let x=12;x<w;x+=24){c.beginPath();c.arc(x,11,5,0,7);c.fillStyle=mez(pd,'#000000',.3);c.fill();c.lineWidth=1;c.strokeStyle=NE;c.stroke()}}else R(c,0,0,w,9,mez(P[0],'#ffffff',.25),1.3);
  if(e<2||e==4&&f.p%2)for(let y=26,k=0;y<al-b-6;y+=15,k++){R(c,0,y,k%2?9:14,13,pd,.9);R(c,w-(k%2?14:9),y,k%2?14:9,13,pd,.9)} // piedras de esquina
  if(r()<.5){const x=r()<.5?17:w-21;R(c,x,14,5,al-16,'#4a4656',1);}
  if(suelo)bajo(c,w,al,P,r,L,im,neo,cara);
  if(f.esc&&e<2&&n>=4&&pis>1&&cara==f.esc-1)escalera(c,Math.floor((n-2)/2)*B,cor,pis,r);
  if(f.hie&&cara==f.hie-1)hiedra(c,r()<.5?18:w-20,al,70,r);
  // noche: todo se apaga menos lo que da luz
  c.globalCompositeOperation='multiply';const N0=cara?'#5a578a':'#6f6ca0',g=c.createLinearGradient(0,0,0,al);g.addColorStop(0,cara?'#4a4a80':'#5c5d98');g.addColorStop(suelo?Math.max(.1,1-210/al):1,N0);if(suelo)g.addColorStop(1,cara?'#d49a80':'#e6ac8c');c.fillStyle=g;c.fillRect(0,-16,w,al+16);c.globalCompositeOperation='source-over';
  L.forEach(l=>l(c));
  // la luz de las ventanas mancha un poco la pared
  c.restore()}
function CASA(ki,kj,pisos,s,im,IM,ap){
  const f=ficha(s,pisos),r=f.r;f.cor=Math.floor(r()*4);f.luz=[.12,.22,.3,.42,.6][Math.floor(r()*5)];f.esc=r()<.6?1+Math.floor(r()*2):0;f.hie=r()<.12+.06*im?1+Math.floor(r()*2):0;const te=r(),neo={q:ap?0:1},q=azar(s*31+7),E=1.22*(.9+q()*.27),pre=Math.floor(q()*3)*9;
  if(ap)f.luz*=1-ap.v;let pi=f.pi;const ret=pi>=5&&ki>1&&kj>1&&r()<.55?1+Math.floor(r()*Math.min(3,pi-3)):0; // las altas se estrechan arriba
  const largo=Math.max(ki,kj),pa=!ret&&largo>1&&pi>1&&q()<.62?{t:1+Math.floor(q()*(largo-1)),m:1+Math.floor(q()*Math.min(3,pi-1)),at:q()<.6}:null; // partida: un trozo mas alto que otro
  const hA=(30+(pi-ret)*F+G)*E+pre,hB=ret?(ret*F+34)*E:0,alto=hA+hB+250,W=(ki+kj)*HX+8,H=alto+(ki+kj)*HY+6,c=document.createElement('canvas');c.width=Math.ceil(W*Q);c.height=Math.ceil(H*Q);const g=c.getContext('2d');g.scale(Q,Q);const ox=ki*HX+4,oy=H-3; // esquina de delante
  const X=(a,b)=>ox+((a-ki)-(b-kj))*HX,Y=(a,b,z)=>oy+((a-ki)+(b-kj))*HY-z;
  const pol=(q,l,lw=1.6)=>{g.beginPath();q.forEach((p,k)=>g[k?'lineTo':'moveTo'](X(p[0],p[1]),Y(p[0],p[1],p[2])));g.closePath();if(l){g.fillStyle=l;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=NE;g.stroke()}};
  const T=IM['s-solar'];
  function cuerpo(a,b,d,e,z0,al,pis,suelo){ // caja a..d x b..e
    for(const v of[0,1]){const l=(v?e-b:d-a)*HX,n=Math.max(1,Math.round(l/(B*E)));g.save();v?g.transform(1,-.5,0,1,X(d,e),Y(d,e,z0+al)):g.transform(1,.5,0,1,X(a,e),Y(a,e,z0+al));g.scale(l/(n*B),E);fachada(g,n,pis,f,im,v,suelo,neo,r,al/E);g.restore()}
    const z=z0+al,cn=mez(mez(PA[f.p][1],'#5a5a98',.62),'#0a0a30',.12),t=.1,h=15;pol([[a,b,z],[d,b,z],[d,e,z],[a,e,z]],cn);
    g.save();pol([[a+t,b+t,z],[d-t,b+t,z],[d-t,e-t,z],[a+t,e-t,z]],'#2b2a4c');g.clip();const co=['#4b4c74','#3f4468','#57527a','#46405f','#3d5060'][Math.floor(r()*5)];pol([[a,b,z-h],[d,b,z-h],[d,e,z-h],[a,e,z-h]],co,0);
    for(let k=0;k<5+im*3;k++){const u=a+r()*(d-a),v=b+r()*(e-b),q=.1+r()*.4,w=.1+r()*.4;pol([[u,v,z-h],[u+q,v,z-h],[u+q,v+w,z-h],[u,v+w,z-h]],r()<.5?'rgba(20,18,50,.18)':'rgba(150,150,200,.10)',0)}g.strokeStyle='rgba(16,14,40,.35)';g.lineWidth=1;for(let v=b+.5;v<e;v+=.5){g.beginPath();g.moveTo(X(a,v),Y(a,v,z-h));g.lineTo(X(d,v),Y(d,v,z-h));g.stroke()}g.restore();
    g.lineWidth=1.8;g.strokeStyle=NE;g.beginPath();g.moveTo(X(a,e),Y(a,e,z0+al));g.lineTo(X(a,e),Y(a,e,z0));g.lineTo(X(d,e),Y(d,e,z0));g.lineTo(X(d,b),Y(d,b,z0));g.lineTo(X(d,b),Y(d,b,z0+al));g.moveTo(X(d,e),Y(d,e,z0));g.lineTo(X(d,e),Y(d,e,z0+al));g.stroke();return z-h}
  const caj=(a,b,d,e,z0,z1,t,l,q)=>{pol([[a,e,z1],[d,e,z1],[d,e,z0],[a,e,z0]],l,1.2);pol([[d,b,z1],[d,e,z1],[d,e,z0],[d,b,z0]],q,1.2);pol([[a,b,z1],[d,b,z1],[d,e,z1],[a,e,z1]],t,1.2)};
  const im_=(n,a,b,z,w)=>{const i=IM['t-'+n];if(i){const h=w*i.height/i.width;g.drawImage(i,X(a,b)-w/2,Y(a,b,z)-h*.92,w,h)}};
  let z,a=0,b=0,d=ki,e=kj;
  if(pa){const v=kj>=ki,t=pa.t,h2=(30+(pi-pa.m)*F+G)*E,B1=v?[0,0,ki,t]:[0,0,t,kj],B2=v?[0,t,ki,kj]:[t,0,ki,kj],hi=pa.at?[hA,pi]:[h2,pi-pa.m],lo=pa.at?[h2,pi-pa.m]:[hA,pi];const z1=cuerpo(...B1,0,hi[0],hi[1],true);if(!pa.at&&q()<.7)im_('chi',(B1[0]+B1[2])/2,(B1[1]+B1[3])/2,z1,44);if(pa.at)[a,b,d,e]=B1;const pinta2=()=>{const z2=cuerpo(...B2,0,lo[0],lo[1],true);if(!pa.at){z=z2;[a,b,d,e]=B2}else if(q()<.6)im_('chi',(B2[0]+B2[2])/2,(B2[1]+B2[3])/2,z2,44)};z=z1;pa.f=pinta2;if(!pa.at)pinta2()}else z=cuerpo(0,0,ki,kj,0,hA,pi-ret,true);
  if(ret){const m=.5;if(r()<.5)im_('chi',ki-.25,.3,z,40);z=cuerpo(0,0,ki-m,kj-m,z,hB+4*E,ret,false);d=ki-m;e=kj-m}
  // tejado: siempre distinto
  const A=d*e,cu=(u,v)=>[a+(d-a)*u,b+(e-b)*v];
  if(te<.24&&A>3){im_('tan',...cu(.38,.42),z,Math.min(140,66+A*8));if(A>7)im_('hut',...cu(.75,.35),z,118)}
  else if(te<.42&&A>3){im_('hut',...cu(.35,.4),z,A>5?122:96);for(let k=0;k<2;k++){const[u,v]=cu(.6+k*.2,.62);caj(u-.16,v-.16,u+.16,v+.16,z,z+22,'#8d90b4','#6a6c93','#54557c');g.beginPath();g.ellipse(X(u,v),Y(u,v,z+22),11,5.5,0,0,7);g.fillStyle='#2d2c4c';g.fill()}}
  else if(te<.56&&A>3){ // jardin con luces
    for(let k=0;k<4+A;k++){const[u,v]=cu(.15+r()*.7,.15+r()*.7);caj(u-.14,v-.1,u+.14,v+.1,z,z+12,'#6b4a3a','#4d3436','#3e2b34');for(let q=0;q<6;q++){g.fillStyle=['#3d6e52','#4f8a5c','#6f9f62','#b4567c'][Math.floor(r()*4)];g.beginPath();g.arc(X(u,v)+(r()-.5)*22,Y(u,v,z+16+r()*9),6,0,7);g.fill()}}
    const p=[cu(.1,.1),cu(.9,.1),cu(.9,.9),cu(.1,.9)];g.strokeStyle='#1b1628';if(!ap)for(let k=0;k<4;k++){const q=p[k],w=p[(k+1)%4];g.lineWidth=2.4;g.beginPath();g.moveTo(X(...q),Y(...q,z));g.lineTo(X(...q),Y(...q,z+50));g.stroke();g.lineWidth=1;for(let t=0;t<=1;t+=.125){const u=q[0]+(w[0]-q[0])*t,v=q[1]+(w[1]-q[1])*t,y=Y(u,v,z+50-Math.sin(t*3.14)*13);const gr=g.createRadialGradient(X(u,v),y,0,X(u,v),y,9);gr.addColorStop(0,'#fff3c4');gr.addColorStop(.3,'rgba(255,205,110,.8)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(X(u,v)-9,y-9,18,18)}}}
  else if(te<.68&&A>2){im_('cla',...cu(.5,.55),z,Math.min(120,70+A*4));im_('chi',...cu(.25,.25),z,40)}
  else if(te<.8){const[u,v]=cu(.5,.5);g.strokeStyle='#1c1728';g.lineWidth=2.4;const x=X(u,v),y=Y(u,v,z);g.beginPath();g.moveTo(x,y);g.lineTo(x,y-86);g.lineWidth=2;for(let k=0;k<4;k++){g.moveTo(x-20+k*4,y-80+k*11);g.lineTo(x+20-k*4,y-88+k*11)}g.stroke();if(A>3)im_('hut',...cu(.25,.6),z,A>5?118:92)}
  else if(te<.9&&A>5&&!ap){ // anuncio en el tejado
    const v=e-.7,z1=z+34,z2=z+100,f2=NEO[Math.floor(r()*6)],tx=['64','♞ CLUB','JAQUE','♛ REINA','TABLAS'][Math.floor(r()*5)],an=Math.min(d-a-.75,(tx.length*32+34)/HX),u0=(a+d-an)/2,u1=u0+an;g.strokeStyle='#17131f';g.lineWidth=2.6;for(const u of[u0+.1,(u0+u1)/2,u1-.1]){g.beginPath();g.moveTo(X(u,v),Y(u,v,z));g.lineTo(X(u,v),Y(u,v,z2));g.moveTo(X(u,v-.45),Y(u,v-.45,z));g.lineTo(X(u,v),Y(u,v,z1+30));g.stroke()}pol([[u0,v,z2],[u1,v,z2],[u1,v,z1],[u0,v,z1]],'#1d1730',2);g.save();g.transform(1,.5,0,1,X((u0+u1)/2,v),Y((u0+u1)/2,v,(z1+z2)/2));g.font='900 44px "Arial Rounded MT Bold",Nunito,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const m=Math.min(1,((u1-u0)*HX-16)/g.measureText(tx).width);g.scale(m,m);g.shadowColor=f2;g.shadowBlur=16;g.fillStyle=f2;g.fillText(tx,0,2);g.shadowBlur=4;g.fillStyle='rgba(255,255,255,.6)';g.fillText(tx,0,2);g.restore()}
  else{im_('chi',...cu(.3,.3),z,40);if(A>3)im_('chi',...cu(.75,.3),z,40)}
  if(pa&&pa.at)pa.f();
  if(ap){ // penumbra: menos color y mas noche, solo encima del dibujo
    const G2=c.getContext('2d');G2.setTransform(1,0,0,1,0,0);G2.globalCompositeOperation='source-atop';G2.fillStyle=`rgba(17,15,42,${ap.o})`;G2.fillRect(0,0,c.width,c.height);G2.globalCompositeOperation='source-over'}
  return{c,w:W,h:H,x:ox,y:oy}}
window.CASA=CASA;window.CASA.ficha=ficha;
})();
