// shared realistic body model for new episodes (from ep002): person({...}), collapse, hats, sky, candle -> window.ST. Loaded before the episode's scenes.js
(()=>{const{x,INK,TAU,clamp,lerp,ease,rnd,seed,P,E,D,L,T,dot,soft,rect,glow,grade,at,arm,head,legs,limb,chain,ribbon,hatch,bend,setWarp,spr,toScene,toLocal,arm2}=G;
// ---------- hair and hats (drawn in the head's own frame) ----------
const HAT={
none(){},
coif(y,rx,ry,c='#e3dac4'){D([...E(0,y-ry*.1,rx*1.1,ry*1.02,22,Math.PI*.96,TAU+.12),[rx*.84,y-ry*.42],[0,y-ry*.62],[-rx*.84,y-ry*.42]],c);for(const k of[-1,1])L([[k*rx*1.03,y+ry*.1],[k*rx*.62,y+ry*.93]],5,c)},
veil(y,rx,ry,c='#ddd3bb'){D([...E(0,y-ry*.08,rx*1.14,ry*1.06,22,Math.PI,TAU),[rx*1.2,y+ry*.5],[rx*.94,y+ry*.62],[rx*.86,y-ry*.3],[0,y-ry*.66],[-rx*.86,y-ry*.3],[-rx*.94,y+ry*.62],[-rx*1.2,y+ry*.5]],c)},
hood(y,rx,ry,c='#5b4a3a'){D([[-rx*1.06,y+ry*.72],[-rx*1.22,y-ry*.1],[-rx*.92,y-ry*.92],[-rx*.1,y-ry*1.3],[rx*.9,y-ry*.96],[rx*1.22,y-ry*.1],[rx*1.06,y+ry*.72],[rx*.84,y+ry*.5],[rx*.9,y-ry*.2],[rx*.52,y-ry*.66],[-rx*.52,y-ry*.66],[-rx*.9,y-ry*.2],[-rx*.84,y+ry*.5]],c)},
beret(y,rx,ry,c='#3a2a3a'){D(rect(-rx*.95,y-ry*.84,rx*1.9,ry*.22),c,{lw:5});D([[-rx*1.3,y-ry*.98],[-rx*.9,y-ry*1.24],[rx*.3,y-ry*1.34],[rx*1.3,y-ry*1.1],[rx*1.42,y-ry*.86],[rx*.6,y-ry*.78],[-rx*.9,y-ry*.78]],c)},
straw(y,rx,ry,c='#b99a5a'){D(E(0,y-ry*.98,rx*.74,ry*.42,20,Math.PI,TAU),c);D(E(0,y-ry*.72,rx*1.6,ry*.2,28),c);for(let i=-3;i<4;i++)L([[i*rx*.18,y-ry*1.3],[i*rx*.42,y-ry*.64]],2,'rgba(40,25,10,.4)')},
cap(y,rx,ry,c='#7a4a32'){D([[-rx*1.02,y-ry*.46],[-rx*.9,y-ry*.98],[-rx*.1,y-ry*1.3],[rx*.86,y-ry*1.02],[rx*1.02,y-ry*.46],[0,y-ry*.7]],c);D([[-rx*1.1,y-ry*.42],[0,y-ry*.66],[rx*1.1,y-ry*.42],[rx*1.08,y-ry*.62],[0,y-ry*.88],[-rx*1.08,y-ry*.62]],c,{lw:5})},
baker(y,rx,ry,c='#e6dec9'){D([[-rx*.98,y-ry*.56],[-rx*1.18,y-ry*1.1],[-rx*.5,y-ry*1.42],[rx*.4,y-ry*1.4],[rx*1.2,y-ry*1.06],[rx*.98,y-ry*.56],[0,y-ry*.76]],c);L([[-rx*.98,y-ry*.62],[0,y-ry*.82],[rx*.98,y-ry*.62]],5)},
feather(y,rx,ry,c){HAT.beret(y,rx,ry,c);const q=chain('fe',rx*.9,y-ry*1.15,rx*.9,3,{g:300,wind:500});ribbon(q,22,6,'#d8cba8',4)}};
const hairTop=(y,rx,ry,c,rag)=>{D([...E(0,y-ry*.1,rx*1.07,ry*1.04,22,Math.PI*.98,TAU+.06),[rx*.78,y-ry*.5],[rx*.3,y-ry*.72],[-rx*.2,y-ry*.62],[-rx*.78,y-ry*.42]],c);if(rag)for(let i=0;i<7;i++)D([[-rx*.86+i*rx*.27,y-ry*.72],[-rx*.94+i*rx*.27,y-ry*.3-(i%3)*6],[-rx*.68+i*rx*.27,y-ry*.66]],c,{lw:3})};
// a real drop: round below, pointed on top
const tearD=(a,b,s,c='rgba(176,222,244,.95)')=>{x.beginPath();x.moveTo(a,b-s*1.7);x.bezierCurveTo(a+s*.25,b-s*.8,a+s,b-s*.35,a+s,b+s*.25);x.arc(a,b+s*.25,s,0,Math.PI);x.bezierCurveTo(a-s,b-s*.35,a-s*.25,b-s*.8,a,b-s*1.7);x.fillStyle=c;x.fill();x.lineWidth=2.5;x.strokeStyle='rgba(40,70,95,.75)';x.stroke();dot(a-s*.3,b+s*.1,s*.28,'rgba(255,255,255,.95)')};
// ---------- parametric medieval person: real joints, hanging cloth ----------
function person(sp){const h=sp.h,w=sp.w,sy=-(h+sp.t),rx=sp.rx||w*.84,ry=sp.ry||rx*1.14,hy=sy-ry*.96,A=sp.t*.98,sl=sp.slw||w*.5,skin=sp.skin;
 const LEN=A*1.03;
 const f=(o={})=>{const wk=o.walk!=null,am=o.amp??1,T=TTn(),ids=Math.sin(T*.8+(sp.bs||0)*5),M=G.toScene(0,0),M1=G.toScene(0,-100),small=Math.hypot(M1[0]-M[0],M1[1]-M[1])<48;
  // spine: hips and shoulders move apart (walk: counter-swing, idle: weight shift + breathing)
  const hx=o.hx??(wk?Math.sin(o.walk)*w*.09*am:ids*w*.05),ln=o.lean??(wk?-.018*Math.sin(o.walk)*am:-.014*ids),bd=o.bd??(wk?.05*Math.sin(o.walk-.5)*am:.03*ids+.006*Math.sin(T*1.9)),W=bend(h,sp.t,hx,ln,bd),body=()=>setWarp(W,hx),free=()=>setWarp(null),LG=(...q)=>{setWarp(null,hx);legs(...q);body()};
  const sw=k=>wk?[k*w*1.1+Math.cos(o.walk-.35)*A*.1*am*k,sy+A*.92-Math.max(0,k*Math.cos(o.walk-.35))*A*.26*am]:[k*w*1.14,sy+A*.92];
  const hand=(k,v,gp)=>{if(gp)return toLocal(...gp);const H=v||sw(k),ph=!v||o.loose,q=ph?W(H):H;return ph&&!small?spr('h'+k,q[0],q[1],o.hf||2.5,o.hz||.34,{g:900,floor:o.floor,max:A*.5*Math.hypot(M1[0]-M[0],M1[1]-M[1])/100}):q};
  const la=hand(-1,o.armL,o.gL),ra=hand(1,o.armR,o.gR),hard=!o.loose;
  // head: balances on the neck, lags and overshoots
  const Nk=W([0,sy]),th=ln+bd,ha=th*.45,ht=[Nk[0]+Math.sin(ha)*(sy-hy),Nk[1]-Math.cos(ha)*(sy-hy)],hs=small?ht:spr('hd',ht[0],ht[1],3.3,.36,{max:60}),hr=clamp(ha+(hs[0]-ht[0])/(sy-hy)*1.1,-.7,.7),hb=clamp((hs[1]-ht[1])*.55,-ry*.1,ry*.13),HT=()=>{free();x.translate(Nk[0],Nk[1]);x.rotate(hr+(o.nod||0));x.translate(0,-sy+hb)};
  const hang=(sp.long||sp.hat==='veil')&&!small?(()=>{const q=chain('ha',ht[0],ht[1],sy-hy+sp.t*.22,2,{damp:.965,g:1300});return clamp(q[2][0]-ht[0],-rx*.9,rx*.9)})():0;
  if(sp.long){const c=Math.cos(-hr)*hang;x.save();HT();D([[-rx*.96,hy-ry*.2],[-rx*1.1+c*.4,sy],[-rx*1.04+c,sy+sp.t*.34],[rx*1.04+c,sy+sp.t*.34],[rx*1.1+c*.4,sy],[rx*.96,hy-ry*.2]],sp.hair);x.restore()}
  if(sp.hat==='veil'){x.save();HT();D([[-rx*1.1,hy-ry*.3],[-rx*1.22+hang*.3,sy-6],[-rx*1.3+hang*.8,sy+sp.t*.16],[-rx*.8+hang,sy+sp.t*.25],[hang,sy+sp.t*.27],[rx*.8+hang,sy+sp.t*.25],[rx*1.3+hang*.8,sy+sp.t*.16],[rx*1.22+hang*.3,sy-6],[rx*1.1,hy-ry*.3]],sp.hatc||'#ddd3bb',{sh:.75,warm:.05});x.restore()}
  body();
  if(sp.braid){free();const q=chain('br',hs[0]-rx*.72,hs[1]+ry*.5,sp.braid,5,{damp:.984});ribbon(q,30,20,sp.hair);for(let i=1;i<5;i++)L([[q[i][0]-10,q[i][1]-6],[q[i][0]+10,q[i][1]+5]],4);const[a,b]=q[5];D([[a,b],[a+26,b-20],[a+24,b+18]],'#c0322a',{lw:4});D([[a,b],[a-26,b-20],[a-24,b+18]],'#c0322a',{lw:4});body()}
  if(sp.braids){free();for(const k of[-1,1]){const q=chain('bd',hs[0]+k*rx*.9,hs[1]+ry*.34,sp.braids,4,{damp:.982});ribbon(q,26,17,sp.hair);for(let i=1;i<4;i++)L([[q[i][0]-9,q[i][1]-5],[q[i][0]+9,q[i][1]+5]],4);const[a,c]=q[4];for(const m of[-1,1])D([[a,c],[a+m*24,c-17],[a+m*22,c+16]],sp.bowc||'#4f8a86',{lw:4})}body()}
  if(sp.skirt){const hm=sp.hem*h,q=chain('sk',hx,-h*1.02,h-hm,2,{damp:.965,g:1300}),d=clamp(q[2][0]-hx,-w*.8,w*.8),m=(q[1][0]-hx)*.5;if(!o.noLegs)LG(w*1.06,h,sp.hose,sp.boot,o.walk);const fl=p=>{if(o.floor==null)return p;const q=toScene(...p);return q[1]>o.floor?toLocal(q[0]+(q[1]-o.floor)*.35,o.floor+(q[1]-o.floor)*.12):p};const b=D([[-w*.62,-h*1.1],[-w*.86+m,-h*.62],[-w*1.14+d,-hm],[-w*.4+d*.8,-hm+10],[w*.4+d*.8,-hm+10],[w*1.14+d,-hm],[w*.86+m,-h*.62],[w*.62,-h*1.1]].map(fl),sp.top);hatch(b);for(const k of[-.5,0,.5])L([[w*k*.8,-h*.96],fl([w*k*1.5+d*.9,-hm-4])],3,'rgba(20,16,20,.45)');if(sp.apron)D([[-w*.5,-h*1.06],[-w*.62+d*.8,-hm-h*.1],[w*.62+d*.8,-hm-h*.1],[w*.5,-h*1.06]],sp.apron,{lw:5});
   const c=D([[-w,sy+14],[-w*.66,-h*1.0],[w*.66,-h*1.0],[w,sy+14],[w*.46,sy-16],[-w*.46,sy-16]],sp.top);hatch(c);D([[-w*.34,sy-14],[0,sy+sp.t*.2],[w*.34,sy-14]],sp.shirt||'#d9cfb6',{lw:5})}
  else{if(!o.noLegs)LG(w*1.1,h,sp.hose,sp.boot,o.walk);const q=chain('tu',hx,-h*1.02,h*.42,1,{damp:.96}),d=clamp(q[1][0]-hx,-w*.4,w*.4),bt=sp.cut?-h*sp.cut:sp.robe?-h*.16:-h*.58;const c=D([[-w,sy+16],[-w*.92,-h],[-w*(sp.robe?1.14:1.06)+d,bt],[w*(sp.robe?1.14:1.06)+d,bt],[w*.92,-h],[w,sy+16],[w*.46,sy-16],[-w*.46,sy-16]],sp.top);hatch(c);
   if(sp.apron)D([[-w*.58,sy+sp.t*.34],[-w*.78+d*.9,bt+12],[w*.78+d*.9,bt+12],[w*.58,sy+sp.t*.34]],sp.apron,{lw:5});D([[-w*.3,sy-14],[0,sy+sp.t*.18],[w*.3,sy-14]],sp.shirt||'#d9cfb6',{lw:5});
   if(!sp.robe){D([[-w*.95,-h-12],[w*.95,-h-12],[w*.96,-h+14],[-w*.96,-h+14]],sp.belt||'#3a281c',{lw:5});D(rect(-14,-h-16,28,34),'#b9933f',{lw:4})}
   if(sp.fur){for(const k of[-1,1])D([[k*w*.3,sy-20],[k*w*.84,sy+4],[k*w*.5,sy+sp.t*.5],[k*w*.34,bt+4],[k*w*.1,bt+4],[k*w*.1,sy+sp.t*.4]],sp.fur,{lw:6})}
   if(sp.chain){const r=E(0,sy+sp.t*.05,w*.5,sp.t*.42,14,.2,Math.PI-.2);L(r,9,'#b9933f');dot(...W([0,sy+sp.t*.47]),15,'#d8b04c')}}
  if(sp.front)sp.front(w,sy,h,sp.t,o);
  if(o.under){free();o.under();body()}
  const tip={},AR=(k,H)=>{free();tip[k]=arm2(k,W([k*(w-8),sy+sl*.5]),H,sl,sp.sleeve||sp.top,sp.glove||skin,LEN,hard);body()},aL=()=>AR(-1,la),aR=()=>AR(1,ra);if(!o.late){aL();if(!o.noR)aR()}
  D([[-rx*.3,hy+ry*.8],[rx*.3,hy+ry*.8],[rx*.34,sy+2],[-rx*.34,sy+2]],skin,{lw:5});
  if(sp.scarf){D([[-rx*.62,sy-sp.t*.1],[rx*.62,sy-sp.t*.1],[rx*.7,sy+sp.t*.07],[-rx*.7,sy+sp.t*.07]],sp.scarf,{lw:6});free();const p=W([w*.34,sy+6]);ribbon(chain('sc',p[0],p[1],sp.t*.62,4),36,26,sp.scarf);body()}
  x.save();HT();
  if(sp.hat==='hood')D(E(0,hy+ry*.1,rx*1.2,ry*1.16,26),sp.hatc||'#5b4a3a');
  head({y:hy,rx,ry,skin,iris:sp.iris,brow:-3,mouth:2,age:sp.age,bs:sp.bs||1,cheek:1,browCol:sp.browc||sp.hair,bw:sp.bw||7,jaw:sp.jaw,...(sp.fo||{}),...o,noMouth:o.noMouth||o.teeth||o.shout!=null||sp.beard||sp.stache&&!o.open?1:0,open:sp.beard||o.teeth||o.shout!=null?0:o.open});
  if(o.bags)for(const k of[-1,1]){soft(k*rx*.42,hy+ry*.36,rx*.3,ry*.12,'rgba(60,30,50,.5)');L([[k*rx*.42-rx*.24,hy+ry*.37],[k*rx*.42,hy+ry*.45],[k*rx*.42+rx*.24,hy+ry*.37]],4,'rgba(50,30,40,.6)')}
  if(sp.face)sp.face(hy,rx,ry,o);
  const mx=(o.look||0)*6;
  if(o.shout!=null){const v=.3+.7*o.shout,a=rx*(.27+.05*v),b=ry*.25*v,yy=hy+ry*.68;const q=D(E(mx,yy,a,b,22),'#2a1214',{lw:6,sh:0,warm:0});if(v>.45){x.save();x.clip(q);D(rect(mx-a*.72,yy-b*1.1,a*1.44,b*.48),'#efe6d2',{lw:3,sh:0,warm:0});D(E(mx,yy+b*.9,a*.6,b*.45,14),'#a8463e',{lw:3,sh:0,warm:0});x.restore()}}
  if(o.teeth){const a=rx*.27,b=ry*.085,yy=hy+ry*.69+Math.sin(TTn()*27)*1.2,q=[];for(let i=0;i<=10;i++){const u=i/5-1;q.push([mx+a*u,yy-b*(1-u*u)+b*1.1*u*u])}for(let i=10;i>=0;i--){const u=i/5-1;q.push([mx+a*u*.94,yy+b*(1-u*u)*.75+b*1.35*u*u])}D(q,'#e3d8c0',{lw:5,sh:.1,warm:0});L([[mx-a*.6,yy+b*.2],[mx,yy-b*.1],[mx+a*.6,yy+b*.2]],2,'rgba(40,20,20,.7)');for(let i=-1;i<2;i++)L([[mx+i*a*.36,yy-b*.7],[mx+i*a*.36,yy+b*.7]],1.6,'rgba(40,20,20,.45)')}
  if(o.tears)for(const k of[-1,1]){const c=k*rx*.46;L([[c,hy+ry*.36],[c+k*rx*.05,hy+ry*.6],[c+k*rx*.01,hy+ry*.84]],9,'rgba(190,225,240,.5)');for(let i=0;i<2;i++){const u=(TTn()*1.25+i*.5+(k>0?.27:0))%1,yy=hy+ry*(.36+u*.62);tearD(c+k*rx*.04,yy,8)}}
  if(sp.beard){D([[-rx*.86,hy+ry*.28],[-rx*.7,hy+ry*.98],[-rx*.1,hy+ry*(sp.beard)],[rx*.7,hy+ry*.98],[rx*.86,hy+ry*.28],[rx*.42,hy+ry*.5],[rx*.2,hy+ry*.5],[-rx*.2,hy+ry*.5],[-rx*.42,hy+ry*.5]],sp.hair,{lw:6});if(o.shout!=null)D(E(0,hy+ry*.74,rx*(.2+.06*o.shout),ry*(.05+.17*o.shout),18),'#2a1513',{lw:5,sh:0});else if(o.open)D(E(0,hy+ry*.72,rx*.17,ry*.1,14),'#2a1513',{lw:4,sh:0});else L([[-rx*.18,hy+ry*.7],[rx*.18,hy+ry*.7]],6)}
  if(sp.stache)D([[-rx*.56,hy+ry*.62],[0,hy+ry*.44],[rx*.56,hy+ry*.62],[rx*.1,hy+ry*.62],[-rx*.1,hy+ry*.62]],sp.hair,{lw:5});
  if(sp.glass){x.lineWidth=6;x.strokeStyle='#8a6a30';for(const k of[-1,1]){x.beginPath();x.arc(k*rx*.42,hy+ry*.07,rx*.38,0,TAU);x.stroke()}}
  if(sp.hairf)sp.hairf(hy,rx,ry,sp.hair);else if(!sp.bald)hairTop(hy,rx,ry,sp.hair,sp.rag);HAT[sp.hat||'none'](hy,rx,ry,sp.hatc);
  if(sp.bow){for(const k of[-1,1])D([[rx*.35,hy-ry*1.02],[rx*.35+k*48,hy-ry*1.02-34],[rx*.35+k*56,hy-ry*1.02+24]],'#c0322a',{lw:5});dot(rx*.35,hy-ry*1.02,11,'#8f211b')}
  if(o.sweat){const q=(TTn()*1.1+(sp.bs||0))%1;for(const[k0,b]of[[-1,0],[1,.45]]){const u=(q+b)%1,k=k0*1.28;tearD(k*rx*.72,hy-ry*.3+u*ry+14,6.5,'rgba(205,226,234,.9)')}}
  x.restore();body();if(o.late){aL();if(!o.noR)aR()}free();if(tip[-1])G.LHL=toScene(...tip[-1]);if(tip[1])G.LHR=toScene(...tip[1]);if(o.over)o.over(hard?la:tip[-1]||la,hard?ra:tip[1]||ra)};
 f.h=h;f.sp=sp;f.sy=sy;f.hy=hy;f.w=w;f.A=A;f.rx=rx;f.ry=ry;return f}
const TTn=()=>G.now();
// ---------- dance with physics: crouch on landing -> push off -> free flight (parabola) -> land; arms trail the body ----------
const BT=.46;
const Nz=(i,s)=>{const v=Math.sin(i*127.1+s*311.7+17.3)*43758.5453;return v-Math.floor(v)},Ns=(b,s)=>{const i=Math.floor(b);return lerp(Nz(i,s),Nz(i+1,s),ease(b-i))};
function dance(f,t,{T=BT,ph=0,amp=1,tired=0,flat=0,sd}={}){sd=sd??(f.h*7+ph*970+T*5000);const h=f.h,w=f.w,b=(t+ph)/T,i=Math.floor(b),u=b-i,C=.42,v=u>C?(u-C)/(1-C):0,pw=.72+.42*Nz(i,sd),sq=u<C?Math.sin(Math.PI*Math.pow(u/C,.72)):0,air=(1-C)*T,g=h*19,J=flat?0:Math.min(.3*h,g*air*air/8)*4*v*(1-v)*amp*pw,st=Math.floor(Nz(3,sd)*3);
 const ft=[-1,1].map(k=>{const B=b+(k>0?0:1),c=((B%2)+2)%2,n=Math.floor(B/2),X=m=>k*w*.2+(Nz(m,sd+k)-.5)*w*.24*amp;if(c<C){const r=c<.1?-.22*(1-c/.1):.55*ease((c-.24)/(C-.24))*amp;return[X(n),-Math.max(0,r)*w*.2,r]}const q=(c-C)/(2-C),s=Math.sin(Math.PI*q),kk=(.12+.34*Nz(n,sd+k*3))*(Nz(n,sd+9)>.78?-.45:1);return[lerp(X(n),X(n+1),ease(q))+k*kk*h*amp*Math.sin(Math.PI*Math.pow(q,.8)),-(f.sp.skirt?.2:.26)*h*amp*(.7+.6*Nz(n,sd+k*5))*Math.pow(s,1.15)-.11*w*amp*(1-ease(q/.3)),.55*amp*(1-ease(q/.35))+.38*Math.sin(TAU*q)*amp-.22*ease((q-.72)/.28)]});
 const wt=Math.cos(Math.PI*(b-.22)),sl=Math.sin(Math.PI*b-.5),slump=tired*(Ns(b*.37,sd+2)-.5);
 const ar=k=>{const s=clamp(.5+.55*Math.sin(Math.PI*b*(st===1?1:1)+(k>0||st===1?0:Math.PI)+.35)+(Ns(b*.5,sd+k*7)-.5)*.7),lo=st===2?-1.15:-.95,hi=st===2?.25:1.05,a=lerp(lerp(lo,-1.3,tired),lerp(hi,-.25,tired),s*amp),r=f.A*lerp(.97,.82,s);return[k*(w+Math.cos(a)*r*.86),f.sy+w*.3-Math.sin(a)*r]};
 return{J,i,u,o:{knees:f.sp.skirt?.16:.75,loose:1,feet:ft,bob:-(.13+.05*tired)*h*sq*amp-.03*h*tired,hx:w*.17*wt*amp,lean:(-.055*wt+slump*.16)*amp,bd:(.12*sl+slump*.34)*amp,rot:.03*Math.sin(Math.PI*b-.3)*amp,nod:(.03+.1*tired)*Math.sin(Math.PI*b-1.1)+slump*.3,armL:ar(-1),armR:ar(1)}}}
// collapse: knees buckle -> topple as a falling pendulum -> impact, small bounce, limbs flop. tau = seconds since the legs gave way
const FALL=(()=>{const q=[];let a=.05,w=1.0,hit=0;for(let i=0;i<400;i++){const t=i/200;if(t>.26){w+=13*Math.sin(a)/200;a+=w/200;if(a>1.45){a=1.45;if(!hit)hit=t;w=w>.5?-w*.16:0}}q.push(t>.26?a:0.05*t/.26)}q.hit=hit;return q})();
function collapse(f,tau){const k=clamp(tau/.34),a=FALL[Math.min(399,Math.max(0,Math.floor(tau*200)))],dn=k*k,po=ease(a/1.3),aft=clamp((tau-FALL.hit)*5);return{a,o:{knees:f.sp.skirt?.25:1.1,loose:1,hf:lerp(2.5,1.7,dn),hz:.3,bob:-.5*f.h*dn,rot:a,hx:f.w*.15*dn*(1-po),lean:-.1*dn*(1-po)+.06*po,bd:.42*dn*(1-po)-.1*po+.14*aft*Math.exp(-aft*2),nod:.3*dn*(1-po)+.1*po,feet:[[-f.w*.34,0,.25*dn],[f.w*.3,0,-.1*dn]],armL:[lerp(-f.w*1.2,-f.w*.3,po),f.sy+f.A*lerp(.8,.62,po)],armR:[f.w*lerp(1.5,1.35,po),f.sy+f.A*lerp(.7,-.25,po)]}}}
const fallAt=(a0,b0,s,f,q,o)=>at(a0,b0-.5*f.h*s*(q.o.bob/(-.5*f.h))*(1-Math.cos(q.a))-.86*f.w*s*Math.sin(q.a),s,f,{...q.o,noShadow:1,floor:b0-8,...o});
function dancer(f,a,b,s,t,d={},o={}){const q=dance(f,t,d);soft(a,b+6,f.w*1.1*s*(1-q.J/f.h*.7),16*s,'rgba(8,8,14,.4)');at(a,b-q.J*s,s,f,{...q.o,noShadow:1,sweat:1,...o})}
function sky(a='#8fa0a0',b='#e0cda4',y=1000){const g=x.createLinearGradient(0,-400,0,y);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-900,-900,2900,y+1150);const t=TTn();if(parseInt(b.slice(1,3),16)<120){const r=rnd(12);for(let i=0;i<60;i++)dot(r()*1900-400,r()*900-160,1.4+r()*2.2,`rgba(255,245,220,${.3+.3*Math.sin(t*(.8+r())+i)})`)}else{for(let i=0;i<5;i++){const a=((i*430+t*(9+i*3))%2300)-600,c=90+(i*173)%420;for(let k=0;k<4;k++)soft(a+k*74,c+(k%2)*12,92,24,'rgba(255,250,235,.15)')}for(let i=0;i<5;i++){const a=((i*390+t*(60+i*9))%1900)-400,c=230+(i*97)%230+Math.sin(t*.9+i)*26,f=Math.sin(t*9+i*2)*10;L([[a-20,c-f],[a-7,c+3],[a,c],[a+7,c+3],[a+20,c-f]],3.5,'rgba(27,23,20,.7)')}}}
const SKY={};
const NIT=(a,b,r=900)=>{grade('#8496b8','#c0c5d2','#a2a7bb');if(a!=null){const f=1+.04*Math.sin(TTn()*9)+.03*Math.sin(TTn()*13.7);glow(a,b,r,'255,170,80',.95*f,'overlay');glow(a,b,r*.45,'255,165,75',.28*f)}};
const candle=(a,b,h=70)=>{const t=TTn(),f=Math.sin(t*8+a)*3+Math.sin(t*13.3+a)*2;D(rect(a-11,b-h,22,h),'#e6dcc0',{lw:5});D([[a-9,b-h-4],[a+f,b-h-44],[a+9,b-h-4],[a,b-h+2]],'#ffcf6a',{lw:3,sh:0,warm:0});glow(a,b-h-20,150,'255,190,100',.6)};
window.ST={SKY,HAT,hairTop,tearD,collapse,fallAt,FALL,Nz,BT,person,dance,dancer,sky,NIT,candle}})();
