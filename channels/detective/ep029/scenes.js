// IT'S HAPPENING TO YOU #26 — a break-in at 2 AM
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

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
function nightRoom(t,dim=0.5){layer(3,()=>{room3(t,{wall:'#141c2a',floor:'#1e1812',ceil:'#080a10',back:[200,420,880,1040]});ctx.fillStyle='#0a1220';ctx.fillRect(620,520,200,240);ctx.fillStyle='rgba(140,170,220,0.22)';ctx.fillRect(630,530,180,220);stars(t,0.2)},1.5);ctx.fillStyle=`rgba(0,0,0,${0.35*dim})`;ctx.fillRect(-200,-200,W+400,H+400)}
function stairs(t,o={}){ctx.fillStyle='#06080c';ctx.fillRect(-200,-200,W+400,H+400);layer(2,()=>{for(let i=0;i<9;i++){const y=520+i*90,w=300+i*70;box3(540-w/2,y,w,40,30,'#2a2018',{dx:0,dy:-0.4})}
  ctx.fillStyle='#3a2a1e';ctx.fillRect(150,400,24,900);ctx.fillRect(906,400,24,900)},1.4);
  // light from below + moving shadow
  const g=ctx.createRadialGradient(540,1450,40,540,1450,700);g.addColorStop(0,`rgba(255,200,120,${0.35*(o.light||1)})`);g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect(-200,700,W+400,1300);
  if(o.shadow){const x=540+Math.sin(t*0.9)*220;ctx.save();ctx.globalAlpha=0.75;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x,1380,70,26,0,0,7);ctx.fill();ctx.translate(x,1380);ctx.scale(1,-1.6);ctx.beginPath();ctx.ellipse(0,140,46,140,0,0,7);ctx.fill();ell(0,300,40,40,'#000');ctx.restore()}}
function doorFront(x,y,t,open=0){ctx.fillStyle='#2a1e16';ctx.fillRect(x-150,y-560,300,560);ctx.fillStyle='#3e2c1e';ctx.fillRect(x-130,y-540,260,540);ell(x+95,y-270,12,12,'#d8b860');if(open<0.05){ctx.fillStyle='#d8b860';rr(x+80,y-310,30,16,6);ctx.fill()}}
function dresser(x,y){box3(x-140,y-260,280,260,60,'#5a3e28',{dx:-0.3,dy:-0.4});ctx.fillStyle='#3a2818';for(let i=0;i<3;i++){ctx.fillRect(x-120,y-235+i*80,240,6)}ell(x-40,y-200,7,7,'#c8a860');ell(x+40,y-200,7,7,'#c8a860')}
function eyeClose(t){labBg(t);ctx.save();ctx.translate(540,800);ell(0,0,300,150,'#eef2f6');const pr=lerp(40,95,0.5+0.5*Math.sin(t*1.2));ell(0,0,130,130,'#3a6a9a');ell(0,0,pr,pr,'#050505');ell(-40,-40,18,18,'#fff');ctx.strokeStyle='#ff5fa8';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,pr+8,0,7);ctx.stroke();ctx.restore();
  // ear waves
  ctx.strokeStyle='rgba(95,212,255,0.8)';ctx.lineWidth=6;for(let i=0;i<3;i++){const r=60+((t*90+i*60)%180);ctx.globalAlpha=1-r/240;ctx.beginPath();ctx.arc(540,1180,r,Math.PI*1.15,Math.PI*1.85);ctx.stroke()}ctx.globalAlpha=1}
function police(t,a){const b=Math.floor(t*4)%2;ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=b?`rgba(255,40,40,${0.28*a})`:`rgba(40,90,255,${0.28*a})`;ctx.fillRect(-200,-200,W+400,H+400);ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{nightRoom(t,0.6);bed(540,1090,t,{benny:true,eyes:'open'});if(lt<0.5)glow(540,1500,500,'rgba(255,220,180,A)',0.3*(1-lt/0.5));timerBox('2:13 AM');meter('DOWNSTAIRS','GLASS',t,'#ff5a5a');capShade()},
  steps:(lt,p,t)=>{stairs(t,{shadow:true});meter('SOUND','FOOTSTEPS',t,'#ff5a5a');capShade()},
  body:(lt,p,t)=>{eyeClose(t);meter('PUPILS','WIDE',t,Y);capShade()},
  check:(lt,p,t)=>{stairs(t,{light:0.6});const k=ease(clamp(lt/1.8,0,1));toon(540,lerp(760,900,k),lerp(0.6,0.75,k),t,{...BENNY,walk:1,look:0,brow:'worried',dir:1});meter('INSTINCT','GO CHECK',t,Y);capShade()},
  mistake:(lt,p,t)=>{stairs(t,{shadow:true,light:0.7});toon(540,900,0.75,t,{...BENNY,look:0,brow:'worried',eyes:'wide'});bigX(540,1250,0.9,t);meter('NEVER','GO TOWARD IT',t,'#ff5a5a');capShade()},
  stuff:(lt,p,t)=>{labBg(t);ctx.save();const k=ease(clamp(lt/1.2,0,1));ctx.globalAlpha=0.9;['TV','LAPTOP','WALLET'].forEach((s,i)=>{ctx.fillStyle='rgba(95,212,255,0.18)';rr(160,640+i*150,330,110,20);ctx.fill();ctx.fillStyle='#bfe';ctx.font='800 40px Inter';ctx.textAlign='center';ctx.fillText(s,325,710+i*150)});ctx.restore();
    toon(780,1180,0.85,t,{...BENNY,look:-0.4});glow(780,900,260,'rgba(95,212,106,A)',0.25*k);meter('PRIORITY','YOU',t,'#5fd46a');capShade()},
  lock:(lt,p,t)=>{nightRoom(t,0.5);const k=ease(clamp(lt/1.6,0,1));doorFront(780,1180,t);toon(lerp(300,600,k),1180,0.85,t,{...BENNY,walk:k<1?1.2:0,look:0.6,brow:'worried'});meter('THE MOVE','LOCKED ROOM',t,'#5fd46a');capShade()},
  push:(lt,p,t)=>{nightRoom(t,0.5);doorFront(780,1180,t);const k=ease(clamp(lt/1.8,0,1));dresser(lerp(380,700,k),1200);toon(lerp(200,520,k),1180,0.85,t,{...BENNY,look:0.8,brow:'angry',armR:-1.4,armL:-1.4});meter('DOOR','BLOCKED',t,'#5fd46a');capShade()},
  call:(lt,p,t)=>{nightRoom(t,0.7);toon(380,1180,0.9,t,{...BENNY,look:0.6,talk:talkNow(TL.segs[8],t),brow:'worried'});phone911(740,860,t,'911');meter('WHISPER','ADDRESS',t,'#ff5a5a');capShade()},
  line:(lt,p,t)=>{nightRoom(t,0.7);toon(380,1180,0.9,t,{...BENNY,look:0.6,brow:'worried'});phone911(740,860,t,'00:'+String(12+Math.floor(lt)).padStart(2,'0'));meter('LINE','OPEN',t,'#5fd46a');capShade()},
  quiet:(lt,p,t)=>{nightRoom(t,0.95);ctx.save();ctx.translate(540,1180);const k=ease(clamp(lt/1.2,0,1));ctx.translate(0,40*k);toon(0,0,0.85-0.1*k,t,{...BENNY,look:-0.3,brow:'worried'});ctx.restore();ctx.fillStyle='#fff';ctx.font='900 44px Inter';ctx.textAlign='center';ctx.font='900 40px "JetBrains Mono"';ctx.fillStyle=CY;ctx.fillText('RINGER OFF',280,760);meter('YOU','SILENT',t,CY);capShade()},
  window:(lt,p,t)=>{nightRoom(t,0.4);godRays(720,630,2.2,700,180,'170,200,255',0.18);const k=ease(clamp(lt/1.8,0,1));toon(lerp(380,700,k),1180,0.85,t,{...BENNY,walk:k<1?1:0,look:0.8});meter('EXIT','IF SAFE',t,'#5fd46a');capShade()},
  sirens:(lt,p,t)=>{nightRoom(t,0.6);police(t,Math.min(1,lt/1.2));toon(540,1180,0.9,t,{...BENNY,look:0.7,brow:'raised'});meter('POLICE','ARRIVING',t,CY);capShade()},
  safe:(lt,p,t)=>{nightRoom(t,0.2);police(t,0.4);godRays(780,560,2.4,900,260);toon(540,1180,0.9,t,{...BENNY,look:0,talk:0});meter('YOU','SAFE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{stairs(t,{light:0.5});endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],steps:[1.0,1.08],body:[1.0,1.05],check:[1.0,1.06],mistake:[1.0,1.05],stuff:[1.0,1.04],lock:[1.0,1.05],push:[1.0,1.05],call:[1.0,1.05],line:[1.0,1.04],quiet:[1.0,1.06],window:[1.0,1.05],sirens:[1.0,1.05],safe:[1.0,1.06],ask:[1.0,1.04]};
