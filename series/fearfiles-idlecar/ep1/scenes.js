// FearFiles: The Idling Car — a car idles outside with my plate; my own car is cold in the garage; then "I" drive it away and wave.
const ME={top:'#6a4a2a',topD:'#553a20',pants:'#1e2230'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
const CAR='#5a2226';
function car(x,y,s,t,o={}){const {lights=1,exhaust=1,driver=0,wave=0,dir=1,shake=1}=o;ctx.save();ctx.translate(x,y+Math.sin(t*30)*1.2*shake);ctx.scale(s*dir,s);
  if(lights){lightCone(250,-70,-Math.PI/2,700,260,'255,240,190',0.16);glow(250,-70,70,'rgba(255,240,190,A)',0.7)}
  ctx.fillStyle=CAR;rr(-260,-130,520,100,26);ctx.fill();ctx.beginPath();ctx.moveTo(-150,-130);ctx.lineTo(-90,-220);ctx.lineTo(110,-220);ctx.lineTo(170,-130);ctx.fill();
  ctx.fillStyle='#10141c';ctx.beginPath();ctx.moveTo(-130,-135);ctx.lineTo(-82,-205);ctx.lineTo(0,-205);ctx.lineTo(0,-135);ctx.fill();ctx.beginPath();ctx.moveTo(12,-135);ctx.lineTo(12,-205);ctx.lineTo(102,-205);ctx.lineTo(150,-135);ctx.fill();
  if(driver){ctx.fillStyle='#030305';ell(60,-170,20,24,'#030305');ctx.fillRect(40,-150,40,20);if(wave){const a=Math.sin(t*6)*0.5;ctx.save();ctx.translate(90,-150);ctx.rotate(-0.8+a);ctx.fillRect(-6,-60,12,60);ell(0,-64,10,12,'#030305');ctx.restore()}}
  ctx.strokeStyle='rgba(0,0,0,0.35)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-40,-120);ctx.quadraticCurveTo(-20,-100,-50,-80);ctx.stroke();
  ell(-160,-30,46,46,'#0b0b0e');ell(160,-30,46,46,'#0b0b0e');ell(-160,-30,18,18,'#3a3a40');ell(160,-30,18,18,'#3a3a40');
  ell(255,-90,12,9,'#fff3c8');ctx.fillStyle='#ff3030';ctx.fillRect(-262,-100,10,24);
  if(exhaust){for(let i=0;i<5;i++){const k=((t*0.6+i/5)%1);glow(-290-k*140,-40-k*80,30+k*60,'rgba(200,200,210,A)',0.18*(1-k))}}
  ctx.restore()}
function street(t,o={}){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#11141c');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);stars(t,0.4);
  ctx.fillStyle='#0b0d13';[[-80,520,330],[300,600,260],[620,500,520]].forEach(([x,y,w])=>{ctx.fillRect(x,y,w,560);ctx.beginPath();ctx.moveTo(x-20,y);ctx.lineTo(x+w/2,y-110);ctx.lineTo(x+w+20,y);ctx.fill()});
  ctx.fillStyle='#2b2418';ctx.fillRect(800,640,50,60);
  ctx.fillStyle='#16181f';ctx.fillRect(-100,1060,W+200,900);ctx.strokeStyle='rgba(220,200,120,0.3)';ctx.lineWidth=8;ctx.setLineDash([60,50]);ctx.beginPath();ctx.moveTo(-100,1180);ctx.lineTo(1180,1180);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#121219';ctx.fillRect(120,560,14,500);glow(170,570,140,'rgba(255,170,90,A)',0.4*life.flicker(t*0.3));ctx.fillRect(120,560,70,10)}
function win(){ctx.fillStyle='#0d0b0e';ctx.fillRect(-100,-100,140,H+200);ctx.fillRect(1040,-100,140,H+200);ctx.fillRect(-100,-100,W+200,300);ctx.fillRect(-100,1500,W+200,600);ctx.fillRect(530,200,20,1300);ctx.fillRect(40,840,1000,18)}
function house(t,o={}){const {porch=1,open=0}=o;const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#11141c');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);stars(t,0.4);
  ctx.fillStyle='#1a1820';ctx.fillRect(140,500,800,760);ctx.beginPath();ctx.moveTo(100,500);ctx.lineTo(540,240);ctx.lineTo(980,500);ctx.fill();
  ctx.fillStyle='#0a090c';ctx.fillRect(460,880,160,380);if(open){ctx.fillStyle='rgba(255,200,130,0.22)';ctx.fillRect(460,880,160*open,380);ctx.fillStyle='#2c2420';ctx.fillRect(460+160*open,880,14,380)}
  if(porch){glow(540,840,180,'rgba(255,200,120,A)',0.5)}ell(540,840,16,12,porch?'#ffe0a0':'#2a2520');
  ctx.fillStyle='#0f1218';ctx.fillRect(220,620,170,160);ctx.fillRect(690,620,170,160);ctx.fillStyle='#14161c';ctx.fillRect(-100,1260,W+200,800)}
const SCN={
  hook:(lt,p,t)=>{street(t);car(560,1150,1.05,t,{});win();heartbeat(t,0.12)},
  watch:(lt,p,t)=>{street(t);car(560,1150,1.05,t,{});win();clock(lt<1.5?'11:02':'12:04',800,330,70,C.red,t,'PM')},
  hour:(lt,p,t)=>{street(t);car(560,1150,1.05,t,{});win();walker(180+Math.sin(t*0.8)*20,1440,0.9,t,Object.assign({speed:0.2,look:1},ME))},
  walk:(lt,p,t)=>{street(t);car(720,1150,1.0,t,{dir:-1});const k=clamp(lt/2.6,0,1);walker(moveAlong(k,80,420),1400,1.1,t,Object.assign({speed:k<1?1:0,look:1},ME))},
  plate:(lt,p,t)=>{ctx.fillStyle=CAR;ctx.fillRect(-100,-100,W+200,H+200);glow(540,760,420,'rgba(255,240,200,A)',0.12);ctx.fillStyle='#e8e4d8';rr(240,620,600,280,24);ctx.fill();ctx.strokeStyle='#1d2c5a';ctx.lineWidth=10;rr(240,620,600,280,24);ctx.stroke();ctx.fillStyle='#1d2c5a';ctx.font='700 40px Inter';ctx.textAlign='center';ctx.fillText('CALIFORNIA',540,680);ctx.font='900 150px "JetBrains Mono"';ctx.fillText('7KM429',540,840);const k=clamp((lt-0.8)/0.8,0,1);ctx.globalAlpha=k;ctx.fillStyle=C.yel;ctx.font='800 44px Inter';ctx.fillText('= MY PLATE',540,990);ctx.globalAlpha=1;for(let i=0;i<5;i++){const kk=((t*0.6+i/5)%1);glow(240-kk*200,1000-kk*100,40+kk*60,'rgba(200,200,210,A)',0.15*(1-kk))}},
  dent:(lt,p,t)=>{street(t);const z=1+0.5*ease(clamp(lt/2,0,1));ctx.save();ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-540,-1050);car(540,1150,1.1,t,{lights:1});ctx.restore();walker(140,1500,1.0,t,Object.assign({speed:0,look:1,reach:clamp(lt/1.5,0,1)},ME))},
  garage:(lt,p,t)=>{ctx.fillStyle='#0c0d10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#16171c';ctx.fillRect(-100,1150,W+200,900);lightCone(540,300,0,900,500,'220,230,255',0.1*life.flicker(t));ell(540,300,30,10,'#dfe6ff');car(560,1200,1.05,t,{lights:0,exhaust:0,shake:0});const k=clamp(lt/1.6,0,1);walker(moveAlong(k,-40,200),1400,1.1,t,Object.assign({speed:k<1?1.6:0,look:1,scared:0.5},ME))},
  gone:(lt,p,t)=>{street(t);for(let i=0;i<4;i++){const k=((t*0.3+i/4)%1);glow(560,1120-k*160,50+k*80,'rgba(200,200,210,A)',0.08*(1-k))}win()},
  porch:(lt,p,t)=>{house(t,{porch:0,open:ease(clamp(lt/1.8,0,1))*0.7});const k=clamp(lt/2.5,0,1);walker(moveAlong(k,1100,700),1500,1.15,t,Object.assign({speed:k<1?0.8:0,look:-1,dir:-1,scared:0.4},ME))},
  keys:(lt,p,t)=>{ctx.fillStyle='#120f0d';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#3a2a20';rr(140,960,800,60,10);ctx.fill();ctx.fillRect(200,1020,30,500);ctx.fillRect(850,1020,30,500);glow(540,940,140,'rgba(255,150,80,A)',0.2+0.08*Math.sin(t*4));ctx.strokeStyle='#c8c2b0';ctx.lineWidth=8;ctx.beginPath();ctx.arc(520,930,26,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#c8c2b0';ctx.fillRect(540,925,90,14);ctx.fillStyle='#222';rr(460,915,60,34,8);ctx.fill();for(let i=0;i<3;i++){const k=((t*0.5+i/3)%1);ctx.globalAlpha=0.25*(1-k);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(520+i*30,900-k*120);ctx.quadraticCurveTo(540+i*30+Math.sin(t*3+i)*14,860-k*120,520+i*30,820-k*120);ctx.stroke();ctx.globalAlpha=1}},
  window:(lt,p,t)=>{house(t,{porch:0});const k=clamp(lt/3,0,1);car(moveAlong(k,900,560),1230,0.75,t,{driver:1,dir:-1});win()},
  driver:(lt,p,t)=>{ctx.fillStyle='#07080c';ctx.fillRect(-100,-100,W+200,H+200);const z=1.6+0.15*ease(clamp(lt/2,0,1));ctx.save();ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-1000);car(540,1200,1.3,t,{driver:1,lights:0});ctx.restore();heartbeat(t,0.4)},
  wave:(lt,p,t,d,seg)=>{ctx.fillStyle='#07080c';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,1000);ctx.scale(1.75,1.75);ctx.translate(-540,-1000);car(540,1200,1.3,t,{driver:1,wave:1,lights:0});ctx.restore();heartbeat(t,0.45);endCard(seg,t)},
};
const CAM={hook:[1.15,1.0],watch:[1.0,1.06],hour:[1.0,1.05],walk:[1.0,1.05],plate:[1.0,1.12],dent:[1.0,1.04],garage:[1.0,1.06],gone:[1.0,1.08],porch:[1.0,1.06],keys:[1.0,1.15],window:[1.0,1.06],driver:[1.0,1.04],wave:[1.0,1.04]};
