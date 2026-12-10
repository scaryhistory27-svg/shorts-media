const ME={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// FearFiles: The Obstacle — my robot vacuum keeps stopping under my bed; its map shows a person-shaped obstacle.
const FLOOR=1250;
function room(t,o={}){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0f1a');g.addColorStop(1,'#141a28');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  // window + moonlight
  ctx.fillStyle='#1a2640';ctx.fillRect(640,420,260,300);ctx.fillStyle='rgba(150,180,230,0.35)';ctx.fillRect(652,432,236,276);ctx.fillStyle='#0b0f1a';ctx.fillRect(766,432,8,276);ctx.fillRect(652,566,236,8);
  lightCone(770,700,0.5,700,200,'160,190,240',0.10);
  ctx.fillStyle='#0f131c';ctx.fillRect(-100,FLOOR,W+200,900);ctx.fillStyle='#161c28';for(let i=0;i<10;i++)ctx.fillRect(-100+i*130,FLOOR,3,900);
  fog(t,FLOOR-80,FLOOR+40,'120,140,180',0.04)}
function bed(t,o={}){const {sit=0,shake=0,lump=0}=o;const sx=shake?Math.sin(t*40)*4*shake:0;ctx.save();ctx.translate(sx,0);
  ctx.fillStyle='#2a2030';ctx.fillRect(150,860,40,FLOOR-860);ctx.fillRect(880,960,30,FLOOR-960);ctx.fillStyle='#231a28';ctx.fillRect(170,1080,730,40);
  ctx.fillStyle='#050608';ctx.fillRect(190,1120,690,FLOOR-1120);// under-bed gap
  if(sit>0){ctx.save();ctx.translate(330,1190);ctx.beginPath();ctx.rect(-300,-800,600,610);ctx.clip();walker(0,0,1.15,t,{speed:0,look:o.look||0.6,top:'#3e5a4a',topD:'#2e463a',pants:'#22222a',scared:o.scared||0});ctx.restore()}
  ctx.fillStyle='#d8d4cc';rr(190,1000,700,90,20);ctx.fill();if(!sit){ctx.fillStyle='#c8c4ba';rr(210,950,170,70,30);ctx.fill()}
  if(!sit){ell(300,965,48,40,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(300,950,48,Math.PI,2*Math.PI);ctx.fill()}
  // blanket
  ctx.fillStyle='#3a4a6a';ctx.beginPath();ctx.moveTo(sit?380:330,1000);ctx.quadraticCurveTo(620,940+Math.sin(t*1.8)*4,880,990);ctx.lineTo(880,1100);ctx.lineTo(sit?380:330,1100);ctx.fill();
  if(lump>0){ctx.fillStyle='#34445f';ctx.beginPath();ctx.ellipse(700,985-26*lump,150,50*lump,0,Math.PI,2*Math.PI);ctx.fill()}
  ctx.restore()}
function vac(x,t,o={}){const y=FLOOR-26;ctx.save();ctx.translate(x,y);if(o.under)glow(0,-10,260,'rgba(90,170,255,A)',0.5+0.2*Math.sin(t*5));ell(0,18,78,12,'rgba(0,0,0,0.5)');ctx.fillStyle='#2a2e36';ctx.beginPath();ctx.ellipse(0,0,74,26,0,0,7);ctx.fill();ctx.fillStyle='#3a404c';ctx.beginPath();ctx.ellipse(0,-8,66,18,0,0,7);ctx.fill();
  ell(0,-12,14,6,'#1a1e24');ell(28,-10,6,4,Math.floor(t*3)%2?'#5fd4ff':'#1a4a6a');ctx.restore()}
function dock(x,t){ctx.fillStyle='#22262e';rr(x-50,FLOOR-110,100,110,14);ctx.fill();ell(x,FLOOR-80,8,8,Math.floor(t*1.5)%2?'#5fe07a':'#1a3a22');glow(x,FLOOR-80,40,'rgba(95,224,122,A)',0.3)}
function clockLED(x,y,txt){ctx.fillStyle='#0a0a0c';rr(x-110,y-50,220,90,14);ctx.fill();ctx.font='900 58px "JetBrains Mono"';ctx.textAlign='center';ctx.fillStyle='#ff3a3a';ctx.shadowColor='#ff3a3a';ctx.shadowBlur=16;ctx.fillText(txt,x,y+18);ctx.shadowBlur=0}
// phone with the vacuum app map
function appMap(t,o={}){const {k=1,blob=0,mv=0,me=1}=o;ctx.save();ctx.translate(540,820);ctx.fillStyle='#0c0d10';rr(-300,-480,600,960,60);ctx.fill();ctx.fillStyle='#e9eef2';rr(-270,-440,540,880,40);ctx.fill();
  ctx.fillStyle='#4a5a6a';ctx.font='800 30px Inter';ctx.textAlign='center';ctx.fillText('RoboMap · Home',0,-385);
  // rooms
  const R=[[-230,-330,230,300,'HALL'],[10,-330,220,300,'KITCHEN'],[-230,-10,460,380,'BEDROOM']];R.forEach(r=>{ctx.fillStyle='#d6e4ee';ctx.fillRect(r[0],r[1],r[2],r[3]);ctx.strokeStyle='#8aa0b4';ctx.lineWidth=5;ctx.strokeRect(r[0],r[1],r[2],r[3]);ctx.fillStyle='#8aa0b4';ctx.font='700 22px Inter';ctx.fillText(r[4],r[0]+r[2]/2,r[1]+30)});
  // bed rect
  ctx.fillStyle='#b8c8d6';ctx.fillRect(-170,60,250,250);ctx.fillStyle='#7a8a9a';ctx.font='700 22px Inter';ctx.fillText('BED',-45,200);
  if(me){ell(-120,110,16,16,'#5fa0ff');ctx.fillStyle='#5fa0ff';ctx.font='800 20px Inter';ctx.fillText('YOU',-120,150)}
  // cleaning path
  ctx.strokeStyle='#2a9a6a';ctx.lineWidth=6;ctx.beginPath();const P=[[180,-60],[180,-200],[-120,-200],[-120,-40],[40,-40],[40,120],[-60,180]];const n=Math.max(1,Math.floor(k*(P.length-1)));ctx.moveTo(P[0][0],P[0][1]);for(let i=1;i<=n;i++)ctx.lineTo(P[i][0],P[i][1]);ctx.stroke();
  // person-shaped obstacle
  if(blob>0){const bx=lerp(-40,-60,mv),by=lerp(200,90,mv);ctx.save();ctx.globalAlpha=blob*(0.7+0.3*Math.sin(t*6));ctx.fillStyle='#e8403a';ell(bx,by-70,22,22,'#e8403a');rr(bx-26,by-44,52,110,22);ctx.fill();rr(bx-46,by-40,18,80,9);ctx.fill();rr(bx+28,by-40,18,80,9);ctx.fill();ctx.restore();
    if(blob>0.8){ctx.fillStyle='#e8403a';ctx.font='800 24px Inter';ctx.fillText(mv>0.5?'OBSTACLE MOVED':'OBSTACLE',bx,by+100)}}
  ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{room(t);bed(t);vac(560,t,{under:1});heartbeat(t,0.15)},
  dock:(lt,p,t)=>{room(t);dock(900,t);const k=ease(clamp(lt/2.4,0,1));vac(lerp(900,620,k),t);clockLED(300,700,'3:12');glow(300,700,160,'rgba(255,60,60,A)',0.12)},
  drive:(lt,p,t)=>{room(t);bed(t);const k=jerky(clamp(lt/2.6,0,1),8,3);vac(lerp(1100,560,k),t,{under:k>0.95})},
  app:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);glow(540,820,600,'rgba(120,170,255,A)',0.12);appMap(t,{k:clamp(lt/2.6,0,1)})},
  blob:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.35*ease(clamp(lt/2.6,0,1));ctx.save();ctx.translate(500,1000);ctx.scale(z,z);ctx.translate(-500,-1000);appMap(t,{k:1,blob:clamp(lt/1.2,0,1)});ctx.restore();heartbeat(t,0.3)},
  look:(lt,p,t)=>{ctx.fillStyle='#030304';ctx.fillRect(-100,-100,W+200,H+200);const sw=Math.sin(lt*1.4)*0.35;lightCone(540,1700,Math.PI+sw,1400,420,'255,240,200',0.22);
    ctx.fillStyle='#0a0a0c';ctx.fillRect(-100,300,W+200,80);// bed underside
    const r=rnd(9);for(let i=0;i<40;i++){const x=r()*1080,y=900+r()*500;ell(x,y,10+r()*16,5+r()*6,'rgba(150,140,130,0.35)')}
    // clean person-shaped patch in the dust (clue)
    ctx.save();ctx.globalAlpha=0.4;ctx.fillStyle='#000';ell(400,1000,40,34,'#000');rr(440,975,360,60,26);ctx.fill();ctx.restore()},
  watch:(lt,p,t)=>{room(t);bed(t,{sit:1,look:0.8});clockLED(980,760,'3:11');dock(980,t)},
  bump:(lt,p,t)=>{room(t);bed(t,{sit:1,look:0.9,scared:0.4,shake:lt>1.2&&lt<1.6?1:0});const a=clamp(lt/1.2,0,1),b=clamp((lt-1.4)/0.8,0,1);vac(lt<1.4?lerp(1100,600,a):lerp(600,700,ease(b)),t)},
  again:(lt,p,t)=>{room(t);bed(t,{sit:1,look:0.9,scared:0.8,shake:Math.sin(lt*5)>0.6?1:0});const ph=(lt*1.2)%1;vac(600+Math.abs(Math.sin(ph*Math.PI))*90,t);heartbeat(t,0.4)},
  ping:(lt,p,t)=>{room(t);bed(t,{sit:1,look:0.2,scared:0.6});const v=Math.sin(t*60)*(lt<1.2?5:0);phone(640+v,1010,0.55,-0.2,(s)=>{ctx.fillStyle='#e9eef2';ctx.fillRect(-120,-220,240,440);ctx.fillStyle='#e8403a';ctx.font='800 30px Inter';ctx.textAlign='center';ctx.fillText('RoboMap',0,-120)});glow(640,1000,200,'rgba(255,255,255,A)',0.15*(lt<1.2?1:0))},
  moved:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);appMap(t,{k:1,blob:1,mv:jerky(clamp(lt/1.4,0,1),6,5)});heartbeat(t,0.5)},
  last:(lt,p,t,d,seg)=>{room(t);bed(t,{lump:ease(clamp(lt/2,0,1))});heartbeat(t,0.35);endCard(seg,t)},
};
const CAM={hook:[1.15,1.0],dock:[1.0,1.06],drive:[1.0,1.05],app:[1.0,1.05],blob:[1.0,1.0],look:[1.0,1.08],watch:[1.0,1.06],bump:[1.0,1.06],again:[1.0,1.08],ping:[1.0,1.08],moved:[1.0,1.06],last:[1.0,1.06]};
