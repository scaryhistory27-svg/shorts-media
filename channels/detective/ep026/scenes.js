// IT'S HAPPENING TO YOU #23 — an earthquake hits while you're in bed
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function bedroom(t,dim=1){layer(3,()=>{room3(t,{wall:'#1e2a3a',floor:'#2a2018',ceil:'#0c1018',back:[200,420,880,1040]});ctx.fillStyle='#0a1422';ctx.fillRect(620,520,200,240);ctx.fillStyle='rgba(140,170,220,0.25)';ctx.fillRect(630,530,180,220);stars(t,0.2)},1.5);ctx.fillStyle=`rgba(0,0,0,${0.35*dim})`;ctx.fillRect(-200,-200,W+400,H+400)}
function gas(t,a=0.5,y0=700){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<9;i++){const x=((i*170+t*40*(1+i%3))%1500)-200,y=y0+Math.sin(t*0.7+i)*120+i*50;const g=ctx.createRadialGradient(x,y,10,x,y,260);g.addColorStop(0,`rgba(${GAS},${a*0.35})`);g.addColorStop(1,`rgba(${GAS},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,260,0,7);ctx.fill()}ctx.restore()}
function bed(x,y,t,o={}){box3(x-260,y-60,520,120,60,'#3a4a6a',{dx:-0.3,dy:-0.4});box3(x-280,y-170,40,230,30,'#5a3a2a',{dx:-0.3,dy:-0.4});ctx.fillStyle='#d8dce8';rr(x-230,y-110,120,60,24);ctx.fill();
  if(o.benny){ctx.save();ctx.translate(x-150,y-80);ctx.rotate(-1.45);toon(0,0,0.6,t,{...BENNY,look:0,brow:'sad',eyes:o.eyes||'closed'});ctx.restore();ctx.fillStyle='#4a6a9a';rr(x-120,y-120,380,90,30);ctx.fill()}}

const QK=(t,a=1)=>{const k=a*(0.6+0.4*Math.sin(t*3.1));return [Math.sin(t*37)*14*k,Math.cos(t*29)*9*k]};
function shake(t,a,fn){const [dx,dy]=QK(t,a);ctx.save();ctx.translate(dx,dy);fn();ctx.restore()}
function shelf(x,y,t,a,fall=0){box3(x-120,y,240,24,30,'#6a4a32',{dx:-0.3,dy:-0.4});const sw=Math.sin(t*20)*6*a;['#8ad','#d86','#9c7'].forEach((c,i)=>{const fy=fall?Math.min(400,fall*(fall)*600*(1+i*0.3)):0;ctx.save();ctx.translate(x-80+i*80+sw,y-40+fy);ctx.rotate(fall?fall*3*(i-1):Math.sin(t*18+i)*0.08*a);ctx.fillStyle=c;rr(-20,-30,40,70,8);ctx.fill();ctx.restore()})}
function lampSwing(x,y,t,a){const an=Math.sin(t*4)*0.5*a;ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.strokeStyle='#222';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,160);ctx.stroke();ctx.fillStyle='#e8c070';ctx.beginPath();ctx.moveTo(-50,200);ctx.lineTo(50,200);ctx.lineTo(25,160);ctx.lineTo(-25,160);ctx.fill();glow(0,220,140,'rgba(255,210,140,A)',0.25);ctx.restore()}
function glass(x,y,t){ctx.strokeStyle='rgba(200,230,255,0.8)';ctx.lineWidth=3;for(let i=0;i<22;i++){const a=i*2.3,r=40+(i*37)%220;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*0.3);ctx.lineTo(x+Math.cos(a)*r+14,y+Math.sin(a)*r*0.3-6);ctx.stroke()}}
function quakeBar(t,a){ctx.save();ctx.strokeStyle='#ff5a5a';ctx.lineWidth=5;ctx.beginPath();for(let x=80;x<=1000;x+=8){const y=1080+Math.sin(x*0.09+t*30)*a*60*Math.sin(x*0.01);x===80?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{shake(t,1,()=>{bedroom(t,0.4);lampSwing(400,330,t,1);shelf(780,760,t,1);bed(540,1090,t,{benny:true,eyes:'open'})});timerBox('4:31 AM');meter('SHAKING','STRONG',t,'#ff5a5a');capShade()},
  shatter:(lt,p,t)=>{shake(t,1,()=>{kitchen(t);const k=clamp(lt/1.5,0,1);shelf(540,620,t,1,k);if(lt>1)glass(540,1030,t)});meter('KITCHEN','GLASS',t,'#ff5a5a');capShade()},
  heart:(lt,p,t)=>{labBg(t);xray(540,950,1.0,t,{lungs:1,heart:1});meter('HEART','150 BPM',t,'#ff5a5a');capShade()},
  run:(lt,p,t)=>{shake(t,1,()=>{bedroom(t,0.4);const k=ease(clamp(lt/1.6,0,1));toon(lerp(420,760,k),1180,0.85,t,{...BENNY,walk:1,look:0.8,brow:'sad'});ctx.fillStyle='#0b0e14';ctx.fillRect(860,600,150,520)});meter('INSTINCT','RUN!',t,Y);capShade()},
  mistake:(lt,p,t)=>{shake(t,0.8,()=>{bedroom(t,0.5);toon(760,1180,0.85,t,{...BENNY,look:0.8,brow:'sad'});shelf(700,700,t,1,clamp(lt/1.4,0,1))});bigX(540,700,1,t);capShade()},
  injuries:(lt,p,t)=>{labBg(t);meter('INJURIES','MOVING',t,'#ff5a5a');ctx.fillStyle='rgba(255,90,90,0.85)';const k=ease(clamp(lt/1.5,0,1));rr(200,820,680*k,90,20);ctx.fill();ctx.font='800 40px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('FALLING OBJECTS',220,880);ctx.fillStyle='rgba(95,212,255,0.85)';rr(200,960,220*k,90,20);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('OTHER',220,1020);capShade()},
  door:(lt,p,t)=>{shake(t,0.8,()=>{bedroom(t,0.5);ctx.fillStyle='#3a2a1e';ctx.fillRect(420,560,240,560);ctx.fillStyle='#0b0e14';ctx.fillRect(445,585,190,535);toon(540,1180,0.8,t,{...BENNY,look:0,brow:'sad'})});bigX(540,700,1,t);meter('DOORWAY','MYTH',t,Y);capShade()},
  stay:(lt,p,t)=>{shake(t,0.9,()=>{bedroom(t,0.5);bed(540,1090,t,{benny:true,eyes:'open'})});meter('THE MOVE','STAY IN BED',t,'#5fd46a');capShade()},
  pillow:(lt,p,t)=>{shake(t,0.9,()=>{bedroom(t,0.5);bed(540,1090,t,{benny:true,eyes:'closed'});const k=ease(clamp(lt/1.2,0,1));ctx.fillStyle='#d8dce8';rr(lerp(310,380,k)-80,lerp(980,960,k)-40,180,90,30);ctx.fill()});meter('HEAD + NECK','COVERED',t,'#5fd46a');capShade()},
  hold:(lt,p,t)=>{const a=Math.max(0,1-lt/2.6);shake(t,a,()=>{bedroom(t,0.5);bed(540,1090,t,{benny:true});ctx.fillStyle='#d8dce8';rr(300,920,180,90,30);ctx.fill();lampSwing(400,330,t,a)});quakeBar(t,a);capShade()},
  shoes:(lt,p,t)=>{bedroom(t,0.3);glass(540,1150,t);const k=ease(clamp(lt/1.5,0,1));toon(lerp(380,540,k),1180,0.85,t,{...BENNY,walk:k<1?1:0,look:0.2});ctx.fillStyle='#2a2a30';rr(lerp(340,500,k),1170,70,26,10);ctx.fill();rr(lerp(420,580,k),1170,70,26,10);ctx.fill();meter('FLOOR','BROKEN GLASS',t,Y);capShade()},
  gas:(lt,p,t)=>{kitchen(t);for(let i=0;i<5;i++){const ph=(t*0.4+i/5)%1;glow(300+ph*400,900-i*30,60,'rgba(160,220,140,A)',0.2*(1-ph))}toon(760,1180,0.85,t,{...BENNY,look:-0.6,brow:'sad'});bigX(300,640,0.6,t);ctx.font='900 40px Inter';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('SWITCHES',300,560);meter('SMELL GAS?','GET OUT',t,'#ff5a5a');capShade()},
  after:(lt,p,t)=>{const a=0.5*(Math.sin(lt*2)>0?1:0.3);shake(t,a,()=>{bedroom(t,0.4);toon(540,1180,0.85,t,{...BENNY,look:0.3});lampSwing(400,330,t,a)});quakeBar(t,a);meter('AFTERSHOCK','EXPECT IT',t,Y);capShade()},
  safe:(lt,p,t)=>{bedroom(t,0.15);godRays(780,560,2.4,900,260);toon(540,1180,0.9,t,{...BENNY,look:0,talk:talkNow(TL.segs[TL.segs.length-2],t)});meter('YOU','SAFE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{bedroom(t,0.3);bed(540,1090,t,{benny:true,eyes:'open'});endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],shatter:[1.0,1.05],heart:[1.0,1.04],run:[1.0,1.06],mistake:[1.0,1.05],injuries:[1.0,1.04],door:[1.0,1.05],stay:[1.0,1.06],pillow:[1.0,1.08],hold:[1.0,1.04],shoes:[1.0,1.05],gas:[1.0,1.05],after:[1.0,1.05],safe:[1.0,1.06],ask:[1.0,1.04]};
