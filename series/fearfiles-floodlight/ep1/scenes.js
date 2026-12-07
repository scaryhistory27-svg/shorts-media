// FearFiles: The Floodlight — motion lights click on every night at 3 AM, each one closer to the house; I unplug them all; then the hallway sensor light turns on.
const ME={top:'#6a3a3a',topD:'#5a2a2a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 100px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// top-down-ish yard from the upstairs window: gate (far) -> driveway -> porch (near). on = [gate,drive,porch]
function yard(t,on=[0,0,0]){ctx.fillStyle='#070a0c';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#0e1612';ctx.beginPath();ctx.moveTo(-100,420);ctx.lineTo(1180,420);ctx.lineTo(1180,2000);ctx.lineTo(-100,2000);ctx.fill();
  ctx.fillStyle='#1a1c20';ctx.beginPath();ctx.moveTo(470,420);ctx.lineTo(610,420);ctx.lineTo(900,1600);ctx.lineTo(180,1600);ctx.fill();
  ctx.fillStyle='#0a0c0e';for(let i=0;i<12;i++)ctx.fillRect(i*95-20,400,12,60);ctx.strokeStyle='#14161a';ctx.lineWidth=8;ctx.strokeRect(470,400,140,60);
  const L=[[540,380,0.6],[300,900,0.9],[540,1450,1.3]];L.forEach(([x,y,s],i)=>{ctx.fillStyle='#202428';ctx.fillRect(x-6*s,y,12*s,60*s);rr(x-24*s,y-20*s,48*s,24*s,6);ctx.fill();if(on[i]){const f=0.85+0.15*Math.sin(t*30);lightCone(x,y,0,500*s,360*s,'235,240,255',0.28*on[i]*f);glow(x,y-8*s,120*s,'rgba(235,240,255,A)',0.8*on[i]);ell(x,y-8*s,14*s,8*s,'#fff')}});
  ctx.fillStyle='#0c0e10';ctx.fillRect(-100,1600,W+200,500)}
function hall(t,on=1,shadow=0){ctx.fillStyle='#08080c';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#1a1414';ctx.fillRect(300,300,480,1100);ctx.strokeStyle='#2a2020';ctx.lineWidth=14;ctx.strokeRect(300,300,480,1100);ell(720,860,16,16,'#8a7a50');if(on){const g=ctx.createLinearGradient(0,1380,0,1460);g.addColorStop(0,'rgba(255,240,200,0.9)');g.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=g;ctx.fillRect(300,1396,480,70);ctx.fillStyle='rgba(255,240,200,0.9)';ctx.fillRect(300,1396,480,8);if(shadow){const x=lerp(260,820,(t*0.25)%1);ctx.fillStyle='#000';ctx.fillRect(x,1394,40,14);ctx.fillRect(x+70,1394,40,14)}}}
function bed(t,o={}){ctx.fillStyle='#0a0a10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#2a2230';rr(160,1000,760,220,30);ctx.fill();ctx.fillStyle='#4a3a4a';rr(180,930,720,170,60);ctx.fill();if(o.sit){walker(500,1150,1.1,t,Object.assign({speed:0,look:-1,scared:o.sit},ME))}else{ell(300,950,50,44,C.skin);ctx.fillStyle=C.hair;ctx.beginPath();ctx.arc(300,938,52,Math.PI*1.05,Math.PI*1.95);ctx.fill()}clock(o.time||'3:00',800,520,70,C.red,t)}
const SCN={
  hook:(lt,p,t)=>{yard(t,[0,0,1]);heartbeat(t,0.12)},
  cam:(lt,p,t)=>{yard(t,[0,0,1]);ctx.fillStyle='rgba(120,140,130,0.35)';ctx.fillRect(-100,-100,W+200,H+200);for(let i=0;i<400;i++){ctx.fillStyle=`rgba(255,255,255,${Math.random()*0.07})`;ctx.fillRect(Math.random()*W,Math.random()*H,3,3)}ctx.fillStyle='#ff3a3a';ctx.font='800 40px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('MOTION DETECTED',540,330);ctx.fillStyle='#fff';ctx.fillText('0 PEOPLE',540,390)},
  closer:(lt,p,t)=>{const k=Math.floor(lt/0.9)%3;yard(t,[k===0?1:0,k===1?1:0,k===2?1:0]);ctx.fillStyle=C.yel;ctx.font='900 56px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText(['NIGHT 1','NIGHT 2','NIGHT 3'][k],540,330)},
  gate:(lt,p,t)=>{yard(t,[1,0,0])},
  drive:(lt,p,t)=>{yard(t,[0.3,1,0])},
  porch:(lt,p,t)=>{yard(t,[0.2,0.3,1]);heartbeat(t,0.3)},
  unplug:(lt,p,t)=>{ctx.fillStyle='#14161c';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#2a2c34';rr(640,700,160,220,16);ctx.fill();ell(690,780,14,22,'#0a0a0c');ell(750,780,14,22,'#0a0a0c');const k=ease(clamp(lt/1.6,0,1));ctx.strokeStyle='#d8d8d0';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(lerp(720,560,k),lerp(800,900,k));ctx.quadraticCurveTo(400,1100,200,1300);ctx.stroke();rr(lerp(700,540,k),lerp(770,870,k),40,60,8);ctx.fillStyle='#d8d8d0';ctx.fill();walker(380,1450,1.1,t,Object.assign({speed:0,look:1,reach:1},ME));ctx.fillStyle='#aaff78';ctx.font='900 44px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('ALL LIGHTS: OFF',540,360)},
  woke:(lt,p,t)=>{bed(t,{time:'3:00'})},
  under:(lt,p,t)=>{hall(t,lt>0.6)},
  sensor:(lt,p,t)=>{ctx.fillStyle='#16141a';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#e8e4dc';rr(400,560,280,120,20);ctx.fill();ell(540,620,40,40,'#2a2a30');const on=Math.floor(t*3)%2;ell(620,600,10,10,on?'#ff3a3a':'#400');glow(540,900,400,'rgba(255,240,200,A)',0.3);ctx.fillStyle=C.red;ctx.font='900 46px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('MOTION',540,800)},
  alone:(lt,p,t)=>{bed(t,{time:'3:01',sit:clamp(lt/1.5,0.3,1)});heartbeat(t,0.4)},
  final:(lt,p,t,d,seg)=>{hall(t,1,1);heartbeat(t,0.5);endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],cam:[1.0,1.05],closer:[1.0,1.04],gate:[1.0,1.06],drive:[1.0,1.06],porch:[1.0,1.08],unplug:[1.0,1.05],woke:[1.0,1.05],under:[1.0,1.1],sensor:[1.0,1.06],alone:[1.0,1.06],final:[1.0,1.12]};
