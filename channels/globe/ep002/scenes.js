// ep002 Strasbourg 1518 - cast, dance physics, sets
(()=>{const{x,INK,TAU,clamp,lerp,ease,rnd,seed,P,E,D,L,T,dot,soft,rect,glow,grade,at,arm,head,legs,limb,chain,ribbon,hatch}=G;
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
// ---------- parametric medieval person: real joints, hanging cloth ----------
function person(sp){const h=sp.h,w=sp.w,sy=-(h+sp.t),rx=sp.rx||w*.84,ry=sp.ry||rx*1.14,hy=sy-ry*.96,A=sp.t*.98,sl=sp.slw||w*.5,skin=sp.skin;
 const f=(o={})=>{const k0=o.hd||{},wk=o.walk!=null,sw=k=>wk?[k*(w*1.06+Math.cos(o.walk-.3)*w*.34),sy+A*.86-Math.abs(Math.cos(o.walk))*w*.12]:[k*w*1.16,sy+A*.9];
  let la=o.armL||sw(-1),ra=o.armR||sw(1);
  if(sp.long)D([[-rx*.96,hy-ry*.2],[-rx*1.16,sy+sp.t*.3],[rx*1.16,sy+sp.t*.3],[rx*.96,hy-ry*.2]],sp.hair);
  if(sp.braid){const q=chain('br',-rx*.72,hy+ry*.5,sp.braid,5,{damp:.984});ribbon(q,30,20,sp.hair);for(let i=1;i<5;i++)L([[q[i][0]-10,q[i][1]-6],[q[i][0]+10,q[i][1]+5]],4);const[a,b]=q[5];D([[a,b],[a+26,b-20],[a+24,b+18]],'#c0322a',{lw:4});D([[a,b],[a-26,b-20],[a-24,b+18]],'#c0322a',{lw:4})}
  if(sp.skirt){const hm=sp.hem*h,q=chain('sk',0,-h*1.02,h-hm,2,{damp:.955,g:1300}),d=clamp(q[2][0],-w*.7,w*.7),m=q[1][0]*.5;if(!o.noLegs)legs(w*1.06,h,sp.hose,sp.boot,o.walk);const b=D([[-w*.62,-h*1.1],[-w*.86+m,-h*.62],[-w*1.14+d,-hm],[-w*.4+d*.8,-hm+10],[w*.4+d*.8,-hm+10],[w*1.14+d,-hm],[w*.86+m,-h*.62],[w*.62,-h*1.1]],sp.top);hatch(b);for(const k of[-.5,0,.5])L([[w*k*.8,-h*.96],[w*k*1.5+d*.9,-hm-4]],3,'rgba(20,16,20,.45)');if(sp.apron)D([[-w*.5,-h*1.06],[-w*.62+d*.8,-hm-h*.1],[w*.62+d*.8,-hm-h*.1],[w*.5,-h*1.06]],sp.apron,{lw:5});
   const c=D([[-w,sy+14],[-w*.66,-h*1.0],[w*.66,-h*1.0],[w,sy+14],[w*.46,sy-16],[-w*.46,sy-16]],sp.top);hatch(c);D([[-w*.34,sy-14],[0,sy+sp.t*.2],[w*.34,sy-14]],sp.shirt||'#d9cfb6',{lw:5})}
  else{if(!o.noLegs)legs(w*1.1,h,sp.hose,sp.boot,o.walk);if(sp.hose2&&!o.noLegs){}const q=chain('tu',0,-h*1.02,h*.42,1,{damp:.95}),d=clamp(q[1][0],-w*.4,w*.4),bt=sp.robe?-h*.16:-h*.58;const c=D([[-w,sy+16],[-w*.92,-h],[-w*(sp.robe?1.14:1.06)+d,bt],[w*(sp.robe?1.14:1.06)+d,bt],[w*.92,-h],[w,sy+16],[w*.46,sy-16],[-w*.46,sy-16]],sp.top);hatch(c);
   if(sp.apron)D([[-w*.58,sy+sp.t*.34],[-w*.78+d*.9,bt+12],[w*.78+d*.9,bt+12],[w*.58,sy+sp.t*.34]],sp.apron,{lw:5});D([[-w*.3,sy-14],[0,sy+sp.t*.18],[w*.3,sy-14]],sp.shirt||'#d9cfb6',{lw:5});
   if(!sp.robe){D([[-w*.95,-h-12],[w*.95,-h-12],[w*.96,-h+14],[-w*.96,-h+14]],sp.belt||'#3a281c',{lw:5});D(rect(-14,-h-16,28,34),'#b9933f',{lw:4})}
   if(sp.fur){for(const k of[-1,1])D([[k*w*.3,sy-20],[k*w*.84,sy+4],[k*w*.5,sy+sp.t*.5],[k*w*.34,bt+4],[k*w*.1,bt+4],[k*w*.1,sy+sp.t*.4]],sp.fur,{lw:6})}
   if(sp.chain){const r=E(0,sy+sp.t*.05,w*.5,sp.t*.42,14,.2,Math.PI-.2);L(r,9,'#b9933f');dot(0,sy+sp.t*.47,15,'#d8b04c')}}
  if(o.under)o.under();
  const aL=()=>arm(-1,-w+8,sy+sl*.5,la[0],la[1],sl,sp.sleeve||sp.top,skin),aR=()=>arm(1,w-8,sy+sl*.5,ra[0],ra[1],sl,sp.sleeve||sp.top,skin);if(!o.late){aL();if(!o.noR)aR()}
  D([[-rx*.3,hy+ry*.8],[rx*.3,hy+ry*.8],[rx*.34,sy+2],[-rx*.34,sy+2]],skin,{lw:5});
  x.save();if(o.nod){x.translate(0,hy+ry);x.rotate(o.nod);x.translate(0,-hy-ry)}
  if(sp.hat==='veil'||sp.hat==='hood')D(E(0,hy+ry*.1,rx*1.2,ry*1.16,26),sp.hatc||'#5b4a3a');
  head({y:hy,rx,ry,skin,iris:sp.iris,brow:-3,mouth:2,age:sp.age,bs:sp.bs||1,cheek:1,browCol:sp.hair,bw:sp.bw||7,...o,noMouth:sp.beard||sp.stache&&!o.open?1:0,open:sp.beard?0:o.open});
  if(sp.beard){D([[-rx*.86,hy+ry*.28],[-rx*.7,hy+ry*.98],[-rx*.1,hy+ry*(sp.beard)],[rx*.7,hy+ry*.98],[rx*.86,hy+ry*.28],[rx*.42,hy+ry*.5],[rx*.2,hy+ry*.5],[-rx*.2,hy+ry*.5],[-rx*.42,hy+ry*.5]],sp.hair,{lw:6});if(o.open)D(E(0,hy+ry*.72,rx*.17,ry*.1,14),'#2a1513',{lw:4,sh:0});else L([[-rx*.18,hy+ry*.7],[rx*.18,hy+ry*.7]],6)}
  if(sp.stache)D([[-rx*.56,hy+ry*.62],[0,hy+ry*.44],[rx*.56,hy+ry*.62],[rx*.1,hy+ry*.62],[-rx*.1,hy+ry*.62]],sp.hair,{lw:5});
  if(sp.glass){x.lineWidth=6;x.strokeStyle='#8a6a30';for(const k of[-1,1]){x.beginPath();x.arc(k*rx*.42,hy+ry*.07,rx*.38,0,TAU);x.stroke()}}
  if(!sp.bald)hairTop(hy,rx,ry,sp.hair,sp.rag);HAT[sp.hat||'none'](hy,rx,ry,sp.hatc);
  if(sp.bow){for(const k of[-1,1])D([[rx*.35,hy-ry*1.02],[rx*.35+k*48,hy-ry*1.02-34],[rx*.35+k*56,hy-ry*1.02+24]],'#c0322a',{lw:5});dot(rx*.35,hy-ry*1.02,11,'#8f211b')}
  if(o.sweat){const q=(TTn()*1.1+(sp.bs||0))%1;for(const[k0,b]of[[-1,0],[1,.45]]){const u=(q+b)%1,k=k0*1.28;D([[k*rx*.72,hy-ry*.3+u*ry],[k*rx*.72+8,hy-ry*.3+u*ry+18],[k*rx*.72,hy-ry*.3+u*ry+27],[k*rx*.72-8,hy-ry*.3+u*ry+18]],'#bcd3dc',{lw:3,sh:0,warm:0})}}
  x.restore();if(o.late){aL();if(!o.noR)aR()}if(o.over)o.over(la,ra)};
 f.h=h;f.sp=sp;f.sy=sy;f.hy=hy;f.w=w;f.A=A;f.rx=rx;f.ry=ry;return f}
const TTn=()=>G.now();
// ---------- dance with physics: crouch on landing -> push off -> free flight (parabola) -> land; arms trail the body ----------
const BT=.46;
function dance(f,t,{T=BT,ph=0,amp=1,tired=0,flat=0}={}){const h=f.h,b=(t+ph)/T,i=Math.floor(b),u=b-i,C=.42,v=u>C?(u-C)/(1-C):0,sq=u<C?Math.sin(Math.PI*u/C):0,air=(1-C)*T,g=h*19,J=flat?0:Math.min(.3*h,g*air*air/8)*4*v*(1-v)*amp;
 const ft=[-1,1].map(k=>{const c=(((b+(k>0?0:1))%2)+2)%2,X=k*f.w*.2;if(c<C)return[X,0,c<.12?-.2*(1-c/.12):0];const q=(c-C)/(2-C),s=Math.sin(Math.PI*q);return[X+k*.34*h*amp*Math.sin(Math.PI*Math.pow(q,.8)),-(f.sp.skirt?.25:.36)*h*amp*Math.pow(s,1.15),.45*Math.sin(TAU*q)*amp*k]});
 const ar=k=>{const s=.5+.5*Math.sin(Math.PI*b+(k>0?0:Math.PI)-.75),a=lerp(lerp(-.95,-1.25,tired),lerp(.95,-.35,tired),s*amp),r=f.A*lerp(.96,.8,s);return[k*(f.w+Math.cos(a)*r*.86),f.sy+f.w*.3-Math.sin(a)*r]};
 return{J,o:{feet:ft,bob:-.10*h*sq*amp,rot:.065*Math.sin(Math.PI*b-.3)*amp,nod:(.07+.16*tired)*Math.sin(Math.PI*b-1.1),armL:ar(-1),armR:ar(1)}}}
function dancer(f,a,b,s,t,d={},o={}){const q=dance(f,t,d);soft(a,b+6,f.w*1.1*s*(1-q.J/f.h*.7),16*s,'rgba(8,8,14,.4)');at(a,b-q.J*s,s,f,{...q.o,noShadow:1,sweat:1,...o})}
// ---------- cast (Strasbourg 1518, this episode only) ----------
const S1='#c0b39c',S2='#b3a68e',S3='#a99a82';
const you=person({h:112,t:196,w:70,rx:86,ry:98,skin:S1,iris:'#5f86a0',hair:'#b08a4a',hat:'none',braid:150,bow:1,skirt:1,hem:.34,top:'#6f8060',apron:'#d6ccb2',hose:'#a59c88',boot:'#4a3424',bs:1.2});
const bro=person({h:190,t:250,w:86,rx:84,ry:102,skin:S2,iris:'#7a8a4a',hair:'#8a6434',rag:1,hat:'none',top:'#94703c',hose:'#4f6b62',boot:'#3a2a1e',belt:'#2e2018',bs:2.3});
const dad=person({h:210,t:310,w:128,rx:100,ry:110,skin:S3,iris:'#6a5a40',hair:'#5a4636',stache:1,hat:'baker',top:'#8b8474',apron:'#ddd4bd',hose:'#4a4440',boot:'#2c2119',age:1,bs:.6});
const fra=person({h:205,t:262,w:88,rx:84,ry:104,skin:S1,iris:'#4f7a86',hair:'#6e3f24',hat:'veil',hatc:'#e6dcc6',skirt:1,hem:.3,top:'#4c6484',sleeve:'#5a7496',hose:'#7d6f62',boot:'#5a3d28',bs:.3});
const hus=person({h:215,t:290,w:104,rx:90,ry:106,skin:S3,iris:'#6a6048',hair:'#77706a',beard:1.3,hat:'cap',hatc:'#6b4a34',top:'#5f5a44',hose:'#7a6248',boot:'#2c2119',age:1,bs:1.9});
const doc=person({h:215,t:300,w:104,rx:86,ry:112,skin:'#b1a794',iris:'#8a8f94',hair:'#4a4440',hat:'beret',hatc:'#25232b',robe:1,top:'#2f2c38',sleeve:'#3b3746',shirt:'#8f2f28',glass:1,hose:'#222',boot:'#15120f',age:1,bs:2.6});
const cou=person({h:205,t:310,w:132,rx:102,ry:108,skin:'#b8a48c',iris:'#5a6a50',hair:'#6a5038',hat:'feather',hatc:'#6d2530',robe:1,top:'#5c2a34',sleeve:'#5c2a34',fur:'#8c7454',chain:1,hose:'#222',boot:'#1a1512',age:1,bs:.9});
const dru=person({h:215,t:290,w:108,rx:90,ry:104,skin:S2,iris:'#7a5a38',hair:'#2f2620',stache:1,hat:'feather',hatc:'#3f5a4a',top:'#a8803a',sleeve:'#7a3030',hose:'#7a3030',boot:'#2c2119',bs:1.5});
const pip=person({h:220,t:262,w:82,rx:80,ry:106,skin:S1,iris:'#5f7a5a',hair:'#a8702e',rag:1,hat:'cap',hatc:'#365a6a',top:'#365a6a',sleeve:'#c0a050',hose:'#c0a050',boot:'#3a2a1e',bs:2.1});
const str=person({h:225,t:320,w:150,rx:92,ry:104,skin:'#a8957a',iris:'#5a4a38',hair:'#3a2c22',beard:1.15,bald:1,hat:'none',top:'#6d5a42',hose:'#3a3632',boot:'#241b15',age:1,slw:88,bs:.2});
const pri=person({h:210,t:290,w:100,rx:84,ry:108,skin:'#b9ad98',iris:'#6f7f8a',hair:'#a8a294',hat:'coif',robe:1,top:'#d3c8ac',sleeve:'#e0d6bc',shirt:'#7a2a26',hose:'#333',boot:'#2a211a',age:1,bs:1.1});
const V=[['#7d4b3a',0,'straw','#b99a5a','#4a3626'],['#52684e',1,'veil','#cbbf9f','#3a2c20'],['#6a5a78',0,'hood','#54465f','#2f2620'],['#8a7a44',1,'coif','#ded3b8','#8a5a30'],['#4f6672',0,'cap','#7a3a2c','#a08050'],['#84553f',1,'none','','#25201c'],['#5d5a52',0,'none','','#8f877c'],['#70404a',1,'veil','#a99878','#5a3a24']].map(([top,sk,hat,hatc,hair],i)=>person({h:200+(i*37)%30,t:255+(i*53)%40,w:(sk?84:98)+(i*7)%14,rx:82+(i*5)%9,ry:100+(i*11)%10,skin:[S1,S2,S3][i%3],iris:['#6a7f8c','#7a5a38','#5e6f52'][i%3],hair,hat,hatc,skirt:sk,hem:.3,top,hose:['#6a5a44','#a59c88','#7a3c34','#8a7f68'][i%4],boot:'#33261d',rag:i===6||i===5,long:i===5,beard:i===0?1.2:0,age:i%3===0,apron:i===3?'#cfc4a8':null,bs:i*.77}));
const tiredF=(i,o={})=>({brow:-12,browUp:3,lid:.62+.12*(i%3),open:.7+.3*(i%2),look:((i*37)%10-5)/8,...o});
// ---------- sets ----------
function sky(a='#8fa0a0',b='#e0cda4',y=1000){const g=x.createLinearGradient(0,-400,0,y);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-900,-900,2900,y+1150);const t=TTn();if(parseInt(b.slice(1,3),16)<120){const r=rnd(12);for(let i=0;i<60;i++)dot(r()*1900-400,r()*900-160,1.4+r()*2.2,`rgba(255,245,220,${.3+.3*Math.sin(t*(.8+r())+i)})`)}else{for(let i=0;i<5;i++){const a=((i*430+t*(9+i*3))%2300)-600,c=90+(i*173)%420;for(let k=0;k<4;k++)soft(a+k*74,c+(k%2)*12,92,24,'rgba(255,250,235,.15)')}for(let i=0;i<5;i++){const a=((i*390+t*(60+i*9))%1900)-400,c=230+(i*97)%230+Math.sin(t*.9+i)*26,f=Math.sin(t*9+i*2)*10;L([[a-20,c-f],[a-7,c+3],[a,c],[a+7,c+3],[a+20,c-f]],3.5,'rgba(27,23,20,.7)')}}}
function lead(a,b,w,h,lit){D(rect(a,b,w,h),lit?'#e8b763':'#2b3840',{lw:6,sh:lit?0:.4,warm:0});x.save();x.clip(P(rect(a,b,w,h),true,0));x.strokeStyle=lit?'rgba(60,34,10,.6)':'rgba(150,170,175,.35)';x.lineWidth=2.5;x.beginPath();for(let i=-6;i<12;i++){x.moveTo(a+i*w/4,b);x.lineTo(a+i*w/4+h,b+h);x.moveTo(a+i*w/4,b);x.lineTo(a+i*w/4-h,b+h)}x.stroke();x.restore();L([[a+w/2,b],[a+w/2,b+h]],5)}
// half-timbered Alsace house with overhanging floors and a steep roof
function house(a,gy,w,fl,col,sd=1,lit=.3){const r=rnd(sd*71+3),fh=215,W0=w;let y=gy;const WD='#3d2a1e';for(let f=0;f<fl;f++){const o=f*12,A=a-o,W=W0+o*2;y=gy-(f+1)*fh;if(f===0){D(rect(a,y,w,fh),'#8b7d68',{sh:.5,warm:.08});x.strokeStyle='rgba(20,16,14,.3)';x.lineWidth=2;for(let j=0;j<5;j++)for(let i=0;i<w/80;i++)x.strokeRect(a+i*80+(j%2)*30,y+j*43,80,43);D([[a+w*.32,gy],[a+w*.32,y+70],[a+w*.43,y+36],[a+w*.54,y+70],[a+w*.54,gy]],'#33231a',{lw:7});lead(a+w*.66,y+62,w*.2,78,r()<lit)}
  else{D(rect(A,y,W,fh),col,{sh:.42,warm:.12});for(const q of[y+6,y+fh-8,y+fh*.56])D(rect(A-4,q-9,W+8,18),WD,{lw:4,sh:.2,warm:.05});const n=3;for(let i=0;i<=n*2;i++)D(rect(A+W*i/(n*2)-8,y,16,fh),WD,{lw:3.5,sh:.2,warm:.05});for(let i=0;i<n;i++){const p=A+W*(i*2)/(n*2),q=W/(n*2);if((i+f)%2){L([[p+10,y+fh*.6],[p+q-10,y+fh-18]],15,WD);L([[p+q-10,y+fh*.6],[p+10,y+fh-18]],15,WD)}else L([[p+10,y+fh-18],[p+q-10,y+fh*.6]],15,WD);lead(p+q+14,y+26,q-28,fh*.42,r()<lit)}}}
 const o=(fl-1)*12+26,H=w*.92;D([[a-o,y+8],[a+w*.5,y-H],[a+w+o,y+8]],'#7c4a36',{lw:8,sh:.5,warm:.1});x.save();x.clip(P([[a-o,y+8],[a+w*.5,y-H],[a+w+o,y+8]],true,0));x.strokeStyle='rgba(25,12,8,.35)';x.lineWidth=3;for(let j=0;j<H/30;j++){x.beginPath();for(let i=a-o;i<a+w+o;i+=30)x.arc(i+(j%2)*15,y+8-j*30,15,0,Math.PI);x.stroke()}x.restore();D(rect(a+w*.5-34,y-H*.5,68,62),col,{lw:5});lead(a+w*.5-20,y-H*.5+12,40,42,r()<lit);D([[a+w*.5-50,y-H*.5+4],[a+w*.5,y-H*.5-46],[a+w*.5+50,y-H*.5+4]],'#6a3e2d',{lw:6})}
// Strasbourg cathedral: one single spire
function cathedral(a,gy,s,col='#6d6a68'){x.save();x.translate(a,gy);x.scale(s,s);D(rect(-190,-520,380,520),col,{lw:6});D(rect(-190,-620,170,110),col,{lw:6});D([[20,-520],[30,-800],[150,-800],[190,-520]],col,{lw:6});D([[40,-800],[90,-1120],[140,-800]],col,{lw:6});L([[90,-1120],[90,-1180]],5);L([[76,-1155],[104,-1155]],5);x.strokeStyle=INK;x.lineWidth=5;x.fillStyle='#3b3c44';x.beginPath();x.arc(0,-330,66,0,TAU);x.fill();x.stroke();for(let i=0;i<8;i++){const q=i*TAU/8;L([[0,-330],[Math.cos(q)*64,-330+Math.sin(q)*64]],3)}for(const k of[-110,0,110])D([[k-38,0],[k-38,-130],[k,-190],[k+38,-130],[k+38,0]],'#33333b',{lw:5});for(let i=0;i<5;i++)L([[-180+i*40,-500],[-180+i*40,-420]],4);for(let i=0;i<6;i++)L([[48+i*3,-790-i*46],[134-i*3,-790-i*46]],3);x.restore()}
const ground=(y0,c1='#8b7b60',c2='#4c443a')=>G.cobbles(y0,c1,c2);
function street(o={}){const gy=o.gy||1010;sky(...(o.sky||['#8fa0a0','#e0cda4']));cathedral(560,gy-10,.62,o.cath||'#85827c');house(210,gy-4,230,2,'#bfae8a',5,o.lit);house(700,gy-4,240,2,'#b3a07c',8,o.lit);house(-330,gy+14,470,3,'#cdbd98',2,o.lit);house(930,gy+14,480,3,'#c4a982',3,o.lit);ground(gy,o.c1,o.c2)}
const SUN=(a=.7)=>{grade('#ccd0ce','#efe7d6','#cfc6b8');glow(1020,80,1400,'255,205,130',a,'overlay')};
const EVE=()=>{grade('#a8a0b0','#dccdc2','#b8aeb2');glow(150,700,1200,'255,150,80',.8,'overlay')};
const NIT=(a,b,r=900)=>{grade('#8496b8','#c0c5d2','#a2a7bb');if(a!=null){const f=1+.04*Math.sin(TTn()*9)+.03*Math.sin(TTn()*13.7);glow(a,b,r,'255,170,80',.95*f,'overlay');glow(a,b,r*.45,'255,165,75',.28*f)}};
const puffs=(a,b,t,T=BT,s=1)=>{const u=(t%T)/T,i=Math.floor(t/T);for(let k=0;k<5;k++)soft(a+(i%2?1:-1)*26*s+(k-2)*(26+70*u)*s,b-u*26*s-(k%2)*9,(12+34*u)*s,(7+15*u)*s,`rgba(222,205,170,${.34*(1-u)})`)};
const candle=(a,b,h=70)=>{const t=TTn(),f=Math.sin(t*8+a)*3+Math.sin(t*13.3+a)*2;D(rect(a-11,b-h,22,h),'#e6dcc0',{lw:5});D([[a-9,b-h-4],[a+f,b-h-44],[a+9,b-h-4],[a,b-h+2]],'#ffcf6a',{lw:3,sh:0,warm:0});glow(a,b-h-20,150,'255,190,100',.6)};
window.ST={BT,person,dance,dancer,you,bro,dad,fra,hus,doc,cou,dru,pip,str,pri,V,tiredF,sky,lead,house,cathedral,ground,street,SUN,EVE,NIT,puffs,candle}})();
