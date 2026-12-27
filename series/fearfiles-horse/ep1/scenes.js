const ME={top:'#4a5a6a',topD:'#3a4a5a',pants:'#2a2a34'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 116px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function bedroom(t){ctx.fillStyle='#090a10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#141624';ctx.fillRect(-100,-100,W+200,1120);ctx.fillStyle='#1d1814';ctx.fillRect(-100,1020,W+200,H);ctx.fillStyle='#1a1e2c';rr(640,420,240,600,6);ctx.fill();ell(840,720,10,10,'#5a5a6a');lightCone(760,400,0.2,700,300,'120,140,220',0.05)}
function bedS(x,y){ctx.fillStyle='#2a2e44';rr(x-300,y-110,600,170,24);ctx.fill();ctx.fillStyle='#d8dce8';rr(x-270,y-160,200,70,26);ctx.fill();ell(x-170,y-150,46,40,'#e8c8a8');ctx.fillStyle='#4a5a6a';rr(x-120,y-150,380,70,30);ctx.fill()}
// FearFiles: The Old Well — my horse refuses to pass the old well; tonight the rope was wet and the bucket was coming up by itself.
function sky(t){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#1a1430');g.addColorStop(0.6,'#4a2a3a');g.addColorStop(1,'#8a4a3a');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);ell(820,300,60,60,'#f0e0c0');glow(820,300,200,'rgba(255,230,190,A)',0.25)}
function field(t,o={}){sky(t);ctx.fillStyle='#1c1a22';for(let i=0;i<7;i++){const x=i*180-40;ctx.beginPath();ctx.moveTo(x,1000);ctx.lineTo(x+90,800-(i%3)*60);ctx.lineTo(x+180,1000);ctx.fill()}ctx.fillStyle='#2a2a24';ctx.fillRect(-100,1000,W+200,H);
  ctx.strokeStyle='#4a3a2a';ctx.lineWidth=8;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*160,1040);ctx.lineTo(i*160,960);ctx.stroke()}ctx.beginPath();ctx.moveTo(-50,980);ctx.lineTo(W+50,980);ctx.stroke();
  for(let i=0;i<30;i++){const x=(i*97)%W,y=1060+(i*53)%600;ctx.strokeStyle='rgba(90,110,70,0.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(t*2+i)*8,y-30);ctx.stroke()}fog(t,900,1500)}
function well(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#5a5a5e';rr(-150,-140,300,150,20);ctx.fill();ctx.fillStyle='#4a4a4e';for(let i=0;i<5;i++)rr(-150+i*60,-140,56,30,6),ctx.fill();ell(0,-140,150,30,'#0a0a0e');
  ctx.strokeStyle='#4a3020';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-130,-140);ctx.lineTo(-130,-380);ctx.moveTo(130,-140);ctx.lineTo(130,-380);ctx.stroke();ctx.fillStyle='#5a3a24';ctx.beginPath();ctx.moveTo(-180,-370);ctx.lineTo(0,-470);ctx.lineTo(180,-370);ctx.fill();
  ctx.fillStyle='#3a2a1a';rr(-130,-330,260,24,10);ctx.fill();const r=o.rope||0;ctx.strokeStyle=o.wet?'#3a4a5a':'#a08a60';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-310);ctx.lineTo(0,-170+r*-90);ctx.stroke();
  if(o.bucket){ctx.fillStyle='#6a5030';rr(-34,-170-r*90,68,60,8);ctx.fill();if(o.wet)for(let i=0;i<3;i++){const f=(t*2+i/3)%1;ell(-10+i*10,-110-r*90+f*80,4,6,'rgba(150,190,230,0.8)')}}ctx.restore()}
function horse(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.dir||1),s);const rear=o.rear||0,bob=Math.sin(t*(o.walk?6:2))*(o.walk?6:2);ctx.rotate(-rear*0.35);ctx.translate(0,bob);
  ctx.fillStyle='#6a4228';const lg=o.walk?Math.sin(t*6)*0.3:0;[[-90,lg],[-50,-lg],[70,-lg],[110,lg]].forEach(([lx,a])=>{ctx.save();ctx.translate(lx,-120);ctx.rotate(a);rr(-12,0,24,130,8);ctx.fill();ctx.fillStyle='#2a1a10';rr(-14,120,28,18,4);ctx.fill();ctx.fillStyle='#6a4228';ctx.restore()});
  ell(0,-170,150,70,'#7a4e30');const hb=(o.toss?Math.sin(t*8)*0.12:0)+(o.ears?-0.1:0);ctx.save();ctx.translate(110,-200);ctx.rotate(hb);
  ctx.fillStyle='#7a4e30';ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(40,20);ctx.lineTo(95,-120);ctx.lineTo(50,-150);ctx.closePath();ctx.fill();
  ctx.save();ctx.translate(95,-140);ctx.rotate(0.65);ell(40,0,72,30,'#7a4e30');ell(100,4,14,12,'#5a3420');ell(8,-12,9,9,o.white?'#f4f0e8':'#111');if(o.white)ell(10,-12,4,4,'#111');ctx.restore();
  ctx.fillStyle='#4a2a18';ctx.beginPath();ctx.moveTo(60,-165);ctx.lineTo(o.ears?40:70,-215);ctx.lineTo(80,-162);ctx.fill();
  for(let i=0;i<7;i++)ell(48-i*13,-150+i*24,12,18,'#2a1a10');ctx.restore();
  ctx.fillStyle='#2a1a10';ctx.save();ctx.translate(-150,-190);ctx.rotate(0.6+Math.sin(t*3)*0.15);rr(-10,0,20,110,10);ctx.fill();ctx.restore();
  if(o.saddle){ctx.fillStyle='#3a2014';rr(-60,-250,110,50,14);ctx.fill();if(o.hand){ctx.fillStyle='rgba(170,200,230,0.85)';ell(-30,-232,16,12,'rgba(170,200,230,0.85)');for(let i=0;i<4;i++)ell(-44+i*9,-250,4,10,'rgba(170,200,230,0.85)')}}ctx.restore()}
function rider(t,x,y,s){walker(x,y,s,t,{...ME,speed:0,look:1})}
const SCN={
  hook:(lt,p,t)=>{field(t);well(760,1180,1.5,t);horse(440,1420,1.4,t,{rear:0.5+0.2*Math.sin(t*3),white:1,ears:1,saddle:1});heartbeat(t,0.2)},
  every:(lt,p,t)=>{field(t);well(840,1150,1.0,t);const k=ease(clamp(lt/3,0,1));horse(lerp(-100,420,k),1400,1.2,t,{walk:k<1,saddle:1})},
  stop:(lt,p,t)=>{field(t);well(800,1150,1.2,t);horse(380,1400,1.3,t,{ears:1,toss:1,saddle:1})},
  old:(lt,p,t)=>{field(t);well(540,1300,2.2,t);lightCone(540,0,0.4,1300,600,'200,210,255',0.08)},
  dry:(lt,p,t)=>{field(t);well(540,1300,2.2,t);ctx.fillStyle='#d8c8a0';ctx.font='900 46px Inter';ctx.textAlign='center';ctx.fillText('DRY SINCE 1931',540,700)},
  tonight:(lt,p,t)=>{field(t);well(780,1150,1.2,t,{bucket:1,wet:1,rope:clamp(lt/4,0,1)*0.3});horse(330,1400,1.3,t,{ears:1,white:1,saddle:1});clock('8:12',880,330,52,'#ff3a3a',t,'PM')},
  rope:(lt,p,t)=>{field(t);well(540,1450,2.6,t,{bucket:1,wet:1,rope:jerky(t,5)*0.15+clamp(lt/3,0,1)*0.6});heartbeat(t,0.5)},
  pull:(lt,p,t)=>{field(t);well(540,1450,2.6,t,{bucket:1,wet:1,rope:0.6+clamp(lt/2.5,0,1)*0.6});heartbeat(t,0.6)},
  ran:(lt,p,t)=>{field(t);well(900,1150,0.9,t);const k=ease(clamp(lt/2,0,1));horse(lerp(500,1300,k),1400,1.3,t,{walk:1,dir:1,saddle:1})},
  barn:(lt,p,t)=>{ctx.fillStyle='#120e0c';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#2a1e16';for(let i=0;i<9;i++)ctx.fillRect(i*130,0,110,H);lightCone(540,0,0.5,1500,700,'255,210,150',0.14);horse(540,1450,1.4,t,{saddle:1,hand:lt>1})},
  print:(lt,p,t)=>{ctx.fillStyle='#120e0c';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,1100);ctx.scale(3,3);ctx.fillStyle='#3a2014';rr(-80,-40,160,80,20);ctx.fill();ctx.fillStyle='rgba(170,200,230,0.9)';ell(-20,0,22,16,'rgba(170,200,230,0.9)');for(let i=0;i<4;i++)ell(-40+i*13,-24,6,14,'rgba(170,200,230,0.9)');ctx.restore();heartbeat(t,0.5)},
  behind:(lt,p,t,d,seg)=>{field(t);well(900,1150,0.9,t);horse(420,1400,1.3,t,{saddle:1,ears:1});endCard(seg,t)}
};
const CAM={hook:[1.12,1.0],every:[1.0,1.04],stop:[1.0,1.06],old:[1.0,1.06],dry:[1.0,1.05],tonight:[1.0,1.05],rope:[1.0,1.1],pull:[1.05,1.12],ran:[1.0,1.04],barn:[1.0,1.05],print:[1.0,1.1],behind:[1.0,1.06]};
