const ME={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// FearFiles: The Black Screen — the reflection in a switched-off TV doesn't copy me.
function den(t,o={}){const {lamp=1,tv=0}=o;const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120e0c');g.addColorStop(1,'#1d1612');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle='#2a1f1a';ctx.fillRect(-100,1230,W+200,900);ctx.fillStyle='#3a2a20';for(let i=0;i<9;i++)ctx.fillRect(-100+i*150,1230,4,900);
  ctx.fillStyle='#4a3428';ctx.fillRect(-100,500,W+200,14);// shelf line
  if(lamp>0){glow(160,760,300,'rgba(255,180,110,A)',0.22*lamp*life.flicker(t));ctx.fillStyle='#2a2028';ctx.fillRect(150,780,18,450);ctx.fillStyle=`rgba(242,196,138,${0.4+0.6*lamp})`;ctx.beginPath();ctx.moveTo(110,780);ctx.lineTo(210,780);ctx.lineTo(190,700);ctx.lineTo(130,700);ctx.fill()}
  if(tv)glow(540,800,500,'rgba(120,170,255,A)',0.25*tv)}
function couch(x,y,col='#4a3a52'){ctx.fillStyle=col;rr(x-300,y-200,600,130,40);ctx.fill();rr(x-330,y-110,660,120,30);ctx.fill();ctx.fillStyle='#2a2230';ctx.fillRect(x-300,y+10,20,40);ctx.fillRect(x+280,y+10,20,40)}
// TV with optional reflection callback drawn inside the screen (dim, bluish)
function tvset(x,y,w,h,t,o={}){const {on=0,refl=null}=o;ctx.fillStyle='#0b0b0d';rr(x-w/2-18,y-h/2-18,w+36,h+36,16);ctx.fill();ctx.fillStyle='#2a2422';ctx.fillRect(x-80,y+h/2+18,160,40);
  ctx.save();ctx.beginPath();ctx.rect(x-w/2,y-h/2,w,h);ctx.clip();
  if(on){const gg=ctx.createLinearGradient(0,y-h/2,0,y+h/2);gg.addColorStop(0,'#4a7ac8');gg.addColorStop(1,'#1c2c58');ctx.fillStyle=gg;ctx.fillRect(x-w/2,y-h/2,w,h);ctx.fillStyle='rgba(255,255,255,0.06)';for(let i=0;i<h;i+=8)ctx.fillRect(x-w/2,y-h/2+i+((t*60)%8),w,2)}
  else{ctx.fillStyle='#07080b';ctx.fillRect(x-w/2,y-h/2,w,h);if(refl){ctx.globalAlpha=0.38;refl();ctx.globalAlpha=1;ctx.fillStyle='rgba(60,90,140,0.18)';ctx.fillRect(x-w/2,y-h/2,w,h)}
    ctx.fillStyle='rgba(255,255,255,0.05)';ctx.beginPath();ctx.moveTo(x-w/2,y-h/2);ctx.lineTo(x-w/2+w*0.35,y-h/2);ctx.lineTo(x-w/2,y+h/2*0.2);ctx.fill()}
  ctx.restore()}
const RCX=540,RCY=820;
// mini reflected room inside the screen: couch + optional figures
function reflRoom(t,sit,stand,look){const col='#6a5a72';ctx.fillStyle=col;rr(RCX-300,RCY+-50,600,130,40);ctx.fill();
  if(sit){ctx.save();ctx.translate(RCX,RCY+150);ctx.scale(0.95,0.95);walker(0,0,1,t,Object.assign({speed:0,look:look},ME));ctx.restore()}
  ctx.fillStyle=col;rr(RCX-330,RCY+40,660,120,30);ctx.fill();
  if(stand){ctx.save();ctx.translate(RCX+170,RCY+250);ctx.scale(1.0,1.0);walker(0,0,1,t,{speed:0,look:-1,top:'#151518',topD:'#0c0c0e',pants:'#0c0c0e',skin:'#9aa0a8',hair:'#0c0c0e'});ctx.restore()}}
const SCN={
  hook:(lt,p,t)=>{den(t,{lamp:0.2});tvset(540,820,860,520,t,{refl:()=>{ell(540,820,130,160,'#cfd4dc');ell(495,800,22,12,'#050505');ell(585,800,22,12,'#050505');ell(540,900,30,8,'#2a2a2a')}});heartbeat(t,0.15)},
  mirror:(lt,p,t)=>{den(t);tvset(540,820,860,520,t,{refl:()=>reflRoom(t,0,0,0)});const k=ease(clamp(lt/2,0,1));ctx.strokeStyle='rgba(255,220,150,0.5)';ctx.lineWidth=6;ctx.strokeRect(540-430*k,820-260*k,860*k,520*k)},
  list:(lt,p,t)=>{den(t);const i=Math.min(2,Math.floor(lt/0.9));tvset(540,820,860,520,t,{refl:()=>reflRoom(t,i>=2,0,0)});ctx.strokeStyle=C.yellow;ctx.lineWidth=6;const R=[[540,960,320,90],[300,820,90,140],[540,880,90,140]][i];ctx.strokeRect(R[0]-R[2],R[1]-R[3],R[2]*2,R[3]*2)},
  click:(lt,p,t)=>{den(t,{tv:lt<0.8?1:0});tvset(540,700,700,420,t,{on:lt<0.8});couch(540,1230);const k=ease(clamp((lt-0.9)/1.2,0,1));walker(540,1240-0*k,1.3,t,Object.assign({speed:0,look:0,reach:lt<0.9?1:0},ME))},
  reflect:(lt,p,t)=>{den(t);const z=1+0.25*ease(clamp(lt/2.5,0,1));ctx.save();ctx.translate(540,820);ctx.scale(z,z);ctx.translate(-540,-820);tvset(540,820,860,520,t,{refl:()=>reflRoom(t,1,0,0)});ctx.restore();ctx.save();ctx.globalAlpha=0.9;walker(900,1840,1.3,t,Object.assign({speed:0,look:-1,dir:-1},ME));ctx.restore()},
  froze:(lt,p,t)=>{den(t,{lamp:0.6});tvset(540,820,860,520,t,{refl:()=>reflRoom(t,1,0,Math.sin(t*1.2)*0.5)});walker(880,1840,1.3,t,Object.assign({speed:0,look:-1,dir:-1,scared:0.7},ME));heartbeat(t,0.25)},
  turn:(lt,p,t)=>{den(t,{lamp:0.5});const k=jerky(clamp(lt/2.2,0,1),6,2);const z=1+0.5*ease(clamp(lt/2.5,0,1));ctx.save();ctx.translate(540,880);ctx.scale(z,z);ctx.translate(-540,-880);tvset(540,820,860,520,t,{refl:()=>reflRoom(t,1,0,k)});ctx.restore();heartbeat(t,0.4)},
  couch:(lt,p,t)=>{den(t,{lamp:0.7});couch(540,1300);const k=ease(clamp(lt/1.2,0,1));walker(lerp(1000,880,k),1840,1.35,t,Object.assign({speed:0,look:-1,dir:-1,scared:0.6},ME));fog(t,1150,1300,'80,60,60',0.05)},
  standing:(lt,p,t)=>{den(t,{lamp:0.3});tvset(540,820,860,520,t,{refl:()=>reflRoom(t,0,1,0)});const k=ease(clamp(lt/0.6,0,1));ctx.fillStyle=`rgba(255,0,0,${0.08*(1-k)})`;ctx.fillRect(0,0,W,H);heartbeat(t,0.5)},
  behind:(lt,p,t)=>{den(t,{lamp:0.3});const z=1.25+0.15*ease(clamp(lt/2.5,0,1));ctx.save();ctx.translate(560,860);ctx.scale(z,z);ctx.translate(-560,-860);tvset(540,820,860,520,t,{refl:()=>{reflRoom(t,0,1,0);ctx.save();ctx.translate(RCX-40,RCY+250);ctx.scale(1,1);walker(0,0,1,t,Object.assign({speed:0,look:0,scared:0.8},ME));ctx.restore()}});ctx.restore();heartbeat(t,0.5)},
  on:(lt,p,t)=>{const on=lt>0.7;den(t,{tv:on?1:0,lamp:0.3});tvset(540,820,860,520,t,{on,refl:()=>reflRoom(t,0,1,0)});walker(540,1880,1.5,t,Object.assign({speed:0,look:0,reach:on?0:1,scared:0.8},ME))},
  last:(lt,p,t,d,seg)=>{den(t,{tv:1,lamp:0});tvset(540,760,780,470,t,{on:1});couch(540,1300);ctx.save();ctx.translate(540,1250);ctx.scale(0.9,0.9);walker(0,0,1,t,Object.assign({speed:0,look:0,scared:0.5},ME));ctx.restore();const f=Math.sin(t*0.8)>0.92?1:0;if(f){ctx.fillStyle='rgba(0,0,0,0.85)';ctx.fillRect(160,535,780,470)}heartbeat(t,0.3);endCard(seg,t)},
};
const CAM={hook:[1.15,1.0],mirror:[1.0,1.05],list:[1.0,1.05],click:[1.0,1.06],reflect:[1.0,1.04],froze:[1.0,1.08],turn:[1.0,1.06],couch:[1.0,1.08],standing:[1.0,1.15],behind:[1.0,1.06],on:[1.0,1.08],last:[1.0,1.05]};
