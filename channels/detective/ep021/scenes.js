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
function living(t,siren=0){layer(3,()=>{room3(t,{wall:'#2a3040',floor:'#3a2e28',ceil:'#14161c',back:[200,420,880,1040]});ctx.fillStyle='#0e1420';ctx.fillRect(620,500,220,260);ctx.fillStyle='rgba(120,150,200,0.2)';ctx.fillRect(630,510,200,240);if(siren){const r=Math.sin(t*8)>0;ctx.fillStyle=r?'rgba(255,60,60,0.55)':'rgba(60,120,255,0.55)';ctx.fillRect(630,510,200,240)}ctx.fillStyle='#d8b070';ctx.fillRect(250,560,26,200);ctx.beginPath();ctx.moveTo(210,560);ctx.lineTo(316,560);ctx.lineTo(290,500);ctx.lineTo(236,500);ctx.fill()},1.5);glow(260,560,240,'rgba(255,200,120,A)',0.25);if(siren){glow(730,620,300,Math.sin(t*8)>0?'rgba(255,60,60,A)':'rgba(60,120,255,A)',0.35)}}
function couch(x,y){box3(x-300,y-150,600,170,60,'#5a4a6a',{dx:0,dy:-0.4});box3(x-320,y-300,640,160,40,'#4a3a5a',{dx:0,dy:-0.4})}
function bodyHeart(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);glow(0,-200,520,'rgba(95,212,255,A)',0.14);ctx.fillStyle='rgba(95,212,255,0.10)';ctx.strokeStyle='rgba(150,230,255,0.75)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-600,105,0,7);ctx.fill();ctx.stroke();rr(-48,-505,96,70,20);ctx.fill();rr(-200,-445,400,600,120);ctx.fill();ctx.stroke();rr(-290,-430,80,460,40);ctx.fill();ctx.stroke();rr(210,-430,80,460,40);ctx.fill();ctx.stroke();
  const b=Math.abs(Math.sin(t*(o.bpm||6)));glow(40,-300,130,'rgba(255,80,80,A)',0.4+0.3*b);ctx.fillStyle=o.dim?'#7a3a4a':'#ff5a6a';ctx.beginPath();ctx.ellipse(40,-300,62+b*6,70+b*6,0.3,0,7);ctx.fill();
  if(o.spread){ctx.strokeStyle='rgba(255,90,90,0.85)';ctx.lineWidth=14;ctx.lineCap='round';const k=(t*1.2)%1;ctx.setLineDash([24,18]);ctx.lineDashOffset=-t*80;ctx.beginPath();ctx.moveTo(-10,-330);ctx.lineTo(-250,-300);ctx.lineTo(-250,0);ctx.stroke();ctx.beginPath();ctx.moveTo(20,-360);ctx.lineTo(0,-520);ctx.stroke();ctx.setLineDash([])}
  if(o.block){ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.arc(80,-350,14,0,7);ctx.fill()}ctx.restore()}
function pill(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,60,60,'#f4f4f0');ctx.strokeStyle='#c8c8c0';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-50,0);ctx.lineTo(50,0);ctx.stroke();ctx.restore()}
function ambulance(x,y,t){box3(x-200,y-160,400,160,40,'#f0f0f0',{dx:-0.3,dy:-0.4});ctx.fillStyle='#e03a3a';ctx.fillRect(x-200,y-100,400,24);ctx.fillRect(x-20,y-150,40,40);ell(x-120,y,36,36,'#1a1a1e');ell(x+120,y,36,36,'#1a1a1e');ell(x-60,y-176,22,14,Math.sin(t*10)>0?'#ff3a3a':'#3a6aff')}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);living(t);couch(540,1150);toon(760,1260,1.15,t,{...BENNY,look:-0.3,brow:'sad',armR:-2.4,armL:-2.2});meter('HEART','108 BPM ↑',t,'#ff5a5a');timerBox('9:04 PM');grade(0.06,0.3);capShade()},
  alone:(lt,p,t)=>{living(t);couch(540,1150);ctx.fillStyle='#1a1e28';ctx.fillRect(820,560,160,600);toon(540,1260,1.05,t,{...BENNY,look:-0.6,brow:'sad',armR:-2.3});meter('HOME','ALONE',t,Y);capShade()},
  pressure:(lt,p,t)=>{labBg(t);bodyHeart(540,1180,1.0,t,{spread:1,bpm:7});meter('PAIN','ARM + JAW',t,'#ff5a5a')},
  oxygen:(lt,p,t)=>{labBg(t);bodyHeart(540,1180,1.0,t,{block:1,dim:lt>1});meter('O₂ TO HEART',Math.max(40,Math.round(100-lt*14))+'%',t,'#ff5a5a');timerBox('EVERY MIN COUNTS')},
  wait:(lt,p,t)=>{living(t);couch(540,1150);toon(540,1260,1.05,t,{...BENNY,look:0.6,armR:-1.0,brow:'raised'});ctx.fillStyle='#fff';ctx.font='900 60px Inter';ctx.textAlign='center';ctx.fillText('"JUST HEARTBURN"',540,420);if(lt>1.2)bigX(540,400,1.0,t);capShade()},
  drive:(lt,p,t)=>{labBg(t);ctx.save();ctx.translate(540,740);ctx.rotate(Math.sin(t*3)*0.2);ell(0,-100,60,60,'#c8a040');ctx.fillStyle='#0a1222';ell(0,-100,26,26,'#0a1222');ctx.fillStyle='#b8bcc4';ctx.fillRect(-14,-50,28,190);ctx.fillRect(14,80,36,20);ctx.fillRect(14,120,26,18);ctx.restore();if(lt>0.6)bigX(540,740,1.4,t);meter('DRIVE?','NO ✗',t,'#ff5a5a')},
  call:(lt,p,t)=>{living(t);couch(540,1150);toon(400,1260,1.05,t,{...BENNY,look:0.6,armR:-2.0,talk:Math.floor(t*5)%2});phone(720,760,0.7,0.1,()=>{ctx.fillStyle='#0a1a10';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#7aff9a';ctx.font='900 110px Inter';ctx.textAlign='center';ctx.fillText('911',0,-40);ell(0,180,60,60,Math.floor(t*3)%2?'#2ad46a':'#1a8a4a')});meter('CALL','911 ✓',t,'#aaff78');capShade()},
  medics:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#0a0e1c');g.addColorStop(1,'#1a2232');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#24242a';ctx.fillRect(-200,1100,W+400,H);const k=clamp(lt/2.5,0,1);ambulance(lerp(-200,540,ease(k)),1100,t);glow(lerp(-260,480,ease(k)),924,200,Math.sin(t*10)>0?'rgba(255,60,60,A)':'rgba(60,120,255,A)',0.4);meter('TREATMENT','ON ARRIVAL',t,'#aaff78');capShade()},
  door:(lt,p,t)=>{ctx.fillStyle='#1a1e28';ctx.fillRect(-200,-200,W+400,H+400);const d=door(560,820,0);const k=ease(clamp(lt/1.2,0,1));ctx.save();ctx.translate(735,760);ctx.rotate(lerp(0,Math.PI/2,k));ctx.fillStyle='#d8b040';ctx.fillRect(-8,-30,16,60);ctx.restore();toon(240,1260,1.0,t,{...BENNY,look:1,armR:-1.6});meter('DOOR',k>0.95?'UNLOCKED ✓':'LOCKED',t,k>0.95?'#aaff78':Y);capShade()},
  sit:(lt,p,t)=>{living(t);couch(540,1150);toon(540,1260,1.1,t,{...BENNY,look:0,brow:'sad'});meter('MOVE','LESS ✓',t,'#aaff78');capShade()},
  aspirin:(lt,p,t)=>{labBg(t);pill(540,700,2.2);ctx.fillStyle=Y;ctx.font='900 44px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('ONLY IF DISPATCHER',540,1000);ctx.fillText('SAYS + NOT ALLERGIC',540,1060)},
  sirens:(lt,p,t)=>{living(t,1);couch(540,1150);toon(800,1260,1.1,t,{...BENNY,look:-0.6,brow:'raised'});meter('HELP','HERE ✓',t,'#aaff78');timerBox('9:16 PM');capShade()},
  ask:(lt,p,t,d,seg)=>{living(t,0);couch(540,1150);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.06,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],alone:[1.0,1.05],pressure:[1.0,1.05],oxygen:[1.0,1.05],wait:[1.0,1.05],drive:[1.0,1.05],call:[1.0,1.05],medics:[1.0,1.04],door:[1.0,1.05],sit:[1.0,1.04],aspirin:[1.0,1.05],sirens:[1.0,1.05],ask:[1.05,1.0]};
