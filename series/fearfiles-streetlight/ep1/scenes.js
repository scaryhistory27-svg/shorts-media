// FearFiles: The Streetlight — every night at 1:14 the lamp goes dark for 9 s; each time it returns, a figure is closer; finally the bedside lamp goes out.
const ME={top:'#5a3a5a',topD:'#4a2a4a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// street seen from my window; f = figure position 0 none, 1 under lamp, 2 halfway, 3 gate
function street(t,on=1,f=0,flick=0){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#05060a');g.addColorStop(1,'#151018');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle='#0c0b10';[[-60,420,300],[260,480,240],[760,440,380]].forEach(([x,y,w])=>{ctx.fillRect(x,y,w,560);ctx.beginPath();ctx.moveTo(x-20,y);ctx.lineTo(x+w/2,y-120);ctx.lineTo(x+w+20,y);ctx.fill()});
  ctx.fillStyle='#3a2e22';ctx.fillRect(840,560,60,70);
  ctx.fillStyle='#1a1418';ctx.fillRect(-100,980,W+200,240);ctx.fillStyle='#24201e';ctx.fillRect(-100,1220,W+200,700);ctx.strokeStyle='rgba(200,190,150,0.25)';ctx.lineWidth=8;ctx.setLineDash([60,50]);ctx.beginPath();ctx.moveTo(-100,1100);ctx.lineTo(1180,1100);ctx.stroke();ctx.setLineDash([]);
  // fence + gate in the foreground
  ctx.fillStyle='#0a0808';for(let i=0;i<14;i++){if(i>=6&&i<=7)continue;ctx.fillRect(i*80-20,1240,18,200)}ctx.fillRect(-100,1270,W+200,12);ctx.strokeStyle='#14100e';ctx.lineWidth=10;ctx.strokeRect(470,1250,140,190);
  ctx.fillStyle='#16121a';ctx.fillRect(532,420,16,580);ctx.fillRect(532,420,90,12);
  const lit=on*(flick?(Math.sin(t*40)>0?1:0.2):1);if(lit>0.1){lightCone(612,440,0,560,360,'255,170,80',0.22*lit);glow(612,440,160,'rgba(255,170,80,A)',0.7*lit);ell(612,440,18,10,'#ffd8a0')}else ell(612,440,16,9,'#2a2018');
  if(f>0){const P=[[612,975,0.75],[560,1120,1.05],[540,1300,1.45]][f-1];figure(P[0],P[1],P[2],t,lit)}}
function figure(x,y,s,t,lit){ctx.save();ctx.translate(x,y);ctx.scale(s,s);glow(0,-200,190,'rgba(255,120,60,A)',0.18+0.2*lit);ctx.fillStyle='#030304';const sw=Math.sin(t*1.3)*3;ctx.beginPath();ctx.moveTo(-34,0);ctx.lineTo(-40+sw,-230);ctx.quadraticCurveTo(0,-275,40+sw,-230);ctx.lineTo(34,0);ctx.fill();ctx.fillRect(-48,-230,14,150);ctx.fillRect(34,-230,14,160);ell(sw,-300,30,40,'#030304');ctx.restore()}
function frame(){ctx.fillStyle='#0d0a0c';ctx.fillRect(-100,-100,140,H+200);ctx.fillRect(1040,-100,140,H+200);ctx.fillRect(-100,-100,W+200,330);ctx.fillRect(-100,1560,W+200,500);ctx.fillRect(530,230,20,1330);ctx.fillRect(40,880,1000,20)}
function countdown(n,col=C.red){ctx.fillStyle=col;ctx.font='900 150px "JetBrains Mono"';ctx.textAlign='center';ctx.shadowColor=col;ctx.shadowBlur=30;ctx.fillText(n,540,700);ctx.shadowBlur=0}
function room(t,lamp=1){ctx.fillStyle='#0c0a10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#120e14';ctx.fillRect(-100,1150,W+200,900);ctx.save();ctx.beginPath();ctx.rect(560,360,380,560);ctx.clip();ctx.translate(560,360);ctx.scale(0.35,0.35);street(t,1,0);ctx.restore();ctx.strokeStyle='#2a2028';ctx.lineWidth=18;ctx.strokeRect(560,360,380,560);ctx.beginPath();ctx.moveTo(750,360);ctx.lineTo(750,920);ctx.moveTo(560,640);ctx.lineTo(940,640);ctx.stroke();
  if(lamp){glow(230,860,320,'rgba(255,200,120,A)',0.28);}ctx.fillStyle='#2a2028';ctx.fillRect(215,880,30,240);ctx.fillStyle=lamp?'#f2c48a':'#2a2028';ctx.beginPath();ctx.moveTo(170,880);ctx.lineTo(290,880);ctx.lineTo(260,800);ctx.lineTo(200,800);ctx.fill()}
const SCN={
  hook:(lt,p,t)=>{street(t,1,1,1);frame();heartbeat(t,0.12)},
  lamp:(lt,p,t)=>{room(t);walker(560,1450,1.15,t,Object.assign({speed:0,look:1},ME))},
  clock:(lt,p,t)=>{street(t,lt<1.4?1:0,0);ctx.fillStyle='rgba(0,0,0,0.45)';ctx.fillRect(-100,-100,W+200,H+200);clock('1:14',540,420,120,C.red,t);if(lt>1.4)countdown(Math.max(1,9-Math.floor((lt-1.4)*3)),C.yel)},
  watch:(lt,p,t)=>{room(t,1);const k=clamp(lt/2,0,1);walker(lerp(380,660,k),1450,1.25,t,Object.assign({speed:k<1?0.8:0,look:1,dir:1},ME))},
  under:(lt,p,t)=>{street(t,1,lt>0.5?1:0,lt<0.5?1:0);frame()},
  facing:(lt,p,t)=>{street(t,1,1);ctx.save();ctx.translate(612,975);ctx.scale(1.6,1.6);ctx.translate(-612,-975);ctx.restore();frame();glow(612,760,90,'rgba(255,77,79,A)',0.25+0.15*Math.sin(t*3));heartbeat(t,0.3)},
  dark:(lt,p,t)=>{street(t,0,0);frame();countdown(Math.max(1,9-Math.floor(lt*2.5)));heartbeat(t,0.35)},
  half:(lt,p,t)=>{street(t,1,2,lt<0.3?1:0);frame();heartbeat(t,0.4)},
  gate:(lt,p,t)=>{const ph=lt<0.5?0:lt<1?1:2;street(t,ph===1?0:1,ph===2?3:2,0);frame();heartbeat(t,0.5)},
  blinds:(lt,p,t)=>{street(t,1,3);frame();const k=ease(clamp(lt/1.2,0,1));ctx.fillStyle='#d8ccb8';for(let i=0;i<22;i++){ctx.fillRect(40,230+i*60*k,1000,38*k)}if(lt>1.3)countdown(Math.min(9,1+Math.floor((lt-1.3)*3)),C.yel)},
  slats:(lt,p,t,d,seg)=>{street(t,1,0);frame();ctx.fillStyle='#d8ccb8';for(let i=0;i<22;i++)ctx.fillRect(40,230+i*60,1000,44);if(nth(seg)===1)walker(840,1500,1.2,t,Object.assign({speed:0,look:-1,scared:0.8},ME))},
  bedlamp:(lt,p,t,d,seg)=>{room(t,lt<0.9?1:0);if(lt<0.9&&Math.sin(t*30)>0.5){ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(-100,-100,W+200,H+200)}ctx.fillStyle='#2a2028';rr(330,1080,620,200,30);ctx.fill();ctx.fillStyle='#4a3a5a';rr(380,1040,520,120,50);ctx.fill();ell(440,1060,46,40,C.skin);if(lt>0.9){ctx.fillStyle='rgba(0,0,0,0.82)';ctx.fillRect(-100,-100,W+200,H+200);glow(760,1000,140,'rgba(255,120,60,A)',0.12);figure(760,1250,1.0,t,0.2)}heartbeat(t,0.5);endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],lamp:[1.0,1.05],clock:[1.0,1.06],watch:[1.0,1.05],under:[1.0,1.08],facing:[1.1,1.25],dark:[1.0,1.06],half:[1.0,1.08],gate:[1.0,1.08],blinds:[1.0,1.04],slats:[1.0,1.05],bedlamp:[1.0,1.1]};
