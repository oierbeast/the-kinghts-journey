import cv2,numpy as np
F=cv2.imread('base.png');m=np.zeros(F.shape[:2],np.uint8);P=lambda p:np.array(p,np.int32)
for p in ([(2478,1050),(2500,1048),(2506,1075),(2508,1106),(2472,1106),(2474,1075)],[(2912,890),(2938,888),(2952,905),(2950,934),(2918,930),(2906,905)],[(3498,860),(3514,860),(3528,888),(3526,900),(3496,914),(3490,902)],[(1712,762),(1732,764),(1748,790),(1746,806),(1716,814),(1706,806)]):cv2.fillPoly(m,[P(p)],255)
F=cv2.inpaint(F,m,9,cv2.INPAINT_TELEA)
# el hueco del muro bajo la via se oscurece: ahi esta el paso inferior
p=P([(2268,1492),(2312,1478),(2312,1574),(2268,1592)]);k=np.zeros(F.shape[:2],np.float32);cv2.fillPoly(k,[p],1);k=cv2.GaussianBlur(k,(0,0),1.2)[...,None]
g=np.clip((np.arange(F.shape[0])-1480)/110.,0,1)[:,None,None];F=(F*(1-k)+k*(np.array([34,28,26])+g*np.array([16,34,52]))).astype('uint8');cv2.polylines(F,[p],True,(24,20,20),4,cv2.LINE_AA)
cv2.imwrite('centro-hd.png',F)
