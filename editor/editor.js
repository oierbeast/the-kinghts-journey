(()=>{'use strict';
const N=56,HX=96,HY=48,LV=46,$=q=>document.querySelector(q),PZ=window.PIEZAS;
// las casas ya no son dibujos: solo un tamano y una semilla, y se montan por trozos
const VI=[[3,1],[3,2],[3,2],[3,3],[3,4],[3,5],[3,6],[3,1],[1,3],[2,3],[2,3],[3,3],[4,3],[5,3],[6,3],[1,3],[4,4],[2,2],[2,2]];for(const n in PZ)if(PZ[n].c=='casa')delete PZ[n];
for(const[a,b]of[[1,2],[2,1],[1,3],[3,1],[2,2],[2,3],[3,2],[2,4],[4,2],[3,3],[3,4],[4,3],[3,5],[5,3],[4,4],[3,6],[6,3]])PZ['c'+a+'x'+b]={t:`Casa ${a}×${b}`,c:'casa',k:[a,b]};
Object.assign(PZ,FERIA.PZF);const PINT=FERIA.PINT;
const HE=new Map;function hecha(o){const p=PZ[o.n].k,v=veta(o.i,o.j)?1:0,k=o.n+','+o.s+','+o.p+','+nr.imper+','+nr.apaga+','+v;let q=HE.get(k);if(!q){if(HE.size>260)HE.delete(HE.keys().next().value);q=CASA(p[0],p[1],o.p,o.s,nr.imper,IM,nr.apaga?v?{v:[0,.35,.6,.8,.95][nr.apaga],o:[0,.38,.56,.7,.82][nr.apaga]}:{v:[0,.12,.24,.34,.45][nr.apaga],o:[0,.08,.15,.22,.3][nr.apaga]}:null);HE.set(k,q)}return q}
// tiles nuevos: quita uno de aqui y vuelve el viejo (los dos estan en s/)
const NUE={acera:'-2',asfalto:'-2',franja:'-2',adoquin:'-2',plaza:'-2'};
const MAT=['agua','asfalto','acera','plaza','marfil','noche','madera','hierba','morada','solar','adoquin','vacio'];
const NM={agua:'Agua',asfalto:'Asfalto',acera:'Acera',plaza:'Losa',ajedrez:'Ajedrez',madera:'Madera',hierba:'Hierba',morada:'Morada',solar:'Solar',adoquin:'Adoquín',vacio:'Nada'};
const [AG,AS,AC,PL,MA,NO,WO,HI,MO,SO,AD,VA]=MAT.map((_,i)=>i);
const cv=$('#c'),g=cv.getContext('2d');let W=1,H=1,D=1;
let m=new Uint8Array(N*N),h=new Uint8Array(N*N),es=new Uint8Array(N*N),ob=[]; // suelo, altura, escalera (1..4 = hacia donde sube), cosas {n,i,j}
let cam={x:0,y:N*HY,z:.2};
const R=[['farolas','Farolas','En la fila del bordillo y en el centro de la casilla. Una cada…',4,'n',3,8],['gente','Tamaño del caballo y la gente','En 3 son un poco más bajos que una puerta. De 1 a 5.',3,'n',1,5],['gentio','Cuánta gente','Vecinos de paso, además de los que coloques tú. De 0 a 4.',2,'n',0,4],['tren','Tren elevado','Pasa de vez en cuando por detrás de las casas.',1],['apaga','Edificios de relleno apagados','Los de abajo, en penumbra; los de detrás, solo un poco. De 0 a 4.',0,'n',0,4],['imper','Imperfección','Grietas, charcos, hojas, papeles, hierba que se sale, callejones y farolas fundidas. De 0 a 3.',2,'n',0,3],['arboles','Árboles','Entre dos farolas, y nunca delante de un edificio importante.',1],['semaforos','Semáforos','Solo en las esquinas. Al colocar todo, dos por cruce, una enfrente de la otra.',1],['puertas','Puertas y escaleras','No se pone nada delante de una puerta importante ni de una escalera.',1],['bancos','Bancos y papeleras','Al lado de una farola. La papelera, junto al banco.',1],['pasos','Pasos de cebra','Salen solos en cada cruce, y no se pone nada delante.',1],['libre','Paso libre','La fila pegada a las casas se queda vacía para andar.',1],['vecinas','Casas distintas','Dos casas pegadas no comparten ni color ni estilo.',1]];
let nr={};R.forEach(r=>nr[r[0]]=r[3]);nr.marco=0;
{const p=PZ.skins;for(const k of['w','h','x','y'])p[k]*=1.1}
const id=(i,j)=>i*N+j,en=(i,j)=>i>=0&&j>=0&&i<N&&j<N,M=(i,j)=>en(i,j)&&m[id(i,j)]!=VA?m[id(i,j)]:-1,HH=(i,j)=>en(i,j)?h[id(i,j)]:0;
const DI=[[-1,0],[0,-1],[1,0],[0,1]],hs=(i,j,k=0)=>{let v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
const IM={};function img(n,s){return new Promise(r=>{const i=new Image;i.onload=()=>{IM[n]=i;r()};i.onerror=()=>r();i.src=s})}
// ---------- lo que se deduce solo
let OC=new Int32Array(N*N),CR=new Uint8Array(N*N),orden=[],mal=[];
function calle(i,j){let a=0,b=0,x;for(x=i;M(x,j)==AS;x--)a++;for(x=i+1;M(x,j)==AS;x++)a++;for(x=j;M(i,x)==AS;x--)b++;for(x=j+1;M(i,x)==AS;x++)b++;return [a,b]}
let ca=[],au=false;
// caballo y vecinos: su altura sale de la puerta (95)
let TL=0;function talla(){if(TL==nr.gente)return;TL=nr.gente;const a=[0,56,70,84,104,128][TL]||84;for(const n in PZ){const p=PZ[n];if(!p.g)continue;p.h=a*(n=='caballo'?1.17:1);p.w=p.h*p.r;p.x=p.w/2;p.y=p.h*.95;delete SO_[n]}}
function deduce(){talla();
  OC.fill(-1);ob.forEach((o,k)=>{const p=PZ[o.n].k;for(let a=0;a<p[0];a++)for(let b=0;b<p[1];b++)if(en(o.i+a,o.j+b))OC[id(o.i+a,o.j+b)]=k});
  ca=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)ca.push(m[id(i,j)]==AS?calle(i,j):null);
  CR.fill(0); // 1 = cruce, 2 = paso en calle que va por i, 3 = paso en calle que va por j
  const cz=(i,j)=>{const c=en(i,j)&&ca[id(i,j)];return c&&c[0]>4&&c[1]>4};
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=ca[id(i,j)];if(!c)continue;if(cz(i,j))CR[id(i,j)]=1;else if(nr.pasos){if(c[0]>c[1]&&((cz(i-2,j)&&!cz(i-1,j))||(cz(i+2,j)&&!cz(i+1,j))))CR[id(i,j)]=2;if(c[1]>c[0]&&((cz(i,j-2)&&!cz(i,j-1))||(cz(i,j+2)&&!cz(i,j+1))))CR[id(i,j)]=3}}
  ordena();mal=ob.map((o,k)=>porque(o.n,o.i,o.j,k)).map((r,k)=>r&&[k,r]).filter(Boolean)
}
function ordena(){baseO=null; // de atras a delante; el suelo alto que tapa lo de detras tambien entra
  const L=ob.map((o,k)=>{const p=PZ[o.n].k;return{k,a:o.i,b:o.j,c:o.i+p[0],d:o.j+p[1],v:0}});
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const q=HH(i,j);if(q&&(HH(i-1,j)<q||HH(i,j-1)<q||HH(i-1,j-1)<q||HH(i-2,j)<q||HH(i,j-2)<q))L.push({k:-1,a:i,b:j,c:i+1,d:j+1,v:0})}
  L.sort((p,q)=>p.a+p.b-q.a-q.b);const S=[];
  const ce=L.map(p=>L.filter(q=>q!==p&&(q.c<=p.a||q.d<=p.b)&&!(p.c<=q.a||p.d<=q.b)&&p.a-p.d-3<q.c-q.b&&p.c-p.b+3>q.a-q.d));L.forEach((p,i)=>p.n=i);
  const vi=p=>{if(p.v)return;p.v=1;ce[p.n].forEach(vi);S.push(p)};L.forEach(vi);orden=S}
// ---------- NORMAS: devuelve por que una cosa NO puede ir ahi ('' = puede)
const paso=(i,j)=>DI.some(([a,b])=>en(i+a,j+b)&&CR[id(i+a,j+b)]>1),casaAl=(i,j)=>DI.some(([a,b])=>{const k=en(i+a,j+b)?OC[id(i+a,j+b)]:-1;return k>=0&&PZ[ob[k].n].c!='obj'}),bord=(i,j)=>DI.filter(([a,b])=>M(i+a,j+b)==AS).length;
function tapa(i,j){for(let d=1;d<6;d++)for(const[a,b]of[[d,0],[0,d],[d,d],[d,d-1],[d-1,d]]){const k=en(i-a,j-b)?OC[id(i-a,j-b)]:-1;if(k>=0&&PZ[ob[k].n].c=='grande')return true}return false}
function puerta(i,j){for(const o of ob){const p=PZ[o.n];if(p.c!='grande')continue;const a=i-o.i-p.k[0],b=j-o.j-p.k[1],r=o.n=='cine'?4:2;const l=o.n=='cine'?7:2;if(a>=-r&&b>=-r&&a<l&&b<l&&(a>=0||b>=0)&&(l<3||Math.abs(a-b)<6))return true}for(let d=1;d<4;d++)for(const[a,b]of DI){const x=i+a*d,y=j+b*d;if(en(x,y)&&es[id(x,y)]&&HH(x,y)==HH(i,j)&&(es[id(x,y)]%2==1)==(a!=0))return true}return false}
const ARB=['olmo','arce','ginkgo','cerezo','roble','pino'],FA=n=>n.startsWith('farola');
function porque(n,i,j,yo=-1){
  const p=PZ[n],q0=HH(i,j);
  for(let a=0;a<p.k[0];a++)for(let b=0;b<p.k[1];b++){const x=i+a,y=j+b;if(!en(x,y))return'Se sale del mapa';const o=OC[id(x,y)];if(o>=0&&o!=yo&&!(p.c!='obj'&&PZ[ob[o].n].g))return'Ahí ya hay algo';if(m[id(x,y)]==VA)return'Ahí no hay suelo';if(m[id(x,y)]==AG)return'Ahí hay agua';if(m[id(x,y)]==AS&&!p.g)return'Eso es carretera';if(HH(x,y)!=q0)return'El suelo no está a la misma altura';if(es[id(x,y)])return'Ahí hay una escalera'}
  if(p.c!='obj'||p.g)return'';
  for(let a=0;a<p.k[0];a++)for(let b=0;b<p.k[1];b++){const x=i+a,y=j+b,t=m[id(x,y)];if(t==MA||t==NO)return'El tablero se queda limpio';if(nr.pasos&&paso(x,y)&&n!='semaforo')return'Tapa un paso de cebra';if(nr.puertas&&n!='semaforo'&&puerta(x,y))return'Tapa una puerta o una escalera';if(nr.libre&&t==AC&&casaAl(x,y)&&!bord(x,y))return'Esa fila es para andar'}
  if(n=='semaforo'){if(nr.semaforos&&bord(i,j)<2)return'Los semáforos van en las esquinas'}
  else if(m[id(i,j)]==AC&&bord(i,j)>1)return'Las esquinas quedan para el semáforo';
  if(FA(n)){if(m[id(i,j)]==AC&&nr.farolas&&!bord(i,j))return'La farola va en la fila del bordillo';for(const[k,o]of ob.entries())if(k!=yo&&FA(o.n)&&Math.max(Math.abs(o.i-i),Math.abs(o.j-j))<Math.min(3,nr.farolas))return'Hay otra farola demasiado cerca'}
  if(ARB.includes(n)){if(yo<0&&au&&ob.some(o=>ARB.includes(o.n)&&o.i-o.j==i-j&&Math.abs(o.i-i)<4))return'-';if(nr.arboles&&tapa(i,j))return'El árbol taparía un edificio importante';for(const[k,o]of ob.entries())if(k!=yo&&(ARB.includes(o.n)||FA(o.n))&&Math.max(Math.abs(o.i-i),Math.abs(o.j-j))<2)return'Está demasiado pegado a otro árbol o farola'}
  return''}
const vecinas=(n,i,j,yo=-1)=>{const p=PZ[n].k;return ob.filter((o,k)=>{if(k==yo||PZ[o.n].c!='casa')return false;const z=PZ[o.n].k;return i<=o.i+z[0]&&o.i<=i+p[0]&&j<=o.j+z[1]&&o.j<=j+p[1]})};
let sem=1;function semilla(n,i,j,yo){const v=nr.vecinas?vecinas(n,i,j,yo).map(o=>CASA.ficha(o.s)):[];let B=1,e=99;for(let q=0;q<40;q++){sem=(sem*1103515245+12345)%2147483648;const s=sem%99991,f=CASA.ficha(s),c=v.filter(a=>a.p==f.p).length*2+v.filter(a=>a.e==f.e).length;if(c<e){e=c;B=s}if(!c)break}return B}
function pon(n,i,j,pi){const r=porque(n,i,j);if(r)return r;const nu={n,i,j};if(PZ[n].c=='casa'){nu.s=semilla(n,i,j);nu.p=pi??2+Math.floor(hs(nu.s,1)*4)}ob.push(nu);const p=PZ[n].k;for(let a=0;a<p[0];a++)for(let b=0;b<p[1];b++)OC[id(i+a,j+b)]=ob.length-1;return''}
function cerca(n,i,j){let B=null,e=9;for(let a=-3;a<4;a++)for(let b=-3;b<4;b++){const d=Math.hypot(a,b);if(d<e&&!porque(n,i+a,j+b)){e=d;B=[i+a,j+b]}}return B}
// coloca todo segun las normas
const GEN=Object.keys(PZ).filter(n=>PZ[n].g&&n!='caballo'),AU=new Set([...GEN,'farola','farola2','farola3','semaforo',...ARB,'arbusto','banco','bancob','papelera','boca','buzon','bolsas','flores']);
function coloca(){
  ob=ob.filter(o=>!AU.has(o.n));deduce();au=true;const P=nr.farolas;
  const pl=(n,i,j)=>!pon(n,i,j);
  if(nr.semaforos)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(M(i,j)==AC&&bord(i,j)==2&&[[1,-1],[-1,1]].some(([a,b])=>en(i+a,j+b)&&CR[id(i+a,j+b)]==1))pl('semaforo',i,j);
  const tr=[];// tramos rectos de bordillo
  for(const[a,b]of DI){const v=a?[0,1]:[1,0];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const ok=(x,y)=>M(x,y)==AC&&M(x+a,y+b)==AS&&bord(x,y)==1;if(!ok(i,j)||ok(i-v[0],j-v[1]))continue;const t=[];let x=i,y=j;while(ok(x,y)){if(!paso(x,y))t.push([x,y]);x+=v[0];y+=v[1]}if(t.length)tr.push({t,a,b,v})}}
  if(P)for(const r of tr){const L=r.t.length,k=Math.max(1,Math.floor((L-1)/P)+1),s=Math.floor((L-1-(k-1)*P)/2);r.f=[];for(let q=0;q<k;q++){const e=s+q*P;if(pl('farola',...r.t[e]))r.f.push(e)}}
  tr.forEach((r,q)=>{const F=r.f||[];
    if(nr.arboles)for(let e=0;e<F.length;e++){const c=F[e]+Math.round(P/2);if(r.t[c]&&!(nr.marco&&r.a+r.b<0)&&hs(q,e,31)>.1*nr.imper&&HH(r.t[c][0]-r.a*2,r.t[c][1]-r.b*2)<1)pl(ARB[Math.floor(hs(q,e,3)*5)],...r.t[c])}
    if(nr.bancos)F.forEach((f,e)=>{const u=hs(q,e,8);if(!r.t[f+1])return;if(r.v[1]&&u<.6){pl(r.a<0?'banco':'bancob',...r.t[f+1]);if(r.t[f-1])pl('papelera',...r.t[f-1])}else if(u<.3)pl('boca',...r.t[f+1]);else if(u<.45)pl('buzon',...r.t[f+1]);else if(u<.75)pl('papelera',...r.t[f+1])})});
  if(P)for(let i=0;i<N;i++)for(let j=0;j<N;j++){const T=(a,b)=>{const t=M(i+a,j+b);return t==MA||t==NO};if(M(i,j)==PL&&!DI.some(([a,b])=>T(a,b))&&[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>T(a,b)))pl('farola2',i,j)}
  // plaza y paseo: farolas en fila, pegadas al borde pero una casilla hacia dentro
  if(P)for(const[mt,n]of[[PL,'farola2'],[WO,'farola3']])for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(M(i,j)!=mt||es[id(i,j)])continue;const bo=DI.some(([a,b])=>M(i+a,j+b)!=mt);if(!bo||DI.some(([a,b])=>en(i+a,j+b)&&es[id(i+a,j+b)]))continue;if(mt==WO&&!DI.some(([a,b])=>M(i+a,j+b)==HI))continue;if((i+j)%P==0||bo&&DI.filter(([a,b])=>M(i+a,j+b)!=mt).length>1){let c=false;for(const o of ob)if(FA(o.n)&&Math.max(Math.abs(o.i-i),Math.abs(o.j-j))<P)c=true;if(!c)pl(n,i,j)}}
  if(P)for(let i=2;i<N-2;i++)for(let j=2;j<N-2;j++)if(M(i,j)==PL&&!DI.some(([a,b])=>M(i+a*2,j+b*2)!=PL||M(i+a,j+b)!=PL)&&!ob.some(o=>FA(o.n)&&Math.max(Math.abs(o.i-i),Math.abs(o.j-j))<P+1))pl('farola2',i,j);
  if(nr.arboles)for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(M(i,j)!=HI)continue;const u=hs(i,j,5);if(u<.17)pl(ARB[Math.floor(hs(i,j,6)*6)],i,j);else if(u<.27)pl('arbusto',i,j);else if(u<.32)pl('flores',i,j)}
  // gente: por la fila de andar, la plaza y el paseo
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const t=M(i,j),u=hs(i,j,200),q=t==AC&&!bord(i,j)&&casaAl(i,j)?.085:t==PL||t==AD?.055:t==WO?.05:0;if(u<q&&!veta(i,j)&&!es[id(i,j)]&&!ob.some(o=>o.n=='cine'&&i-o.i<10&&j-o.j<10&&i>=o.i-1&&j>=o.j-1))pl(GEN[Math.floor(hs(i,j,201)*GEN.length)],i,j)}
  au=false;deduce()}
// llena un solar de casas pegadas: altas detras, bajas delante
function llena(i0,j0,se=1){const z=[],v=new Set,q=[[i0,j0]];while(q.length){const[i,j]=q.pop(),k=id(i,j);if(!en(i,j)||v.has(k)||m[k]!=SO||OC[k]>=0)continue;v.add(k);z.push([i,j]);DI.forEach(([a,b])=>q.push([i+a,j+b]))}
  if(!z.length)return 0;const C=Object.keys(PZ).filter(n=>PZ[n].c=='casa');let c=0;const mx=Math.max(...z.map(p=>p[0]+p[1])),mi=Math.min(...z.map(p=>p[0]+p[1]));z.sort((p,q)=>p[0]+p[1]-q[0]-q[1]||p[0]-q[0]);
  const I=z.map(p=>p[0]),J=z.map(p=>p[1]),bi=[Math.min(...I),Math.max(...I)],bj=[Math.min(...J),Math.max(...J)],li=bi[1]-bi[0]+1,lj=bj[1]-bj[0]+1,im=nr.imper;let cal=()=>false;
  if(im&&Math.max(li,lj)>=9){const q=Math.floor((.35+hs(se,li,lj)*.35)*Math.max(li,lj));cal=li>lj?(i,j)=>i==bi[0]+q:(i,j)=>j==bj[0]+q} // callejon
  const us={};for(const[i,j]of z){if(OC[id(i,j)]>=0||cal(i,j))continue;const t=(i+j-mi)/(mx-mi+1);const L=C.filter(n=>{const k=PZ[n].k;for(let a=0;a<k[0];a++)for(let b=0;b<k[1];b++)if(M(i+a,j+b)!=SO||cal(i+a,j+b))return false;return!porque(n,i,j)});if(!L.length)continue;
    let B,e=-1e9;for(const n of L){const k=PZ[n].k,q=vecinas(n,i,j).some(o=>o.n==n)?.6:0,s=Math.min(9,k[0]*k[1])*.09-(us[n]||0)*.5-(nr.vecinas?q:0)+hs(i*7+se,j,k[0]*7+k[1])*(.5+im*.25);if(s>e){e=s;B=n}}
    const u=hs(i+se,j,41);let pi=Math.round(1.7+(1-t)*3.7+(u-.5)*im*(nr.marco?3.3:1.8));if(hs(i,j+se,42)<.05*im)pi+=2;pon(B,i,j,Math.max(1,Math.min(8,pi)));us[B]=(us[B]||0)+1;c++}
  return c}
// ---------- ciudad de ejemplo
function ejemplo(){m.fill(AC);h.fill(0);es.fill(0);ob=[];const f=(a,b,c,d,t)=>{for(let i=a;i<=c;i++)for(let j=b;j<=d;j++)if(en(i,j))m[id(i,j)]=t};
  nr.tren=1;nr.marco=0;nr.apaga=0;sem=4242;m.fill(VA);f(0,0,44,39,AC);
  f(28,0,29,39,AS);f(0,28,44,29,AS);
  // plaza en U: cine al fondo, Pizza a un lado, Skins al otro, tablero en medio
  f(4,4,25,25,PL);f(0,0,3,11,SO);f(4,0,11,3,SO);f(0,12,8,14,AD);f(12,0,13,11,AD);
  f(0,15,3,18,SO);f(0,19,8,21,AD);f(0,22,12,25,AD);f(14,0,25,6,SO);f(14,7,17,8,SO);f(23,7,25,8,SO);
  for(let i=15;i<25;i++)for(let j=15;j<25;j++){h[id(i,j)]=1;if(i>15&&i<24&&j>15&&j<24)m[id(i,j)]=(i+j)%2?NO:MA}
  for(let k=18;k<22;k++){es[id(25,k)]=1;es[id(k,25)]=2;es[id(14,k)]=3;es[id(k,14)]=4}
  // derecha: el Donut con su terraza, y el laberinto de setos
  f(32,0,42,5,SO);f(32,6,42,12,PL);f(32,13,42,37,HI);
  const LA=[32,14,11],mu=new Uint8Array(121).fill(1),pi=[[1,1]];mu[12]=0;let sl=77;const az=()=>(sl=(sl*1103515245+12345)%2147483648)/2147483648;
  while(pi.length){const[a,b]=pi[pi.length-1],V=DI.map(([x,y])=>[a+x*2,b+y*2,a+x,b+y]).filter(([x,y])=>x>0&&y>0&&x<10&&y<10&&mu[x*11+y]);if(!V.length){pi.pop();continue}const v=V[Math.floor(az()*V.length)];mu[v[0]*11+v[1]]=mu[v[2]*11+v[3]]=0;pi.push([v[0],v[1]])}
  mu[1]=0;mu[9*11+10]=0;for(const k of[4,5,6])for(const l of[4,5,6])mu[k*11+l]=0; // entrada, salida y claro en el centro
  for(let a=0;a<11;a++)for(let b=0;b<11;b++)m[id(LA[0]+a,LA[1]+b)]=AD;
  f(32,26,42,27,PL);f(32,28,42,29,HI);
  // izquierda: estanque con puente
  f(0,32,9,37,SO);f(10,32,12,37,PL);f(13,32,42,37,HI);for(let i=13;i<29;i++)for(let j=32;j<38;j++){const u=(i-20.5)/6.3,v=(j-34.4+Math.sin(i*.9)*.5)/2.3;if(u*u+v*v<1)m[id(i,j)]=AG}f(20,32,21,37,WO);
  // feria en la punta
  f(30,30,42,37,PL);f(31,31,42,37,AD);f(36,30,42,30,HI);
  f(43,0,44,39,WO);f(0,38,44,39,WO);f(45,0,48,43,AG);f(0,40,48,43,AG);f(45,26,48,27,WO);
  deduce();const e=(n,i,j,p)=>{if(pon(n,i,j,p)){const c=cerca(n,i,j);if(c)pon(n,...c,p)}};for(let a=0;a<11;a++)for(let b=0;b<11;b++)if(mu[a*11+b])pon('seto',LA[0]+a,LA[1]+b);
  e('cine',4,4);e('caballo',13,13);e('pizza',4,15);e('skins',23,9);e('teatro',18,7);e('hotel',1,22);e('rey',0,32);e('cristal',18,0);e('donut',34,6);e('fuente',8,20);e('metro',25,14);e('perritos',26,21);e('quiosco',40,9);
  e('noria',36,31);e('carrusel',31,33);e('puesto',36,35);e('puesto',39,35);e('puesto',40,37);for(const[x,y]of[[31,31],[35,34],[31,37],[35,37],[42,34],[39,37]])e('poste',x,y);
  for(const[x,y]of[[3,19],[7,19],[5,21],[9,14],[11,18]])e('poste',x,y);for(const[x,y]of[[5,19],[4,20],[6,20],[7,21],[9,15],[9,17],[10,16]])e('mesa',x,y);['g1','g11','g5','g17','g9','g14','g2','g15','g19','g3'].forEach((n,k)=>e(n,[34,35,33,38,41,37,34,40,33,39][k],[31,36,36,33,34,36,35,36,37,34][k]));for(const[n,x,y]of[['g17',6,19],['g11',8,17],['g8',10,15],['g1',5,20]])e(n,x,y);
  for(const[a,b]of[[1,1],[6,1],[2,24],[2,16],[15,1],[24,8],[36,3],[8,36]])llena(a,b,3);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(M(i,j)==SO&&OC[id(i,j)]<0&&(i+j)%3==0)llena(i,j,5);coloca()}
function mapaH(){const f=(a,b,c,d,t)=>{for(let i=a;i<=c;i++)for(let j=b;j<=d;j++)if(en(i,j))m[id(i,j)]=t};nr.tren=1;nr.marco=1;nr.apaga=3;sem=777;m.fill(VA);h.fill(0);es.fill(0);ob=[];
  f(0,0,42,40,AC);f(17,15,18,40,AS);f(17,15,42,16,AS);
  // detras: casas a lo largo de todo el fondo
  f(0,0,8,11,SO);f(9,0,16,3,SO);f(0,12,4,26,SO);f(5,12,16,12,AD);f(5,13,14,26,PL);f(5,20,14,26,AD);f(9,12,16,14,PL);f(15,13,16,14,PL);f(17,4,18,13,AD);
  f(0,27,8,40,SO);f(9,31,13,40,SO);f(9,27,13,30,PL);f(19,0,22,5,SO);f(19,6,22,11,AD);f(23,0,42,11,SO);f(9,4,16,11,PL);f(17,4,18,11,AD);
  // delante: manzanas que solo se ven por arriba
  f(22,20,42,40,SO);
  deduce();const e=(n,i,j,p)=>{if(pon(n,i,j,p)){const c=cerca(n,i,j);if(c)pon(n,...c,p)}};
  e('cine',9,4);e('pizza',5,13);e('skins',6,21);e('teatro',23,7);e('donut',33,6);e('cristal',26,0);e('rey',1,31);e('hotel',9,32);e('caballo',16,14);e('fuente',11,21);
  for(const[x,y]of[[9,18],[11,18],[9,20],[13,16],[13,19]])e('poste',x,y);for(const[x,y]of[[9,19],[10,19],[10,18],[12,20],[12,15],[13,15],[12,16]])e('mesa',x,y);
  // tejados de delante: cuanto mas cerca de la calle, mas bajos
  const Z=[];for(let i=22;i<=42;i++)for(let j=20;j<=40;j++)Z.push([i,j]);Z.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);const C=Object.keys(PZ).filter(n=>PZ[n].c=='casa');for(const[i,j]of Z){if(OC[id(i,j)]>=0)continue;const ga=Math.min(i-19,j-17),mx=Math.max(1,Math.floor((ga*96-195)/124)),L=C.filter(n=>{const k=PZ[n].k;return i+k[0]<=43&&j+k[1]<=41&&(ga>5||k[0]*k[1]<=6)&&!porque(n,i,j)});if(!L.length)continue;L.sort((a,b)=>PZ[b].k[0]*PZ[b].k[1]*.05+hs(i,j,b.charCodeAt(1)*9+b.charCodeAt(3))*1.5-PZ[a].k[0]*PZ[a].k[1]*.05-hs(i,j,a.charCodeAt(1)*9+a.charCodeAt(3))*1.5);pon(L[0],i,j,Math.min(8,Math.max(0,ga<5?(hs(i,j,9)<.5?0:1):Math.round(1+(mx-1)*(hs(i,j,7)<.3?.15+hs(i,j,8)*.3:.55+hs(i,j,8)*.45)))))}
  for(const[a,b]of[[1,1],[10,1],[1,14],[1,24],[2,38],[20,1],[36,1],[12,38],[24,1]])llena(a,b,3);for(let i=0;i<22;i++)for(let j=0;j<=40;j++)if(M(i,j)==SO&&OC[id(i,j)]<0)llena(i,j,5);for(let i=22;i<=42;i++)for(let j=0;j<12;j++)if(M(i,j)==SO&&OC[id(i,j)]<0)llena(i,j,5);coloca()}
// ---------- dibujo
const sx=(i,j)=>(i-j)*HX,sy=(i,j,z=0)=>(i+j)*HY-z*LV;
function tex(c,n,i,j,z){const t=IM['s-'+n];if(t)c.drawImage(t,(i&3)*240,(j&3)*120,240,120,sx(i,j)-HX-.7,sy(i,j,z)-.7,2*HX+1.4,2*HY+1.4)}
const suelo=(c,i,j,z)=>c.transform(HX,HY,-HX,HY,sx(i,j),sy(i,j,z));
function pol(c,q,f){c.beginPath();q.forEach((p,k)=>c[k?'lineTo':'moveTo'](sx(p[0],p[1]),sy(p[0],p[1],p[2])));c.closePath();c.fillStyle=f;c.fill()}
function caja(c,a,b,d,e,z0,z1,t,l,r){pol(c,[[a,e,z1],[d,e,z1],[d,e,z0],[a,e,z0]],l);pol(c,[[d,b,z1],[d,e,z1],[d,e,z0],[d,b,z0]],r);pol(c,[[a,b,z1],[d,b,z1],[d,e,z1],[a,e,z1]],t)}
function muro(c,i,j,d,z1,z0){const t=IM['s-muro'];if(!t)return;c.save();if(d)c.transform(HX/120,-HY/120,0,1,sx(i+1,j+1),sy(i+1,j+1,z1));else c.transform(HX/120,HY/120,0,1,sx(i,j+1),sy(i,j+1,z1));const al=(z1-z0)*LV;c.drawImage(t,0,0,240,Math.min(192,al*2),0,0,120.6,al+.6);c.fillStyle=d?'rgba(20,14,50,.42)':'rgba(20,14,50,.16)';c.fillRect(0,0,120.6,al+.6);c.fillStyle='#cfc4c0';c.fillRect(0,-2,120.6,7);c.restore()}
const TOH={olmo:['#6d8f45','#4f7a3e'],arce:['#d2622c','#a9482a'],ginkgo:['#e5b63c','#c99428'],cerezo:['#eaa6c4','#d781a8'],roble:['#5f8a48','#8a8a3e']};
function vida(c,i,j,z){const k=id(i,j),t=m[k],im=nr.imper,u=q=>hs(i,j,q);if(!im||es[k])return;const p=(a,b)=>[sx(i+a,j+b),sy(i+a,j+b,z)],ju=t==MA||t==NO;
  if(t!=HI&&t!=AG&&t!=AS&&!ju)DI.forEach(([a,b],d)=>{if(M(i+a,j+b)!=HI||HH(i+a,j+b)!=z)return;c.save();c.beginPath();const P=(s,v)=>a?p(a<0?v:1-v,s):p(s,b<0?v:1-v);c.moveTo(...P(0,-.02));for(let q=0;q<=8;q++)c.lineTo(...P(q/8,.03+hs(i*9+q,j*9+q,50+d)*.075*(1+im)));c.lineTo(...P(1,-.02));c.closePath();c.clip();tex(c,'hierba',i+a,j+b,z);c.drawImage(IM['s-hierba'],(i&3)*240,(j&3)*120,240,120,sx(i,j)-HX,sy(i,j,z),2*HX,2*HY);c.restore()});
  c.save();suelo(c,i,j,t==AS?z-.21:z);
  if(t==AS&&CR[k]<2){if(u(60)<.07*im){const w=.35+u(61)*.6,l=.35+u(62)*.5;c.fillStyle='rgba(28,28,42,.42)';c.fillRect(.02,.1,w,l);c.lineWidth=.018;c.strokeStyle='rgba(10,8,24,.5)';c.strokeRect(.02,.1,w,l)}
    if(u(63)<.035*im){const x=.3+u(64)*.4,y=.3+u(65)*.4;c.beginPath();for(let q=0;q<14;q++){const a=q/14*6.283,d=.2+hs(i+q,j,66)*.12;c[q?'lineTo':'moveTo'](x+Math.cos(a)*d*1.3,y+Math.sin(a)*d)}c.closePath();c.fillStyle='#7f95d2';c.globalAlpha=.75;c.fill();c.lineWidth=.02;c.strokeStyle='#c5d3f5';c.globalAlpha=.4;c.stroke();c.globalAlpha=.55;c.fillStyle='#e6edff';c.beginPath();c.ellipse(x-.06,y-.06,.12,.03,-.8,0,7);c.fill();c.globalAlpha=1}
    else if(u(67)<.05*im){const g=c.createRadialGradient(.5,.5,0,.5,.5,.34);g.addColorStop(0,'rgba(12,8,22,.55)');g.addColorStop(1,'rgba(12,8,22,0)');c.fillStyle=g;c.fillRect(.1,.1,.8,.8)}}
  if(t==AC||t==PL||t==SO||t==AD){if(t==AC&&!NUE.acera&&!bord(i,j)&&u(70)<.09*im){const a=u(71)<.5?0:.5,b=u(72)<.5?0:.5;c.fillStyle=u(73)<.5?'rgba(245,235,225,.20)':'rgba(40,30,60,.26)';c.fillRect(a+.01,b+.01,.48,.48)}
    if(u(74)<.04*im){c.save();c.translate(.5,.5);c.rotate(Math.floor(u(69)*4)*Math.PI/2);c.translate(-.5,-.5);let x=u(75)*.5,y=0;c.beginPath();c.moveTo(x,y);for(let q=0;q<6;q++){x+=.04+hs(i,j,80+q)*.14;y+=.1+hs(i,j,90+q)*.1;c.lineTo(x,y);if(q==3){c.moveTo(x,y);c.lineTo(x-.14,y+.13);c.moveTo(x,y)}}c.lineWidth=.014;c.strokeStyle='rgba(24,16,40,.3)';c.stroke();c.restore()}
    if(u(76)<.06*im){const g=c.createRadialGradient(.5,.5,0,.5,.5,.45);g.addColorStop(0,'rgba(30,20,46,.32)');g.addColorStop(1,'rgba(30,20,46,0)');c.fillStyle=g;c.fillRect(0,0,1,1)}
    if(t!=PL&&u(77)<.045*im&&OC[k]<0){c.translate(.25+u(78)*.5,.25+u(79)*.5);c.rotate(u(80)*6);c.fillStyle='#e9e4ea';c.fillRect(-.09,-.06,.18,.12);c.fillStyle='rgba(60,50,90,.5)';for(let q=0;q<3;q++)c.fillRect(-.07,-.04+q*.035,.12,.012)}}
  c.restore();
  // hojas del color del arbol que tienen cerca
  if(t!=AG&&!ju)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const o=en(i+a,j+b)&&ob[OC[id(i+a,j+b)]],h_=o&&TOH[o.n];if(!h_)continue;for(let q=0;q<(a||b?2:4)*im;q++){const[x,y]=p(hs(i*3+q,j,100+a),hs(i,j*3+q,110+b));c.save();c.translate(x,y);c.scale(1,.55);c.rotate(q*2.1+a);c.fillStyle=h_[q%2];c.beginPath();c.ellipse(0,0,5.5,3,0,0,7);c.fill();c.restore()}}
  // hierbajos en el bordillo y cajas en el callejon
  if(t==AC&&bord(i,j)&&u(120)<.07*im&&OC[k]<0)for(let q=0;q<6;q++){const[x,y]=p(.2+u(121)*.4+q*.02,.2+u(122)*.4);c.strokeStyle=q%2?'#6f9a55':'#4d7a45';c.lineWidth=2;c.beginPath();c.moveTo(x+q*3-8,y);c.lineTo(x+q*4.5-13,y-9-hs(i,q)*8);c.stroke()}
  if(t==SO&&OC[k]<0&&u(123)<.17*im&&casaAl(i,j)){const x=i+.18+u(124)*.2,y=j+.18+u(125)*.2;for(const[a,b,w,l,z0]of[[0,0,.34,.3,0],[.36,.06,.26,.26,0],[.06,.03,.24,.22,.5]]){caja(c,x+a,y+b,x+a+w,y+b+l,z+z0,z+z0+.5,'#c79a63','#a17646','#7d5937')}}}
function celda(c,i,j){if(m[id(i,j)]==VA)return;celda0(c,i,j);vida(c,i,j,h[id(i,j)])}
function celda0(c,i,j){const k=id(i,j),t=m[k],z=h[k];
  if(es[k]){const d=es[k]-1,S=5;for(let q=0;q<S;q++){const u=d<2?q:S-1-q,hh=(S-u)/(S+.0),A=u/S,B=(u+1)/S,al=d<2?hh:1-u/S;const zz=z+(d<2?(S-u)/S:(u+0)/S*0+(S-u)/S);
      if(d==0)caja(c,i+q/S,j,i+(q+1)/S,j+1,z,z+(S-q)/S,'#b9aeb0','#857a86','#6d6377');else if(d==1)caja(c,i,j+q/S,i+1,j+(q+1)/S,z,z+(S-q)/S,'#b9aeb0','#857a86','#6d6377');
      else if(d==2)caja(c,i+q/S,j,i+(q+1)/S,j+1,z,z+(q+1)/S,'#b9aeb0','#857a86','#6d6377');else caja(c,i,j+q/S,i+1,j+(q+1)/S,z,z+(q+1)/S,'#b9aeb0','#857a86','#6d6377')}return}
  const BO=.21,zg=t==AS?z-BO:t==AG?z-.55:z,bj=t==AC&&bord(i,j),u9=q=>hs(i,j,q);
  tex(c,bj?'franja':MAT[t],i,j,zg);
  c.save();suelo(c,i,j,zg);
  if(t==AS){const a=ca[k],x=CR[k],bl='rgba(232,228,236,.84)',am='rgba(240,186,66,.86)',L=a&&a[0]>a[1]?0:1;let y=0;if(a&&!x){if(!L)while(M(i,j-y-1)==AS)y++;else while(M(i-y-1,j)==AS)y++}
    const R=(p,q,w,l)=>L?c.fillRect(q,p,l,w):c.fillRect(p,q,w,l);
    // rodadas y canalillo de adoquin junto al bordillo
    if(!x&&a&&Math.max(...a)>4){c.fillStyle='rgba(10,8,24,.20)';R(0,.2,1,.17);R(0,.63,1,.17);c.fillStyle='rgba(200,205,235,.05)';R(0,.4,1,.2)}
    c.restore();for(let d=0;d<4;d++){const[p,q]=DI[d],n=M(i+p,j+q);if(n<2)continue;const w=.17,P=p?(p<0?[[0,0],[w,0],[w,1],[0,1]]:[[1-w,0],[1,0],[1,1],[1-w,1]]):(q<0?[[0,0],[1,0],[1,w],[0,w]]:[[0,1-w],[1,1-w],[1,1],[0,1]]);c.save();c.beginPath();P.forEach((v,e)=>c[e?'lineTo':'moveTo'](sx(i+v[0],j+v[1]),sy(i+v[0],j+v[1],zg)));c.clip();tex(c,'franja',i,j,zg);c.fillStyle='rgba(16,12,36,'+(d<2?.42:.24)+')';c.fillRect(sx(i,j)-HX,sy(i,j,zg),2*HX,2*HY);c.restore()}c.save();suelo(c,i,j,zg);
    if(x==2){c.fillStyle=bl;for(let q=0;q<4;q++)c.fillRect(.04,q/4+.05,.92,.145)}else if(x==3){c.fillStyle=bl;for(let q=0;q<4;q++)c.fillRect(q/4+.05,.04,.145,.92)}
    else if(!x&&a&&Math.max(...a)>4){const n=a[1-L];c.fillStyle=am;if(n%2==0&&y==n/2){R(0,.015,1,.028);R(0,.075,1,.028)}
      // linea de parar antes del paso de cebra
      const v=L?[0,1]:[1,0],P=e=>en(i+v[0]*e,j+v[1]*e)&&CR[id(i+v[0]*e,j+v[1]*e)]>1;c.fillStyle=bl;const alto=y>=n/2;if(P(1)&&(L?!alto:alto))R(.80,.08,.1,.86);if(P(-1)&&(L?alto:!alto))R(.10,.08,.1,.86);
      if(P(3)&&(L?!alto:alto)||P(-3)&&(L?alto:!alto)){const g=P(3)?1:-1;c.save();c.translate(.5,.5);if(L)c.transform(0,1,1,0,0,0);c.scale(g,1);c.globalAlpha=.8;c.fillRect(-.38,-.035,.5,.07);c.beginPath();c.moveTo(.4,0);c.lineTo(.1,-.15);c.lineTo(.1,.15);c.fill();c.restore()}}
    // pintura gastada
    if(x!=1){c.fillStyle='rgba(52,54,68,.62)';for(let q=0;q<7;q++)c.fillRect(u9(q+130)*.95,u9(q+140)*.95,.02+u9(q+150)*.09,.012+u9(q+160)*.03)}
    const u=u9(9);if(x<2&&u<.06){c.save();c.beginPath();c.arc(.5,.5,.23,0,7);c.fillStyle='rgba(10,8,22,.5)';c.fill();c.beginPath();c.arc(.49,.49,.2,0,7);c.fillStyle='#4a4b59';c.fill();c.lineWidth=.028;c.strokeStyle='#8d8c9b';c.stroke();c.lineWidth=.018;c.strokeStyle='#25242f';for(let q=0;q<3;q++){c.beginPath();c.arc(.49,.49,.05+q*.05,0,7);c.stroke()}for(let q=0;q<8;q++){c.beginPath();c.moveTo(.49+Math.cos(q*.785)*.05,.49+Math.sin(q*.785)*.05);c.lineTo(.49+Math.cos(q*.785)*.17,.49+Math.sin(q*.785)*.17);c.stroke()}c.restore()}
    // sumidero pegado al bordillo
    if(x<2&&u>.93)for(let d=0;d<4;d++){const[p,q]=DI[d];if(M(i+p,j+q)<2)continue;c.fillStyle='#14121f';const Q=p?[p<0?.02:.8,.25,.18,.5]:[.25,q<0?.02:.8,.5,.18];c.fillRect(...Q);c.lineWidth=.02;c.strokeStyle='#8a8998';c.strokeRect(...Q);c.beginPath();for(let e=1;e<7;e++)if(p){c.moveTo(Q[0],.25+e*.071);c.lineTo(Q[0]+.18,.25+e*.071)}else{c.moveTo(.25+e*.071,Q[1]);c.lineTo(.25+e*.071,Q[1]+.18)}c.stroke();break}
    // sombra que tira el bordillo
    const so=(x,y,l,a)=>{const g=c.createLinearGradient(0,0,x*l,y*l);g.addColorStop(0,`rgba(8,5,24,${a})`);g.addColorStop(.35,`rgba(8,5,24,${a*.5})`);g.addColorStop(1,'rgba(8,5,24,0)');c.fillStyle=g;c.fillRect(0,0,x?l:1,y?l:1)};if(M(i-1,j)>1)so(1,0,.24,.72);if(M(i,j-1)>1)so(0,1,.16,.55)
  }else if(t==AG){if(M(i-1,j)>0){c.fillStyle='rgba(6,6,30,.55)';c.fillRect(0,0,.2,1);c.fillStyle='rgba(150,210,245,.4)';c.fillRect(.0,0,.05,1)}if(M(i,j-1)>0){c.fillStyle='rgba(6,6,30,.45)';c.fillRect(0,0,1,.16);c.fillStyle='rgba(150,210,245,.4)';c.fillRect(0,0,1,.05)}}
  else{const e=DI.map(([a,b])=>{const q=M(i+a,j+b);return q==AS||q==AG}),w=.115;
    // piezas de granito del bordillo, con su canto
    const ti=(d)=>{const v=d%2,q=d<2?0:1-w;for(let n=0;n<2;n++){const l=u9(170+d*2+n);c.fillStyle=`rgb(${176+l*34|0},${172+l*32|0},${182+l*30|0})`;v?c.fillRect(n/2,q,.5,w):c.fillRect(q,n/2,w,.5);const tb=IM['s-bordillo'];if(tb){c.save();if(!v)c.transform(0,1,1,0,0,0);c.globalAlpha=.8;c.drawImage(tb,Math.floor(l*3)%3*240+6,4,228,88,n/2,q,.5,w);c.restore()}c.fillStyle='rgba(30,22,50,.55)';v?c.fillRect(n/2,q,.014,w):c.fillRect(q,n/2,w,.014)}
      c.fillStyle='rgba(255,255,255,.38)';v?c.fillRect(0,d<2?0:1-.02,1,.02):c.fillRect(d<2?0:1-.02,0,.02,1);c.fillStyle='rgba(20,14,40,.5)';v?c.fillRect(0,d<2?w:1-w-.02,1,.02):c.fillRect(d<2?w:1-w-.02,0,.02,1)};
    for(let d=0;d<4;d++)if(e[d])ti(d);
    // rebaje con botones amarillos en los pasos de cebra
    if(t==AC)for(let d=0;d<4;d++){const[a,b]=DI[d];if(!en(i+a,j+b)||CR[id(i+a,j+b)]<2)continue;const X=a?(a<0?w+.03:.5):.1,Y=b?(b<0?w+.03:.5):.1,A=a?.36:.8,B=b?.36:.8;c.fillStyle='#b98a2c';c.fillRect(X+.015,Y+.015,A,B);c.fillStyle='#dcae49';c.fillRect(X,Y,A,B);const nx=a?4:8,ny=b?4:8;for(let p=0;p<nx;p++)for(let q=0;q<ny;q++){const x=X+(p+.5)*A/nx,y=Y+(q+.5)*B/ny;c.fillStyle='rgba(80,45,10,.6)';c.beginPath();c.arc(x+.01,y+.01,.026,0,7);c.fill();c.fillStyle='#f6d583';c.beginPath();c.arc(x,y,.022,0,7);c.fill()}}
    const E3=t==AC?[[0,1,0,0],[1,2,1,0],[2,3,1,1],[3,0,0,1]].filter(([a,b])=>e[a]&&e[b]&&DI[a]&&M(i+DI[a][0],j+DI[a][1])==AS&&M(i+DI[b][0],j+DI[b][1])==AS):[];
    for(const[a,b,X,Y]of E3){const r=.4,cx=X?1-r:r,cy=Y?1-r:r;c.save();c.beginPath();c.rect(X?1-r:0,Y?1-r:0,r,r);c.arc(cx,cy,r,0,7,true);c.clip('evenodd');c.beginPath();c.rect(X?1-r:0,Y?1-r:0,r,r);c.clip();c.restore();
      c.save();c.beginPath();c.rect(X?1-r-.01:-.01,Y?1-r-.01:-.01,r+.02,r+.02);c.clip();c.beginPath();c.rect(-.1,-.1,1.2,1.2);c.arc(cx,cy,r,0,7,true);c.clip('evenodd');const T=c.getTransform();c.restore();
      c.save();c.beginPath();c.rect(X?1-r-.01:-.01,Y?1-r-.01:-.01,r+.02,r+.02);c.clip();c.beginPath();c.rect(-.1,-.1,1.2,1.2);c.arc(cx,cy,r,0,7,true);c.clip('evenodd');c.fillStyle='#3d3e4d';c.fillRect(-.1,-.1,1.2,1.2);c.fillStyle='rgba(12,9,28,.28)';c.beginPath();c.arc(cx,cy,r+.15,0,7);c.fill();
      if(X||Y){const al=BO*LV,kk=al/(2*HY);c.fillStyle='rgba(8,5,24,.2)';for(let q=4;q>0;q--){c.beginPath();c.arc(cx+kk,cy+kk,r+q*(X?.055:.04),0,7);c.fill()}for(let q=6;q>0;q--){c.beginPath();c.arc(cx+kk*q/6,cy+kk*q/6,r,0,7);c.fillStyle=X&&Y?'#6b6678':X?'#575268':'#7e7989';c.fill();c.fillStyle=`rgba(12,8,30,${q*.08})`;c.fill()}}c.restore();
      c.save();c.beginPath();c.rect(X?1-r:0,Y?1-r:0,r,r);c.clip();c.beginPath();c.arc(cx,cy,r-w/2,0,7);c.lineWidth=w;c.strokeStyle='#c1bcc8';c.stroke();c.beginPath();c.arc(cx,cy,r-.01,0,7);c.lineWidth=.02;c.strokeStyle='rgba(255,255,255,.5)';c.stroke();c.beginPath();c.arc(cx,cy,r-w-.01,0,7);c.strokeStyle='rgba(20,14,40,.5)';c.stroke();c.beginPath();for(const q of[.25,.75,1.3]){const g=(X?(Y?0:-Math.PI/2):(Y?Math.PI/2:Math.PI))+q;c.moveTo(cx+Math.cos(g)*(r-w),cy+Math.sin(g)*(r-w));c.lineTo(cx+Math.cos(g)*r,cy+Math.sin(g)*r)}c.lineWidth=.014;c.strokeStyle='rgba(30,22,50,.6)';c.stroke();c.restore()}
    // pie de los edificios: sombra de contacto
    for(const[d,a,b]of[[0,-1,0],[1,0,-1]]){const o=en(i+a,j+b)?OC[id(i+a,j+b)]:-1;if(o<0||!ob[o]||PZ[ob[o].n].c=='obj')continue;const g=d?c.createLinearGradient(0,0,0,.4):c.createLinearGradient(0,0,.4,0);g.addColorStop(0,'rgba(8,4,24,.62)');g.addColorStop(.35,'rgba(8,4,24,.25)');g.addColorStop(1,'rgba(8,4,24,0)');c.fillStyle=g;c.fillRect(0,0,1,1);
      if(t==AC&&u9(180)<.2){ // trampilla de sotano junto a la tienda
        const Q=d?[.18,.08,.64,.4]:[.08,.18,.4,.64];c.fillStyle='#17131f';c.fillRect(Q[0]-.02,Q[1]-.02,Q[2]+.05,Q[3]+.05);c.fillStyle='#5b6272';c.fillRect(...Q);c.fillStyle='rgba(255,255,255,.16)';for(let p=0;p<6;p++)for(let q=0;q<4;q++)c.fillRect(Q[0]+.03+p*(Q[2]-.05)/6,Q[1]+.04+q*(Q[3]-.05)/4,.05,.018);c.fillStyle='#17131f';d?c.fillRect(.49,Q[1],.018,Q[3]):c.fillRect(Q[0],.49,Q[2],.018);c.fillStyle='#c9a24f';d?(c.fillRect(.42,.3,.04,.03),c.fillRect(.54,.3,.04,.03)):(c.fillRect(.3,.42,.03,.04),c.fillRect(.3,.54,.03,.04))}}
    // rejilla del metro y tapas de registro
    if(t==AC&&!bj&&OC[k]<0&&!casaAl(i,j)&&u9(181)<.09){c.fillStyle='#0f0d1a';c.fillRect(.08,.2,.84,.6);c.strokeStyle='#8c8fa0';c.lineWidth=.022;c.beginPath();for(let q=0;q<=12;q++){c.moveTo(.08+q*.07,.2);c.lineTo(.08+q*.07,.8)}c.moveTo(.08,.5);c.lineTo(.92,.5);c.stroke();c.lineWidth=.035;c.strokeStyle='#6c6f80';c.strokeRect(.08,.2,.84,.6)}
    else if(t==AC&&OC[k]<0&&u9(182)<.05){c.fillStyle='rgba(12,8,26,.6)';c.fillRect(.36,.36,.3,.3);c.fillStyle='#6b6e7c';c.fillRect(.34,.34,.29,.29);c.fillStyle='rgba(20,16,36,.5)';for(let q=0;q<4;q++)c.fillRect(.37,.375+q*.06,.23,.018)}
    if(t==HI){c.fillStyle='rgba(30,40,30,.35)';if(M(i-1,j)!=HI)c.fillRect(0,0,.06,1);if(M(i,j-1)!=HI)c.fillRect(0,0,1,.06)}
    const o=OC[k];if(o>=0&&t==AC&&ARB.includes(ob[o]&&ob[o].n)){c.fillStyle='#8d8697';c.fillRect(.2,.2,.6,.6);c.fillStyle='#4a3626';c.fillRect(.25,.25,.5,.5)}
    const u=hs(i,j,11);if((t==AC||t==PL)&&u<.12&&o<0){c.translate(.2+u*4,.3+hs(i,j,2)*.4);c.rotate(u*60);c.fillStyle=u<.06?'#c9772f':'#a9502c';c.beginPath();c.ellipse(0,0,.06,.03,0,0,7);c.fill()}
  }c.restore();
  // cara del bordillo y del muelle
  if(t!=AS&&t!=AG)for(const d of[2,3]){const[a,b]=DI[d],n=M(i+a,j+b);if(n!=AS&&n!=AG)continue;const al=n==AS?BO:.55,re=t==AC&&n==AS&&en(i+a,j+b)&&CR[id(i+a,j+b)]>1?.12:al,e=q=>t==AC&&M(i+DI[q][0],j+DI[q][1])==AS,p0=n==AS&&e(d==2?1:0)?.4:0,p1=n==AS&&e(d==2?3:2)?.6:1,Q=d==2?[[i+1,j+p0],[i+1,j+p1]]:[[i+p0,j+1],[i+p1,j+1]];
    pol(c,[[...Q[0],z],[...Q[1],z],[...Q[1],z-al],[...Q[0],z-al]],d==2?'#575268':'#7e7989');if(n==AS)for(let q=1;q<4;q++)pol(c,[[...Q[0],z-al*q/4],[...Q[1],z-al*q/4],[...Q[1],z-al],[...Q[0],z-al]],'rgba(12,8,30,.2)');if(n==AG)for(let q=1;q<3;q++)pol(c,[[...Q[0],z-al*q/3],[...Q[1],z-al*q/3],[...Q[1],z-al*q/3-.03],[...Q[0],z-al*q/3-.03]],'rgba(20,14,40,.5)');
    c.lineWidth=1;c.strokeStyle='rgba(20,14,40,.55)';for(const q of n==AG?[0,.25,.5,.75]:[0,.5]){if(q<p0||q>p1)continue;const x=d==2?i+1:i+q,y=d==2?j+q:j+1;c.beginPath();c.moveTo(sx(x,y),sy(x,y,z));c.lineTo(sx(x,y),sy(x,y,z-al));c.stroke()}}
  // muros a la vista
  const a=HH(i+1,j)+(en(i+1,j)&&0),b=HH(i,j+1);if(b<z)muro(c,i,j,0,z,b);if(a<z)muro(c,i,j,1,z,a);
  if(M(i+1,j)<0)pol(c,[[i+1,j,z],[i+1,j+1,z],[i+1,j+1,z-.8],[i+1,j,z-.8]],'#1a1730');if(M(i,j+1)<0)pol(c,[[i,j+1,z],[i+1,j+1,z],[i+1,j+1,z-.8],[i,j+1,z-.8]],'#221e3c')}
// trozos de suelo ya dibujados, para ir ligero al alejarse
const TR=7,ZT=.34;let tz={};
function trozo(a,b){const k=a+','+b;if(tz[k])return tz[k];const c=document.createElement('canvas');c.width=Math.ceil((TR*2*HX+8)*ZT);c.height=Math.ceil((TR*2*HY+4*LV+50)*ZT);const q=c.getContext('2d');q.imageSmoothingQuality='high';q.scale(ZT,ZT);q.translate(TR*HX+4-sx(a*TR,b*TR),3*LV+4-sy(a*TR,b*TR));for(let i=0;i<TR;i++)for(let j=0;j<TR;j++)celda(q,a*TR+i,b*TR+j);return tz[k]=c}
const LU=document.createElement('canvas'),lg=LU.getContext('2d'),SU=document.createElement('canvas'),sg=SU.getContext('2d');
const BR={};function bri(col){if(BR[col])return BR[col];const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),r=q.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(${col},1)`);r.addColorStop(.25,`rgba(${col},.62)`);r.addColorStop(.6,`rgba(${col},.18)`);r.addColorStop(1,`rgba(${col},0)`);q.fillStyle=r;q.fillRect(0,0,128,128);return BR[col]=c}
const SO_={};function neg(n){if(SO_[n])return SO_[n];const p=PZ[n],i=IM[n],c=document.createElement('canvas');c.width=Math.round(p.w/2);c.height=Math.round(p.h/2);const q=c.getContext('2d');q.drawImage(i,0,0,c.width,c.height);q.globalCompositeOperation='source-in';q.fillStyle='#0a0620';q.fillRect(0,0,c.width,c.height);return SO_[n]=c}
const LUZ={cine:['255,190,110',1350,.85],skins:['255,110,200',560,.75],pizza:['255,120,80',520,.7],rey:['255,205,90',620,.7],teatro:['255,170,90',480,.6],donut:['255,150,200',440,.6],noria:['255,130,190',760,.75],carrusel:['255,200,120',560,.85],puesto:['255,190,110',300,.7],mesa:['255,190,110',190,.6],poste:['255,205,120',290,.55]};
let cua=false,fan=null,sel=-1;
const fund=o=>hs(o.i,o.j,21)<.035*nr.imper;
function sitio(o){let p=PZ[o.n];const z=HH(o.i,o.j),s=1;if(p.c=='casa')p={...hecha(o),k:p.k,c:'casa'};if(KA&&o===KA.o){const q=1+.05*Math.sin(KA.u*6.283);return[sx(KA.a+.5,KA.b+.5)-p.x*(2-q),sy(KA.a+.5,KA.b+.5,KA.z)-KA.s-p.y*q,p.w*(2-q),p.h*q]}const A_=p.g&&(KA||viva())&&GT.get(o);if(A_)return[sx(A_.a+.5+A_.u0,A_.b+.5+A_.v0)-p.x,sy(A_.a+.5+A_.u0,A_.b+.5+A_.v0,A_.z)-A_.s-p.y,p.w,p.h];if(p.g&&o.n!='caballo'){const u=(hs(o.i,o.j,202)-.5)*.5,v=(hs(o.i,o.j,203)-.5)*.5;return[sx(o.i+.5+u,o.j+.5+v)-p.x,sy(o.i+.5+u,o.j+.5+v,z-(M(o.i,o.j)==AS?.21:0))-p.y,p.w,p.h]}if(ARB.includes(o.n)){const e=1+(hs(o.i,o.j,22)-.5)*.17*nr.imper;return[sx(o.i+.5,o.j+.5)-p.x*e,sy(o.i+.5,o.j+.5,z)-p.y*e,p.w*e,p.h*e]}return p.c=='obj'?[sx(o.i+p.k[0]/2,o.j+p.k[1]/2)-p.x,sy(o.i+p.k[0]/2,o.j+p.k[1]/2,z)-p.y,p.w,p.h]:[sx(o.i+p.k[0],o.j+p.k[1])-p.x*s,sy(o.i+p.k[0],o.j+p.k[1],z)-p.y*s,p.w*s,p.h*s]}
let pide=0;const pinta=()=>{if(!pide)pide=requestAnimationFrame(dib)};
function fondo(g,cw,ch,z,ox,oy){const V=[-ox/z,-oy/z,(cw-ox)/z,(ch-oy)/z];
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#0d0b1c';g.fillRect(0,0,cw,ch);g.setTransform(z,0,0,z,ox,oy);g.imageSmoothingQuality='high';
  const ve=(x,y,w,l)=>x<V[2]&&x+w>V[0]&&y<V[3]&&y+l>V[1];
  if(z<ZT*1.25){for(let a=0;a<N/TR;a++)for(let b=0;b<N/TR;b++){const x=sx(a*TR,b*TR)-TR*HX-4,y=sy(a*TR,b*TR)-3*LV-4,t=[TR*2*HX+8,TR*2*HY+4*LV+50];if(ve(x,y,...t)){const c=trozo(a,b);g.drawImage(c,x,y,c.width/ZT,c.height/ZT)}}}
  else for(let s=0;s<2*N-1;s++)for(let i=Math.max(0,s-N+1);i<=Math.min(s,N-1);i++){const j=s-i;if(ve(sx(i,j)-HX,sy(i,j,4),2*HX,2*HY+4*LV))celda(g,i,j)}
  // sombras: la silueta de cada cosa, tumbada desde su pie
  g.globalAlpha=.4;for(const o of ob){const p=PZ[o.n],q=HH(o.i,o.j);if(p.c=='obj'){if(FA(o.n)||['metro','fuente','seto','noria','carrusel','puesto','poste'].includes(o.n))continue;if((KA||viva())&&p.g)continue;const[x,y,w,l]=sitio(o);if(!ve(x-100,y,w+400,l+200)||!IM[o.n])continue;const bx=x+p.x,by=y+p.y+(ARB.includes(o.n)?0:p.w*.1);g.save();g.transform(1,0,-.75,-.32,bx,by);g.scale(1,-1);g.transform(1,0,0,1,-p.x,-p.y);g.scale(1,1);g.drawImage(neg(o.n),0,0,p.w,p.h);g.restore()}
    else{const L=p.c=='grande'?1.5:1.1,a=o.i,b=o.j,c=a+p.k[0],d=b+p.k[1];pol(g,[[a,d,q],[c,d,q],[c,b,q],[c+L,b+L*.35,q],[c+L,d+L*.35,q],[a+L,d+L*.35,q]],'#0a0620')}}
  g.globalAlpha=1;
  // luz: capa aparte
  const K=4,lw=Math.ceil(cw/K),lh=Math.ceil(ch/K);if(LU.width!=lw||LU.height!=lh){LU.width=lw;LU.height=lh}lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.fillStyle='rgb(92,94,156)';lg.fillRect(0,0,lw,lh);lg.globalCompositeOperation='lighter';lg.setTransform(z/K,0,0,z/K,ox/K,oy/K);
  const luz=(x,y,r,c,a)=>{if(!ve(x-r,y-r/2,2*r,r))return;lg.globalAlpha=a;lg.drawImage(bri(c),x-r,y-r/2,2*r,r)};
  for(const o of ob){const p=PZ[o.n],q=HH(o.i,o.j);if(FA(o.n)&&fund(o))continue;if(FA(o.n)||o.n=='metro')luz(sx(o.i+p.k[0]/2,o.j+p.k[1]/2),sy(o.i+p.k[0]/2,o.j+p.k[1]/2,q),o.n=='farola2'?440:o.n=='metro'?330:380,o.n=='metro'?'190,235,170':'255,196,112',.95);
    else if(o.n=='fuente')luz(sx(o.i+1.5,o.j+1.5),sy(o.i+1.5,o.j+1.5,q),420,'120,200,255',.7);
    else if(LUZ[o.n]){const l=LUZ[o.n];luz(sx(o.i+p.k[0],o.j+p.k[1]),sy(o.i+p.k[0],o.j+p.k[1],q),l[1],l[0],l[2])}
    else if(p.c=='casa'){for(let a=.5;a<p.k[0];a+=1.5)luz(sx(o.i+a,o.j+p.k[1]+.3),sy(o.i+a,o.j+p.k[1]+.3,q),190,'255,190,110',.42*(veta(o.i,o.j)?1-nr.apaga*.2:1));for(let b=.5;b<p.k[1];b+=1.5)luz(sx(o.i+p.k[0]+.3,o.j+b),sy(o.i+p.k[0]+.3,o.j+b,q),190,'255,190,110',.42*(veta(o.i,o.j)?1-nr.apaga*.2:1))}}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;g.drawImage(LU,0,0,lw*K,lh*K);g.globalCompositeOperation='source-over';
  if(nr.imper&&cam.z>.16){g.setTransform(z,0,0,z,ox,oy);g.save();g.beginPath();for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(m[id(i,j)]==AS){const x=sx(i,j),y=sy(i,j,-.21);if(!ve(x-HX,y,2*HX,2*HY))continue;g.moveTo(x,y);g.lineTo(x+HX,y+HY);g.lineTo(x,y+2*HY);g.lineTo(x-HX,y+HY);g.closePath()}g.clip();g.globalCompositeOperation='lighter';
    const re=(x,y,w,l,c,a)=>{if(!ve(x-w,y,2*w,l))return;for(let q=0;q<5;q++){g.globalAlpha=a*(1-q*.17);const d=Math.sin(q*2.3+x)*w*.16;g.drawImage(bri(c),x-w+d+q*w*.05,y+q*l*.17,2*w*(1-q*.1),l*.24)}};
    for(const o of ob){const p=PZ[o.n],q=HH(o.i,o.j);if(FA(o.n)){if(!fund(o))re(sx(o.i+.5,o.j+.5),sy(o.i+.5,o.j+.5,q)-20,34,250,'255,190,110',.2*nr.imper)}else if(LUZ[o.n]){const l=LUZ[o.n];for(const v of[.25,.6,.95])for(const w of[0,1])re(sx(o.i+(w?p.k[0]:p.k[0]*v),o.j+(w?p.k[1]*v:p.k[1])),sy(o.i+(w?p.k[0]:p.k[0]*v),o.j+(w?p.k[1]*v:p.k[1]),q)+30,60,380,l[0],.13*nr.imper)}else if(o.n=='semaforo')re(sx(o.i+.5,o.j+.5),sy(o.i+.5,o.j+.5,q)-10,26,190,'255,150,70',.16*nr.imper);else if(p.c=='casa')for(let v=.5;v<p.k[0]+p.k[1];v+=1.5){const w=v<p.k[0],a=w?o.i+v:o.i+p.k[0],b=w?o.j+p.k[1]:o.j+v-p.k[0];re(sx(a,b),sy(a,b,q)+30,42,250,'255,180,100',.055*nr.imper*(veta(o.i,o.j)?1-nr.apaga*.22:1))}}
    g.restore();g.globalCompositeOperation='source-over';g.globalAlpha=1}
}
const GC=document.createElement('canvas'),gc=GC.getContext('2d');let gp=null;
function dib(){pide=0;const z=cam.z*D,ox=W*D/2-cam.x*z,oy=H*D/2-cam.y*z,V=[(0-ox)/z,(0-oy)/z,(W*D-ox)/z,(H*D-oy)/z],ve=(x,y,w,l)=>x<V[2]&&x+w>V[0]&&y<V[3]&&y+l>V[1];
  const VI_=viva();if(!(KA||VI_)||ges&&ges.dos){fondo(g,cv.width,cv.height,z,ox,oy);gp=null}
  else{const mg=Math.round(Math.max(cv.width,cv.height)*.16);let dx=gp?ox-gp.ox:1e9,dy=gp?oy-gp.oy:1e9;if(!gp||gp.z!=z||gp.t!==tz||Math.abs(dx)>mg||Math.abs(dy)>mg){const w=cv.width+2*mg,l=cv.height+2*mg;if(GC.width!=w||GC.height!=l){GC.width=w;GC.height=l}gp={z,ox,oy,t:tz,mg};fondo(gc,w,l,z,ox+mg,oy+mg);dx=dy=0}g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#0d0b1c';g.fillRect(0,0,cv.width,cv.height);g.drawImage(GC,Math.round(dx)-mg,Math.round(dy)-mg)}
  if(cua){g.setTransform(z,0,0,z,ox,oy);g.lineWidth=1.2/cam.z;g.strokeStyle='rgba(255,255,255,.2)';g.beginPath();for(let k=0;k<=N;k++){g.moveTo(sx(k,0),sy(k,0));g.lineTo(sx(k,N),sy(k,N));g.moveTo(sx(0,k),sy(0,k));g.lineTo(sx(N,k),sy(N,k))}g.stroke()}
  if(SU.width!=cv.width||SU.height!=cv.height){SU.width=cv.width;SU.height=cv.height}sg.drawImage(cv,0,0);
  if(nr.tren)viaducto(g,z,ox,oy,ve);if((KA||VI_)&&cam.z>.14)mar(g,z,ox,oy,ve);const LO=KA||VI_?conTodo():orden;for(const e of LO){if(e.f){g.setTransform(z,0,0,z,ox,oy);g.save();e.f(g);g.restore();continue}if(e.k<0){const zz=HH(e.a,e.b);if(!ve(sx(e.a,e.b)-HX,sy(e.a,e.b,zz),2*HX,2*HY))continue;g.setTransform(z,0,0,z,ox,oy);g.save();g.beginPath();[[0,0],[1,0],[1,1],[0,1]].forEach(([a,b],k)=>g[k?'lineTo':'moveTo'](sx(e.a+a,e.b+b),sy(e.a+a,e.b+b,zz)));g.clip();g.setTransform(1,0,0,1,0,0);g.drawImage(SU,0,0);g.restore();continue}
    const o=ob[e.k],[x,y,w,l]=sitio(o);const di=PZ[o.n].c=='casa'?ve(x,y,w,l)&&hecha(o).c:IM[o.n];if(!ve(x,y,w,l)||!di)continue;g.setTransform(z,0,0,z,ox,oy);
    const F=KA&&APA.has(o)?APA.get(o):1;
    if(F<1&&PZ[o.n].c!='obj'){const k=PZ[o.n].k,q=HH(o.i,o.j),t=0;g.globalAlpha=1-F;pol(g,[[o.i+t,o.j+t,q],[o.i+k[0]-t,o.j+t,q],[o.i+k[0]-t,o.j+k[1]-t,q],[o.i+t,o.j+k[1]-t,q]],'#07050f');g.lineWidth=2.4;g.strokeStyle='#3a3560';g.stroke();g.globalAlpha=1;if(F<.01)continue}
    // con algo en la mano, los edificios se aclaran para ver el suelo
    g.globalAlpha=(modo=='suelo'||modo=='altura')&&PZ[o.n].c!='obj'?.35:e.k==sel?.75:PZ[o.n].c=='obj'?Math.max(.28,F):F;const al=g.globalAlpha,Pz=PZ[o.n];if(Pz.v&&cam.z>.1){g.save();g.translate(x+Pz.x,y+Pz.y);PINT[o.n](g,TI,o.i*3+o.j,al,IM);g.restore()}else if(o.n=='fuente'&&(KA||VI_)&&IM['v-fuente']){const i=IM['v-fuente'],q=Math.floor(TI*9)%6;g.drawImage(i,q%3*420,(q/3|0)*i.height/2,420,i.height/2,x,y,w,l)}else g.drawImage(di,x,y,w,l);if((KA||VI_)&&(Pz.b||Pz.l))letrero(g,o,x,y,w,l,al);if(o.n=='poste')cables(g,o,al);g.globalAlpha=1;
    if(FA(o.n)&&fund(o)){g.globalAlpha=.6;g.drawImage(neg(o.n),x,y,w,l);g.globalAlpha=1}else if(FA(o.n)){g.globalCompositeOperation='lighter';g.globalAlpha=.55;const c=x+w*(o.n=='farola'?.5:PZ[o.n].x/w),v=y+l*(o.n=='farola2'?.2:.12);g.drawImage(bri('255,206,130'),c-70,v-70,140,140);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
  g.setTransform(z,0,0,z,ox,oy);const marca=(i,j,a,b,c,r)=>{const q=HH(i,j);pol(g,[[i,j,q],[i+a,j,q],[i+a,j+b,q],[i,j+b,q]],r);g.lineWidth=2.5/cam.z;g.strokeStyle=c;g.stroke()};
  if(ver)for(const[k]of mal){const o=ob[k];marca(o.i,o.j,...PZ[o.n].k,'#ff6b6b','rgba(255,80,80,.4)')}
  if(sel>=0&&ob[sel])marca(ob[sel].i,ob[sel].j,...PZ[ob[sel].n].k,'#f4c451','rgba(244,196,81,.3)');
  if(fan)marca(...fan);
  if(KA){const x=sx(KA.a+.5,KA.b+.5),y=sy(KA.a+.5,KA.b+.5,KA.z)-PZ.caballo.h*1.1-KA.s;if(cam.z<.36){const e=.5/cam.z,v=Math.sin(performance.now()/260)*4;g.fillStyle='#f4c451';g.strokeStyle='#1b1430';g.lineWidth=4*e;g.beginPath();g.moveTo(x,y-4*e+v);g.lineTo(x-13*e,y-24*e+v);g.lineTo(x+13*e,y-24*e+v);g.closePath();g.stroke();g.fill()}
    if(KA.d){const[i,j]=KA.d,q=HH(i,j);g.save();suelo(g,i,j,q);g.lineWidth=.06;g.strokeStyle='rgba(244,196,81,.9)';g.beginPath();g.arc(.5,.5,.32,0,7);g.stroke();g.restore()}}}
// ---------- pasear: el caballo anda y los edificios que lo tapan se apagan
let KA=null;const APA=new Map;
const solido=(i,j)=>{const o=OC[id(i,j)];return o>=0&&!PZ[ob[o].n].g},veta=(i,j)=>nr.marco&&i>16&&j>14,pisa=(i,j)=>en(i,j)&&!veta(i,j)&&m[id(i,j)]!=AG&&m[id(i,j)]!=VA&&!solido(i,j);
const sube=(i,j,a,b)=>{const p=HH(i,j),q=HH(a,b);if(p==q)return true;const t=(x,y,u,v)=>{const e=es[id(x,y)];return e&&DI[e-1][0]==u-x&&DI[e-1][1]==v-y};return Math.abs(p-q)==1&&(p<q?t(i,j,a,b):t(a,b,i,j))};
function camino(i0,j0,i1,j1){const pa=new Int32Array(N*N).fill(-2),Q=[id(i0,j0)];pa[Q[0]]=-1;let B=Q[0],e=Math.hypot(i0-i1,j0-j1);for(let q=0;q<Q.length;q++){const k=Q[q],i=k/N|0,j=k%N,d=Math.hypot(i-i1,j-j1);if(d<e){e=d;B=k;if(!d)break}
    for(const[a,b]of[...DI,[1,1],[1,-1],[-1,1],[-1,-1]]){const x=i+a,y=j+b;if(!pisa(x,y)||pa[id(x,y)]!=-2)continue;if(a&&b){if(!pisa(x,j)||!pisa(i,y)||HH(x,y)!=HH(i,j)||HH(x,j)!=HH(i,j)||HH(i,y)!=HH(i,j)||es[id(x,y)]||es[k])continue}else if(!sube(i,j,x,y))continue;pa[id(x,y)]=k;Q.push(id(x,y))}}
  const R=[];for(let k=B;k>=0&&pa[k]!=-1;k=pa[k])R.unshift([k/N|0,k%N]);return R}
function conCaballo(){const L=mezcla(),a=Math.floor(KA.a+.001),b=Math.floor(KA.b+.001),c=Math.ceil(KA.a-.001)+1,d=Math.ceil(KA.b-.001)+1;let p=L.length;for(let q=0;q<L.length;q++){const e=L[q];if((c<=e.a||d<=e.b)&&!(e.c<=a||e.d<=b)&&e.a-e.d<c-b+1&&e.c-e.b>a-d-1&&(e.k>=0||HH(e.a,e.b)>KA.z+.4)){p=q;break}}KA.p=p;L.splice(p,0,{k:ob.indexOf(KA.o),a,b,c,d});return L}
function apaga(dt){ // se apaga lo que queda por delante del caballo y le pisa el dibujo (con un margen alrededor)
  const X=sx(KA.a+.5,KA.b+.5),Y=sy(KA.a+.5,KA.b+.5,KA.z)-PZ.caballo.h*.5,L=conCaballo();let mu=false;const mr=[96,80];
  for(let q=0;q<L.length;q++){const e=L[q];if(e.k<0)continue;const o=ob[e.k];if(o===KA.o)continue;const p=PZ[o.n];if(p.g||p.c=='obj'&&p.h<150||veta(o.i,o.j))continue;let t=0;if(q>KA.p){const[x,y,w,l]=sitio(o),n=p.c=='obj'?.2:1;if(X>x-mr[0]*n&&X<x+w+mr[0]*n&&Y>y-mr[1]*n&&Y<y+l+20){t=1;if(p.c!='obj'){ // el borde inferior del edificio es una V: si el caballo esta por debajo, no tapa
          const k=p.k,A=sx(o.i+k[0],o.j+k[1]),B=sy(o.i+k[0],o.j+k[1],HH(o.i,o.j)),ba=B-Math.abs(X-A)*.5;if(Y-PZ.caballo.h*.5>ba+12)t=0}else if(Math.abs(X-(x+w/2))>w*.42||Y>y+l*.8)t=0}}
    const f=APA.has(o)?APA.get(o):1,g_=t?0:1;if(f!=g_){const v=f<g_?Math.min(1,f+dt/260):Math.max(0,f-dt/200);v==1?APA.delete(o):APA.set(o,v);mu=true}}
  return mu}
function anda(t){if(!KA)return;const dt=Math.min(60,t-KA.t);KA.t=t;let mu=false;
  if(KA.r.length){mu=true;const[i,j]=KA.r[0];KA.u+=dt/(KA.r.length>14?95:135);const u=Math.min(1,KA.u),z0=HH(KA.i,KA.j),z1=HH(i,j),z=(k,v)=>k?v+.4:v;KA.a=KA.i+(i-KA.i)*u;KA.b=KA.j+(j-KA.j)*u;KA.z=z(es[id(KA.i,KA.j)],z0)+(z(es[id(i,j)],z1)-z(es[id(KA.i,KA.j)],z0))*u;KA.s=Math.sin(u*3.1416)*17;if(u>=1){KA.i=i;KA.j=j;KA.u=0;KA.s=0;KA.r.shift();if(!KA.r.length)KA.d=null}}
  if(apaga(dt))mu=true;const tx=sx(KA.a+.5,KA.b+.5),ty=sy(KA.a+.5,KA.b+.5,KA.z)-60;if(!KA.lib){const e=1-Math.exp(-dt/190),dx=(tx-cam.x)*e,dy=(ty-cam.y)*e;if(Math.abs(tx-cam.x)+Math.abs(ty-cam.y)>1){cam.x+=dx;cam.y+=dy;mu=true}}
  encuadra();if(MV)mueve(dt);if(mu||MV||cam.z<.36)dib();requestAnimationFrame(anda)}
function vaA(x,y){let c=null;const k=aCosa(x,y);if(k>=0&&PZ[ob[k].n].c!='obj'&&!APA.has(ob[k])){const o=ob[k],q=PZ[o.n].k;c=[Math.min(N-1,o.i+q[0]),Math.min(N-1,o.j+q[1])]}else c=aCasilla(x,y);if(!c)return;const R=camino(KA.i,KA.j,...c);KA.lib=0;if(KA.u>0&&KA.r.length){const n=KA.r[0],Z=camino(n[0],n[1],...c);KA.r=[n,...Z]}else KA.r=R;KA.d=KA.r.length?KA.r[KA.r.length-1]:null}
function pasea(){if(KA){const o=KA.o;if(KA.r.length&&KA.u>.5)[KA.i,KA.j]=KA.r[0];o.i=KA.i;o.j=KA.j;KA=null;APA.clear();gp=null;GC.width=GC.height=1;hecho();cam.z=.2}else{let o=ob.find(o=>o.n=='caballo');if(!o){for(const[i,j]of[[14,14],[22,22],[10,10]]){const c=cerca('caballo',i,j);if(c){pon('caballo',...c);o=ob[ob.length-1];deduce();break}}if(!o)return avisa('No hay sitio para el caballo')}modo='mover';sel=-1;fan=null;cam.z=W<700?.46:.57;KA={o,i:o.i,j:o.j,a:o.i,b:o.j,z:HH(o.i,o.j),s:0,u:0,r:[],d:null,t:performance.now()};avisa('Toca donde quieras ir');requestAnimationFrame(anda)}
  document.body.classList.toggle('pas',!!KA);$('#pas').textContent=KA?'Editar':'Pasear';menu();pinta()}
let ver=false;
// ---------- dedos
let modo='mover',mat='acera',pin=1,pie='farola',alt=1;
const suc=(i,j)=>{tz={};};
function aCasilla(x,y){const X=(x-W/2)/cam.z+cam.x,Y=(y-H/2)/cam.z+cam.y;for(let z=3;z>=0;z--){const a=(Y+z*LV)/HY,b=X/HX,i=Math.floor((a+b)/2),j=Math.floor((a-b)/2);if(en(i,j)&&HH(i,j)==z)return[i,j]}const a=Y/HY,b=X/HX,i=Math.floor((a+b)/2),j=Math.floor((a-b)/2);return en(i,j)?[i,j]:null}
function aCosa(x,y){const X=(x-W/2)/cam.z+cam.x,Y=(y-H/2)/cam.z+cam.y;for(let q=orden.length-1;q>=0;q--){const k=orden[q].k;if(k<0)continue;const[a,b,w,l]=sitio(ob[k]);if(X<a||Y<b||X>a+w||Y>b+l)continue;const c=PZ[ob[k].n].c=='casa'?hecha(ob[k]).c:neg(ob[k].n),u=c.getContext('2d').getImageData(Math.min(c.width-1,(X-a)/w*c.width|0),Math.min(c.height-1,(Y-b)/l*c.height|0),1,1).data[3];if(u>60)return k}return-1}
let hi=[],ha=[];const foto=()=>JSON.stringify([bas(m),bas(h),bas(es),ob.map(o=>o.s==null?[o.n,o.i,o.j]:[o.n,o.i,o.j,o.s,o.p]),nr,3]);
const bas=a=>{let s='',k=0;while(k<a.length){let n=1;while(a[k+n]===a[k]&&n<999)n++;s+=String.fromCharCode(97+a[k])+(n>1?n:'');k+=n}return s},unb=(s,a)=>{let k=0;s.replace(/([a-z])(\d*)/g,(_,c,n)=>{n=+(n||1);while(n--&&k<a.length)a[k++]=c.charCodeAt(0)-97})};
// ciudades guardadas antes de igualar la escala: el edificio cambia de tamano sin mover su esquina de delante
function escala(){const V={cine:9,skins:5,teatro:4,donut:4,pantallas:4,cristal:3,cuna:3,corona:4,rey:5,oscuro:5,perritos:2};for(const o of ob)if(V[o.n]){const q=V[o.n]-PZ[o.n].k[0];o.i=Math.max(0,o.i+q);o.j=Math.max(0,o.j+q)}const G=ob.filter(o=>PZ[o.n].c=='grande');ob=ob.filter(o=>{const a=PZ[o.n].k;return PZ[o.n].c=='grande'||!G.some(q=>{const b=PZ[q.n].k;return o.i<q.i+b[0]&&q.i<o.i+a[0]&&o.j<q.j+b[1]&&q.j<o.j+a[1]})})}
function abre(s){const d=JSON.parse(s);if(!Array.isArray(d)||d.length<4)throw 0;let to=0;d[0].replace(/([a-z])(\d*)/g,(_,c,n)=>{to+=+(n||1)});const n0=Math.round(Math.sqrt(to));[[d[0],m,VA],[d[1],h,0],[d[2],es,0]].forEach(([s,A,v])=>{const T=new Uint8Array(n0*n0);unb(s,T);A.fill(v);for(let i=0;i<Math.min(N,n0);i++)for(let j=0;j<Math.min(N,n0);j++)A[id(i,j)]=T[i*n0+j]});ob=d[3].map(o=>{const v=/^k(\d+)$/.exec(o[0]);if(v&&VI[v[1]]){const k=VI[v[1]];return['c'+k[0]+'x'+k[1],o[1],o[2],Math.floor(hs(o[1],o[2],7)*99991),[7,6,8,4,7,4,5,6,8,6,9,7,4,5,4,5,10,3,10][v[1]]]}return o}).filter(o=>PZ[o[0]]&&en(o[1],o[2])).map(o=>PZ[o[0]].c=='casa'?{n:o[0],i:o[1],j:o[2],s:+o[3]||1,p:Math.max(0,Math.min(8,Math.round((o[4]==null||isNaN(+o[4])?4:+o[4])*(d[5]?1:.8))))}:{n:o[0],i:o[1],j:o[2]});if(!d[5])escala();nr.tren=0;nr.marco=0;nr.apaga=0;if(d[4])for(const k in nr)if(typeof d[4][k]=='number')nr[k]=d[4][k];if(nr.marco&&d[4].apaga==null)nr.apaga=3;sel=-1;tz={};deduce();pinta()}
const DN=[['H','Solo la plaza','Cine, Pizza y Skins; delante, tejados que tapan hasta la carretera'],['G','La tuya, retocada','Tu mapa con el tablero entero y más luz en las calles'],['F','La plaza viva','Terraza, feria con noria, tren, taxis y gente andando'],['E','La plaza con aire','Skins en la esquina del metro, y Pizza y hotel separados'],['D','La plaza en U, mejorada','Estanque, laberinto, fuente a un lado y Dónut'],['C','La plaza en U','Todo alrededor del tablero'],['B','La gran explanada','Mucho sitio delante del cine'],['A','Cuatro manzanas','El primero']];let cual='H';
const lee=k=>{try{return localStorage.getItem(k)}catch(e){return null}},guarda=()=>{try{localStorage.setItem(cual=='T'?'editor-centro':'edc-'+cual,foto());localStorage.setItem('edc-cual',cual)}catch(e){}};
function original(){if(cual=='F'||cual=='T')ejemplo();else abre(DISENOS[cual]||DISENOS.H);tz={};sel=-1;deduce()}
function carga(k,sin){if(!sin)guarda();cual=k;const v=lee(k=='T'?'editor-centro':'edc-'+k);let ok=0;if(v)try{abre(v);ok=1}catch(e){}if(!ok)original();hi=[];ha=[];CO=[];GX=[];TN.x=-1;TN.t=6;bot();guarda();if(!sin){camIni();menu();pinta()}}
function camIni(){if(nr.marco){cam.z=Math.max(W/3900,H/3000);cam.x=W<700?-300:-150;cam.y=W<700?1000:1150;encuadra()}else{cam.x=0;cam.y=sy(17,17);cam.z=Math.max(minz()*2.3,.15)}}
function mapas(){const q=$('#nor');q.hidden=false;q.innerHTML='<h2>Mapas</h2><p>Cada uno guarda sus cambios por separado.</p>';const L=[...DN];if(lee('edc-J'))L.splice(1,0,['J','La H de antes','Con los edificios más iguales']);if(lee('editor-centro'))L.push(['T','La tuya','La que tenías antes de esto']);
  for(const[k,t,d]of L){const b=document.createElement('button');b.className='ma'+(k==cual?' s':'');b.innerHTML=(k=='T'?'<span class="im"></span>':`<img class="im" src="m/${k=='J'?'H':k}.webp" alt="">`)+`<span><b>${k=='T'?'':k+'. '}${t}</b><small>${d}</small></span>`;b.onclick=()=>{q.hidden=true;carga(k)};q.append(b)}
  const d=document.createElement('div');d.className='bo';d.append(bt('Dejar este como al principio',0,0,()=>{antes();original();hecho();q.hidden=true}),bt('Cerrar',0,0,()=>{q.hidden=true}));q.append(d)}
function antes(){hi.push(foto());if(hi.length>40)hi.shift();ha=[];bot()}function hecho(){CO=[];const S=ob[sel];ob=ob.filter(o=>!PZ[o.n].g||!ob.some(q=>{const k=PZ[q.n].k;return PZ[q.n].c!='obj'&&o.i>=q.i&&o.j>=q.j&&o.i<q.i+k[0]&&o.j<q.j+k[1]}));if(S)sel=ob.indexOf(S);tz={};deduce();pinta();guarda();bot()}
function bot(){$('#des').disabled=!hi.length;$('#reh').disabled=!ha.length}
let avT;function avisa(t){const a=$('#av');a.textContent=t;a.classList.add('v');clearTimeout(avT);avT=setTimeout(()=>a.classList.remove('v'),2600)}
const P=new Map;let ges=null;
function pincel(i,j){const f=-Math.floor((pin-1)/2);for(let a=0;a<pin;a++)for(let b=0;b<pin;b++){const x=i+f+a,y=j+f+b;if(!en(x,y))continue;const k=id(x,y);if(modo=='suelo'){m[k]=mat=='ajedrez'?((x+y)%2?NO:MA):MAT.indexOf(mat);if(m[k]<2||m[k]==VA){h[k]=0;es[k]=0}}else if(alt==9){es[k]=0;const d=DI.findIndex(([u,v])=>HH(x+u,y+v)==h[k]+1);if(d>=0&&m[k]>1)es[k]=d+1}else if(m[k]>1){h[k]=alt;es[k]=0}}
  tz={};deduce();pinta()}
function calleDe(a,b){const di=Math.abs(b[0]-a[0])>=Math.abs(b[1]-a[1]),s=di?0:1,i0=Math.min(a[s],b[s]),i1=Math.max(a[s],b[s]),c=a[1-s];for(let e=i0;e<=i1;e++)for(let q=-2;q<4;q++){const i=di?e:c+q,j=di?c+q:e;if(!en(i,j))continue;const k=id(i,j);h[k]=0;es[k]=0;if(q==0||q==1)m[k]=AS;else if(m[k]!=AS)m[k]=AC}ob=ob.filter(o=>{const p=PZ[o.n].k;for(let x=0;x<p[0];x++)for(let y=0;y<p[1];y++)if(M(o.i+x,o.j+y)==AS)return false;return true})}
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==2){if(ges&&ges.pi){abre(hi.pop());bot()}const q=[...P.values()];ges={dos:1,d:Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]),x:(q[0][0]+q[1][0])/2,y:(q[0][1]+q[1][1])/2};fan=null;pinta();return}
  if(P.size>2)return;ges={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,b:e.button};if(KA)return;const c=aCasilla(e.clientX,e.clientY);
  if(e.button)return;if((modo=='suelo'&&mat!='calle'||modo=='altura')&&c){antes();ges.pi=1;pincel(...c);ges.u=c.join()}else if(modo=='suelo'&&mat=='calle'&&c)ges.ca=c;
  else if(modo=='mover'&&sel>=0&&aCosa(e.clientX,e.clientY)==sel&&c)ges.mu={o:ob[sel],c,i:ob[sel].i,j:ob[sel].j}
  else if((modo=='casas'||modo=='cosas')&&c){ges.po=1;fant(c)}});
function fant(c){if(pie=='llenar'){fan=[...c,1,1,'#f4c451','rgba(244,196,81,.4)'];return pinta()}const k=PZ[pie].k,i=c[0]-Math.floor(k[0]/2),j=c[1]-Math.floor(k[1]/2);fan=porque(pie,i,j)?[i,j,...k,'#ff6b6b','rgba(255,80,80,.35)']:[i,j,...k,'#7dffb0','rgba(90,255,160,.35)'];pinta()}
cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!ges)return;P.set(e.pointerId,[e.clientX,e.clientY]);
  if(ges.dos){if(P.size<2)return;const q=[...P.values()],d=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]),x=(q[0][0]+q[1][0])/2,y=(q[0][1]+q[1][1])/2;cam.x-=(x-ges.x)/cam.z;cam.y-=(y-ges.y)/cam.z;zum(d/ges.d,x,y);ges.d=d;ges.x=x;ges.y=y;return pinta()}
  const c=aCasilla(e.clientX,e.clientY);if(Math.hypot(e.clientX-ges.x0,e.clientY-ges.y0)>7)ges.mo=1;
  if(ges.pi){if(c&&c.join()!=ges.u){ges.u=c.join();pincel(...c)}return}if(ges.ca){if(c){const a=ges.ca,di=Math.abs(c[0]-a[0])>=Math.abs(c[1]-a[1]);fan=di?[Math.min(a[0],c[0]),a[1],Math.abs(c[0]-a[0])+1,2,'#f4c451','rgba(244,196,81,.4)']:[a[0],Math.min(a[1],c[1]),2,Math.abs(c[1]-a[1])+1,'#f4c451','rgba(244,196,81,.4)'];pinta()}return}
  if(ges.po){if(c)fant(c);return}
  if(ges.mu){if(!c||!ges.mo)return;const o=ges.mu,k=PZ[o.o.n].k,i=o.i+c[0]-o.c[0],j=o.j+c[1]-o.c[1],r=porque(o.o.n,i,j,sel);o.a=[i,j];o.r=r;fan=[i,j,...k,...(r?['#ff6b6b','rgba(255,80,80,.35)']:['#7dffb0','rgba(90,255,160,.35)'])];return pinta()}
  if(ges.mo){if(KA)KA.lib=1;cam.x-=(e.clientX-ges.x)/cam.z;cam.y-=(e.clientY-ges.y)/cam.z;ges.x=e.clientX;ges.y=e.clientY;pinta()}});
const fin=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);const G=ges;if(!G)return;if(G.dos){if(!P.size)ges=null;return}ges=null;const f=fan;fan=null;const c=aCasilla(e.clientX,e.clientY);if(e.type=='pointercancel'){if(G.pi)hecho();return pinta()}
  if(G.pi)return hecho();if(G.ca){if(f&&c){antes();calleDe(G.ca,c);hecho()}return pinta()}
  if(G.mu&&G.mu.a){if(G.mu.r)avisa(G.mu.r);else{antes();const o=ob[sel];[o.i,o.j]=G.mu.a;hecho()}return pinta()}
  if(G.po){if(!c)return pinta();if(pie=='llenar'){antes();const n=llena(...c,Date.now()%97);if(!n){hi.pop();avisa('Toca un solar vacío. Lo pintas en Suelo → Solar')}hecho();return}
    const k=PZ[pie].k,i=c[0]-Math.floor(k[0]/2),j=c[1]-Math.floor(k[1]/2),r=porque(pie,i,j);if(!r){antes();pon(pie,i,j);return hecho()}const q=PZ[pie].c=='obj'&&cerca(pie,i,j);if(q){antes();pon(pie,...q);avisa(r+'. La he puesto en la casilla buena más cercana');return hecho()}avisa(r);return pinta()}
  if(KA){if(!G.mo)vaA(e.clientX,e.clientY);return}if(!G.mo){const k=aCosa(e.clientX,e.clientY);if(modo=='borrar'){if(k>=0){antes();ob.splice(k,1);hecho()}}else if(modo=='mover'){sel=k;menu()}}pinta()};
cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
function zum(f,x,y){const z=Math.max(minz(),Math.min(1.3,cam.z*f)),a=(x-W/2)/cam.z+cam.x,b=(y-H/2)/cam.z+cam.y;cam.z=z;cam.x=Math.max(-N*HX,Math.min(N*HX,a-(x-W/2)/z));cam.y=Math.max(-200,Math.min(2*N*HY+200,b-(y-H/2)/z))}
const minz=()=>Math.min(W/(2*N*HX),H/(2*N*HY))*.9;
cv.addEventListener('wheel',e=>{e.preventDefault();zum(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY);pinta()},{passive:false});
// ---------- menus
const TA=[['mover','Mover'],['suelo','Suelo'],['altura','Altura'],['casas','Casas'],['cosas','Cosas'],['borrar','Borrar']];
const AY={mover:'Un dedo mueve el mapa y dos hacen zoom. Toca una casa para cogerla.',suelo:'Pinta con el dedo. Con dos dedos mueves el mapa.',altura:'Sube o baja el suelo. La escalera va en la casilla de abajo.',casas:'Arrastra para ver dónde cabe: verde sí, rojo no.',cosas:'Si la pones mal, se va sola a la casilla buena más cercana.',borrar:'Toca una casa o una cosa para quitarla.'};
function bt(t,im,s,f){const b=document.createElement('button');if(im){if(typeof im=='string'){const i=new Image;i.src=im;i.alt='';b.append(i)}else b.append(im)}b.append(t);if(s)b.className='s';if(!im)b.style.justifyContent='center';b.onclick=f;return b}
function mini(n){const c=document.createElement('canvas');c.width=132;c.height=104;const q=c.getContext('2d'),d=(t,i,j,x,y)=>{const s=IM['s-'+t];if(s)q.drawImage(s,i*240,j*120,240,120,x,y,66,33)};for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const t=n=='ajedrez'?((i+j)%2?'noche':'marfil'):n=='calle'?(j?'asfalto':'acera'):n;d(t,i,j,33+(i-j)*33,19+(i+j)*16.5)}return c}
const MC={};function minic(n){if(MC[n])return MC[n];const k=PZ[n].k,q=CASA(k[0],k[1],2,k[0]*37+k[1]*11,1,IM),c=document.createElement('canvas');c.width=132;c.height=104;const f=Math.min(132/q.w,104/q.h);c.getContext('2d').drawImage(q.c,66-q.w*f/2,104-q.h*f,q.w*f,q.h*f);return MC[n]=c}
function menu(){const T=$('#tab'),O=$('#op');T.replaceChildren(...TA.map(([k,t])=>bt(t,0,k==modo,()=>{modo=k;sel=-1;if(k=='casas'&&(!PZ[pie]||PZ[pie].c=='obj')&&pie!='llenar')pie='llenar';if(k=='cosas'&&(!PZ[pie]||PZ[pie].c!='obj'))pie='farola';menu();pinta()})));
  $('#ay').textContent=AY[modo];const L=[];
  if(modo=='mover'){if(sel>=0){$('#ay').textContent=PZ[ob[sel].n].t+'. Arrástrala para moverla.';if(PZ[ob[sel].n].c=='casa'){const o=ob[sel];$('#ay').textContent=`${PZ[o.n].t}, ${o.p+1} plantas. Arrástrala para moverla.`;L.push(bt('Otra casa',0,0,()=>{antes();o.s=semilla(o.n,o.i,o.j,sel);const k=sel;hecho();sel=k;menu()}),bt('+ piso',0,0,()=>{antes();o.p=Math.min(8,o.p+1);hecho();menu()}),bt('− piso',0,0,()=>{antes();o.p=Math.max(0,o.p-1);hecho();menu()}))}L.push(bt('Quitar',0,0,()=>{antes();ob.splice(sel,1);sel=-1;hecho();menu()}),bt('Soltar',0,0,()=>{sel=-1;menu();pinta()}))}else L.push(bt('Movimiento',0,MV,()=>{MV=!MV;menu();pinta();if(MV)arranca()}),bt('Normas',0,0,normas),bt('Casillas',0,cua,()=>{cua=!cua;menu();pinta()}),bt('Colocar todo con las normas',0,0,()=>{antes();coloca();hecho();avisa('Farolas, árboles y bancos, colocados')}))}
  if(modo=='suelo'||modo=='altura')L.push(bt('Pincel '+pin+'×'+pin,0,0,()=>{pin=pin==1?2:pin==2?4:pin==4?8:1;menu()}));
  if(modo=='suelo'){L.push(bt('Calle entera',mini('calle'),mat=='calle',()=>{mat='calle';menu();avisa('Arrastra en línea recta: sale la calle con sus aceras')}));for(const n in NM)L.push(bt(NM[n],mini(n),mat==n,()=>{mat=n;menu()}))}
  if(modo=='altura'){for(let k=0;k<4;k++)L.push(bt(k?'Nivel '+k:'Suelo',0,alt==k,()=>{alt=k;menu()}));L.push(bt('Escalera',0,alt==9,()=>{alt=9;menu()}))}
  if(modo=='casas'){L.push(bt('Llenar solar',mini('solar'),pie=='llenar',()=>{pie='llenar';menu()}));for(const c of['casa','grande'])for(const n in PZ)if(PZ[n].c==c)L.push(bt(c=='casa'?PZ[n].k.join('×'):PZ[n].t,c=='casa'?minic(n):`e/${n}.webp`,pie==n,()=>{pie=n;menu()}))}
  if(modo=='cosas')for(const n of Object.keys(PZ).sort((a,b)=>(PZ[b].g||PZ[b].v*2||0)-(PZ[a].g||PZ[a].v*2||0)))if(PZ[n].c=='obj')L.push(bt(PZ[n].t,PZ[n].u||`${PZ[n].g?'g':'o'}/${n}.webp`,pie==n,()=>{pie=n;menu()}));
  const x=O.scrollLeft,k=O.dataset.m==modo;O.dataset.m=modo;O.replaceChildren(...L);O.scrollLeft=k?x:0}
function normas(){const q=$('#nor');q.hidden=false;ver=true;deduce();pinta();const f=()=>{q.innerHTML=`<h2>Normas</h2><p>${mal.length?`Hay ${mal.length} ${mal.length==1?'cosa que no cumple':'cosas que no cumplen'}, en rojo en el mapa.`:'Todo cumple las normas.'}</p>`;
  for(const[k,t,d,,n,mn,mx]of R){const e=document.createElement('label');e.className='no';e.innerHTML=`<b>${t}</b><small>${d}</small>`;if(n){const c=document.createElement('div');c.className='cu';const s=document.createElement('span');s.textContent=nr[k];const b=(t,v,l)=>{const x=document.createElement('button');x.textContent=t;x.ariaLabel=t=='+'?'Más':'Menos';x.onclick=ev=>{ev.preventDefault();nr[k]=Math.max(mn,Math.min(mx,nr[k]+v));tz={};deduce();guarda();f();pinta()};return x};c.append(b('−',-1,'Más juntas'),s,b('+',1,'Más separadas'));e.append(c)}else{const i=document.createElement('input');i.type='checkbox';i.checked=!!nr[k];i.onchange=()=>{nr[k]=i.checked?1:0;tz={};deduce();guarda();f();pinta()};e.append(i)}q.append(e)}
  const b=document.createElement('div');b.className='bo';const c=bt('Cerrar',0,0,()=>{q.hidden=true;ver=false;pinta()}),a=bt('Colocar todo',0,0,()=>{antes();coloca();hecho();f()});a.className='pr';b.append(c,a);q.append(b)};f()}
$('#mas').onclick=()=>{const q=$('#nor');q.hidden=false;q.innerHTML='<h2>Guardar</h2><p>Se guarda sola en este navegador. Para que yo la vea, dale a “Mandársela a Claude” y avísame en el chat.</p>';const t=document.createElement('textarea');t.value=foto();t.ariaLabel='Código de la ciudad';q.append(t);const fi=(...a)=>{const d=document.createElement('div');d.className='bo';d.append(...a);q.append(d)};const ci=()=>{q.hidden=true};
  const co=bt('Copiar código',0,0,async()=>{try{await navigator.clipboard.writeText(t.value);avisa('Copiado')}catch(e){t.select();let ok=0;try{ok=document.execCommand('copy')}catch(_){}avisa(ok?'Copiado':'Cópialo a mano: ya está seleccionado')}});fi(co,bt('Abrir este código',0,0,()=>{const a=foto();try{abre(t.value);hi.push(a);guarda();bot();ci()}catch(e){abre(a);avisa('Ese código no vale')}}));
  const man=bt('Mandársela a Claude',0,0,async()=>{man.disabled=true;man.textContent='Mandando…';let ok=0;try{const db=window.claude&&await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),12000))]);if(db){await Promise.race([db.doc('envios/ultimo').set({codigo:foto(),mapa:cual,cuando:new Date().toISOString()}),new Promise((_,n)=>setTimeout(()=>n(new Error('tarde')),15000))]);ok=1}}catch(e){console.warn(e)}man.disabled=false;man.textContent='Mandársela a Claude';avisa(ok?'Mandada. Díselo en el chat y la miro':'No se ha podido mandar. Usa “Copiar código” y pégamelo')});man.className='pr';fi(man);fi(bt('Empezar de cero',0,0,()=>{antes();m.fill(AC);h.fill(0);es.fill(0);ob=[];hecho();ci()}));fi(bt('Cerrar',0,0,ci))};
$('#des').onclick=()=>{if(hi.length){ha.push(foto());abre(hi.pop());guarda();bot()}};$('#reh').onclick=()=>{if(ha.length){hi.push(foto());abre(ha.pop());guarda();bot()}};
$('#pas').onclick=pasea;$('#map').onclick=mapas;
function mide(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;pinta()}addEventListener('resize',mide);
Promise.all([...[...MAT.filter(n=>n!='vacio'),'franja'].map(n=>img('s-'+n,`s/${n+(NUE[n]||'')}.webp`)),img('s-bordillo','s/bordillo-2.webp'),img('s-muro','s/muro.webp'),...['fuente','taxi-f','taxi-b','l-pizza','l-hotel','l-teatro','l-donut','l-skins'].map(n=>img('v-'+n,`v/${n}.webp`)),...['tan','hut','chi','cla'].map(n=>img('t-'+n,`t/${n}.webp`)),...Object.keys(PZ).filter(n=>PZ[n].c!='casa'&&!PZ[n].v).map(n=>img(n,(PZ[n].g?'g/':PZ[n].c=='obj'?'o/':'e/')+n+'.webp'))]).then(()=>{for(const n in PZ)if(PZ[n].v){const p=PZ[n],c=document.createElement('canvas');c.width=p.w;c.height=p.h;const q=c.getContext('2d');q.translate(p.x,p.y);PINT[n](q,1.4,0,1,IM);IM[n]=c;p.u=c.toDataURL()}try{if(lee('edc-v')=='H'&&lee('edc-H')){localStorage.setItem('edc-J',lee('edc-H'));localStorage.removeItem('edc-H')}}catch(e){}const u=lee('edc-v')=='H2'?lee('edc-cual'):'H';try{localStorage.setItem('edc-v','H2')}catch(e){}carga(DN.some(d=>d[0]==u)||u=='T'||u=='J'?u:'H',1);mide();camIni();menu();bot();pinta();$('#car').remove();arranca()});
// ---------- vida: gente, taxis, letreros, mar y tren
let MV=true,TI=0,CO=[],cT=1,baseO=null;const GT=new Map,TN={x:-1,t:5};
function viva(){return MV&&modo=='mover'&&sel<0&&!fan}
const libreG=(i,j)=>pisa(i,j)&&!es[id(i,j)]&&(m[id(i,j)]!=AS||CR[id(i,j)]>1)&&!(OC[id(i,j)]>=0&&!PZ[ob[OC[id(i,j)]].n].g);
function rutaG(i0,j0,i1,j1){const pa=new Map([[id(i0,j0),-1]]),Q=[id(i0,j0)];for(let q=0;q<Q.length&&q<420;q++){const k=Q[q],i=k/N|0,j=k%N;if(i==i1&&j==j1){const R=[];for(let e=k;pa.get(e)!=-1;e=pa.get(e))R.unshift([e/N|0,e%N]);return R}for(const[a,b]of DI){const x=i+a,y=j+b;if(!en(x,y)||pa.has(id(x,y))||!libreG(x,y)||HH(x,y)!=HH(i,j))continue;pa.set(id(x,y),k);Q.push(id(x,y))}}return[]}
// gente de paso: no se guarda con el mapa, sale sola por donde se puede andar
let GX=[],gxt=null;function depaso(){const n=nr.gentio*18;if(gxt!==tz&&GX.length)GX=GX.filter(o=>{const A=GT.get(o);return A?libreG(A.i,A.j):libreG(o.i,o.j)});gxt=tz;if(GX.length>n)GX.length=n;if(GX.length<n){const V=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const t=M(i,j);if((t==AC||t==PL||t==AD||t==WO)&&libreG(i,j))V.push([i,j])}if(!V.length)return;for(let q=0;q<200&&GX.length<n;q++){const[i,j]=V[Math.floor(Math.random()*V.length)];if(GX.some(o=>o.i==i&&o.j==j))continue;GX.push({n:GEN[Math.floor(Math.random()*GEN.length)],i,j});if(Math.random()<.35&&libreG(i+1,j)&&GX.length<n)GX.push({n:GEN[Math.floor(Math.random()*GEN.length)],i:i+1,j,ch:1})}}}
function gente(dt){depaso();for(const o of GT.keys())if(!ob.includes(o)&&!GX.includes(o))GT.delete(o);const oc=new Set;for(const o of[...ob,...GX]){if(!PZ[o.n].g||KA&&o===KA.o||!KA&&o.n=='caballo')continue;let A=GT.get(o);if(!A||A.oi!=o.i||A.oj!=o.j){A={oi:o.i,oj:o.j,i:o.i,j:o.j,a:o.i,b:o.j,z:HH(o.i,o.j),s:0,u:0,r:[],w:Math.random()*4000,u0:(hs(o.i,o.j,202)-.5)*.4,v0:(hs(o.i,o.j,203)-.5)*.4,ve:430+hs(o.i,o.j,204)*260};GT.set(o,A)}oc.add(id(A.i,A.j));if(A.r[0])oc.add(id(...A.r[0]))}
  if(KA)oc.add(id(KA.i,KA.j));
  for(const A of GT.values()){if(A.w>0){A.w-=dt;continue}if(!A.r.length){if(!pisa(A.i,A.j)){A.w=9e9;continue}const x=A.i+Math.round((Math.random()-.5)*14),y=A.j+Math.round((Math.random()-.5)*14);if(en(x,y)&&libreG(x,y)){A.r=rutaG(A.i,A.j,x,y);A.u=0}if(!A.r.length)A.w=600+Math.random()*900;continue}
    const[i,j]=A.r[0];if(A.u==0){for(const B of GT.values())if(B!==A&&(B.i==i&&B.j==j||B.r[0]&&B.u>0&&B.r[0][0]==i&&B.r[0][1]==j)){A.w=350;if(Math.random()<.3)A.r=[];break}if(A.w>0)continue;if(!libreG(i,j)){A.r=[];continue}if(CR[id(i,j)]>1&&!(m[id(A.i,A.j)]==AS)&&CO.some(c=>Math.abs(c.x-i)+Math.abs(c.y-j)<4.5)){A.w=300;continue}}
    A.u+=dt/A.ve;const u=Math.min(1,A.u);A.a=A.i+(i-A.i)*u;A.b=A.j+(j-A.j)*u;const z0=HH(A.i,A.j)-(M(A.i,A.j)==AS?.21:0),z1=HH(i,j)-(M(i,j)==AS?.21:0);A.z=z0+(z1-z0)*u;A.s=Math.abs(Math.sin(u*6.283))*5;if(u>=1){A.i=i;A.j=j;A.u=0;A.s=0;A.r.shift();if(!A.r.length)A.w=900+Math.random()*4200}}
  const Q=[...GT.values()].filter(A=>A.w>700&&!A.r.length);for(const A of GT.values())A.ch=0;for(let a=0;a<Q.length;a++)for(let b=a+1;b<Q.length;b++)if(Math.abs(Q[a].i-Q[b].i)+Math.abs(Q[a].j-Q[b].j)==1){Q[a].ch=1;if(!Q[a].cha){Q[a].cha=Q[b].cha=1;Q[a].w=Q[b].w=3000+Math.random()*6000}}for(const A of GT.values())if(A.r.length)A.cha=0}
// taxis: van por su derecha, giran en los cruces y frenan si hay alguien
const carril=(i,j,d)=>{for(let q=1;q<4;q++)if(M(i+d[0]*q,j+d[1]*q)!=AS)return false;const x=i+d[0]*3,y=j+d[1]*3;return M(x-d[1],y+d[0])!=AS&&M(x+d[1],y-d[0])==AS};
function taxis(dt){cT-=dt/1000;if(cT<0&&CO.length<5){cT=2.2+Math.random()*3;const S=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(m[id(i,j)]==AS)for(const d of DI)if(M(i-d[0],j-d[1])<=0&&carril(i,j,d)&&!CO.some(c=>Math.hypot(c.x-i,c.y-j)<5))S.push([i,j,d]);if(S.length){const[i,j,d]=S[Math.floor(Math.random()*S.length)];CO.push({x:i-d[0]*.4,y:j-d[1]*.4,i,j,d,v:0,al:0,g:0})}}
  for(const c of CO){let ob_=.0052;const[dx,dy]=c.d;for(const o of CO)if(o!==c){const u=(o.x-c.x)*dx+(o.y-c.y)*dy,w=Math.abs((o.x-c.x)*dy)+Math.abs((o.y-c.y)*dx);if(u>0&&u<3.4&&w<.8)ob_=0}
    const fr=(a,b)=>{const u=(a-c.x)*dx+(b-c.y)*dy,w=Math.abs((a-c.x)*dy)+Math.abs((b-c.y)*dx);return u>.3&&u<3.3&&w<1.15};for(const A of GT.values())if(M(A.i,A.j)==AS||A.r[0]&&A.u>0&&M(...A.r[0])==AS)if(fr(A.a,A.b))ob_=0;if(KA&&M(Math.round(KA.a),Math.round(KA.b))==AS&&fr(KA.a,KA.b))ob_=0;
    {const X=Math.round(c.x),Y=Math.round(c.y),en1=(i,j)=>en(i,j)&&CR[id(i,j)]==1;if(!en1(X,Y)&&!en1(c.i,c.j)||!en1(X,Y)&&en1(c.i,c.j)){let q=0;for(let k=1;k<3;k++)if(en1(X+dx*k,Y+dy*k)){q=k;break}if(q&&(c.q||0)<7000)for(const o of CO)if(o!==c&&en1(Math.round(o.x),Math.round(o.y))&&Math.hypot(o.x-(X+dx*(q+.5)),o.y-(Y+dy*(q+.5)))<2.7)ob_=0}}c.q=c.v<.0003?(c.q||0)+dt:0;if(c.q>18000)c.fin=1;c.fre=ob_<c.v-.0004;c.v+=Math.max(-.000016*dt,Math.min(.0000045*dt,ob_-c.v));if(c.v<0)c.v=0;let av=c.v*dt;
    while(av>0){const u=(c.i-c.x)*dx+(c.j-c.y)*dy;if(u>av){c.x+=c.d[0]*av;c.y+=c.d[1]*av;break}c.x=c.i;c.y=c.j;av-=Math.max(0,u);
      let d=c.d;if(CR[id(c.i,c.j)]==1){if(!c.g){const O=[d,[-d[1],d[0]],[d[1],-d[0]]].filter(q=>carril(c.i,c.j,q));if(O.length){let q=O[Math.floor(Math.random()*O.length)];const ot=O.includes(d)&&Math.random()<.5?d:q;if(ot!==d||M(c.i+d[0],c.j+d[1])!=AS){c.d=ot;c.g=1;c.v*=.75}}}}else c.g=0;
      const x=c.i+c.d[0],y=c.j+c.d[1];if(M(x,y)!=AS){c.fin=1;c.i=x;c.j=y;if(c.x!=c.i&&c.fi)break;c.fi=1}else{c.i=x;c.j=y}if(c.d!==d)break}
    c.al=c.fin?c.al-dt/260:Math.min(1,c.al+dt/350)}
  CO=CO.filter(c=>!(c.fin&&c.al<=0))}
function taxi(g,c){const v=c.d[1]!=0,f=c.d[0]+c.d[1]>0,i=IM[f?'v-taxi-f':'v-taxi-b'];if(!i)return;const X=sx(c.x+.5,c.y+.5),Y=sy(c.x+.5,c.y+.5,-.21),w=208,h=w*i.height/i.width,al=Math.max(0,c.al),bo=c.v>.001?Math.sin(TI*24+c.x)*.7:0;g.globalAlpha=al*.45;const a=c.x+.5,b=c.y+.5,L=.95,A=.42;pol(g,v?[[a-A,b-L,-.21],[a+A+.15,b-L,-.21],[a+A+.15,b+L,-.21],[a-A,b+L,-.21]]:[[a-L,b-A,-.21],[a+L,b-A,-.21],[a+L,b+A+.1,-.21],[a-L,b+A+.1,-.21]],'#0a0620');g.globalAlpha=al;
  g.globalCompositeOperation='lighter';if(f){g.globalAlpha=al*.5;g.drawImage(bri('255,226,160'),sx(a+c.d[0]*2.1,b+c.d[1]*2.1)-150,sy(a+c.d[0]*2.1,b+c.d[1]*2.1,-.21)-75,300,150)}else{g.globalAlpha=al*.4;g.drawImage(bri('255,226,160'),sx(a+c.d[0]*2.2,b+c.d[1]*2.2)-140,sy(a+c.d[0]*2.2,b+c.d[1]*2.2,-.21)-70,280,140)}g.globalCompositeOperation='source-over';g.globalAlpha=al;
  g.save();g.translate(X,Y);if(!v)g.scale(-1,1);g.drawImage(i,-w/2,-h*.66+bo,w,h);const P=(u,q,r,c,a)=>FERIA.luz(g,-w/2+u*w,-h*.66+bo+q*h,r,c,a,al);if(f){P(.038,.558,26,'255,232,170',1);P(.285,.718,26,'255,232,170',1);P(.52,.11,16,'255,205,95',.8)}else{const q=c.fre||c.v<.0008;P(.026,.56,q?22:13,'255,70,60',q?1:.7);P(.294,.755,q?22:13,'255,70,60',q?1:.7);P(.51,.1,16,'255,205,95',.8)}g.restore()}
// orden: cada cosa que se mueve se mete justo detras de lo primero que la tapa
function mete(L,e){let p=L.length;for(let q=0;q<L.length;q++){const o=L[q];if((e.c<=o.a||e.d<=o.b)&&!(o.c<=e.a||o.d<=e.b)&&o.a-o.d<e.c-e.b+1&&o.c-o.b>e.a-e.d-1&&(o.k!==-1||HH(o.a,o.b)>(e.z||0)+.4)){p=q;break}}L.splice(p,0,e);return p}
function mezcla(){if(!baseO)baseO=orden.filter(e=>e.k<0||!PZ[ob[e.k].n].g);const L=baseO.slice(),T=[];
  for(const[k,o]of ob.entries()){const A=PZ[o.n].g&&GT.get(o);if(A){const e={k,a:Math.floor(A.a+.001),b:Math.floor(A.b+.001),c:Math.ceil(A.a-.001)+1,d:Math.ceil(A.b-.001)+1,z:A.z};T.push(e)}else if(PZ[o.n].g&&!(KA&&o===KA.o))T.push({k,a:o.i,b:o.j,c:o.i+1,d:o.j+1,z:HH(o.i,o.j)})}
  for(const o of GX){const A=GT.get(o),i=IM[o.n],p=PZ[o.n];if(A&&i)T.push({k:-2,f:g=>{const x=sx(A.a+.5+A.u0,A.b+.5+A.v0),y=sy(A.a+.5+A.u0,A.b+.5+A.v0,A.z);g.globalAlpha=.32;g.fillStyle='#0a0620';g.beginPath();g.ellipse(x+5,y,p.w*.46,p.w*.2,0,0,7);g.fill();g.globalAlpha=1;g.drawImage(i,x-p.x,y-A.s-p.y,p.w,p.h);if(A.ch&&cam.z>.24){const X=x+14,Y=y-p.h-16;g.fillStyle='#f6f1e6';g.strokeStyle='#15101f';g.lineWidth=2;g.beginPath();g.roundRect(X-20,Y-13,40,23,11);g.fill();g.stroke();g.fillStyle='#2a2140';for(let q=0;q<3;q++){g.beginPath();g.arc(X-9+q*9,Y-1.5-Math.max(0,Math.sin(TI*6-q*.9))*3,2.6,0,7);g.fill()}}},a:Math.floor(A.a+.001),b:Math.floor(A.b+.001),c:Math.ceil(A.a-.001)+1,d:Math.ceil(A.b-.001)+1,z:A.z})}
  for(const c of CO){const v=c.d[1]!=0;T.push({k:-2,f:g=>taxi(g,c),a:c.x-(v?0:.6),b:c.y-(v?.6:0),c:c.x+1+(v?0:.6),d:c.y+1+(v?.6:0)})}
  T.sort((p,q)=>p.a+p.b-q.a-q.b);for(const e of T)mete(L,e);return L}
const conTodo=()=>KA?conCaballo():mezcla();
function letrero(g,o,x,y,w,l,al){if(al<.05||cam.z<.13)return;const p=PZ[o.n];g.globalCompositeOperation='lighter';
  if(p.l&&IM['v-l-'+o.n]){const s=o.i*7+o.j,q=o.n=='skins'?(Math.sin(TI*13)>.93||Math.sin(TI*2.3+s)>.985?.0:.3):o.n=='pizza'?(TI%3.2<.12||TI%3.2>.24&&TI%3.2<.34?0:.32):o.n=='donut'?.2+.2*Math.sin(TI*2.1):.16+.16*Math.sin(TI*1.7+s);g.globalAlpha=al*q;g.drawImage(IM['v-l-'+o.n],x-p.l[0]*w,y-p.l[1]*l,w*(1+2*p.l[0]),l*(1+2*p.l[1]))}
  if(p.b&&cam.z>.17){const B=bri('255,214,130'),f=Math.floor(TI*8);p.b.forEach((L,q)=>{const n=L.length,md=o.n=='skins'?1:q==2?2:0;L.forEach(([u,v],k)=>{const on=md==2?(TI%4<2.6?1:k<(TI%4-2.6)/1.4*n):md==1?(k+f)%4<2:(k+(q%2?-f:f)+999)%3==0;if(!on)return;g.globalAlpha=al*(md==2?.32:.62);const r=md==2?13:12;g.drawImage(B,x+u*w-r,y+v*l-r,2*r,2*r)})})}
  g.globalCompositeOperation='source-over'}
// bombillas entre postes cercanos
function cables(g,o,al){const Q=ob.filter(q=>q.n=='poste'&&q!==o&&Math.hypot(q.i-o.i,q.j-o.j)<8.5).sort((a,b)=>Math.hypot(a.i-o.i,a.j-o.j)-Math.hypot(b.i-o.i,b.j-o.j)).slice(0,2);const X=sx(o.i+.5,o.j+.5),Y=sy(o.i+.5,o.j+.5,HH(o.i,o.j))-172;
  for(const q of Q){const mu=ob.filter(e=>e.n=='poste'&&e!==q&&Math.hypot(e.i-q.i,e.j-q.j)<8.5).sort((a,b)=>Math.hypot(a.i-q.i,a.j-q.j)-Math.hypot(b.i-q.i,b.j-q.j)).slice(0,2).includes(o);if(mu&&(q.i+q.j>o.i+o.j||q.i+q.j==o.i+o.j&&q.i>o.i))continue;const x=sx(q.i+.5,q.j+.5),y=sy(q.i+.5,q.j+.5,HH(q.i,q.j))-172,L=Math.hypot(x-X,y-Y),ca=Math.min(46,L*.13);g.globalAlpha=al;g.strokeStyle='#15101f';g.lineWidth=1.8;g.beginPath();for(let k=0;k<=16;k++){const u=k/16;g[k?'lineTo':'moveTo'](X+(x-X)*u,Y+(y-Y)*u+Math.sin(u*3.1416)*ca)}g.stroke();const n=Math.max(3,Math.round(L/30));for(let k=1;k<n;k++){const u=k/n;FERIA.luz(g,X+(x-X)*u,Y+(y-Y)*u+Math.sin(u*3.1416)*ca+4,13,FERIA.CO[(k+o.i)%6],.7+.3*Math.sin(TI*3+k*1.7+o.j),al)}}}
// destellos en el agua y reflejo de la feria
function mar(g,z,ox,oy,ve){g.setTransform(z,0,0,z,ox,oy);g.globalCompositeOperation='lighter';g.fillStyle='#9fd0ff';for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(m[id(i,j)]!=AG)continue;const u=hs(i,j,210);if(u>.42)continue;const x=sx(i+.5,j+.5),y=sy(i+.5,j+.5,-.55);if(!ve(x-60,y-30,120,60))continue;const a=Math.sin(TI*(.8+u*2)+u*60);if(a<.1)continue;g.globalAlpha=a*.34;g.beginPath();g.ellipse(x+(u-.2)*120+Math.sin(TI*.5+u*9)*12,y+(hs(i,j,211)-.5)*40,16+u*26,2.2,0,0,7);g.fill()}
  for(const o of ob)if(o.n=='noria'||o.n=='carrusel'){const p=PZ[o.n].k,c=[o.i+p[0]/2,o.j+p[1]/2];let s=0;while(s<16&&M(Math.floor(c[0]+s),Math.floor(c[1]+s))!=AG)s++;if(s>15)continue;for(let k=0;k<(o.n=='noria'?9:4);k++){const w=o.n=='noria'?(k-4)*58:(k-1.5)*70,x=sx(...c)+w,y=sy(c[0]+s,c[1]+s,-.55)+Math.abs(w)*.5*0+30;if(M(Math.floor(c[0]+s+w/192+.2),Math.floor(c[1]+s-w/192+.2))!=AG)continue;for(let q=0;q<6;q++){g.globalAlpha=(.62-.08*q)*(.75+.25*Math.sin(TI*2.4+q+k));g.drawImage(bri(FERIA.CO[(k+Math.floor(TI*1.2))%6]),x-30+Math.sin(TI*1.6+q*1.9+k)*9,y+q*26-10,60,24)}}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1}
// tren elevado: un viaducto por detras, y cada rato pasa
const VZ=300,VO=-3.2;let lar=[0,0];
function trenMide(){let a=0,b=0;for(let k=0;k<N;k++){for(let q=0;q<8;q++){if(M(k,q)>0)a=k+1;if(M(q,k)>0)b=k+1}}lar=[a,b]}
function lejos(g,LA,LB,ve){const T=[];for(let q=0;q<2;q++)for(let k=-6;k<Math.max(LA,LB)+2;k+=2.4){const u=hs(k*7+q,q*3,300),d=-7.5-q*4,w=1.7+u*.8,al=(3+hs(k,q,301)*9+q*4)*(1),j=k+u;if(j<LB+1)T.push([d,j,d+w,j+w,al,k*3+q,q]);if(j<LA+1&&j>-5)T.push([j,d,j+w,d+w,al*.93,k*5+q+9,q])}T.sort((a,b)=>a[6]<b[6]?1:a[6]>b[6]?-1:a[0]+a[1]-b[0]-b[1]);g.lineWidth=1;
  for(const[a,b,c,d,al,s,q]of T){const x=sx(a,d),w=sx(c,b)-x,y=sy(a,b,al);if(!ve(x,y,w,sy(c,d,-3)-y))continue;const C=q?['#13122c','#0f0e25','#0c0b1f']:['#1c1a3a','#161532','#11102a'];pol(g,[[a,d,al],[c,d,al],[c,d,-3],[a,d,-3]],C[1]);pol(g,[[c,b,al],[c,d,al],[c,d,-3],[c,b,-3]],C[2]);pol(g,[[a,b,al],[c,b,al],[c,d,al],[a,d,al]],C[0]);
    if(cam.z>.1){g.fillStyle=q?'rgba(214,170,96,.26)':'rgba(240,190,110,.42)';for(let e=0;e<13;e++){const h_=hs(s+e,e,302),v=.12+Math.floor(hs(e,s,303)*4)*.22,zz=al-.7-Math.floor(h_*(al+1)/.9)*.9;if(zz<-1)continue;const L=hs(s,e,304)<.5,X=L?sx(a+(c-a)*v,d):sx(c,b+(d-b)*v),Y=L?sy(a+(c-a)*v,d,zz):sy(c,b+(d-b)*v,zz);g.fillRect(X,Y,9,13)}}}}
function viaducto(g,z,ox,oy,ve){g.setTransform(z,0,0,z,ox,oy);trenMide();const[LA,LB]=lar;lejos(g,LA,LB,ve);const Z=VZ/LV,caj=(a,b,c,d,z0,z1,t,l,r)=>{const x0=sx(a,d),x1=sx(c,b);if(!ve(x0,sy(a,b,z1),x1-x0,sy(c,d,z0)-sy(a,b,z1)))return;caja(g,a,b,c,d,z0,z1,t,l,r)};g.lineWidth=1.4;
  const pi=(a,b,ej)=>{const w=.13;for(const s of[-.55,.55]){const x=ej?a+s:a,y=ej?b:b+s;caj(x-w,y-w,x+w,y+w,0,Z-.5,'#3b3860','#292648','#1f1c3a')}ej?caj(a-.8,b-.16,a+.8,b+.16,Z-.75,Z-.35,'#48446e','#312e54','#252243'):caj(a-.16,b-.8,a+.16,b+.8,Z-.75,Z-.35,'#48446e','#312e54','#252243')};
  for(let k=Math.floor(LB/4)*4;k>=0;k-=4)pi(VO,k,1);for(let k=0;k<=LA;k+=4)pi(k,VO,0);
  caj(VO-.62,VO,VO+.62,LB+1,Z-.35,Z,'#454170','#2f2c52','#28254a');caj(VO-.62,VO-.62,LA+1,VO+.62,Z-.35,Z,'#454170','#33305a','#242142');
  g.lineWidth=2.4;g.strokeStyle='#716c98';for(const s of[-.28,.28]){g.beginPath();g.moveTo(sx(VO+s,LB+1),sy(VO+s,LB+1,Z));g.lineTo(sx(VO+s,VO+s),sy(VO+s,VO+s,Z));g.lineTo(sx(LA+1,VO+s),sy(LA+1,VO+s,Z));g.stroke()}
  if(TN.x<0||!(KA||viva()))return;const T=LA+LB+8,CL=5.2;for(let c=4;c>=0;c--){const s=TN.x-c*(CL+.35)-CL,m0=s+CL/2;if(s<-1||s+CL>T+1)continue;const lb=LB+3.2,iz=m0<lb,al=1;const vag=(a,b,c1,d,f)=>{caj(a,b,c1,d,Z+.08,Z+.35,'#1f1b33','#1a172c','#151224');caj(a,b,c1,d,Z+.35,Z+2.55,'#8d93b8','#5c648f','#454b76');const P=(u0,u1,z0,z1,co)=>pol(g,iz?[[c1,d-u0,z0],[c1,d-u1,z0],[c1,d-u1,z1],[c1,d-u0,z1]]:[[a+u0,d,z0],[a+u1,d,z0],[a+u1,d,z1],[a+u0,d,z1]],co);if(!ve(sx(a,d)-20,sy(a,b,Z+3),sx(c1,b)-sx(a,d)+40,700))return;P(0,CL,Z+.75,Z+.98,'#c9763c');for(let k=0;k<7;k++){const pu=k==1||k==5,u=.28+k*.68;P(u,u+(pu?.42:.5),pu?Z+.45:Z+1.2,Z+2.1,pu?'#ffd88c':'#ffe6a8')}g.globalCompositeOperation='lighter';g.globalAlpha=.35;const x=sx((a+c1)/2,(b+d)/2),y=sy((a+c1)/2,(b+d)/2,Z+1);g.drawImage(bri('255,205,120'),x-260,y-130,520,260);if(f){g.globalAlpha=.95;const e=iz?[VO,b]:[c1,VO];g.drawImage(bri('255,240,190'),sx(...e)-70,sy(...e,Z+1)-70,140,140)}g.globalCompositeOperation='source-over';g.globalAlpha=1};
    if(iz){const b=LB-s-CL;vag(VO-.5,Math.max(VO,b),VO+.5,b+CL,c==0)}else{const a=s-lb+VO;vag(Math.max(VO-.5,a),VO-.5,a+CL,VO+.5,c==0)}}}
function tren(dt){if(!nr.tren)return;if(TN.x<0){TN.t-=dt/1000;if(TN.t<0)TN.x=0}else{TN.x+=dt*.0092;if(TN.x>lar[0]+lar[1]+40){TN.x=-1;TN.t=16+Math.random()*12}}}
const MR=[-2650,2700,-800,2560];function encuadra(){if(!nr.marco)return;const z=Math.max(cam.z,W/(MR[1]-MR[0]),H/(MR[3]-MR[2]));cam.z=z;const a=W/2/z,b=H/2/z;cam.x=Math.max(MR[0]+a,Math.min(MR[1]-a,cam.x));cam.y=Math.max(MR[2]+b,Math.min(MR[3]-b,cam.y))}
function mueve(dt){TI+=dt/1000;gente(dt);taxis(dt);tren(dt)}
let uT=0,arr=false;function arranca(){if(arr)return;arr=true;requestAnimationFrame(late)}
function late(t){if(!MV){arr=false;return}requestAnimationFrame(late);if(KA||!viva()||document.hidden||!$('#nor').hidden)return;const dt=t-uT;if(dt<31)return;uT=t;mueve(Math.min(70,dt));dib()}
window.ED={mapaH,carga,coloca,get CO(){return CO},get AG(){return GT},TN,mueve,get GX(){return GX},get MV(){return MV},set MV(v){MV=v},a(i,j){KA.r=camino(KA.i,KA.j,i,j);KA.d=KA.r.at(-1)||null},get KA(){return KA},get APA(){return [...APA].map(([o,f])=>[o.n,o.i,o.j,f])},vaA,cam,pinta,get ob(){return ob},get mal(){return mal},foto,aCasilla,dib};
})();
