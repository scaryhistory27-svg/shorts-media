const Y='#ffd23a',PINK='#ff5fa8',CY='#5fd4ff';
const BENNY={coat:'#ff7a2a',hair:'#6a3a1e',skin:'#f0c29a',iris:'#3a6a9a',pants:'#2a3a5a'};
const DOC={coat:'#f2f4f6',hair:'#2a2a2a',skin:'#c99a78',glasses:true,tie:'#2a6a9a'};
const talkNow=(seg,t)=>{const w=seg.words;return t>=w[0].s&&t<=w[w.length-1].s+0.3?1:0};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
const PATH=[[0,-520],[4,-430],[8,-330],[14,-265],[60,-215],[85,-190],[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0],[-120,-10],[-130,-120],[0,-140],[130,-120],[130,40],[40,70],[0,130]];
const PK=[0,0.05,0.1,0.15,0.3,0.35,0.42,0.48,0.54,0.6,0.66,0.72,0.77,0.82,0.86,0.9,0.95,0.98,1];
function along(k){k=clamp(k,0,1);let i=0;while(i<PK.length-2&&PK[i+1]<k)i++;const f=(k-PK[i])/Math.max(1e-6,PK[i+1]-PK[i]);return[lerp(PATH[i][0],PATH[i+1][0],f),lerp(PATH[i][1],PATH[i+1][1],f)]}
function xray(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  glow(0,-200,520,'rgba(95,212,255,A)',0.18);ctx.fillStyle='rgba(95,212,255,0.10)';ctx.strokeStyle='rgba(150,230,255,0.75)';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,-600,105,0,7);ctx.fill();ctx.stroke();rr(-48,-505,96,70,20);ctx.fill();rr(-200,-445,400,600,120);ctx.fill();ctx.stroke();
  // ribs + spine (soft)
  ctx.strokeStyle='rgba(220,245,255,0.25)';ctx.lineWidth=8;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,-380+i*38,150-i*8,26,0,Math.PI*0.05,Math.PI*0.95);ctx.stroke()}ctx.beginPath();ctx.moveTo(0,-440);ctx.lineTo(0,120);ctx.stroke();
  // esophagus
  ctx.strokeStyle='rgba(255,170,190,0.7)';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-520);ctx.quadraticCurveTo(8,-380,14,-262);ctx.stroke();
  // stomach
  const sq=o.squeeze?Math.sin(t*6)*6:0;ctx.fillStyle='rgba(255,140,160,0.55)';ctx.beginPath();ctx.ellipse(62,-205,100+sq,70-sq*0.5,0.35,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,210,0.9)';ctx.lineWidth=5;ctx.stroke();
  if(o.acid)for(let i=0;i<9;i++){const a=t*2+i*0.7;ell(62+Math.cos(a)*60,-200+Math.sin(a*1.3)*35,8,8,'rgba(170,255,120,0.75)')}
  // small intestine (zig-zag tube) + large intestine (frame)
  ctx.strokeStyle='rgba(255,190,150,0.7)';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(85,-190);[[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0]].forEach(p=>ctx.lineTo(p[0],p[1]+(o.squeeze?Math.sin(t*5+p[1])*3:0)));ctx.stroke();
  ctx.strokeStyle='rgba(230,160,110,0.75)';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-120,-10);ctx.lineTo(-130,-120);ctx.lineTo(0,-140);ctx.lineTo(130,-120);ctx.lineTo(130,40);ctx.lineTo(40,70);ctx.lineTo(0,130);ctx.stroke();
  // gum
  if(o.k!=null){const [gx,gy]=along(o.k);glow(gx,gy,70,'rgba(255,95,168,A)',0.8);sph(gx,gy,o.gr||24,PINK)}
  ctx.restore()}
function meter(lab,val,t,col=PINK){ctx.save();const x=660,y=480;rr(x,y,380,120,24);ctx.fillStyle='rgba(8,16,30,0.82)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#9fb8cc';ctx.font='800 26px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText(lab,x+22,y+44);
  ctx.fillStyle=col;ctx.font='900 40px Inter';ctx.fillText(val,x+22,y+96);ell(x+350,y+30,8,8,Math.floor(t*2)%2?col:'#333');ctx.restore()}
function timerBox(txt){ctx.save();ctx.font='900 58px "JetBrains Mono"';ctx.textAlign='center';const w=ctx.measureText(txt).width+60;rr(540-w/2,1120,w,96,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=Y;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=Y;ctx.fillText(txt,540,1188);ctx.restore()}
function labBg(t){ctx.fillStyle='#071222';ctx.fillRect(-200,-200,W+400,H+400);ctx.strokeStyle='rgba(95,212,255,0.08)';ctx.lineWidth=2;for(let i=-2;i<14;i++){ctx.beginPath();ctx.moveTo(i*90+((t*20)%90),0);ctx.lineTo(i*90+((t*20)%90),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*150);ctx.lineTo(W,i*150);ctx.stroke()}}
function kitchen(t){layer(3,()=>{room3(t,{wall:'#e8d9c0',floor:'#a8875a',back:[220,420,860,1060]});box3(240,820,600,240,60,'#c8d4dc',{dx:0,dy:-0.4});ctx.fillStyle='#8aa8bc';ctx.fillRect(260,840,560,30);ctx.fillStyle='#6a8aa0';ctx.fillRect(300,520,200,200);ctx.fillStyle='#bfe4ff';ctx.fillRect(310,530,180,180)},1.5);layer(1.6,()=>pendant(540,300,t))}
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.6){const k=t-last-0.6,a=ease(clamp(k/0.4,0,1));ctx.fillStyle=`rgba(6,12,24,${0.86*a})`;ctx.fillRect(-200,-200,W+400,H+400);
  ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';const sc=lerp(1.6,1,ease(clamp(k/0.3,0,1)));ctx.translate(540,860);ctx.scale(sc,sc);ctx.font='900 92px Inter';ctx.fillStyle=Y;ctx.shadowColor=Y;ctx.shadowBlur=30;ctx.fillText(TL.endTitle,0,0);ctx.restore();
  ctx.save();ctx.globalAlpha=ease(clamp((k-0.5)/0.4,0,1));ctx.textAlign='center';ctx.font='800 44px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,960);ctx.font='800 36px "JetBrains Mono"';ctx.fillStyle=CY;ctx.fillText('+ SUBSCRIBE TO SURVIVE THE NEXT ONE',540,1060);ctx.restore()}};
function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
function bar(x,y,w,h,v,col,txt){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();rr(x,y,Math.max(h,w*v),h,h/2);ctx.fillStyle=col;ctx.fill();ctx.font='800 34px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(txt,x,y-16)}
// IT'S HAPPENING TO YOU #40 — a live power line falls across your car
function stormRoad(t,o={}){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#0a0f1c');g.addColorStop(1,'#26304a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  layer(1,()=>{ctx.fillStyle='#0c1220';for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-100+i*150,1000);ctx.lineTo(-40+i*150,640+(i%3)*60);ctx.lineTo(20+i*150,1000);ctx.fill()}});
  ctx.fillStyle='#1c2230';ctx.fillRect(-200,980,W+400,900);ctx.fillStyle='rgba(120,140,180,0.25)';for(let i=0;i<6;i++)ctx.fillRect(-200+((i*260+t*0)%1500),1240,140,10);
  if(Math.sin(t*0.9)>0.97){ctx.fillStyle='rgba(220,230,255,0.25)';ctx.fillRect(-200,-200,W+400,H+400)}
  ctx.strokeStyle='rgba(170,190,230,0.35)';ctx.lineWidth=2;for(let i=0;i<70;i++){const x=(i*73+t*240)%1300-100,y=(i*131+t*900)%1900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+34);ctx.stroke()}
  if(o.rings){for(let i=0;i<4;i++){const r=((t*120+i*110)%440)+80;ctx.strokeStyle=`rgba(120,200,255,${0.5*(1-r/520)})`;ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(o.rx||540,1180,r,r*0.25,0,0,7);ctx.stroke()}}
  grade(0.05,0.35)}
function pole(x,y,t,tilt){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.fillStyle='#4a3a2a';ctx.fillRect(-16,-700,32,700);ctx.fillRect(-90,-660,180,18);ctx.restore()}
function sparks(x,y,t,n=14){for(let i=0;i<n;i++){const a=(i*2.4+t*9)%6.28,r=((t*300+i*37)%90);ctx.strokeStyle=`rgba(255,${200+i*3},120,${1-r/90})`;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*0.4,y+Math.sin(a)*r*0.4);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r-10);ctx.stroke()}glow(x,y,160,'rgba(255,220,140,A)',0.5*(0.6+0.4*Math.sin(t*30)))}
function car(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);shadow(0,10,330,40);box3(-320,-150,640,140,60,o.col||'#3a6aa8',{dx:0,dy:-0.4});ctx.fillStyle=o.col||'#3a6aa8';ctx.beginPath();ctx.moveTo(-190,-150);ctx.lineTo(-120,-270);ctx.lineTo(140,-270);ctx.lineTo(220,-150);ctx.fill();ctx.fillStyle='#1a2a3e';ctx.beginPath();ctx.moveTo(-165,-158);ctx.lineTo(-110,-255);ctx.lineTo(10,-255);ctx.lineTo(10,-158);ctx.fill();ctx.beginPath();ctx.moveTo(26,-158);ctx.lineTo(26,-255);ctx.lineTo(130,-255);ctx.lineTo(196,-158);ctx.fill();
  if(o.benny){ctx.save();ctx.beginPath();ctx.rect(-160,-255,170,97);ctx.clip();toon(-70,40,0.62,t,{...BENNY,eyes:o.eyes||'wide',brow:o.brow||'raised',look:o.look||0.3,armL:o.armL||0.4,armR:o.armR||0.4});ctx.restore()}
  for(const wx of[-200,200]){ell(wx,-10,62,62,'#111');ell(wx,-10,28,28,'#666')}ell(305,-95,18,12,'rgba(255,240,190,0.95)');glow(330,-95,220,'rgba(255,240,190,A)',0.25);if(o.fire){for(let i=0;i<10;i++){const k=(t*1.6+i/10)%1;ell(-260+i*20,-170-k*160,26*(1-k)+8,34*(1-k)+8,`rgba(255,${120+i*10},40,${0.8*(1-k)})`)}glow(-180,-220,300,'rgba(255,120,40,A)',0.5)}ctx.restore()}
function wireOnCar(t,x0,y0){ctx.strokeStyle='#050505';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(700,780,560,1010);ctx.quadraticCurveTo(450,1200,120,1230);ctx.stroke();sparks(120,1230,t,10);sparks(560,1010,t+0.5,8)}
function body(t,k){labBg(t);ctx.save();ctx.translate(540,1100);toon(0,0,1.5,t,{...BENNY,eyes:'wide',brow:'raised',armL:0.3,armR:0.3});ctx.restore();ctx.strokeStyle='#ffe05a';ctx.lineWidth=10;ctx.shadowColor='#ffe05a';ctx.shadowBlur=30;ctx.beginPath();const pts=[[700,520],[600,620],[640,760],[560,900],[600,1040],[520,1180],[560,1320]];const n=Math.floor(k*pts.length);pts.slice(0,Math.max(2,n)).forEach((p,i)=>i?ctx.lineTo(p[0]+Math.sin(t*40+i)*8,p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.shadowBlur=0}
// ch4 #42 — flash flood over the road: turn around, don't drown
function flood(y,t,a=1){ctx.save();ctx.globalAlpha=a;const g=ctx.createLinearGradient(0,y,0,y+700);g.addColorStop(0,'#6a5236');g.addColorStop(1,'#3a2c1c');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-200,y);
  for(let x=-200;x<=W+200;x+=40)ctx.lineTo(x,y+Math.sin(x*0.02+t*5)*10);ctx.lineTo(W+200,H+200);ctx.lineTo(-200,H+200);ctx.fill();
  ctx.strokeStyle='rgba(230,210,170,0.45)';ctx.lineWidth=4;for(let i=0;i<26;i++){const r=rnd(i+40);const yy=y+20+r()*500,L=60+r()*120,xx=((r()*W*1.6+t*(260+r()*200))%(W+400))-200;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+L,yy+Math.sin(t*3+i)*4);ctx.stroke()}
  for(let i=0;i<4;i++){const r=rnd(i+90);const xx=((r()*W+t*300)%(W+300))-150;ctx.fillStyle='#2a1e12';ctx.save();ctx.translate(xx,y+60+i*90);ctx.rotate(t*0.8+i);ctx.fillRect(-50,-8,100,16);ctx.restore()}ctx.restore()}
function headBeams(x,y,t,k=1){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createLinearGradient(x,y,x+700,y+60);g.addColorStop(0,`rgba(255,240,190,${0.45*k})`);g.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x+800,y-140);ctx.lineTo(x+800,y+220);ctx.lineTo(x,y+20);ctx.fill();ctx.restore()}
function ruler(x,yTop,yBot,lvl,txt){ctx.fillStyle='#f4f1ea';ctx.fillRect(x-14,yTop,28,yBot-yTop);ctx.fillStyle='#10243a';for(let i=0;i<=8;i++)ctx.fillRect(x-14,yTop+i*(yBot-yTop)/8,i%4?18:28,5);
  ctx.fillStyle='#ffe05a';ctx.font='800 40px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText(txt,x+40,lvl+14);ctx.strokeStyle='#ffe05a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-30,lvl);ctx.lineTo(x+30,lvl);ctx.stroke()}
function roadSign(x,y,s,t,txt){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*2)*0.03);ctx.scale(s,s);ctx.fillStyle='#6a6a6a';ctx.fillRect(-8,0,16,260);ctx.fillStyle='#ffd23a';ctx.save();ctx.rotate(Math.PI/4);ctx.fillRect(-110,-110,220,220);ctx.restore();ctx.strokeStyle='#111';ctx.lineWidth=8;ctx.save();ctx.rotate(Math.PI/4);ctx.strokeRect(-100,-100,200,200);ctx.restore();
  ctx.fillStyle='#111';ctx.font='900 38px Inter';ctx.textAlign='center';txt.split('\n').forEach((l,i)=>ctx.fillText(l,0,-6+i*42));ctx.restore()}
function washout(t,k){ctx.fillStyle='#120c08';ctx.beginPath();ctx.moveTo(380,1230);ctx.lineTo(740,1230);ctx.lineTo(700,1230+300*k);ctx.lineTo(420,1230+300*k);ctx.fill()}
const SCN={
  hook:(lt,p,t)=>{stormRoad(t);headBeams(200,1120,t);car(250,1190,1.0,t,{benny:1,eyes:'wide'});flood(1150,t);meter('ROAD','UNDERWATER',t,'#ff5a5a');capShade()},
  rain:(lt,p,t)=>{stormRoad(t);const k=ease(clamp(lt/2,0,1));car(lerp(-200,260,k),1190,1.0,t,{benny:1,eyes:'narrow'});headBeams(lerp(-50,410,k),1120,t);flood(1160,t,k);meter('RAIN','1 HOUR',t,'#ff9a3a');capShade()},
  depth:(lt,p,t)=>{stormRoad(t);car(300,1190,0.9,t,{benny:1,look:0.6,brow:'raised'});flood(1150,t);ruler(820,700,1260,1060,'~1 FT?');meter('LOOKS','SHALLOW',t,'#ffe05a');capShade()},
  float:(lt,p,t)=>{stormRoad(t);const b=Math.sin(t*3)*12,k=ease(clamp(lt/2.4,0,1));ctx.save();ctx.translate(540+k*120,0);ctx.rotate(Math.sin(t*1.5)*0.05*k);car(0,1150-k*40+b*k,1.1,t,{benny:1,eyes:'wide'});ctx.restore();flood(1080,t);meter('12 IN MOVING','= CAR FLOATS',t,'#ff5a5a');capShade()},
  suv:(lt,p,t)=>{stormRoad(t);const k=clamp(lt/3.5,0,1);ctx.save();ctx.translate(lerp(380,980,k),0);ctx.rotate(0.12*k+Math.sin(t*2)*0.04);car(0,1100,1.2,t,{col:'#3a3a3a'});ctx.restore();flood(960,t);meter('24 IN','SWEEPS SUVs',t,'#ff5a5a');capShade()},
  gone:(lt,p,t)=>{stormRoad(t);const k=ease(clamp(lt/2,0,1));washout(t,k);flood(1080,t,lerp(0.9,0.55,k));meter('UNDER IT','ROAD GONE?',t,'#ff5a5a');capShade()},
  stat:(lt,p,t)=>{labBg(t);ctx.fillStyle='#ff5a5a';ctx.font='900 180px Inter';ctx.textAlign='center';ctx.fillText('OVER 50%',540,820);ctx.fillStyle='#fff';ctx.font='800 50px Inter';ctx.fillText('FLOOD DROWNINGS',540,920);ctx.fillText('= DRIVING INTO WATER',540,990);car(540,1250,0.55,t,{benny:1,eyes:'wide'});capShade()},
  turn:(lt,p,t)=>{stormRoad(t);flood(1180,t);roadSign(860,780,1,t,'TURN\nAROUND');const k=ease(clamp((lt-0.6)/2,0,1));ctx.save();ctx.translate(lerp(380,300,k),0);ctx.scale(k>0.5?-1:1,1);car(0,1170,0.9,t,{benny:1,eyes:'narrow',brow:'angry'});ctx.restore();meter('STEP 1','TURN AROUND',t,'#5fd46a');capShade()},
  walk:(lt,p,t)=>{stormRoad(t);flood(1160,t);const k=lt>1.6;toon(lerp(300,360,clamp(lt/1.6,0,1)),1290,1.3,t,{...BENNY,walk:k?0:1,eyes:'wide',armL:k?1.6:0.3,armR:k?1.6:0.3});if(lt>2)bigX(560,900,0.7,t);meter('6 IN FAST','= YOU FALL',t,'#ff5a5a');capShade()},
  roof:(lt,p,t)=>{stormRoad(t);const k=ease(clamp(lt/2.5,0,1));car(540,1180,1.1,t,{});flood(lerp(1150,1020,k),t);toon(540,lerp(1120,880,k),1.0,t,{...BENNY,eyes:'narrow',armL:1.4,armR:1.4});meter('STEP 2','ON THE ROOF',t,'#5fd46a');capShade()},
  call:(lt,p,t)=>{stormRoad(t);ctx.fillStyle='rgba(4,8,16,0.55)';ctx.fillRect(-200,-200,W+400,H+400);phone911(540,860,t,'911');meter('STEP 3','CALL 911',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{stormRoad(t);flood(1200,t);roadSign(860,640,1,t,'TURN\nAROUND');car(330,1190,1.0,t,{benny:1,eyes:'narrow',brow:'raised'});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],rain:[1.0,1.04],depth:[1.0,1.05],float:[1.0,1.05],suv:[1.0,1.03],gone:[1.0,1.06],stat:[1.0,1.05],turn:[1.0,1.04],walk:[1.0,1.05],roof:[1.0,1.04],call:[1.0,1.06],ask:[1.05,1.0]};
