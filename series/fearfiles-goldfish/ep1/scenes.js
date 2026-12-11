const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The Goldfish — a goldfish keeps staring at the closet; the night video shows what comes out of it.
const ME={top:'#5a3a5e',topD:'#442a48',pants:'#20202a'};
// room: closet on the left, dresser with the tank on the right, bed bottom
function room(t,o={}){const L=o.light??1;
  ctx.fillStyle='#0b0d16';ctx.fillRect(-100,-100,W+200,H+200);
  const wg=ctx.createLinearGradient(0,200,0,1300);wg.addColorStop(0,L?'#232637':'#11131c');wg.addColorStop(1,L?'#1a1c2a':'#0c0d14');ctx.fillStyle=wg;ctx.fillRect(-100,200,W+200,1100);
  ctx.fillStyle=L?'#2a2230':'#140f18';ctx.fillRect(-100,1300,W+200,800);
  // wallpaper stripes (parallax)
  ctx.fillStyle='rgba(255,255,255,0.025)';for(let x=-100;x<W+100;x+=70)ctx.fillRect(x+Math.sin(t*0.2)*4,200,24,1100);
  // window with moon light
  ctx.fillStyle='#0a1426';rr(660,330,300,360,10);ctx.fill();moon(880,420,34);ctx.strokeStyle='#3a3446';ctx.lineWidth=14;ctx.strokeRect(660,330,300,360);ctx.beginPath();ctx.moveTo(810,330);ctx.lineTo(810,690);ctx.stroke();
  lightCone(810,690,-0.5,900,260,'190,210,255',0.08);
  // closet door (left)
  const op=o.open||0;ctx.fillStyle='#050507';ctx.fillRect(60,430,330,870);
  ctx.save();ctx.translate(60,430);ctx.scale(1-0.35*op,1);ctx.fillStyle=L?'#4a3a34':'#241c1a';ctx.fillRect(0,0,330,870);ctx.strokeStyle='rgba(0,0,0,0.35)';ctx.lineWidth=6;ctx.strokeRect(30,40,270,360);ctx.strokeRect(30,450,270,380);ell(290,470,12,12,'#c9a85a');ctx.restore();
  if(o.finger){ctx.fillStyle='#d8d4c8';const fx=60+330*(1-0.35*op)+4;rr(fx,640,18,70,9);ctx.fill();rr(fx,720,16,60,8);ctx.fill()}
  // dresser + tank (right)
  ctx.fillStyle=L?'#3a2c26':'#1c1512';rr(640,980,360,320,10);ctx.fill();ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(660,1080,320,6);ctx.fillRect(660,1180,320,6);
  if(o.tank)tank(820,880,1,t,o);
  heartbeat(t,o.hb||0)}
function tank(cx,cy,s,t,o={}){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  glow(0,0,260,'rgba(80,200,255,A)',0.25*(o.tankGlow??1));
  ctx.fillStyle='rgba(90,170,210,0.35)';rr(-160,-100,320,200,14);ctx.fill();ctx.fillStyle='rgba(60,130,170,0.45)';ctx.fillRect(-160,-70,320,170);
  ctx.fillStyle='#c8b080';ctx.fillRect(-160,80,320,20);for(let i=0;i<4;i++){ctx.strokeStyle='#2f8a4a';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-110+i*70,90);ctx.quadraticCurveTo(-110+i*70+Math.sin(t*2+i)*18,30,-104+i*70,-20+i*6);ctx.stroke()}
  for(let i=0;i<5;i++){const by=60-((t*60+i*37)%150);ell(110+Math.sin(t*3+i)*6,by,5,5,'rgba(220,250,255,0.6)')}
  const f=o.fish||{x:-118,y:0,dir:-1,wig:1};fish(f.x,f.y,f.dir,t,f.wig,f.scale||1,f.rot||0);
  ctx.strokeStyle='rgba(220,240,255,0.5)';ctx.lineWidth=5;rr(-160,-100,320,200,14);ctx.stroke();ctx.restore()}
function fish(x,y,dir,t,wig=1,s=1,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(-dir*s,s);const w=Math.sin(t*9)*0.35*wig;
  ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.ellipse(0,0,34,22,0,0,7);ctx.fill();
  ctx.save();ctx.translate(30,0);ctx.rotate(w);ctx.fillStyle='#ffb050';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(34,-24);ctx.lineTo(28,0);ctx.lineTo(34,24);ctx.fill();ctx.restore();
  ctx.fillStyle='#ffb050';ctx.beginPath();ctx.moveTo(-4,-18);ctx.lineTo(14,-34);ctx.lineTo(18,-18);ctx.fill();
  ell(-18,-5,8,8,'#fff');ell(-20,-5,4.5,4.5,'#000');ctx.restore()}
function nightCam(t,lt,clock){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(150,255,160,1)';ctx.fillRect(-100,-100,W+200,H+200);ctx.restore();ctx.fillStyle='rgba(0,0,0,0.12)';for(let y=0;y<H;y+=6)ctx.fillRect(0,y,W,2);
  ctx.fillStyle='#fff';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText('CAM · BEDROOM',60,330);ctx.textAlign='right';ctx.fillText(clock+':'+String(Math.floor(lt)%60).padStart(2,'0'),1020,330);if(Math.floor(t*2)%2)ell(80,290,12,12,'#ff3a3a')}
function bedEdge(t,o={}){ctx.fillStyle='#2a3048';rr(-60,1420,760,240,40);ctx.fill();ctx.fillStyle='#d8d4cc';rr(-20,1380,260,90,40);ctx.fill();
  if(o.sleeper){ell(130+Math.sin(t*1.1)*2,1370,48,40,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(130,1356,48,Math.PI,2*Math.PI);ctx.fill();ctx.fillStyle='#3a4a6a';rr(200,1420,480,110,40);ctx.fill()}}
// pale long creature sliding low along the floor
function pale(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);glow(-120,-30,300,'rgba(200,230,255,A)',0.14);
  const ph=t*4;ctx.lineCap='round';ctx.strokeStyle='#b8bcb4';
  for(let i=0;i<4;i++){const k=Math.sin(ph+i*1.7);const bx=-170+i*110;ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx-40+k*30,-60);ctx.lineTo(bx-90+k*40,30);ctx.stroke();ctx.lineWidth=4;for(let f=-1;f<=1;f++){ctx.beginPath();ctx.moveTo(bx-90+k*40,30);ctx.lineTo(bx-118+k*40+f*10,52+f*6);ctx.stroke()}}
  ctx.fillStyle='#c4c8c0';ctx.beginPath();ctx.ellipse(0,0,240,30,0,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,0.25)';for(let i=0;i<8;i++){ctx.fillRect(-180+i*45,-22,6,26)}
  const hx=-270,hy=-26-(o.lift||0)*110;ctx.save();ctx.translate(hx,hy);ctx.rotate((o.turn||0)*0.5);
  ctx.strokeStyle='#0a0a0a';ctx.lineWidth=5;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-30+i*7,-56);ctx.quadraticCurveTo(-40+i*8+Math.sin(t*2+i)*6,10,-46+i*9,70+(i%3)*14);ctx.stroke()}
  ctx.fillStyle='#d4d6ce';ctx.beginPath();ctx.ellipse(0,0,40,58,0,0,7);ctx.fill();ell(-15,-8,11,17,'#000');ell(15,-8,11,17,'#000');ell(0,30,9,14,'#120808');ctx.restore();ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{ctx.fillStyle='#04060c';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.25*ease(clamp(lt/3,0,1));ctx.save();ctx.translate(540,900);ctx.scale(2.6*z,2.6*z);tank(0,0,1,t,{fish:{x:-118,y:Math.sin(t*1.2)*3,dir:-1,wig:0.4}});ctx.restore();
    ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(-100,1300,W+200,700);glow(120,700,300,'rgba(255,60,60,A)',0.08);heartbeat(t,0.15)},
  corner:(lt,p,t)=>{room(t);const k=ease(clamp(lt/2.6,0,1));ctx.save();ctx.translate(820,880);ctx.scale(1,1);ctx.restore();tank(820,880,1,t,{fish:{x:lerp(100,-118,k),y:Math.sin(t*2)*6,dir:-1,wig:1}});ctx.fillStyle='#0b0d16';},
  stare:(lt,p,t)=>{room(t,{tank:1,finger:lt>1.2&&lt<1.75});const z=1+0.08*lt;ctx.save();ctx.translate(820,880);ctx.scale(z,z);ctx.translate(-820,-880);ctx.restore();ctx.strokeStyle='rgba(255,77,79,0.5)';ctx.setLineDash([18,14]);ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(690,880);ctx.lineTo(400,820);ctx.stroke();ctx.setLineDash([])},
  turn:(lt,p,t)=>{room(t,{noTank:1});const r=ease(clamp((lt-0.6)/1.4,0,1));ctx.save();ctx.translate(820,880);ctx.scale(Math.cos(r*Math.PI)||0.02,1);tank(0,0,1,t,{fish:{x:-118,y:0,dir:-1,wig:1}});ctx.restore();walker(560,1300,1.15,t,Object.assign({speed:0,look:1,reach:1},ME))},
  back:(lt,p,t)=>{room(t,{hb:0.3});tank(820,880,1,t,{fish:{x:-118+Math.max(0,1-lt)*200,y:0,dir:-1,wig:1}});const k=ease(clamp(lt/1.5,0,1));walker(lerp(1150,560,k),1300,1.15,t,Object.assign({speed:k<1?1.4:0,look:1,dir:-1,scared:k>=1?0.6:0},ME))},
  tap:(lt,p,t)=>{room(t);ctx.save();ctx.translate(820,880);ctx.scale(1.9,1.9);ctx.translate(-820,-880);const tp=(lt%0.8)<0.12;tank(820+(tp?3:0),880,1,t,{fish:{x:-118,y:0,dir:-1,wig:0}});ctx.restore();
    ctx.fillStyle='#d9a37f';const fx=1010-(tp?30:0);rr(fx,820,140,46,22);ctx.fill();rr(fx-14,826,40,30,14);ctx.fill()},
  film:(lt,p,t)=>{room(t,{light:0,tank:1});bedEdge(t);phone(300,1180,0.5,-0.12,()=>{ctx.fillStyle='#1a2a1a';ctx.fillRect(-120,-220,240,440);ell(0,-120,16,16,Math.floor(t*2)%2?'#ff3a3a':'#3a0a0a');ctx.fillStyle='#fff';ctx.font='800 30px Inter';ctx.textAlign='center';ctx.fillText('REC',0,-60)});const k=ease(clamp(lt/2,0,1));walker(lerp(560,200,k),1300,1.1,t,Object.assign({speed:k<1?1.2:0,look:-1,dir:-1},ME))},
  circles:(lt,p,t)=>{room(t,{light:0,hb:0.35});const a=t*5;tank(820,880,1,t,{fish:{x:Math.cos(a)*100,y:Math.sin(a)*45,dir:Math.sin(a)>0?-1:1,wig:2.5}});bedEdge(t,{sleeper:1});nightCam(t,lt,'02:50')},
  creak:(lt,p,t)=>{const op=0.06+0.08*ease(clamp((lt-0.3)/1.2,0,1));room(t,{light:0,open:op,hb:0.4});tank(820,880,1,t,{fish:{x:110,y:0,dir:1,wig:0.3}});bedEdge(t,{sleeper:1});ctx.fillStyle='#000';ctx.fillRect(60+330*(1-0.35*op),430,60*op*4,870);nightCam(t,lt+4,'02:51')},
  slide:(lt,p,t)=>{room(t,{light:0,open:0.25,hb:0.45});bedEdge(t,{sleeper:1});const k=jerky(clamp(lt/2.8,0,1),8,3);pale(lerp(300,620,k),1225,0.9,t);tank(820,880,1,t,{fish:{x:110,y:0,dir:1,wig:0.2}});nightCam(t,lt+8,'02:51')},
  stop:(lt,p,t)=>{room(t,{light:0,open:0.25,hb:0.5});bedEdge(t,{sleeper:1});const tr=ease(clamp((lt-1.2)/0.8,0,1));pale(640,1225,0.9,t,{lift:tr,turn:-tr});tank(820,880,1,t,{fish:{x:110,y:0,dir:1,wig:0}});nightCam(t,lt+12,'02:52')},
  last:(lt,p,t,d,seg)=>{room(t,{hb:0.3});const r=ease(clamp(lt/1.6,0,1));tank(820,880,1,t,{fish:{x:lerp(-118,-60,r),y:lerp(0,55,r),dir:-1,wig:1,rot:-0.7*r}});ctx.strokeStyle='rgba(255,77,79,0.5)';ctx.setLineDash([18,14]);ctx.lineWidth=5;if(r>0.9){ctx.beginPath();ctx.moveTo(950,920);ctx.lineTo(500,1440);ctx.stroke()}ctx.setLineDash([]);bedEdge(t);endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],corner:[1.0,1.06],stare:[1.0,1.1],turn:[1.0,1.04],back:[1.0,1.05],tap:[1.0,1.06],film:[1.0,1.05],circles:[1.0,1.08],creak:[1.0,1.1],slide:[1.0,1.08],stop:[1.05,1.15],last:[1.0,1.05]};
