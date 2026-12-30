/* node editor/herramientas/prueba_pizza.js : 5000 pedidos al azar de cada clase; todos se pueden acabar sin pisar lo que sobra, y dice cuantos saltos hacen falta */
const R=require('../../ciudad/plaza/pizza.js');let mal=0;
for(let k=0;k<5;k++){let mx=0,su=0;for(let v=0;v<(v<0?0:5000);v++){let p;do p=[Math.random()*6|0,Math.random()*6|0];while(!R.en(...p));const s=R.genera(k,p);if(!s){mal++;continue}
  const mio=Object.keys(s.en).filter(c=>s.pide[s.en[c]]),no=new Set(Object.keys(s.en).filter(c=>!s.pide[s.en[c]]));if(mio.length!==s.n)mal++;
  if(v<250){/* minimo de saltos: posicion + lo recogido */const ini=[p,0],vi=new Set([p+'|0']);let c=[ini],t=0,ok=0;while(c.length&&!ok){const g=[];for(const[q,m]of c){for(const z of R.saltos(q)){if(no.has(''+z))continue;const i=mio.indexOf(''+z),n=i<0?m:m|1<<i;if(n===(1<<mio.length)-1&&''+z===''+s.horno){ok=1;break}const h=z+'|'+n;if(!vi.has(h)){vi.add(h);g.push([z,n])}}if(ok)break}t++;c=g}if(!ok)mal++;mx=Math.max(mx,t);su+=t}}
 console.log('pedido',k+1,'saltos: media',(su/250).toFixed(1),'maximo',mx,'paciencia',R.PED[k][3]+' s')}
console.log(mal?'MAL '+mal:'TODO BIEN');process.exit(mal?1:0);
