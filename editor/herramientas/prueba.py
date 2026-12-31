# Abre el juego en movil y ordenador simulados, entra en El Centro y saca capturas en la carpeta temporal.
# Necesita playwright. Si no hay acceso al CDN: THREE=/ruta/three.min.js (r128) python3 prueba.py
import os,sys,json,subprocess,tempfile
from playwright.sync_api import sync_playwright as P
RA=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));PO=8190;T=tempfile.gettempdir()
ST={'cv':12,'camp':32,'wd':2,'cine':1,'lch':1,'sound':False,'skinV':2,'skin':'marble','skinPref':'marble','sk':['marble','gold','toon','peones'],'how':1,'hsk':1,'tut1':1,'secT':1,'skx':1,'int':[0,1,2,3,4,5,6],'rkt':[0,1,2,3,4],'rkD':[0,1,2,3,4],'cgz':1,'cg2':1,'mon':300,'done':{**{str(i):1 for i in range(1,32)},'101':1,'105':1,'107':1}}
def abre(p,w,h):
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_context(viewport={'width':w,'height':h}).new_page();g.set_default_timeout(60000);er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('response',lambda r:r.status>=400 and 'favicon' not in r.url and er.append(r.url))
    if os.environ.get('THREE'):g.route('**/three.min.js*',lambda r:r.fulfill(path=os.environ['THREE'],content_type='application/javascript'))
    g.add_init_script("if(!localStorage.tkj_set)localStorage.setItem('tkj_set',%s)"%json.dumps(json.dumps(ST)));g.goto(f'http://127.0.0.1:{PO}/index.html',wait_until='domcontentloaded');g.wait_for_timeout(4500)
    g.evaluate("()=>{const c=document.getElementById('cover');if(c)c.remove();document.body.classList.remove('porta','plis')}");return b,g,er
def centro(g):
    g.evaluate("()=>{LV_AT=25;setTab('tabLevels');renderLevels()}");g.wait_for_timeout(1500);g.evaluate("()=>document.querySelector('.alc').click()")
    g.wait_for_function("()=>window.CIMAP&&!CIMAP.dbg.est().ocup");g.wait_for_timeout(800);g.evaluate("()=>CIMAP.dbg.toca(2040,2000)")
    g.wait_for_function("()=>window.CIMAP&&!CIMAP.dbg.est().ocup&&document.querySelector('#cium h3').textContent==='El Centro'")
if __name__=='__main__':
    s=subprocess.Popen([sys.executable,'-m','http.server',str(PO)],cwd=RA,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        with P() as p:
            for w,h,n in((390,844,'movil'),(1440,860,'ordenador')):
                b,g,er=abre(p,w,h);centro(g);g.wait_for_timeout(2500);f=f'{T}/centro-{n}.png';g.screenshot(path=f);print(n,'errores:',er,f);b.close()
    finally:s.terminate()
