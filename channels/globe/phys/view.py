import numpy as np,sys
from PIL import Image,ImageDraw
W=[]
for m in sys.argv[2:]:
    b=open(f'{sys.argv[1]}/{m}.bin','rb').read();F,N=np.frombuffer(b,np.int32,2);r=np.frombuffer(b[8:],np.uint8).reshape(F,16+8*N);row=[]
    for k in np.linspace(0,F-1,8).astype(int):
        e=r[k,:16].copy().view(np.float32);q=r[k,16:].reshape(N,8).copy();xy=q[:,:4].copy().view(np.int16).reshape(N,2);xy=xy-np.array([0,0]);im=Image.new('RGB',(330,230),'#ddd');d=ImageDraw.Draw(im)
        for (x,y),t in zip(xy[::1],q[:,4]):d.rectangle([(x+1100)/9,y/9 if m!='street' else y/9,(x+1100)/9+1.5,y/9+1.5],fill=(60+t//2,30+t//4,10))
        d.text((4,4),f'{m} {k} front {e[0]:.0f} bx {e[1]:.0f} th {e[2]:.2f}',fill='red');row.append(np.array(im))
    W.append(np.concatenate(row,1))
Image.fromarray(np.concatenate(W,0)).save('/tmp/claude-0/phys.png')
