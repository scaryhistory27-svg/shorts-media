// cartoon Earth with real geography: per-pixel sphere ray-cast in device pixels (sharp at any camera zoom)
window.EARTH3=(()=>{const tex={},load=(k,u)=>new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);tex[k]={w:i.width,h:i.height,d:new Uint32Array(g.getImageData(0,0,i.width,i.height).data.buffer)};ok()};i.src=u});
const ready=Promise.all(Object.entries(EARTH).map(([k,u])=>load(k,u)));const TP0=Math.PI*2,off=document.createElement('canvas');
function draw(cx,cy,r,lon0,lat0,{dark=0,cl=0}={}){const x=document.getElementById('c').getContext('2d'),m=x.getTransform(),s=Math.hypot(m.a,m.b),X=m.a*cx+m.c*cy+m.e,Y=m.b*cx+m.d*cy+m.f,R=r*s,A=R*1.14;
 const x0=Math.max(0,Math.floor(X-A)),x1=Math.min(1080,Math.ceil(X+A)),y0=Math.max(0,Math.floor(Y-A)),y1=Math.min(1920,Math.ceil(Y+A)),w=x1-x0,h=y1-y0,D=Math.PI/180,sa=Math.sin(lat0*D),ca=Math.cos(lat0*D);
 if(w>0&&h>0){off.width=w;off.height=h;const g=off.getContext('2d'),im=g.createImageData(w,h),o=im.data,{day,cloud}=tex,L=[.50,-.52,.69],TP=Math.PI*2;
 for(let j=0;j<h;j++){const ny=(j+y0+.5-Y)/R;for(let i=0;i<w;i++){const nx=(i+x0+.5-X)/R,q=nx*nx+ny*ny,p=(j*w+i)*4;
  if(q>=1){const e=(Math.sqrt(q)-1)/.14;if(e<1){const a=(1-e)*(1-e)*(1-e),li=.55+.45*Math.max(0,(nx*L[0]+ny*L[1]));o[p]=dark?90:150;o[p+1]=dark?120:215;o[p+2]=dark?150:255;o[p+3]=255*a*(dark?.35:.8)*li}continue}
  const nz=Math.sqrt(1-q),Z=nz*ca+ny*sa,YY=-ny*ca+nz*sa,la=Math.asin(YY<-1?-1:YY>1?1:YY),lo=Math.atan2(nx,Z)+lon0*D;let u=lo/TP+.5;u-=Math.floor(u);const v=.5-la/Math.PI;
  // bilinear day texture
  const fu=u*day.w-.5,fv=Math.min(day.h-1.001,Math.max(0,v*day.h-.5)),iu=Math.floor(fu),iv=fv|0,du=fu-iu,dv=fv-iv,a0=(iu+day.w)%day.w,a1=(iu+1)%day.w,c00=day.d[iv*day.w+a0],c10=day.d[iv*day.w+a1],c01=day.d[(iv+1)*day.w+a0],c11=day.d[(iv+1)*day.w+a1],w0=(1-du)*(1-dv),w1=du*(1-dv),w2=(1-du)*dv,w3=du*dv;
  let r_=(c00&255)*w0+(c10&255)*w1+(c01&255)*w2+(c11&255)*w3,g_=(c00>>8&255)*w0+(c10>>8&255)*w1+(c01>>8&255)*w2+(c11>>8&255)*w3,b_=(c00>>16&255)*w0+(c10>>16&255)*w1+(c01>>16&255)*w2+(c11>>16&255)*w3;
  const df=nx*L[0]+ny*L[1]+nz*L[2];
  let cu=u+cl/360;cu-=Math.floor(cu);const cw=cloud.w,gu=cu*cw-.5,gv=Math.min(cloud.h-1.001,Math.max(0,v*cloud.h-.5)),ju=Math.floor(gu),jv=gv|0,eu=gu-ju,ev=gv-jv,b0=(ju+cw)%cw,b1=(ju+1)%cw,cd=cloud.d;
  let k=((cd[jv*cw+b0]&255)*(1-eu)+(cd[jv*cw+b1]&255)*eu)*(1-ev)+((cd[(jv+1)*cw+b0]&255)*(1-eu)+(cd[(jv+1)*cw+b1]&255)*eu)*ev;k/=255;
  // painted light: soft gradient + two clean cel steps, like the characters
  const ss=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)},st=.55*ss(.02,.08,df)+.25*ss(.38,.44,df)+.20*Math.max(0,df);
  const rim=Math.pow(1-nz,3.2);
  if(!dark){const li=.50+.58*st;r_=r_*li*(1-k)+255*k*(.66+.36*st);g_=g_*li*(1-k)+255*k*(.74+.28*st);b_=(b_*li+14*(1-st))*(1-k)+255*k*(.88+.14*st);
   const h1=ss(.80,1.0,nx*.40+ny*-.44+nz*.80),hl=.42*h1*(1-k);r_+=(255-r_)*hl;g_+=(255-g_)*hl;b_+=(255-b_)*hl;r_+=(190-r_)*rim*.55;g_+=(238-g_)*rim*.55;b_+=(255-b_)*rim*.55}
  else{const y=.3*r_+.59*g_+.11*b_,li=.20+.62*st;r_=(y+(r_-y)*.38)*li*1.02+6;g_=(y+(g_-y)*.38)*li*.96+8;b_=(y+(b_-y)*.38)*li*.92+14;r_=r_*(1-k)+150*k*li;g_=g_*(1-k)+154*k*li;b_=b_*(1-k)+164*k*li;r_+=60*rim*(.3+st);g_+=80*rim*(.3+st);b_+=105*rim*(.3+st)}
  o[p]=r_;o[p+1]=g_;o[p+2]=b_;const ed=(1-Math.sqrt(q))*R;o[p+3]=ed<1?255*Math.max(.5,ed):255}}
 g.putImageData(im,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(off,x0,y0);x.restore();x.lineWidth=10;x.strokeStyle='#1b1714';x.beginPath();for(let i=0;i<=90;i++){const a=i/90*TP0,q=r+Math.sin(i*2.7+cl)*.8;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.stroke()}
 return(lo,la)=>{const l=(lo-lon0)*D,f=la*D;return[cx+r*Math.cos(f)*Math.sin(l),cy-r*(ca*Math.sin(f)-sa*Math.cos(f)*Math.cos(l)),sa*Math.sin(f)+ca*Math.cos(f)*Math.cos(l)]}}
return{draw,ready}})();
