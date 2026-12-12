const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The Cat in the Mirror — a cat stares at the bathroom mirror at 3:02; her reflection leaves; someone who looks like me steps in behind her.
const ME={top:'#4a5a7a',topD:'#36425a',pants:'#3a4660'};
const MX0=200,MX1=880,MY0=520,MY1=1010;
function catBack(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const br=Math.sin(t*2.2)*3;const c=o.col||'#2e2e38';
  glow(0,-110,170,'rgba(150,170,220,A)',0.10);
  ctx.save();ctx.rotate(0);ctx.strokeStyle=c;ctx.lineWidth=20;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(50,-10);ctx.quadraticCurveTo(120+Math.sin(t*1.6)*20,-20,100+Math.sin(t*1.6)*30,-90);ctx.stroke();ctx.restore();
  ell(0,-70+br*0.3,62,78+br,c);ell(0,-170,48,44,c);const ef=o.flat?1:0;
  for(const sd of[-1,1]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(sd*18,-200);ctx.lineTo(sd*(44+ef*24),-(245-ef*40));ctx.lineTo(sd*46,-180);ctx.fill()}
  ctx.strokeStyle='rgba(190,205,255,0.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-170,48,-2.6,-0.5);ctx.stroke();ctx.restore()}
function catFront(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const br=Math.sin(t*2.2)*3;const c=o.col||'#2a2a34';
  ell(0,-70+br*0.3,62,78+br,c);ell(-26,-6,20,12,'#24242c');ell(26,-6,20,12,'#24242c');ell(0,-170,50,46,c);
  for(const sd of[-1,1]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(sd*18,-202);ctx.lineTo(sd*44,-248);ctx.lineTo(sd*48,-182);ctx.fill();ctx.fillStyle='#5a3a44';ctx.beginPath();ctx.moveTo(sd*26,-200);ctx.lineTo(sd*40,-232);ctx.lineTo(sd*42,-192);ctx.fill()}
  const bl=o.blink||0;for(const sd of[-1,1]){ctx.save();ctx.translate(sd*20,-176);ctx.scale(1,Math.max(0.06,1-bl));glow(0,0,26,'rgba(200,255,120,A)',0.35);ell(0,0,13,10,'#c8f060');ell(0,0,3,9,'#0a0a0a');ctx.restore()}
  ctx.fillStyle='#c87a8a';ctx.beginPath();ctx.moveTo(-6,-158);ctx.lineTo(6,-158);ctx.lineTo(0,-150);ctx.fill();
  ctx.strokeStyle='rgba(220,220,230,0.4)';ctx.lineWidth=2;for(const sd of[-1,1])for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(sd*14,-152+i*6);ctx.lineTo(sd*60,-158+i*12);ctx.stroke()}
  ctx.restore()}
function catSide(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.dir||1),s);const c=o.col||'#2a2a34';const ph=t*(o.speed??6);
  for(const [lx,off] of [[-50,0],[50,Math.PI],[-36,Math.PI],[64,0]]){ctx.save();ctx.translate(lx,-40);ctx.rotate(Math.sin(ph+off)*0.45);ctx.fillStyle=c;rr(-8,0,16,44,8);ctx.fill();ctx.restore()}
  ell(0,-60,82,36,c);ctx.strokeStyle=c;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-76,-64);ctx.quadraticCurveTo(-130,-90,-120,-150+Math.sin(ph)*10);ctx.stroke();
  ell(84,-96,40,36,c);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(70,-124);ctx.lineTo(80,-162);ctx.lineTo(96,-128);ctx.fill();ctx.beginPath();ctx.moveTo(96,-126);ctx.lineTo(112,-158);ctx.lineTo(116,-118);ctx.fill();
  glow(106,-100,18,'rgba(200,255,120,A)',0.4);ell(106,-100,7,6,'#c8f060');ctx.restore()}
function face(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=ME.top;rr(-170,120,340,300,90);ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=6;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-150+i*90,140);ctx.lineTo(-170+i*90,400);ctx.stroke()}
  ell(0,0,120,150,'#c9a48a');ctx.fillStyle='#2a1c16';ctx.beginPath();ctx.ellipse(0,-90,128,80,0,Math.PI,0);ctx.fill();ctx.fillRect(-128,-92,30,90);ctx.fillRect(98,-92,30,90);
  for(const sd of[-1,1]){ell(sd*45,-10,22,14,'#f4f0e6');ell(sd*45+(o.look||0)*6,-10,9,9,'#151010');ctx.strokeStyle='#2a1c16';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(sd*22,-40);ctx.lineTo(sd*70,-44);ctx.stroke()}
  const sm=o.smile||0;ctx.strokeStyle='#5a2020';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-40-sm*30,70);ctx.quadraticCurveTo(0,70+sm*55,40+sm*30,70);ctx.stroke();if(sm>0.5){ctx.fillStyle='#efe8da';ctx.beginPath();ctx.moveTo(-50,76);ctx.quadraticCurveTo(0,76+sm*40,50,76);ctx.closePath();ctx.fill()}
  ctx.restore()}
// mirror: inside(t) draws the reflected room (already clipped)
function mirror(t,o={}){const L=o.dark?0.6:1;ctx.fillStyle='#1a1c22';rr(MX0-26,MY0-26,MX1-MX0+52,MY1-MY0+52,14);ctx.fill();ctx.save();rr(MX0,MY0,MX1-MX0,MY1-MY0,8);ctx.clip();
  const g=ctx.createLinearGradient(0,MY0,0,MY1);g.addColorStop(0,'#1c2530');g.addColorStop(1,'#131a22');ctx.fillStyle=g;ctx.fillRect(MX0,MY0,MX1-MX0,MY1-MY0);
  // reflected door (back of bathroom)
  const op=o.door||0;ctx.fillStyle='#050608';ctx.fillRect(250,600,200,420);ctx.save();ctx.translate(250,600);ctx.scale(1-0.75*op,1);ctx.fillStyle='#3a3230';ctx.fillRect(0,0,200,420);ell(176,220,9,9,'#b9a060');ctx.restore();
  if(op>0){glow(380,800,160,'rgba(120,140,180,A)',0.08*op)}
  ctx.fillStyle='#6a6a7a';ctx.fillRect(620,640,180,16);ctx.fillStyle='#7a5a6a';rr(640,656,60,120,10);ctx.fill();
  if(o.inside)o.inside(t);
  ctx.fillStyle=`rgba(10,14,20,${0.25*L})`;ctx.fillRect(MX0,MY0,MX1-MX0,MY1-MY0);
  ctx.fillStyle='rgba(255,255,255,0.05)';ctx.beginPath();ctx.moveTo(MX0+80,MY0);ctx.lineTo(MX0+200,MY0);ctx.lineTo(MX0+40,MY1);ctx.lineTo(MX0-80,MY1);ctx.fill();ctx.restore()}
function bath(t,o={}){ctx.fillStyle='#090b10';ctx.fillRect(-100,-100,W+200,H+200);
  const wg=ctx.createLinearGradient(0,300,0,1100);wg.addColorStop(0,'#26303a');wg.addColorStop(1,'#1a2028');ctx.fillStyle=wg;ctx.fillRect(-100,300,W+200,800);
  ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.lineWidth=3;for(let x=-40;x<W+80;x+=90){ctx.beginPath();ctx.moveTo(x,300);ctx.lineTo(x,1100);ctx.stroke()}for(let y=300;y<1100;y+=90){ctx.beginPath();ctx.moveTo(-100,y);ctx.lineTo(W+100,y);ctx.stroke()}
  mirror(t,o);
  // shelf + phone
  ctx.fillStyle='#4a4e58';ctx.fillRect(10,880,170,14);if(o.phone){ctx.save();ctx.translate(95,820);ctx.rotate(-0.08);ctx.fillStyle='#0c0c10';rr(-34,-62,68,124,10);ctx.fill();ctx.fillStyle='#16202a';rr(-28,-54,56,108,6);ctx.fill();if(Math.floor(t*2)%2)ell(0,-34,7,7,'#ff3a3a');ctx.restore()}
  // counter + sink
  ctx.fillStyle='#cfd2d8';ctx.fillRect(60,1060,960,34);ctx.fillStyle='#2a2e38';ctx.fillRect(80,1094,920,200);ctx.strokeStyle='rgba(0,0,0,0.4)';ctx.lineWidth=5;ctx.strokeRect(120,1120,380,150);ctx.strokeRect(580,1120,380,150);ell(470,1195,10,10,'#8a8a90');ell(610,1195,10,10,'#8a8a90');
  ctx.fillStyle='#e8eaee';ctx.beginPath();ctx.ellipse(300,1066,110,14,0,0,7);ctx.fill();ctx.fillStyle='#9aa0aa';rr(290,1010,20,50,6);ctx.fill();rr(290,1010,60,14,6);ctx.fill();
  if(Math.floor(t*0.9)%5!==0||o.steady)glow(1000,1040,120,'rgba(255,190,110,A)',0.12);
  lightCone(540,300,Math.PI/2,900,320,'180,200,255',0.06);fog(t,900,1300,'170,190,220',0.05)}
function cam(t,lt,clock){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(170,255,170,1)';ctx.fillRect(-100,-100,W+200,H+200);ctx.restore();const v=ctx.createRadialGradient(540,960,400,540,960,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.75)');ctx.fillStyle=v;ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='rgba(0,0,0,0.12)';for(let y=0;y<H;y+=6)ctx.fillRect(0,y,W,2);
  ctx.fillStyle='#fff';ctx.font='800 32px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText('PHONE · REC',60,330);ctx.textAlign='right';ctx.fillText(clock+':'+String(Math.floor(lt+10)%60).padStart(2,'0'),1020,330);if(Math.floor(t*2)%2)ell(250,320,11,11,'#ff3a3a')}
const zoomM=(z,f)=>{ctx.save();ctx.translate(540,770);ctx.scale(z,z);ctx.translate(-540,-770);f();ctx.restore()};
const SCN={
  hook:(lt,p,t)=>{zoomM(1.35+0.12*ease(clamp(lt/3,0,1)),()=>{bath(t,{inside:(t)=>catFront(540,1040,0.95,t)});catBack(540,1062,1,t)});heartbeat(t,0.15)},
  sink:(lt,p,t)=>{const k=ease(clamp(lt/2.2,0,1));const x=lerp(960,540,k);bath(t,{inside:(t)=>{if(k<1)catSide(x,1040,0.9,t,{dir:-1});else catFront(540,1040,0.95,t)}});if(k<1)catSide(x,1062,1,t,{dir:-1});else catBack(540,1062,1,t)},
  phone:(lt,p,t)=>{const k=ease(clamp(lt/2,0,1));const x=lerp(1250,380,k);bath(t,{phone:lt>2.3,inside:(t)=>walker(x,1300,2.4,t,Object.assign({speed:k<1?1.3:0,dir:-1,reach:0},ME))});walker(x,1250,2.5,t,Object.assign({speed:k<1?1.3:0,dir:-1,reach:0},ME))},
  jump:(lt,p,t)=>{const k=clamp(lt/1.0,0,1);const y=k<1?lerp(1300,1062,ease(k))-Math.sin(k*Math.PI)*160:1062;bath(t,{phone:1,inside:(t)=>catFront(540,y-20,0.95,t)});catBack(540,y,1,t,{flat:lt>1.2});cam(t,lt,'03:02')},
  stare:(lt,p,t)=>{zoomM(1.0+0.25*ease(clamp(lt/3,0,1)),()=>{bath(t,{phone:1,inside:(t)=>catFront(540,1040,0.95,t)});catBack(540,1062,1,t,{flat:1})});cam(t,lt+5,'03:02')},
  blink:(lt,p,t)=>{const b=lt>0.7&&lt<1.5?Math.sin((lt-0.7)/0.8*Math.PI):0;zoomM(1.6,()=>{bath(t,{phone:1,inside:(t)=>catFront(540,1040,0.95,t,{blink:b})});catBack(540,1062,1,t,{flat:1})});cam(t,lt+9,'03:02')},
  walk:(lt,p,t)=>{const k=jerky(clamp((lt-0.6)/2.4,0,1),8,3);bath(t,{phone:1,inside:(t)=>{if(lt<0.6)catFront(540,1040-lt*20,0.95,t);else catSide(lerp(540,120,k),1040,0.9,t,{dir:-1,speed:k<1?6:0})}});catBack(540,1062,1,t,{flat:1});cam(t,lt+13,'03:03')},
  empty:(lt,p,t)=>{zoomM(1.15+0.15*ease(clamp(lt/3,0,1)),()=>{bath(t,{phone:1});catBack(540,1062,1,t,{flat:1})});cam(t,lt+17,'03:03')},
  door:(lt,p,t)=>{const op=ease(clamp((lt-0.4)/2.2,0,1));zoomM(1.2,()=>{bath(t,{phone:1,door:op});catBack(540,1062,1,t,{flat:1})});cam(t,lt+22,'03:04');heartbeat(t,0.2)},
  enter:(lt,p,t)=>{const k=jerky(clamp(lt/2.6,0,1),7,5);zoomM(1.2,()=>{bath(t,{phone:1,door:1,inside:(t)=>walker(lerp(330,680,k),1470,3.0,t,Object.assign({speed:k<1?1.0:0,dir:1,look:k>=1?-1:0},ME))});catBack(540,1062,1,t,{flat:1})});cam(t,lt+27,'03:04');heartbeat(t,0.3)},
  face:(lt,p,t)=>{const z=1+0.2*ease(clamp(lt/3,0,1));ctx.fillStyle='#0a0c12';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();rr(90,420,900,840,14);ctx.clip();ctx.fillStyle='#141a22';ctx.fillRect(90,420,900,840);face(560,860,1.5*z,t,{smile:ease(clamp((lt-0.5)/1.5,0,1)),look:Math.sin(t*0.5)*0.3});ctx.fillStyle='rgba(255,255,255,0.05)';ctx.beginPath();ctx.moveTo(200,420);ctx.lineTo(330,420);ctx.lineTo(160,1260);ctx.lineTo(30,1260);ctx.fill();ctx.restore();ctx.strokeStyle='#1a1c22';ctx.lineWidth=26;ctx.strokeRect(90,420,900,840);catBack(540,1290,1.2,t,{flat:1});cam(t,lt+31,'03:05');heartbeat(t,0.4)},
  bed:(lt,p,t,d,seg)=>{ctx.fillStyle='#07080d';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#0d0f16';ctx.fillRect(-100,300,W+200,1000);ctx.fillStyle='#000';ctx.fillRect(700,420,240,600);ctx.fillStyle='#2a2430';ctx.save();ctx.translate(700,420);ctx.scale(0.35,1);ctx.fillRect(0,0,240,600);ctx.restore();
    const e=Math.floor(t*0.8)%4===0?0.1:1;ctx.save();ctx.translate(800,960);ctx.scale(1,e);glow(0,0,40,'rgba(200,255,120,A)',0.3);ell(-18,0,9,7,'#c8f060');ell(18,0,9,7,'#c8f060');ctx.restore();
    ctx.fillStyle='#222838';rr(-60,1000,1000,320,50);ctx.fill();ctx.fillStyle='#d8d4cc';rr(40,900,300,140,60);ctx.fill();ell(190,930,70,60,'#c9a48a');ctx.fillStyle='#2a1c16';ctx.beginPath();ctx.ellipse(190,900,72,40,0,Math.PI,0);ctx.fill();
    const ph=ease(clamp(lt/1.5,0,1));phone(400,1010,0.5,-0.3+0.05*Math.sin(t),()=>{ctx.fillStyle='#16241a';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#aef0b0';ctx.font='800 60px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('03:02',0,0)});glow(330,960,220,'rgba(170,255,190,A)',0.14*ph);heartbeat(t,0.3);endCard(seg,t)}
};
const CAM={hook:[1.0,1.0],sink:[1.0,1.05],phone:[1.0,1.04],jump:[1.0,1.06],stare:[1.0,1.0],blink:[1.0,1.02],walk:[1.0,1.04],empty:[1.0,1.0],door:[1.0,1.05],enter:[1.0,1.06],face:[1.0,1.04],bed:[1.0,1.06]};
