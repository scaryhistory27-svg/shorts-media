// FearFiles: Miso — the cat stops at the bedroom door and stares under the bed; later it calls her in MY voice.
const ME={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// cat: pose 'sit' | 'walk' | 'crouch'; dir 1 faces right; eyes glow
function cat(x,y,s,t,o={}){const {pose='sit',dir=1,fur=0,eyes=1,col='#1a1416',walk=0}=o;glow(x,y-90*s,200*s,'rgba(150,120,200,A)',0.22);ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineCap='round';
  const br=1+0.02*Math.sin(t*3),ph=t*6*walk;
  if(pose==='sit'){ell(0,-60,52*br,70,col);ell(10,-150,46,40,col);ctx.beginPath();ctx.moveTo(-18,-180);ctx.lineTo(-10,-215);ctx.lineTo(8,-185);ctx.fill();ctx.beginPath();ctx.moveTo(20,-182);ctx.lineTo(40,-212);ctx.lineTo(46,-172);ctx.fill();
    ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-45,-10);ctx.quadraticCurveTo(-110,-20+Math.sin(t*2)*20,-90,-90+Math.sin(t*2.3)*15);ctx.stroke();
    if(eyes){glow(26,-155,40,'rgba(190,255,120,A)',0.35*eyes);ell(4,-155,9,7*eyes,'#c8ff7a');ell(34,-155,9,7*eyes,'#c8ff7a');ell(4,-155,2.5,6*eyes,'#111');ell(34,-155,2.5,6*eyes,'#111')}}
  else{const low=pose==='crouch'?30:0;const sp=fur?1.15:1;
    ell(0,-70+low,95*sp,42*sp,col);ell(90,-100+low*1.2,40,36,col);ctx.beginPath();ctx.moveTo(72,-128+low);ctx.lineTo(78,-160+low);ctx.lineTo(92,-130+low);ctx.fill();ctx.beginPath();ctx.moveTo(100,-130+low);ctx.lineTo(116,-158+low);ctx.lineTo(122,-120+low);ctx.fill();
    ctx.lineWidth=14;[[-60,0],[-40,Math.PI],[50,Math.PI/2],[70,Math.PI*1.5]].forEach(([lx,o2])=>{const sw=Math.sin(ph+o2)*16*walk;ctx.beginPath();ctx.moveTo(lx,-60+low);ctx.lineTo(lx+sw,-4);ctx.stroke()});
    ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-90,-80+low);const up=fur?-170:-120;ctx.quadraticCurveTo(-150,-100,-140+Math.sin(t*3)*8,up+low);ctx.stroke();
    if(fur){ctx.lineWidth=4;for(let i=0;i<14;i++){const a=-Math.PI+i/13*Math.PI;ctx.beginPath();ctx.moveTo(Math.cos(a)*90*sp,-70+low+Math.sin(a)*40*sp);ctx.lineTo(Math.cos(a)*108*sp,-70+low+Math.sin(a)*54*sp);ctx.stroke()}}
    if(eyes){glow(100,-104+low,36,'rgba(190,255,120,A)',0.35);ell(92,-104+low,7,6,'#c8ff7a');ell(110,-104+low,7,6,'#c8ff7a')}}
  ctx.restore()}
function room(t,lamp=0.6){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0d14');g.addColorStop(1,'#16131c');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle='#1d1924';ctx.beginPath();ctx.moveTo(-100,1180);ctx.lineTo(1180,1180);ctx.lineTo(1180,2100);ctx.lineTo(-100,2100);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.04)';ctx.lineWidth=3;for(let i=-6;i<12;i++){ctx.beginPath();ctx.moveTo(540+i*40,1180);ctx.lineTo(540+i*170,2000);ctx.stroke()}
  // window with moon light
  ctx.fillStyle='#121a2a';ctx.fillRect(700,330,260,340);glow(830,500,260,'rgba(140,170,230,A)',0.12*lamp);ctx.strokeStyle='#2a2532';ctx.lineWidth=12;ctx.strokeRect(700,330,260,340);ctx.beginPath();ctx.moveTo(830,330);ctx.lineTo(830,670);ctx.stroke();
  lightCone(830,560,-0.55,900,380,'150,180,240',0.07*lamp)}
function bed(x,y,t,o={}){const {gap=1,dark=0}=o;ctx.fillStyle='#2a2333';rr(x-300,y-150,600,170,26);ctx.fill();ctx.fillStyle='#3a3048';rr(x-310,y-260,40,300,14);ctx.fill();
  ctx.fillStyle='#d8d0e4';rr(x-270,y-205,150,60,26);ctx.fill();ctx.fillStyle='#4b3f63';rr(x-200,y-180,480,80,30);ctx.fill();
  ctx.fillStyle='#050507';ctx.fillRect(x-290,y+20,580,60*gap);if(dark){glow(x,y+50,200,'rgba(0,0,0,A)',0.5)}}
function doorway(x,y,t,open=1){ctx.fillStyle='#0e0b12';ctx.fillRect(x-150,y-560,300,560);ctx.fillStyle='rgba(255,190,120,0.10)';ctx.fillRect(x-150,y-560,300,560);ctx.strokeStyle='#2c2534';ctx.lineWidth=18;ctx.strokeRect(x-150,y-560,300,560);
  if(open<1){ctx.fillStyle='#3a2e2a';ctx.fillRect(x-150,y-560,300*(1-open),560)}}
const SCN={
  hook:(lt,p,t)=>{room(t);doorway(300,1160,t);cat(300,1160,1.6,t,{eyes:1});bed(760,1100,t,{dark:1});heartbeat(t,0.15)},
  bed:(lt,p,t)=>{room(t,1);bed(540,1120,t);ell(330,930,40,38,C.skin);cat(660,960,0.9,t,{pose:'crouch',dir:-1,eyes:0.15+0.15*Math.sin(t)})},
  door:(lt,p,t)=>{room(t);doorway(540,1180,t);const k=clamp(lt/1.4,0,1);cat(lerp(400,540,ease(k)),1180,1.7,t,{pose:k<1?'walk':'sit',walk:k<1?1:0,dir:1})},
  under:(lt,p,t)=>{room(t);bed(540,1000,t,{gap:1.6,dark:1});const a=0.4+0.3*Math.sin(t*2);glow(540,1060,160,'rgba(40,10,20,A)',a);cat(900,1290,1.4,t,{pose:'crouch',dir:-1,fur:1});fog(t,1000,1200,'60,50,80',0.05)},
  backs:(lt,p,t)=>{room(t);doorway(540,1180,t);const k=ease(clamp(lt/2.2,0,1));cat(lerp(600,440,k),1180,1.6,t,{pose:'crouch',fur:1,dir:1,walk:0.5});heartbeat(t,0.25)},
  me:(lt,p,t)=>{room(t,0.8*(lt<1.8?1:0.25));bed(540,1120,t);ell(330,930,42,40,C.skin);ell(318,922,6,3,'#222');ctx.fillStyle='#4b3f63';rr(360,945+Math.sin(t*2.2)*4,440,95,34);ctx.fill();ctx.fillStyle='#2a2028';ctx.fillRect(880,860,24,200);ctx.fillStyle=lt<1.8?'#f2c48a':'#2a2028';ctx.beginPath();ctx.moveTo(845,860);ctx.lineTo(940,860);ctx.lineTo(915,800);ctx.lineTo(870,800);ctx.fill();if(lt<1.8)glow(892,830,180,'rgba(255,200,120,A)',0.3)},
  scratch:(lt,p,t)=>{room(t,0.4);doorway(540,1180,t,0.0);ctx.strokeStyle='#8a7464';ctx.lineWidth=4;for(let i=0;i<4;i++){const s=Math.sin(t*14+i)*6;ctx.beginPath();ctx.moveTo(470+i*16,1100+s);ctx.lineTo(490+i*16,1170+s);ctx.stroke()}clock('2:40',540,420,120,C.red,t)},
  open:(lt,p,t)=>{room(t,0.5);const k=ease(clamp(lt/1.3,0,1));doorway(540,1180,t,k);if(lt>1.3)fog(t,700,1180,'200,170,140',0.04)},
  hall:(lt,p,t)=>{ctx.fillStyle='#08070b';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#16121b';ctx.beginPath();ctx.moveTo(120,300);ctx.lineTo(960,300);ctx.lineTo(640,760);ctx.lineTo(440,760);ctx.fill();ctx.fillStyle='#1e1924';ctx.beginPath();ctx.moveTo(120,1500);ctx.lineTo(960,1500);ctx.lineTo(640,960);ctx.lineTo(440,960);ctx.fill();ctx.fillStyle='#120f16';ctx.fillRect(440,760,200,200);lightCone(540,330,0,600,200,'255,200,140',0.08*life.flicker(t));cat(540,958,0.38,t,{eyes:1})},
  past:(lt,p,t)=>{ctx.fillStyle='#08070b';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.25*ease(clamp(lt/2.5,0,1));ctx.save();ctx.translate(540,800);ctx.scale(z,z);ctx.translate(-540,-800);cat(540,1050,1.4,t,{eyes:1});ctx.restore();walker(200,1500,1.3,t,Object.assign({speed:0,look:1,scared:0.4},ME))},
  whisper:(lt,p,t)=>{room(t,0.3);bed(540,1000,t,{gap:1.6,dark:1});const k=jerky(clamp((lt-0.4)/2,0,1),8,3);ctx.fillStyle='#050506';ctx.lineCap='round';ctx.lineWidth=16;ctx.strokeStyle='#050506';glow(380,1080,120,'rgba(255,60,60,A)',0.10);ctx.beginPath();ctx.moveTo(300,1080);ctx.lineTo(300+k*160,1110);ctx.stroke();for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(300+k*160,1110);ctx.lineTo(320+k*160+i*12,1140+i*4);ctx.stroke()}ell(520,1070,8,5,'#e8e0d0');ell(560,1070,8,5,'#e8e0d0');heartbeat(t,0.45)},
  voice:(lt,p,t)=>{room(t,0.5);walker(540,1450,1.6,t,Object.assign({speed:0,look:0,scared:0.9},ME));heartbeat(t,0.4)},
  last:(lt,p,t,d,seg)=>{ctx.fillStyle='#08070b';ctx.fillRect(-100,-100,W+200,H+200);doorway(540,1180,t);cat(540,1180,1.2,t,{pose:'crouch',fur:1,dir:-1});const k=ease(clamp(lt/2,0,1));walker(lerp(1100,760,k),1260,1.1,t,Object.assign({speed:k<1?0.7:0,look:-1,dir:-1},ME));heartbeat(t,0.3);endCard(seg,t)},
};
const CAM={hook:[1.15,1.0],bed:[1.0,1.06],door:[1.0,1.08],under:[1.05,1.2],backs:[1.0,1.06],me:[1.0,1.05],scratch:[1.0,1.1],open:[1.0,1.06],hall:[1.0,1.25],past:[1.0,1.08],whisper:[1.0,1.15],voice:[1.0,1.1],last:[1.0,1.06]};
