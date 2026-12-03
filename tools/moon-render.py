import numpy as np, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
tex=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)/255
TH,TW,_=tex.shape
W,H=2790,1863; S=2
w,h=W*S,H*S
D=2250*S; R=D/2; cx=w/2; cy=R+ 150*S   # disc top 150px below top edge; bottom cut off
y,x=np.mgrid[0:h,0:w].astype(np.float32)
nx=(x+0.5-cx)/R; ny=-(y+0.5-cy)/R
r2=nx*nx+ny*ny; inside=r2<=1
nz=np.sqrt(np.clip(1-r2,0,1))
lat=np.arcsin(np.clip(ny,-1,1)); lon=np.arctan2(nx,nz)
u=((lon/(2*np.pi)+0.5)*TW).astype(np.int32)%TW
v=np.clip(((0.5-lat/np.pi)*TH).astype(np.int32),0,TH-1)
col=tex[v,u]
L=np.array([-0.35,0.30,0.89]); L/=np.linalg.norm(L)
mu=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1); mu0=nz
ls=2*mu/(mu+mu0+1e-6)              # Lommel-Seeliger: flat, lunar-looking
shade=np.clip(0.15+0.95*ls*np.power(mu,0.25),0,1.15)
rgb=np.clip(col*shade[...,None]*1.08,0,1)
# anti-aliased edge
edge=np.clip((1-np.sqrt(r2))*R/1.0,0,1)
a=edge*inside
img=np.dstack([rgb,a[...,None]])
out=Image.fromarray((img*255).astype(np.uint8),'RGBA').resize((W,H),Image.LANCZOS)
out.save(sys.argv[2],optimize=True)
