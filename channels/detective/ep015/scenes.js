// IT'S HAPPENING TO YOU #12 — skidding on black ice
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
function sign3(x,y,w,h,lines,t){box3(x,y,w,h,14,'#e8e0cc',{dx:-0.3,dy:-0.4});ctx.fillStyle='#2a2620';ctx.textAlign='center';let yy=y+18;lines.forEach(([txt,size,col])=>{yy+=size+12;ctx.fillStyle=col||'#2a2620';ctx.font=`900 ${size}px "JetBrains Mono"`;ctx.fillText(txt,x+w/2,yy)})}



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(8,10,16,0)');g.addColorStop(1,'rgba(8,10,16,0.7)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function road(t,scroll=1){ctx.fillStyle='#d8dee6';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#2a2e36';ctx.fillRect(200,-200,680,H+400);ctx.fillStyle='rgba(160,200,230,0.25)';for(let i=0;i<6;i++)ell(400+((i*180)%400),((i*300+t*400*scroll)%2200)-200,120,260,'rgba(170,210,240,0.22)');ctx.fillStyle='#e8c040';for(let i=0;i<10;i++)ctx.fillRect(532,((i*240+t*600*scroll)%2400)-300,16,120);ctx.fillStyle='#fff';ctx.fillRect(210,-200,10,H+400);ctx.fillRect(860,-200,10,H+400);ctx.fillStyle='#3a5a3a';ctx.fillRect(-200,-200,180,H+400);ctx.fillRect(1100,-200,200,H+400);capShade()}
function carTop(x,y,s,ang,t){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,0.3)';rr(-95,-175,200,360,40);ctx.fill();ctx.fillStyle='#c8323c';rr(-100,-180,200,360,40);ctx.fill();ctx.fillStyle='rgba(150,200,240,0.75)';rr(-80,-110,160,70,14);ctx.fill();rr(-80,70,160,50,14);ctx.fill();ctx.fillStyle='#a82a32';rr(-80,-30,160,90,14);ctx.fill();ell(-70,-170,14,8,'#fff6c8');ell(70,-170,14,8,'#fff6c8');glow(0,-260,160,'rgba(255,240,180,A)',0.25);ctx.restore()}
function dash(t,o={}){ctx.fillStyle='#0c0e14';ctx.fillRect(-200,-200,W+400,H+400);const g=ctx.createLinearGradient(0,300,0,900);g.addColorStop(0,'#1a2a44');g.addColorStop(1,'#6a7a90');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(80,320);ctx.lineTo(1000,320);ctx.lineTo(1060,900);ctx.lineTo(20,900);ctx.fill();ctx.fillStyle='#2a2e36';ctx.beginPath();ctx.moveTo(460+(o.drift||0),560);ctx.lineTo(620+(o.drift||0),560);ctx.lineTo(1000,900);ctx.lineTo(80,900);ctx.fill();ctx.fillStyle='#1a1c22';rr(-100,860,W+200,600,40);ctx.fill();ctx.save();ctx.translate(540,1080);ctx.rotate(o.wheel||0);ctx.strokeStyle='#3a3a44';ctx.lineWidth=36;ctx.beginPath();ctx.arc(0,0,190,0,7);ctx.stroke();ctx.fillStyle='#3a3a44';ctx.fillRect(-190,-16,380,32);ctx.restore();capShade()}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{road(t,0.8);carTop(540,880,1.4,Math.sin(t*1.6)*0.5,t);meter('GRIP','0%',t,'#ff5a5a');timerBox('6:05 AM');grade(0.02,0.35);endCard(seg,t)},
  wet:(lt,p,t)=>{dash(t,{});ctx.save();ctx.globalAlpha=clamp(lt/1.5,0,1);ctx.fillStyle='rgba(200,235,255,0.35)';ctx.beginPath();ctx.moveTo(460,560);ctx.lineTo(620,560);ctx.lineTo(1000,900);ctx.lineTo(80,900);ctx.fill();ctx.restore();meter('ROAD',lt>1.2?'ICE ✗':'WET?',t,lt>1.2?'#ff5a5a':Y)},
  swing:(lt,p,t)=>{road(t,0.6);const k=ease(clamp(lt/1.5,0,1));carTop(540,900,1.3,k*0.9+Math.sin(t*3)*0.05,t);for(let i=0;i<6;i++){ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(540,900,240+i*20,1.2+k,1.6+k);ctx.stroke()}meter('REAR','SWINGING',t,'#ff5a5a')},
  mistake:(lt,p,t)=>{dash(t,{drift:Math.sin(t*2)*60});ctx.fillStyle='#ff3a3a';rr(90,960,160,80,14);ctx.fill();ctx.fillStyle='#fff';ctx.font='900 34px Inter';ctx.textAlign='center';ctx.fillText('BRAKE',170,1012);if(lt>1)bigX(540,640,1,t);meter('INSTINCT','STOMP',t,'#ff5a5a')},
  locked:(lt,p,t)=>{road(t,0.4);carTop(540+lt*60,900,1.3,0.7+lt*0.2,t);ctx.fillStyle='#ff5a5a';ctx.font='900 60px Inter';ctx.textAlign='center';ctx.fillText('WHEELS LOCKED',540,400);meter('STEERING','NONE ✗',t,'#ff5a5a')},
  gas:(lt,p,t)=>{dash(t,{drift:Math.sin(t*2)*40});const k=clamp(lt/1,0,1);ctx.fillStyle='#555';rr(830,960+k*30,160,80,14);ctx.fill();ctx.fillStyle='#fff';ctx.font='900 34px Inter';ctx.textAlign='center';ctx.fillText('GAS',910,1012+k*30);meter('FOOT','OFF ✓',t,'#aaff78')},
  look:(lt,p,t)=>{dash(t,{drift:Math.sin(t*1.5)*30});ctx.strokeStyle='#aaff78';ctx.lineWidth=8;ctx.setLineDash([16,12]);ctx.beginPath();ctx.moveTo(540,880);ctx.lineTo(540,580);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#aaff78';ctx.font='900 60px Inter';ctx.textAlign='center';ctx.fillText('LOOK HERE',540,420);ctx.fillStyle='rgba(255,90,90,0.8)';ctx.font='800 40px Inter';ctx.fillText('NOT THE DITCH ✗',240,820);meter('EYES','ON THE LANE',t,'#aaff78')},
  steer:(lt,p,t)=>{dash(t,{wheel:Math.sin(t*2.4)*0.25,drift:Math.sin(t*1.5)*20});meter('STEER','GENTLE',t,'#aaff78')},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','145 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  grip:(lt,p,t)=>{road(t,1);const k=ease(clamp(lt/1.5,0,1));carTop(540,900,1.3,lerp(0.4,0,k),t);meter('GRIP','BACK ✓',t,'#aaff78');timerBox('6:06 AM')},
  bridge:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#2a3a5a');g.addColorStop(1,'#ffb07a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#3a3e48';ctx.fillRect(-200,860,W+400,50);for(let i=0;i<7;i++)ctx.fillRect(60+i*160,910,24,400);ctx.fillStyle='rgba(200,235,255,0.6)';ctx.fillRect(-200,850,W+400,14);ctx.fillStyle='#0f3050';ctx.fillRect(-200,1250,W+400,H);capShade();meter('FREEZES FIRST','BRIDGES',t,CY)},
  ask:(lt,p,t,d,seg)=>{road(t,0.3);carTop(800,800,0.8,0,t);toon(420,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],wet:[1.0,1.05],swing:[1.0,1.06],mistake:[1.0,1.06],locked:[1.0,1.05],gas:[1.0,1.05],look:[1.0,1.05],steer:[1.0,1.05],heart:[1.0,1.06],grip:[1.0,1.05],bridge:[1.0,1.05],ask:[1.05,1.0]};
