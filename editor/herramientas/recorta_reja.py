"""Saca de inicio/ley-plaza.webp la barandilla de delante del tablado (inicio/ley-reja.webp, con transparencia) para que el rey y las torres queden detras. Origen del recorte: (250,1494)."""
import os
from PIL import Image,ImageDraw
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));I=Image.open(R+'/inicio/ley-plaza.webp').convert('RGB')
X0,Y0,X1,Y1=250,1494,1262,1625;K=4;M=Image.new('L',((X1-X0)*K,(Y1-Y0)*K));d=ImageDraw.Draw(M);p=lambda *q:d.polygon([((x-X0)*K,(y-Y0)*K) for x,y in q],fill=255);c=lambda a,b,e,f:p((a,b),(e,b),(e,f),(a,f))
p((270,1503),(282,1500),(298,1501),(299,1587),(292,1593),(270,1593));c(290,1513,570,1532)
for a,b in((336,353),(391,409),(447,465),(504,522)):c(a,1531,b,1592)
p((256,1593),(270,1586),(555,1586),(540,1625),(265,1625),(264,1606),(256,1606))
p((562,1508),(574,1499),(606,1499),(612,1504),(610,1516),(609,1579),(614,1583),(612,1612),(600,1618),(600,1625),(535,1625),(566,1534),(567,1518),(563,1516))
p((899,1503),(904,1499),(935,1499),(950,1506),(949,1517),(946,1518),(946,1533),(978,1625),(912,1625),(902,1612),(899,1584),(904,1579),(902,1516))
p((945,1513),(1214,1513),(1223,1518),(1223,1532),(945,1532))
for a,b in((990,1008),(1047,1066),(1104,1122),(1159,1177)):c(a,1531,b,1592)
p((1213,1502),(1232,1500),(1243,1504),(1243,1592),(1222,1593),(1213,1587));p((960,1586),(1243,1586),(1256,1593),(1256,1606),(1248,1606),(1247,1625),(975,1625))
S=I.crop((X0,Y0,X1,Y1));S.putalpha(M.resize(S.size,Image.LANCZOS));S.save(R+'/inicio/ley-reja.webp',quality=90,method=6);print(S.size,os.path.getsize(R+'/inicio/ley-reja.webp'))
