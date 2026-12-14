const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The Slipper — my dog brings me a man's slipper every morning; at night something in the attic gives it to him.
const ME={top:'#5a6a3a',topD:'#3e4a28',pants:'#2a2a34',hair:'#2a1a14'};
const GOLD='#c8964a',GOLDD='#a8783a';
function pup(x,y,s,t,o={}){const sp=o.speed??0,ph=t*sp*Math.PI*2;ctx.save();ctx.translate(x,y);ctx.scale(s*(o.dir||1),s);
  for(const[lx,off]of[[-70,0],[60,Math.PI],[-50,Math.PI],[80,0]]){ctx.save();ctx.translate(lx,-70);ctx.rotate(sp?Math.sin(ph+off)*0.5:0);ctx.fillStyle=lx<0?GOLDD:GOLD;rr(-13,0,26,80,12);ctx.fill();ctx.restore()}
  const br=Math.sin(t*2.4)*3;ctx.fillStyle=GOLD;rr(-120,-140+br*0.3,240,100,50);ctx.fill();
  ctx.save();ctx.translate(-118,-110);ctx.rotate(-0.9+Math.sin(t*(o.wag??10))*0.45);ctx.fillStyle=GOLD;rr(-8,-90,22,90,11);ctx.fill();ctx.restore();
  const hl=o.headLook||0;ctx.save();ctx.translate(120,-150);ctx.rotate(hl);ell(0,0,62,56,GOLD);ell(58,18,38,28,'#d8aa60');ell(92,8,11,9,'#1a1410');ell(22,-12,8,9,'#111');ell(24,-15,3,3,'#fff');
  ctx.fillStyle=GOLDD;ctx.beginPath();ctx.ellipse(-22,6,22,46,0.3+Math.sin(t*3)*0.05,0,7);ctx.fill();
  if(o.lick){ctx.fillStyle='#e06a7a';rr(70,30,24,30+Math.abs(Math.sin(t*10))*16,10);ctx.fill()}
  if(o.slipper)slipper(70,48,0.55,0);ctx.restore();ctx.restore()}
function slipper(x,y,s,rot,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle='#5a2e2a';ctx.beginPath();ctx.ellipse(0,0,140,46,0,0,7);ctx.fill();ctx.fillStyle='#7a3e38';ctx.beginPath();ctx.ellipse(50,-14,80,40,0,Math.PI,0);ctx.fill();ctx.fillStyle='#d8c8a8';ctx.beginPath();ctx.ellipse(-30,-6,90,26,0,0,7);ctx.fill();
  if(o.tag){ctx.fillStyle='#efe6cc';rr(-90,-30,60,30,4);ctx.fill();ctx.fillStyle='#2a2a2a';ctx.font='800 18px Inter';ctx.textAlign='center';ctx.fillText('M 12',-60,-9)}ctx.restore()}
function steam(x,y,t,a=0.5){ctx.strokeStyle=`rgba(230,230,240,${a})`;ctx.lineWidth=5;for(let i=0;i<3;i++){const ph=(t*0.7+i/3)%1;ctx.globalAlpha=1-ph;ctx.beginPath();ctx.moveTo(x+(i-1)*40,y-ph*120);ctx.bezierCurveTo(x+(i-1)*40+20,y-ph*120-30,x+(i-1)*40-20,y-ph*120-60,x+(i-1)*40,y-ph*120-90);ctx.stroke()}ctx.globalAlpha=1}
function bedroomDay(t,o={}){const g=ctx.createLinearGradient(0,300,0,1200);g.addColorStop(0,'#5a5048');g.addColorStop(1,'#3a322c');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#8a6a48';ctx.fillRect(-100,1150,W+200,800);
  ctx.fillStyle='#c8d8e8';ctx.fillRect(640,420,300,360);ctx.fillStyle='#e8eef4';ctx.fillRect(650,430,135,340);ctx.fillRect(795,430,135,340);lightCone(790,600,0.5,900,260,'255,245,220',0.14);
  ctx.fillStyle='#3a4a6a';rr(80,940,520,190,30);ctx.fill();ctx.fillStyle='#e8e4dc';rr(100,890,190,80,30);ctx.fill();ctx.fillStyle='#4a3a2a';ctx.fillRect(70,800,30,340);
  if(o.pillowSlipper)slipper(200,880,0.7,-0.1,{});}
function hallNight(t,o={}){ctx.fillStyle='#06070b';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#14161e';ctx.beginPath();ctx.moveTo(-100,300);ctx.lineTo(1180,300);ctx.lineTo(760,700);ctx.lineTo(320,700);ctx.fill();
  ctx.fillStyle='#1c1e28';ctx.beginPath();ctx.moveTo(-100,300);ctx.lineTo(320,700);ctx.lineTo(320,1050);ctx.lineTo(-100,1500);ctx.fill();ctx.beginPath();ctx.moveTo(1180,300);ctx.lineTo(760,700);ctx.lineTo(760,1050);ctx.lineTo(1180,1500);ctx.fill();
  ctx.fillStyle='#22201c';ctx.beginPath();ctx.moveTo(-100,1500);ctx.lineTo(320,1050);ctx.lineTo(760,1050);ctx.lineTo(1180,1500);ctx.fill();ctx.fillStyle='#101016';ctx.fillRect(320,700,440,350);
  const hx=540,hy=600;const op=o.open||0;ctx.fillStyle='#2a2a34';ctx.beginPath();ctx.moveTo(hx-130,hy-50);ctx.lineTo(hx+130,hy-50);ctx.lineTo(hx+110,hy+40);ctx.lineTo(hx-110,hy+40);ctx.fill();
  if(op>0){ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(hx-118,hy-42);ctx.lineTo(hx-118+236*op,hy-42);ctx.lineTo(hx-100+200*op,hy+32);ctx.lineTo(hx-100,hy+32);ctx.fill()}ctx.strokeStyle='#3a3a44';ctx.lineWidth=4;ctx.strokeRect(hx-120,hy-44,240,78);
  lightCone(150,1450,-0.6,700,200,'180,200,255',0.06);if(o.dim){ctx.fillStyle=`rgba(0,0,0,${o.dim})`;ctx.fillRect(-100,-100,W+200,H+200)}}
function arm(x,y,len,t,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.3)*0.05+(o.rot||0));glow(0,len*0.5,180,'rgba(200,210,255,A)',0.12);ctx.fillStyle='#cfc6ba';rr(-22,0,44,len,22);ctx.fill();ctx.save();ctx.translate(0,len);ctx.rotate(o.pat?Math.sin(t*6)*0.25:0);ell(0,20,36,30,'#d6cdc0');ctx.fillStyle='#d6cdc0';for(let i=0;i<4;i++){rr(-30+i*16,30,12,58+(i===1||i===2?10:0),6);ctx.fill()}ctx.restore();ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{bedroomDay(t);const k=ease(clamp(lt/2.2,0,1));pup(lerp(1100,620,k),1260,1.05,t,{dir:-1,speed:k<1?1.6:0,slipper:1});steam(lerp(1100,620,k)-180,1150,t,0.35);heartbeat(t,0.1)},
  warm:(lt,p,t)=>{ctx.fillStyle='#2a2420';ctx.fillRect(-100,-100,W+200,H+200);lightCone(540,300,0,900,300,'255,230,190',0.12);const z=1+0.1*ease(clamp(lt/3,0,1));slipper(540,920,2.6*z,-0.08,{tag:1});steam(560,760,t,0.6)},
  alone:(lt,p,t)=>{bedroomDay(t);walker(820,1280,2.1,t,Object.assign({speed:0,dir:-1,look:-1},ME));pup(400,1260,0.95,t,{dir:1,speed:0,wag:12});slipper(560,1250,0.5,0.1)},
  follow:(lt,p,t)=>{hallNight(t,{dim:0.1});const k=ease(clamp(lt/2.4,0,1));walker(lerp(1100,860,k),1420,2.0,t,Object.assign({speed:k<1?1.1:0,dir:-1,look:-1},ME));glow(820,1100,120,'rgba(180,200,255,A)',0.1)},
  trot:(lt,p,t)=>{hallNight(t);const k=ease(clamp(lt/3,0,1));pup(lerp(900,560,k),lerp(1400,1110,k),lerp(1.0,0.65,k),t,{dir:-1,speed:1.8,wag:14})},
  hatch:(lt,p,t)=>{hallNight(t);pup(540,1110,0.65,t,{dir:-1,speed:0,headLook:-0.7,wag:9});heartbeat(t,0.2)},
  opens:(lt,p,t)=>{hallNight(t,{open:jerky(clamp((lt-0.6)/1.6,0,1),6,3)});pup(540,1110,0.65,t,{dir:-1,speed:0,headLook:-0.8,wag:12});heartbeat(t,0.3)},
  reach:(lt,p,t)=>{hallNight(t,{open:1});const k=jerky(clamp(lt/2.2,0,1),8,5);arm(520,630,lerp(40,400,k),t,{pat:k>0.95});pup(540,1110,0.65,t,{dir:-1,speed:0,headLook:-0.8,wag:16});heartbeat(t,0.4)},
  lick:(lt,p,t)=>{ctx.fillStyle='#08090d';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,0);arm(40,330,520,t,{pat:0,rot:0.05});ctx.restore();pup(420,1260,1.6,t,{dir:1,speed:0,headLook:-0.5,lick:1,wag:16})},
  drop:(lt,p,t)=>{hallNight(t,{open:1});arm(520,630,400,t,{});const k=ease(clamp((lt-0.4)/0.8,0,1));slipper(560,lerp(1060,1120,k),0.45,lerp(-1,0.1,k));pup(400,1110,0.65,t,{dir:1,speed:0,headLook:0.3,wag:14})},
  voice:(lt,p,t)=>{hallNight(t,{open:1,dim:0.35});const k=ease(clamp(lt/3.5,0,1));ctx.save();ctx.globalAlpha=0.3+0.7*k;ell(500,600,14,7,'#e8dcc8');ell(560,600,14,7,'#e8dcc8');ell(500,600,5,5,'#111');ell(560,600,5,5,'#111');ctx.restore();pup(560,1110,0.65,t,{dir:1,speed:0,slipper:1,wag:14})},
  run:(lt,p,t)=>{hallNight(t,{open:1,dim:0.2});const k=ease(clamp(lt/2,0,1));walker(lerp(820,1250,k),1420,2.0,t,Object.assign({speed:2.6,dir:1,look:-1,scared:1},ME));pup(560,1110,0.65,t,{dir:1,speed:0,slipper:1,headLook:0.2})},
  pillow:(lt,p,t,d,seg)=>{bedroomDay(t,{pillowSlipper:1});steam(200,850,t,0.5);pup(700,1260,1.0,t,{dir:-1,speed:0,wag:12});const z=ease(clamp(lt/3,0,1));ctx.fillStyle=`rgba(0,0,0,${0.25*z})`;ctx.fillRect(-100,-100,W+200,H+200);endCard(seg,t)}
};
const CAM={hook:[1.0,1.05],warm:[1.0,1.0],alone:[1.0,1.04],follow:[1.0,1.05],trot:[1.0,1.06],hatch:[1.0,1.1],opens:[1.0,1.06],reach:[1.0,1.08],lick:[1.0,1.06],drop:[1.0,1.05],voice:[1.0,1.1],run:[1.0,1.04],pillow:[1.0,1.06]};
