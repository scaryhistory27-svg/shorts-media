// Born Somewhere Else — ink-style toolkit (approved look v4). Exposes window.G; overrides engine render().
window.G=(()=>{
const c=document.getElementById('c'),x=c.getContext('2d'),INK='#1b1714',SK='#b8b2a0',TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t);return t*t*(3-2*t)},rnd=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
let R=rnd(5),boil=0;const seed=n=>{R=rnd(n*97+boil*7919+11)};
function P(pts,close=true,j=2.2){const p=new Path2D();pts.forEach(([a,b],i)=>{const u=a+(R()-.5)*j,v=b+(R()-.5)*j;i?p.lineTo(u,v):p.moveTo(u,v)});if(close)p.closePath();return p}
function E(cx,cy,rx,ry,n=30,a0=0,a1=TAU){const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o}
function D(pts,fill,{lw=6,sh=.5,warm=.3,close=true,j=2.2}={}){const p=P(pts,close,j);if(fill){let x0=1e9,x1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0])}x.fillStyle=fill;x.fill(p);if(sh||warm){const g=x.createLinearGradient(x0,0,x1,0);g.addColorStop(0,`rgba(14,18,34,${sh})`);g.addColorStop(.5,`rgba(14,18,34,${sh*.2})`);g.addColorStop(.68,'rgba(255,180,95,.04)');g.addColorStop(1,`rgba(255,185,100,${warm})`);x.fillStyle=g;x.fill(p)}}
 if(lw){x.lineJoin=x.lineCap='round';x.lineWidth=lw;x.strokeStyle=INK;x.stroke(p)}return p}
const L=(pts,lw=5,col=INK,j=1.6)=>{const p=P(pts,false,j);x.lineJoin=x.lineCap='round';x.lineWidth=lw;x.strokeStyle=col;x.stroke(p)};
const dot=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);x.fill()},soft=(a,b,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,0,0,TAU);x.fill()};
const rect=(a,b,w,h)=>[[a,b],[a+w,b],[a+w,b+h],[a,b+h]];
const hatch=(p,a0=-200,a1=200,y0=-650,step=11)=>{x.save();x.clip(p);x.strokeStyle='rgba(15,15,25,.16)';x.lineWidth=2;x.beginPath();for(let i=a0-400;i<a1+100;i+=step){x.moveTo(i,0);x.lineTo(i-y0*.55,y0)}x.stroke();x.restore()};
function glow(a,b,r,col,al,m='screen'){x.save();x.globalCompositeOperation=m;const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,`rgba(${col},${al})`);q.addColorStop(.35,`rgba(${col},${al*.42})`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.fillRect(a-r,b-r,2*r,2*r);x.restore()}
function grade(top,mid,bot){x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,top);g.addColorStop(.5,mid);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,1080,1920);x.restore()}
const DUSK=['#8296ad','#c6c8cd','#a9abba'],NOON=['#c4cacb','#ebe5d8','#c9c3ba'],NIGHT=['#55688a','#8e95a8','#6b7088'];
const T=(s,a,b,z,col='#efe3c4',al='center',o=.2)=>{x.font=`900 ${z}px Georgia,"Liberation Serif","DejaVu Serif",serif`;x.textAlign=al;x.lineJoin='round';if(o){x.lineWidth=z*o;x.strokeStyle=INK;x.strokeText(s,a,b)}x.fillStyle=col;x.fillText(s,a,b)};
// ---------- figure parts (feet at y=0) ----------
let TT=0;
function head(o){const {y,rx,ry,skin,iris,e=1}=o,bl=((TT*1+(o.bs||0))%3.1)<.12?.08:1;
 D(E(-rx,y+8,rx*.17,ry*.22,12),skin,{lw:5});D(E(rx,y+8,rx*.17,ry*.22,12),skin,{lw:5});
 const p=D(E(0,y,rx,ry,40),skin,{lw:7,sh:.55});if(o.brim){x.save();x.clip(p);soft(0,y-ry*.62,rx*1.1,ry*.25,'rgba(15,12,12,.38)');x.restore()}
 const ex=rx*.42,ey=y+ry*.06,er=rx*.31*e;
 for(const k of[-1,1]){soft(k*ex,ey+7,er*1.28,er*1.25,'rgba(55,40,42,.25)');const lh=er*(o.lid||1.04)*bl;
  if(bl<1)L([[k*ex-er,ey],[k*ex+er,ey]],6);else{const ep=D(E(k*ex,ey,er,lh,24),'#efe6d2',{lw:6,sh:.28,warm:.2,j:1.4});x.save();x.clip(ep);const dx=(o.look||0)*er*.36+3,dy=(o.lookY||0)*er*.36+2,ir=er*(o.iris2||.52);dot(k*ex+dx,ey+dy,ir,iris);dot(k*ex+dx,ey+dy,ir*.48,INK);dot(k*ex+dx+ir*.38,ey+dy-ir*.38,ir*.27,'#ffe7b0');x.restore()}
  if(o.age)L([[k*ex-er*.7,ey+er*1.35],[k*ex,ey+er*1.52],[k*ex+er*.7,ey+er*1.35]],3,'rgba(40,28,25,.6)');
  const b=o.brow||0,up=o.browUp||0;L([[k*(ex+er*.95),ey-er*1.32-b*.3-up],[k*(ex-er*.75),ey-er*1.32+b-up]],o.bw||7,o.browCol||INK)}
 const nx=(o.look||0)*6;L([[2+nx,y+ry*.2],[-rx*.09+nx,y+ry*.43],[rx*.07+nx,y+ry*.45]],5);
 const my=y+ry*.69,m=o.mouth||0;if(o.open)D(E(nx,my,rx*.15,ry*.12*o.open,16),'#2a1513',{lw:5,sh:0,warm:0});else if(!o.noMouth)L([[-rx*.2+nx,my+m*.5],[nx,my-m*.5],[rx*.2+nx,my+m*.5]],6);
 if(o.cheek)for(const k of[-1,1])soft(k*rx*.66,y+ry*.48,rx*.17,ry*.08,'rgba(205,100,85,.32)')}
function legs(w,h,col,boot,ph){for(const k of[-1,1]){let dx=0,up=0;if(ph!=null){const a=ph+(k>0?Math.PI:0);dx=Math.sin(a)*h*.34;up=Math.max(0,Math.cos(a))*h*.16}
 const a=k*w*.38;D([[a-w*.28,-h],[a-w*.24+dx,-26-up],[a+w*.24+dx,-26-up],[a+w*.28,-h]],col,{lw:6});D([[a-w*.31+dx,-34-up],[a+w*.3+dx,-34-up],[a+w*.38+dx,-up],[a-w*.35+dx,-up]],boot,{lw:6})}}
function arm(k,sx,sy,hx,hy,w,col,hand){sx-=k*w*.3;const a=Math.atan2(hy-sy,hx-sx)+Math.PI/2,c1=Math.cos(a)*w/2,s1=Math.sin(a)*w/2;D(E(hx,hy,w*.48,w*.46,14),hand,{lw:5});const q=[];for(let i=0;i<=8;i++){const u=a+Math.PI-Math.PI*i/8;q.push([sx+Math.cos(u)*w/2,sy-Math.sin(u)*w/2*(0)+Math.sin(u)*w/2])}
 // cap must bulge away from the hand
 const mx=q[4][0]-sx,mz=q[4][1]-sy;if(mx*(hx-sx)+mz*(hy-sy)>0)for(let i=0;i<=8;i++){const u=a+Math.PI+Math.PI*i/8;q[i]=[sx+Math.cos(u)*w/2,sy+Math.sin(u)*w/2]}
 D([...q,[hx+c1*.8,hy+s1*.8],[hx-c1*.8,hy-s1*.8]],col,{lw:6})}
function shadow(w,a=.6){const g=x.createLinearGradient(w*.8,0,-w*2.4,0);g.addColorStop(0,`rgba(8,8,14,${a})`);g.addColorStop(1,'rgba(8,8,14,0)');x.fillStyle=g;x.beginPath();x.moveTo(w*.8,2);x.quadraticCurveTo(0,-26,-w*2.4,20);x.quadraticCurveTo(-w,54,w*.8,2);x.fill()}
function at(cx,cy,s,f,o={}){x.save();x.translate(cx,cy);x.scale(s*(o.flip?-1:1),s);if(!o.noShadow)shadow(o.w||100,o.sa);const ph=o.walk;x.translate(0,ph!=null?-Math.abs(Math.sin(ph))*12:Math.sin(TT*2+cx)*1.5);if(o.rot)x.rotate(o.rot);f(o);x.restore()}
const pail=(a,b,fill=1,s=1)=>{x.save();x.translate(a,b);x.scale(s,s);L([[-26,28],[0,0],[26,28]],4);D([[-28,28],[28,28],[20,90],[-20,90]],'#77807f',{lw:5});if(fill){D(E(0,28,28,7,14),'#2e1f12',{lw:4});D([[-12,28],[-2,28],[-4,62],[-9,62]],'#2e1f12',{lw:2})}x.restore()};
// ---------- cast of Boston 1919 (this episode only) ----------
function you(o={}){legs(92,120,'#2f2c2a','#33261d',o.walk);const w=o.walk!=null?Math.sin(o.walk)*34:0;const la=o.armL||[-104-w,-180],ra=o.armR||[104+w,-180];
 if(o.back){const b=D([[-72,-345],[-92,-95],[92,-95],[72,-345]],'#4f5d6b');hatch(b);arm(-1,-74,-320,...la,36,'#4f5d6b','#8a3a32');arm(1,74,-320,...ra,36,'#4f5d6b','#8a3a32');D(E(0,-460,94,106),'#4a3425');D([[-60,-372],[60,-372],[63,-330],[-63,-330]],'#b3302a',{lw:5});L([[30,-335],[60+Math.sin(TT*3)*8,-240]],20,'#b3302a');D([[-100,-500],[-92,-556],[-36,-582],[58,-578],[104,-540],[104,-500]],'#5b4a3a');return}
 const b=D([[-72,-345],[-92,-95],[92,-95],[72,-345],[35,-362],[-35,-362]],'#4f5d6b');hatch(b);L([[0,-340],[0,-100]],4);for(const y of[-280,-215,-150])D(E(13,y,7,7,10),'#c9b07a',{lw:3});
 arm(-1,-74,-320,...la,36,'#4f5d6b','#8a3a32');arm(1,74,-320,...ra,36,'#4f5d6b','#8a3a32');
 D([[-60,-366],[60,-366],[63,-332],[-63,-332]],'#b3302a',{lw:5});const f=o.walk!=null?-70:Math.sin(TT*2)*5;D([[24,-338],[50+f,-245],[26+f,-238],[10,-334]],'#b3302a',{lw:5});
 head({y:-460,rx:94,ry:108,skin:SK,iris:'#6b8a5a',brow:-4,mouth:8,cheek:1,brim:1,...o});for(let i=0;i<8;i++)D([[-84+i*22,-520],[-92+i*22,-492],[-76+i*22,-516]],'#4a3425',{lw:3});
 D([[-100,-522],[-92,-562],[-36,-584],[58,-580],[104,-543],[110,-518]],'#5b4a3a');D([[-110,-524],[122,-524],[124,-510],[-107,-508]],'#4a3b2e',{lw:5})}
function sister(o={}){legs(66,90,'#8d8674','#2c221c',o.walk);const b=D([[-46,-262],[-88,-78],[88,-78],[46,-262]],'#7a4a52');hatch(b);D([[-34,-240],[-52,-82],[52,-82],[34,-240]],'#c9bfa5',{lw:5});const w=o.walk!=null?Math.sin(o.walk)*26:0,ra=o.armR||[98+w,-160],la=o.armL||[-84-w,-150];
 const sw=Math.sin(TT*3+1)*(o.walk!=null?22:4);if(!o.noHead){D([[-88,-350],[-122+sw,-250],[-98+sw,-236],[-72,-330]],'#3a281c',{lw:5});D([[88,-350],[122+sw,-250],[98+sw,-236],[72,-330]],'#3a281c',{lw:5})}
 if(o.pail!==0)pail(ra[0],ra[1],o.fill??1);arm(-1,-50,-240,...la,30,'#7a4a52',SK);arm(1,50,-240,...ra,30,'#7a4a52',SK);
 head({y:-348,rx:86,ry:94,skin:'#c0b5a2',iris:'#7a5a38',brow:-8,mouth:-12,cheek:1,e:1.06,bs:1.3,...o});D([...E(0,-360,92,98,20,Math.PI,TAU),[60,-412],[0,-425],[-60,-412]],'#3a281c');
 for(const k of[-1,1]){const s=k*110+sw*.8;D([[s,-262],[s+22,-280],[s+20,-246]],'#8f8a4a',{lw:3});D([[s,-262],[s-20,-280],[s-20,-246]],'#8f8a4a',{lw:3})}}
// generic neighbourhood kid (cap / bonnet, colours vary)
function kid(o={}){const col=o.col||'#5d6b52';legs(70,96,'#3a342e','#241b15',o.walk);const b=D([[-52,-278],[-70,-80],[70,-80],[52,-278]],col);hatch(b);const ra=o.armR||[90,-160];pail(ra[0],ra[1],1);arm(-1,-54,-255,...(o.armL||[-82,-150]),30,col,o.skin||SK);arm(1,54,-255,...ra,30,col,o.skin||SK);
 head({y:-362,rx:78,ry:90,skin:o.skin||'#b5aa94',iris:o.iris||'#6a5a46',mouth:-8,brow:-4,bs:o.bs||.7,...o});if(o.hat===1){D([...E(0,-385,92,80,18,Math.PI,TAU)],o.hc||'#6a5b6b');L([[-90,-385],[90,-385]],8)}else{D([...E(0,-392,86,70,18,Math.PI,TAU),[92,-380],[-92,-380]],o.hc||'#2c2119')}}
function mom(o={}){D([[-66,-470],[-122,-10],[122,-10],[66,-470]],'#3f4a45');const s=D([[-96,-555],[-120,-330],[0,-290],[120,-330],[96,-555],[40,-590],[-40,-590]],'#6d5a66');hatch(s);for(let i=0;i<13;i++){const t=i/12,a=-120+240*t,y=-330+40*(1-Math.abs(2*t-1));L([[a,y],[a+2,y+20]],3)}
 D([[-52,-318],[-70,-60],[70,-60],[52,-318]],'#cfc5ab',{lw:5});D(E(-20,-352,26,20,14),SK,{lw:5});D(E(18,-348,26,20,14),SK,{lw:5});D([[-28,-610],[28,-610],[30,-570],[-30,-570]],SK);D(E(0,-792,44,38,22),'#4b3a30');
 head({y:-688,rx:88,ry:106,skin:'#bdb3a1',iris:'#6a7f8c',brow:-13,mouth:12,cheek:1,age:1,lid:.98,look:-.7,bs:2,...o});
 D([[-92,-668],[-96,-740],[-60,-792],[0,-806],[60,-792],[96,-740],[92,-668],[74,-738],[8,-766],[-70,-736]],'#4b3a30');L([[-50,-782],[-78,-728]],3,'#8b857c');L([[22,-796],[64,-752]],3,'#8b857c')}
function dad(o={}){const m=o.mud,sh=m?'#3d2917':'#8a8168',ap=m?'#2f1f12':'#3f4c58',sk=m?'#5a4029':SK;legs(140,230,m?'#2a1b10':'#3a3632','#241c17',o.walk);const b=D([[-118,-600],[-112,-205],[112,-205],[118,-600],[60,-632],[-60,-632]],sh);hatch(b);D([[-76,-470],[-86,-200],[86,-200],[76,-470]],ap);for(const k of[-1,1])D([[k*76,-470],[k*62,-622],[k*42,-624],[k*50,-470]],ap,{lw:5});
 const la=o.armL||[-168,-300],ra=o.armR||[172,-310];if(o.box){const [a,q]=o.box;D(rect(a-130,q-150,260,170),'#7d6240');L([[a-130,q-95],[a+130,q-95]],4);L([[a-130,q-40],[a+130,q-40]],4);L([[a-120,q-148],[a+120,q+18]],4)}
 arm(-1,-118,-565,...la,62,sh,sk);arm(1,118,-565,...ra,62,sh,sk);
 if(m)for(const [a,q,l] of[[-80,-205,60],[30,-205,90],[90,-205,45],[172,-290,40],[-168,-280,55]])D([[a,q],[a+14,q],[a+12,q+l],[a+7,q+l+12],[a+2,q+l]],'#2e1f12',{lw:3});
 head({y:-728,rx:98,ry:114,skin:m?'#6b5036':'#aea48f',iris:'#5e6f52',brow:3,noMouth:1,age:1,lid:.9,e:.9,brim:1,bw:11,browCol:'#2c211b',bs:.4,...o});
 D([[-58,-672],[-20,-692],[0,-684],[20,-692],[58,-672],[62,-648],[20,-662],[0,-660],[-20,-662],[-62,-648]],'#2c211b',{lw:5});
 D([[-104,-772],[-98,-838],[-40,-872],[40,-872],[98,-838],[104,-772],[50,-790],[-50,-790]],m?'#2f1f12':'#39454d');for(let i=0;i<9;i++)L([[-84+i*21,-792],[-76+i*19,-846]],2,'rgba(15,15,20,.5)')}
function fire(o={}){if(!o.noLegs)legs(134,215,'#25272b','#15130f',o.walk);const b=D([[-112,-600],[-142,-150],[142,-150],[112,-600],[55,-630],[-55,-630]],'#2f3540');hatch(b);L([[0,-600],[0,-160]],4);for(let i=0;i<5;i++)for(const k of[-1,1])D(E(k*30,-560+i*80,9,9,10),'#d0a94e',{lw:3});
 D([[-128,-372],[128,-372],[131,-342],[-131,-342]],'#5a4029',{lw:5});arm(-1,-112,-565,...(o.armL||[-166,-320]),58,'#2f3540','#3a2c22');const [hx,hy]=o.armR||[160,-320];
 L([[hx,hy],[hx,hy+34]],5);D([[hx-26,hy+42],[hx+26,hy+42],[hx+32,hy+120],[hx-32,hy+120]],'#ffd07a',{sh:0,warm:0});D([[hx-20,hy+24],[hx+20,hy+24],[hx+28,hy+44],[hx-28,hy+44]],'#8a2c26',{lw:5});D(rect(hx-34,hy+120,68,14),'#8a2c26',{lw:5});arm(1,112,-565,hx,hy,58,'#2f3540','#3a2c22');
 head({y:-724,rx:94,ry:108,skin:'#c2b39d',iris:'#5f8296',brow:-5,mouth:5,brim:1,look:.5,browCol:'#8a5a30',bw:9,bs:1.9,...o});for(const k of[-1,1])D([[k*98,-706],[k*88,-640],[k*70,-668],[k*84,-724]],'#8a5a30',{lw:5});
 D([[-96,-776],[-84,-862],[0,-900],[84,-862],[96,-776]],'#7c2822');L([[0,-898],[0,-780]],5);D([[-132,-770],[-96,-794],[96,-794],[132,-770],[112,-756],[-112,-756]],'#6b211c');D([[-32,-796],[-36,-866],[0,-882],[36,-866],[32,-796]],'#d9cfb2',{lw:5});T('31',0,-822,40,INK,'center',0)}
function boss(o={}){legs(118,200,'#26252a','#0f0d0c');const b=D([[-122,-610],[-150,-120],[150,-120],[122,-610],[55,-645],[-55,-645]],'#33303a');hatch(b);D([[-40,-636],[0,-430],[40,-636]],'#d6cdb8',{lw:5});D([[-12,-620],[12,-620],[17,-500],[0,-474],[-17,-500]],'#3f5148',{lw:4});for(const k of[-1,1])D([[k*62,-640],[k*98,-560],[k*58,-545],[0,-420],[k*34,-620]],'#5a4a3e');for(const y of[-380,-310])D(E(14,y,9,9,10),'#15120f',{lw:3});
 arm(-1,-124,-570,...(o.armL||[-160,-330]),56,'#33303a','#2a211c');arm(1,124,-570,...(o.armR||[150,-335]),56,'#33303a','#2a211c');
 head({y:-742,rx:90,ry:118,skin:'#a9a497',iris:'#8a8f94',brow:12,noMouth:1,age:1,lid:.66,e:.88,look:-1,brim:1,bw:8,bs:2.6,...o});L([[-24,-656],[20,-664]],6);D([[-44,-682],[0,-694],[44,-682],[52,-696],[0,-706],[-52,-696]],'#3a3632',{lw:4});
 x.lineWidth=5;x.strokeStyle='#c9a75a';for(const k of[-1,1]){x.beginPath();x.arc(k*38,-735,32,0,TAU);x.stroke()}L([[-7,-736],[7,-736]],4,'#c9a75a');soft(38,-735,30,30,'rgba(255,205,120,.28)');
 D([[-86,-800],[-92,-905],[-50,-922],[0,-914],[50,-922],[92,-905],[86,-800]],'#2a2830');D([[-90,-822],[90,-822],[88,-798],[-88,-798]],'#5a4a3e',{lw:4});D(E(0,-800,136,18,26),'#2a2830')}
// worker who warned (flat cap, rag, rust flakes)
function worker(o={}){legs(124,210,'#4a4238','#211914',o.walk);const b=D([[-106,-570],[-112,-190],[112,-190],[106,-570],[50,-600],[-50,-600]],'#6b5d48');hatch(b);D([[-30,-598],[0,-540],[30,-598]],'#a89a7c',{lw:4});arm(-1,-108,-535,...(o.armL||[-150,-300]),54,'#6b5d48',SK);arm(1,108,-535,...(o.armR||[190,-420]),54,'#6b5d48',SK);
 head({y:-690,rx:90,ry:106,skin:'#a99c86',iris:'#7a6a3e',brow:-10,open:1,age:1,brim:1,browCol:'#5a5048',bs:.9,...o});D([[-98,-738],[-84,-790],[10,-810],[96,-780],[104,-736]],'#6f6a5c');D([[-60,-744],[130,-744],[132,-730],[-60,-728]],'#565246',{lw:5})}
// ---------- sets ----------
function sky(top,bot,y=1000){const g=x.createLinearGradient(0,-400,0,y);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(-900,-900,2900,y+910)}
function bricks(pts,col,seedn=3){seed(seedn);const p=D(pts,col,{lw:7,sh:.45,warm:.1});x.save();x.clip(p);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}x.strokeStyle='rgba(27,23,20,.3)';x.lineWidth=2;x.beginPath();let r=0;for(let y=y0;y<y1;y+=48,r++){x.moveTo(x0,y);x.lineTo(x1,y);for(let a=x0+(r%2)*37;a<x1;a+=75){x.moveTo(a,y);x.lineTo(a,y+48)}}x.stroke();x.restore()}
function win(a,b,w,h,lit=1){D(rect(a,b,w,h),lit?'#e8b763':'#26323a',{lw:6,sh:lit?0:.4,warm:0});L([[a+w/2,b],[a+w/2,b+h]],4);L([[a,b+h/2],[a+w,b+h/2]],4)}
// molasses tank. paint 0..1 (grey steel -> brown), leaks 0..1 visibility
function tank(a,b,w,h,{paint=0,leaks=1,n=7}={}){seed(41);const mix=(p,q)=>{const f=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),u=f(p),v=f(q);return`rgb(${u.map((k,i)=>Math.round(lerp(k,v[i],paint))).join()})`};
 D([[a+30,b-40],[a+w*.5,b-78],[a+w-30,b-40]],mix('#566260','#4a3120'));D([[a,b],[a+30,b-40],[a+w-30,b-40],[a+w,b],[a+w,b+h],[a,b+h]],mix('#6e7a77','#5f3f28'),{lw:8,sh:.55,warm:.22});
 for(let i=1;i<n;i++)L([[a,b+h*i/n],[a+w,b+h*i/n]],3);const r=rnd(8);for(let i=0;i<n;i++){const o=(i%2)*w*.12;for(let k=0;k<4;k++){const q=a+w*.14+o+k*w*.24;if(q<a+w)L([[q,b+h*i/n],[q,b+h*(i+1)/n]],2,'rgba(20,18,16,.55)')}}
 x.fillStyle='rgba(20,18,16,.6)';for(let i=1;i<n;i++)for(let k=0;k<w/42-1;k++){x.beginPath();x.arc(a+22+k*42,b+h*i/n+9,3,0,TAU);x.fill()}
 if(leaks>0){x.save();x.globalAlpha=leaks;for(let k=0;k<7;k++){const q=a+w*(.1+.13*k)+r()*12,yy=b+h*Math.floor(1+r()*(n-2))/n,l=h*(.1+r()*.22);D([[q,yy],[q+10,yy],[q+12,yy+l],[q+4,yy+l+16],[q-3,yy+l]],'#2a1a0e',{lw:3,sh:0,warm:.2});L([[q+3,yy+8],[q+4,yy+l-6]],2,'rgba(255,215,150,.35)')}x.restore()}}
function cobbles(y0,c1='#7d705b',c2='#45403a'){const g=x.createLinearGradient(0,y0,0,y0+900);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(-900,y0,2900,1700);L([[-900,y0],[2000,y0]],6);x.strokeStyle='rgba(20,16,14,.26)';x.lineWidth=2;x.beginPath();for(let r=0;r<17;r++){const y=y0+14+r*r*2.4+r*20,w=96+r*6,h=8+r*1.3;for(let a=-880+(r%2)*w/2;a<1980;a+=w){x.moveTo(a+w*.45,y);x.ellipse(a,y,w*.45,h,0,0,TAU)}}x.stroke()}
function lamp(a,b,h=620){soft(a+8,b+4,64,13,'rgba(10,8,8,.45)');D([[a-9,b-h],[a+9,b-h],[a+13,b],[a-13,b]],'#2a2d2e');D([[a-28,b-36],[a+28,b-36],[a+38,b+6],[a-38,b+6]],'#2a2d2e');D([[a-28,b-h],[a+28,b-h],[a+44,b-h-130],[a-44,b-h-130]],'#ffd98a',{sh:0,warm:0});L([[a,b-h],[a,b-h-128]],3);D([[a-54,b-h-130],[a+54,b-h-130],[a+16,b-h-176],[a-16,b-h-176]],'#2a2d2e')}
const lampGlow=(a,b,h=620)=>{const y=b-h-65,f=1+.03*Math.sin(TT*17)+.02*Math.sin(TT*29);glow(a,y,900,'255,170,80',.9*f,'overlay');glow(a,y,400,'255,165,75',.24*f);glow(a,y,150,'255,226,160',.8*f);x.save();x.translate(a,b+10);x.scale(1,.3);glow(0,0,520,'255,165,75',.4);x.restore()};
function rail(y,a0=-900,a1=2000,{broken=0}={}){seed(77);for(let a=a0;a<a1;a+=330){const k=broken*(((a/330|0)%2)?1:-1)*.25;x.save();x.translate(a,y+560);x.rotate(k);D(rect(-20,-560,40,560),'#37393b');L([[-20,-420],[60,-545]],9);x.restore()}x.save();if(broken){x.translate(540,y);x.rotate(.05*broken);x.translate(-540,-y+broken*60)}D(rect(a0,y-46,a1-a0,46),'#44474a');for(let a=a0;a<a1;a+=70)L([[a,y-44],[a+70,y-4]],4,'rgba(20,18,16,.7)');x.restore()}
function molasses(y,amp=10,col='#2a1a0e',spd=1){const p=[[-900,2600]];for(let a=-900;a<=2000;a+=40)p.push([a,y+Math.sin(a*.012+TT*1.6*spd)*amp+Math.sin(a*.031-TT*2.3*spd)*amp*.5]);p.push([2000,2600]);D(p,col,{lw:7,sh:0,warm:0});for(let k=0;k<4;k++){const q=[];for(let a=-900;a<=2000;a+=60)q.push([a,y+36+k*62+Math.sin(a*.01+k*2+TT*1.3*spd)*amp*.8]);x.globalAlpha=.22-.04*k;L(q,6,'#d99a4e');x.globalAlpha=1}}
function debris(y,n=14,s=5){const r=rnd(s*31);for(let i=0;i<n;i++){const a=-300+r()*1700,b=y+20+r()*260,k=r()*6+TT*.5,w=50+r()*90;x.save();x.translate(a+Math.sin(TT+i)*14,b+Math.sin(TT*2+i)*10);x.rotate(k);D(rect(-w/2,-9,w,18),['#6b5236','#54402a','#7d6a4c'][i%3],{lw:4});x.restore()}}
const dust=()=>{x.save();x.setTransform(1,0,0,1,0,0);const r=rnd(33);for(let i=0;i<46;i++){const a=(r()*1080+TT*(8+r()*14))%1080,b=(r()*1920+Math.sin(TT*.7+i)*18);dot(a,b,1+r()*2.4,`rgba(255,240,210,${.12+r()*.3})`)}x.restore()};
let GR=null;const grain=()=>{if(!GR){GR=[0,1,2].map(k=>{const o=document.createElement('canvas');o.width=540;o.height=960;const g=o.getContext('2d'),d=g.createImageData(540,960),r=rnd(91+k);for(let i=0;i<d.data.length;i+=4){const l=r()<.5;d.data[i]=l?255:20;d.data[i+1]=l?245:12;d.data[i+2]=l?225:8;d.data[i+3]=r()*24}g.putImageData(d,0,0);return o})}x.drawImage(GR[boil%3],0,0,1080,1920)};
const vig=(a=.42)=>{const g=x.createRadialGradient(540,900,300,540,960,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,8,6,${a})`);x.fillStyle=g;x.fillRect(0,0,1080,1920)};
// ---------- renderer ----------
let TLx=null,CAP=[];
window.setTL=j=>{TLx=j;CAP=[];for(const s of j.segs){let g=[];const fl=()=>{if(g.length)CAP.push({s:g[0].s,ws:g,seg:s});g=[]};for(const w of s.words){if(g.length&&g.map(q=>q.w).join(' ').length+w.w.length>17)fl();g.push(w);if(g.length>=3||/[.,:!?]$/.test(w.w))fl()}fl();}CAP.forEach((k,i)=>k.e=Math.min(CAP[i+1]?CAP[i+1].s:k.seg.e,k.seg.s+k.seg.d+.35))};
function cam(shots,u){let i=0;while(i<shots.length-1&&u>=shots[i+1][0])i++;const s=shots[i],e=shots[i+1]?shots[i+1][0]:1,v=ease((u-s[0])/(e-s[0])*.9+.05),a=s[1],b=s[2]||a;return[0,1,2].map(k=>lerp(a[k],b[k],v)).concat(i)}
function frame(t,clean){const V=window.VAR||'A',rt=t;if(V==='C')t=Math.floor(t*10)/10;TT=t;boil=V==='C'?Math.floor(t*10)%7:Math.floor(t*(V==='B'?10:7))%4;const segs=TLx.segs;let i=segs.findIndex(s=>t<s.e);if(i<0)i=segs.length-1;const s=segs[i],d=s.e-s.s,lt=Math.max(0,t-s.s),u=clamp(lt/d),sc=window.SCENES[s.scene];
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#1a1d22';x.fillRect(0,0,1080,1920);let[cx,cy,z,shot]=cam(V==='B'?(sc.camB||sc.cam):sc.cam||[[0,[540,960,1],[540,960,1.06]]],u);let blur=0;if(V==='B'){const shots=sc.camB||sc.cam,st=shots?shots[shot][0]*d:0,q=clamp((lt-st)/.2);z*=1+.45*(1-q)*(1-q);blur=(1-q)*(1-q);z*=1+.10*u}if(V==='C'){cx+=Math.sin(Math.floor(t*10)*2.1)*2;cy+=Math.cos(Math.floor(t*10)*1.7)*2}const sh=(sc.shake?sc.shake(u,lt):0)*(V==='B'?2:1),qx=Math.sin(t*61)*sh,qy=Math.cos(t*53)*sh;
 x.save();x.translate(540+qx,960+qy);x.scale(z,z);x.translate(-cx,-cy);seed(5);sc.draw({u,lt,t,d,shot,x});x.restore();x.globalCompositeOperation='source-over';
 if(blur>.02){x.setTransform(1,0,0,1,0,0);for(let i=1;i<5;i++){const k=1+blur*.05*i;x.globalAlpha=.28*Math.min(1,blur*2);x.drawImage(c,540-540*k,960-960*k,1080*k,1920*k)}x.globalAlpha=1}
 if(sc.over)sc.over({u,lt,t,d,shot,x});if(!sc.noDust)dust();grain();vig(sc.vig);if(clean)return;
 if(sc.label){const k=ease(lt/.3);x.globalAlpha=k;T(sc.label,540,250,64);x.globalAlpha=1}
 const cp=CAP.find(k=>t>=k.s-.04&&t<k.e);if(cp){const pop=1+.10*(1-clamp((t-cp.s)/.14)),z=88;x.save();x.translate(540,sc.capY||1470);x.scale(pop,pop);x.font=`900 ${z}px Georgia,"Liberation Serif",serif`;const sp=x.measureText(' ').width,ws=cp.ws.map(w=>x.measureText(w.w).width),W=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1),f=Math.min(1,960/W);x.scale(f,f);let a=-W/2;cp.ws.forEach((w,i)=>{T(w.w,a,0,z,w.c==='r'?'#ff5b4a':w.c==='y'?'#ffcf5a':'#fff','left',.22);a+=ws[i]+sp});x.restore()}
 if(t>TLx.total-.25){x.fillStyle=`rgba(10,10,12,${clamp((t-TLx.total+.25)/.25)*.0})`;x.fillRect(0,0,1080,1920)}}
window.render=t=>{if(window.COVER&&window.SCENES.cover){const k=window.COVER;TT=1;boil=0;x.setTransform(1,0,0,1,0,0);seed(5);window.SCENES.cover.draw({x,u:.5,t:1,lt:1,d:2,shot:0});x.setTransform(1,0,0,1,0,0);grain();vig();window.SCENES.cover.over&&window.SCENES.cover.over({x,k});return}frame(t)};
return{x,INK,SK,TAU,clamp,lerp,ease,rnd,seed,P,E,D,L,T,dot,soft,rect,glow,grade,DUSK,NOON,NIGHT,at,pail,arm,head,legs,you,sister,kid,mom,dad,fire,boss,worker,sky,bricks,win,tank,cobbles,lamp,lampGlow,rail,molasses,debris}})();
