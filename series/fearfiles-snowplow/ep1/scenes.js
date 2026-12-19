// FearFiles: The Plow — blizzard 2 AM, empty snowplow idling in my driveway, a man in an orange vest knocks; radio says all plows pulled at midnight; snow doesn't melt on him; his plowed path comes from the woods.
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
const ME={top:'#5a3a6a',topD:'#44284e',pants:'#22262e'};
function beacon(t){return 0.5+0.5*Math.sin(t*7)}
function snowfall(t,k=1,wind=60){const r=rnd(11);for(let i=0;i<160*k;i++){const x=((r()*W*1.4+t*wind*(0.5+r()))%(W+200))-100,y=((r()*H+t*(120+r()*160))%(H+100))-50,s=2+r()*5;ell(x,y,s,s,`rgba(235,240,250,${0.35+r()*0.5})`)}}
function vestMan(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const b=Math.sin(t*1.3)*3;glow(0,-200,260,'rgba(255,140,40,A)',0.10*(o.glow||1));
  ctx.fillStyle='#07080b';ctx.beginPath();ctx.moveTo(-70,0);ctx.lineTo(-80,-250+b);ctx.quadraticCurveTo(0,-300+b,80,-250+b);ctx.lineTo(70,0);ctx.fill();
  ctx.fillStyle='#e8661e';ctx.beginPath();ctx.moveTo(-74,-60);ctx.lineTo(-78,-245+b);ctx.lineTo(-20,-262+b);ctx.lineTo(-12,-60);ctx.fill();ctx.beginPath();ctx.moveTo(74,-60);ctx.lineTo(78,-245+b);ctx.lineTo(20,-262+b);ctx.lineTo(12,-60);ctx.fill();
  const sh=0.7+0.3*(o.flash||0);ctx.fillStyle=`rgba(235,240,220,${sh})`;ctx.fillRect(-76,-150,62,12);ctx.fillRect(14,-150,62,12);ctx.fillRect(-76,-110,62,12);ctx.fillRect(14,-110,62,12);
  ctx.fillStyle='#07080b';ctx.fillRect(-100,-240+b,22,170);ctx.fillRect(78,-240+b,22,170);ell(0,-330+b,46,56,'#050608');ctx.fillStyle='#1a1c22';ctx.beginPath();ctx.ellipse(0,-366+b,58,24,0,Math.PI,0);ctx.fill();ctx.fillRect(-58,-370+b,116,10);
  if(o.eyes){ell(-15,-328+b,5,3,`rgba(255,220,180,${o.eyes})`);ell(15,-328+b,5,3,`rgba(255,220,180,${o.eyes})`)}
  if(o.snow){const k=o.snow;ctx.fillStyle='#f2f5fa';rr(-96,-268+b-18*k,60,8+18*k,8);ctx.fill();rr(36,-268+b-18*k,60,8+18*k,8);ctx.fill();ctx.beginPath();ctx.ellipse(0,-378+b,60,8+16*k,0,Math.PI,0);ctx.fill()}
  ctx.restore()}
function plow(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const f=beacon(t);glow(-40,-330,320,'rgba(255,150,30,A)',0.35*f);
  ctx.fillStyle='#2a2e38';rr(-330,-200,520,140,16);ctx.fill();ctx.fillStyle='#c8a020';rr(-120,-330,250,150,18);ctx.fill();ctx.fillStyle='#0a0c10';rr(-95,-310,140,90,8);ctx.fill();
  if(o.cab){ctx.fillStyle='rgba(255,200,120,0.18)';rr(-95,-310,140,90,8);ctx.fill()}
  ctx.fillStyle=`rgba(255,${150+60*f},40,1)`;rr(-40,-352,60,22,8);ctx.fill();ctx.fillStyle='#d8b020';ctx.beginPath();ctx.moveTo(130,-230);ctx.lineTo(330,-250);ctx.lineTo(360,-40);ctx.lineTo(130,-60);ctx.fill();ctx.strokeStyle='#7a6010';ctx.lineWidth=8;ctx.stroke();
  for(const wx of[-240,-40,100])ell(wx,-50,60,60,'#0b0c10'),ell(wx,-50,24,24,'#3a3e48');ell(-270,-150,18,12,`rgba(255,240,200,${0.8})`);glow(360,-120,200,'rgba(255,240,200,A)',0.25);
  const ex=(t*60)%80;for(let i=0;i<3;i++)ell(-330-ex-i*30,-140-ex*0.6-i*20,18+i*8,14+i*6,`rgba(200,205,215,${0.25-i*0.07})`);ctx.restore()}
function nightYard(t,o={}){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#04060b');g.addColorStop(1,'#1c2434');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle='#0a0e16';for(let i=0;i<14;i++){const x=-60+i*90,h=260+((i*37)%5)*40;ctx.beginPath();ctx.moveTo(x-50,1000);ctx.lineTo(x,1000-h);ctx.lineTo(x+50,1000);ctx.fill()}
  {const g2=ctx.createLinearGradient(0,1000,0,1900);g2.addColorStop(0,'#8a96aa');g2.addColorStop(1,'#2a3240');ctx.fillStyle=g2;ctx.fillRect(-100,1000,W+200,H)}if(o.house){ctx.fillStyle='#1e2330';ctx.fillRect(o.hx||640,560,560,500);ctx.beginPath();ctx.moveTo((o.hx||640)-40,580);ctx.lineTo((o.hx||640)+280,380);ctx.lineTo((o.hx||640)+600,580);ctx.fill();ctx.fillStyle=`rgba(255,210,140,${o.win||0.6})`;ctx.fillRect((o.hx||640)+70,680,120,120);ctx.fillStyle='#120e0a';ctx.fillRect((o.hx||640)+300,820,130,240)}
  fog(t,900,1300,'220,230,245',0.05)}
function inside(t){ctx.fillStyle='#0b0c12';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#141722';ctx.fillRect(-100,1250,W+200,800);ctx.strokeStyle='#1c2030';ctx.lineWidth=6;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-100,1250+i*70);ctx.lineTo(1180,1250+i*70);ctx.stroke()}}
function peephole(t,o={}){ctx.fillStyle='#000';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.beginPath();ctx.arc(540,860,520,0,7);ctx.clip();const f=beacon(t);const g=ctx.createRadialGradient(540,860,40,540,860,540);g.addColorStop(0,`rgb(${60+70*f},${40+30*f},${30})`);g.addColorStop(1,'#08060a');ctx.fillStyle=g;ctx.fillRect(0,300,W,1200);
  ctx.fillStyle='rgba(230,235,245,0.8)';ctx.fillRect(0,1180,W,300);snowfall(t,0.5,40);vestMan(540,1300+(o.close?120:0),(o.close?2.3:1.6),t,{flash:f,eyes:o.eyes||0,snow:o.snow||0});
  ctx.restore();const v=ctx.createRadialGradient(540,860,300,540,860,540);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.9)');ctx.fillStyle=v;ctx.fillRect(0,300,W,1200)}
const SCN={
  hook:(lt,p,t)=>{peephole(t,{eyes:0});heartbeat(t,0.15)},
  storm:(lt,p,t)=>{nightYard(t,{house:1,hx:200,win:0.5*life.flicker(t*2)});snowfall(t,1.6,140);ctx.fillStyle='rgba(255,255,255,0.85)';ctx.font='900 50px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('ROADS CLOSED',540,330)},
  lights:(lt,p,t)=>{inside(t);ctx.fillStyle='#1a1e2c';ctx.fillRect(560,420,360,460);ctx.fillStyle='#0e1220';ctx.fillRect(580,440,320,420);const f=beacon(t);const sx=((t*0.9)%1);glow(lerp(-200,1200,sx),700,420,'rgba(255,140,30,A)',0.5*f);ctx.fillStyle='#2a2238';rr(80,1080,520,170,20);ctx.fill();ctx.fillStyle='#3a3050';rr(80,1040,200,80,20);ctx.fill();walker(420,1260,1.05,t,Object.assign({speed:0,look:1,scared:clamp(lt/2,0,1)},ME))},
  plow:(lt,p,t)=>{nightYard(t,{house:0});snowfall(t,1.1,90);plow(560,1200,1.25,t,{cab:0});ctx.fillStyle=C.red;ctx.font='900 46px Inter';ctx.textAlign='center';if(lt>1.6)ctx.fillText('EMPTY CAB',470,720)},
  knock:(lt,p,t)=>{inside(t);const sh=shakeAt(t,['knock'])*14;door(540+sh,860,0);ctx.fillStyle=`rgba(255,140,30,${0.15*beacon(t)})`;ctx.fillRect(330+sh,1270,420,20);walker(moveAlong(clamp(lt/2.4,0,1),1000,820),1420,1.1,t,Object.assign({speed:lt<2.4?1:0,dir:-1,look:-1,scared:0.6},ME))},
  peep:(lt,p,t)=>{peephole(t,{eyes:0})},
  voice:(lt,p,t)=>{peephole(t,{close:clamp(lt/2,0,1)>0.5?1:0,eyes:0});heartbeat(t,0.3)},
  radio:(lt,p,t)=>{inside(t);ctx.fillStyle='#2a2420';ctx.fillRect(-100,1050,W+200,40);ctx.save();ctx.translate(380,960);ctx.fillStyle='#3a3530';rr(-160,-110,320,200,20);ctx.fill();ell(-70,-10,60,60,'#1a1816');ctx.fillStyle='#d8c080';rr(20,-70,110,40,6);ctx.fill();ctx.strokeStyle='#888';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(120,-110);ctx.lineTo(180,-260);ctx.stroke();for(let i=1;i<4;i++){ctx.strokeStyle=`rgba(255,220,140,${0.5-((t*2+i*0.3)%1)*0.5})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(-70,-10,60+((t*2*60+i*30)%90),-0.8,0.8);ctx.stroke()}ctx.restore();
    ctx.fillStyle='#fff';ctx.font='800 40px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('ALL PLOWS OFF ROAD',540,500);ctx.fillStyle=C.red;ctx.fillText('SINCE 12:00 AM',540,560);walker(800,1300,1.05,t,Object.assign({speed:0,look:-1,scared:1},ME))},
  snow:(lt,p,t)=>{peephole(t,{close:1,snow:clamp(lt/3,0,1),eyes:0});ctx.strokeStyle=C.red;ctx.lineWidth=6;ctx.beginPath();ctx.arc(540,850,190,0,7);ctx.globalAlpha=lt>1.5?0.8:0;ctx.stroke();ctx.globalAlpha=1},
  path:(lt,p,t)=>{nightYard(t,{house:1,hx:560,win:0.6});const k=ease(clamp(lt/2.6,0,1));const N=40;ctx.lineCap='round';
    const pt=u=>[lerp(-40,925,u)+Math.sin(u*3)*-120,1030+Math.sin(u*Math.PI)*170-u*20];
    ctx.strokeStyle='#c8d2e2';ctx.lineWidth=120;ctx.beginPath();for(let i=0;i<=N*k;i++){const q=pt(i/N);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}ctx.stroke();
    ctx.strokeStyle='#3a4050';ctx.lineWidth=80;ctx.stroke();ctx.strokeStyle='rgba(255,60,60,0.9)';ctx.lineWidth=7;ctx.setLineDash([18,14]);ctx.stroke();ctx.setLineDash([]);ctx.lineCap='butt';
    ctx.fillStyle=C.red;ctx.font='900 54px Inter';ctx.textAlign='left';if(k>0.5)ctx.fillText('FROM THE WOODS',60,880);ctx.fillStyle='#fff';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='right';ctx.fillText('ROAD →',1040,1560);ctx.fillStyle='#ffffff55';ctx.fillRect(560,1590,480,10)},
  wait:(lt,p,t)=>{peephole(t,{close:1,eyes:clamp((lt-0.6)/0.8,0,1)*0.9,snow:1});heartbeat(t,0.45)},
  loop:(lt,p,t,d,seg)=>{nightYard(t,{house:1,hx:620,win:0.15});snowfall(t,1,80);plow(300,1180,0.75,t);vestMan(910,1060,0.62,t,{flash:beacon(t),snow:1});endCard(seg,t)},
};
const CAM={hook:[1.12,1.0],storm:[1.0,1.06],lights:[1.0,1.06],plow:[1.0,1.08],knock:[1.0,1.05],peep:[1.0,1.08],voice:[1.0,1.12],radio:[1.0,1.06],snow:[1.0,1.1],path:[1.0,1.05],wait:[1.0,1.15],loop:[1.0,1.08]};
