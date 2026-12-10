const ME={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// FearFiles: The Second Toothbrush — a wet toothbrush that isn't mine keeps coming back; the night camera shows me brushing at 4:40.
const MIR={x:290,y:420,w:500,h:440};
function bath(t,o={}){const {light=1,fog=0}=o;ctx.fillStyle='#0e1418';ctx.fillRect(-100,-100,W+200,H+200);
  // tiles
  ctx.fillStyle=light?'#2c3a40':'#151c20';ctx.fillRect(-100,200,W+200,1100);ctx.strokeStyle=light?'rgba(255,255,255,0.06)':'rgba(255,255,255,0.03)';ctx.lineWidth=3;for(let x=-100;x<W+100;x+=90){ctx.beginPath();ctx.moveTo(x,200);ctx.lineTo(x,1300);ctx.stroke()}for(let y=200;y<1300;y+=90){ctx.beginPath();ctx.moveTo(-100,y);ctx.lineTo(W+100,y);ctx.stroke()}
  ctx.fillStyle='#1a2226';ctx.fillRect(-100,1300,W+200,800);
  // mirror
  ctx.fillStyle='#8a9aa4';rr(MIR.x-14,MIR.y-14,MIR.w+28,MIR.h+28,16);ctx.fill();ctx.fillStyle=light?'#3a4c56':'#141c22';ctx.fillRect(MIR.x,MIR.y,MIR.w,MIR.h);
  ctx.fillStyle='rgba(255,255,255,0.06)';ctx.beginPath();ctx.moveTo(MIR.x,MIR.y);ctx.lineTo(MIR.x+180,MIR.y);ctx.lineTo(MIR.x,MIR.y+180);ctx.fill();
  if(o.refl){ctx.save();ctx.beginPath();ctx.rect(MIR.x,MIR.y,MIR.w,MIR.h);ctx.clip();ctx.globalAlpha=0.75;o.refl();ctx.restore()}
  if(fog>0){ctx.save();ctx.beginPath();ctx.rect(MIR.x,MIR.y,MIR.w,MIR.h);ctx.clip();for(let i=0;i<14;i++){glow(MIR.x+((i*97)%MIR.w),MIR.y+((i*151)%MIR.h),140,'rgba(220,230,235,A)',0.35*fog)}ctx.restore()}
  // sink
  ctx.fillStyle='#d8dcdc';rr(240,920,600,90,30);ctx.fill();ctx.fillStyle='#b8bcbc';ctx.fillRect(470,1010,140,290);ctx.fillStyle='#9aa';rr(510,880,60,50,10);ctx.fill();
  // lamp above mirror
  if(light){glow(540,370,380,'rgba(255,240,210,A)',0.3*life.flicker(t));ctx.fillStyle='#fff6e0';rr(420,360,240,24,10);ctx.fill()}else{ctx.fillStyle='#444';rr(420,360,240,24,10);ctx.fill()}}
function cup(x,y,n,t,o={}){ctx.fillStyle='#4a8aa8';rr(x-40,y-90,80,90,12);ctx.fill();const cols=['#e84a4a','#e84a4a'];for(let i=0;i<n;i++){const lift=(i===1&&o.lift)?o.lift:0;brush(x-14+i*28,y-90-lift*260,(-0.12+i*0.24)*(1-lift),cols[i],o.wet&&i===1)}}
function brush(x,y,rot,col,wet){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;rr(-7,-150,14,170,7);ctx.fill();ctx.fillStyle='#f4f4f4';rr(-9,-190,18,46,4);ctx.fill();ctx.fillStyle='#aee6ff';ctx.fillRect(-9,-186,8,40);if(wet){for(let i=0;i<3;i++)ell(4,-140+i*30+((Date.now?0:0)),3,5,'rgba(170,220,255,0.9)')}ctx.restore()}
function nightCam(t,lt){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(140,255,150,1)';ctx.fillRect(-100,-100,W+200,H+200);ctx.restore();ctx.fillStyle='rgba(0,0,0,0.12)';for(let y=0;y<H;y+=6)ctx.fillRect(0,y,W,2);
  ctx.fillStyle='#fff';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText('CAM · BATHROOM',60,1200);ctx.textAlign='right';ctx.fillText('04:40:'+String(Math.floor(lt)%60).padStart(2,'0'),1020,1200);if(Math.floor(t*2)%2){ell(80,1150,12,12,'#ff3a3a')}}
function feet(t,a){ctx.save();ctx.globalAlpha=a;for(let i=0;i<4;i++){const x=600+i*90,y=1180+(i%2)*30;ctx.fillStyle='rgba(120,170,190,0.35)';ctx.beginPath();ctx.ellipse(x,y,22,40,0.3,0,7);ctx.fill()}ctx.restore()}
const ME2={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const SCN={
  hook:(lt,p,t)=>{bath(t);const z=1+0.4*ease(clamp(lt/2.6,0,1));ctx.save();ctx.translate(700,920);ctx.scale(z,z);ctx.translate(-700,-920);cup(700,920,2,t,{wet:1});ctx.restore();heartbeat(t,0.15)},
  alone:(lt,p,t)=>{bath(t);cup(700,920,2,t,{wet:1});const k=ease(clamp(lt/2,0,1));walker(lerp(1150,880,k),1290,1.1,t,Object.assign({speed:k<1?1:0,look:-1,dir:-1},ME2));feet(t,0.6)},
  same:(lt,p,t)=>{ctx.fillStyle='#101418';ctx.fillRect(-100,-100,W+200,H+200);const i=Math.min(2,Math.floor(lt/1.1));ctx.save();ctx.translate(540,1000);ctx.scale(2.4,2.4);brush(-60,0,0,'#e84a4a');brush(60,0,0,'#e84a4a',1);ctx.restore();ctx.strokeStyle=C.yellow;ctx.lineWidth=6;const R=[[540,560,330,90],[540,800,330,240],[540,560,330,90]][i];if(i===2){ctx.strokeStyle=C.red;ctx.beginPath();ctx.arc(684,560,70,0,7);ctx.stroke()}else ctx.strokeRect(R[0]-R[2],R[1]-R[3],R[2]*2,R[3]*2)},
  trash:(lt,p,t)=>{bath(t,{light:0.6});cup(700,920,1,t);const k=ease(clamp(lt/1.6,0,1));walker(lerp(820,260,k),1290,1.1,t,Object.assign({speed:1,look:-1,dir:-1,reach:1},ME2));ctx.fillStyle='#3a4448';rr(60,1150,140,160,16);ctx.fill()},
  back:(lt,p,t)=>{bath(t);const z=1+0.5*ease(clamp(lt/1.4,0,1));ctx.save();ctx.translate(700,880);ctx.scale(z,z);ctx.translate(-700,-880);cup(700,920,2,t,{wet:1});ctx.restore();walker(200,1290,1.1,t,Object.assign({speed:0,look:1,scared:0.7},ME2));heartbeat(t,0.35)},
  record:(lt,p,t)=>{bath(t,{light:0});cup(700,920,2,t);phone(250,1250,0.55,-0.15,()=>{ctx.fillStyle='#1a2a1a';ctx.fillRect(-120,-220,240,440);ell(0,-120,16,16,Math.floor(t*2)%2?'#ff3a3a':'#3a0a0a');ctx.fillStyle='#fff';ctx.font='800 30px Inter';ctx.textAlign='center';ctx.fillText('REC',0,-60)})},
  light:(lt,p,t)=>{const on=lt>0.9;bath(t,{light:on?1:0});cup(700,920,2,t);nightCam(t,lt);if(on&&lt<1.1){ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fillRect(-100,-100,W+200,H+200)}},
  fog:(lt,p,t)=>{bath(t,{fog:ease(clamp(lt/2.4,0,1))});cup(700,920,2,t);nightCam(t,lt+4);heartbeat(t,0.3)},
  lift:(lt,p,t)=>{bath(t,{fog:0.6});cup(700,920,2,t,{lift:jerky(clamp(lt/2,0,1),6,4)});nightCam(t,lt+8);heartbeat(t,0.4)},
  reflection:(lt,p,t)=>{bath(t,{fog:0.35,refl:()=>{ctx.save();ctx.translate(540,1190);ctx.scale(1.55,1.55);walker(0,0,1,t,Object.assign({speed:0,look:0,reach:1},ME2));ctx.restore();ctx.save();ctx.translate(600,735);ctx.rotate(-0.6+Math.sin(t*14)*0.25);brush(0,0,0,'#e84a4a');ctx.restore()}});cup(700,920,1,t);nightCam(t,lt+12);heartbeat(t,0.5)},
  last:(lt,p,t,d,seg)=>{ctx.fillStyle='#070a10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#1a2030';rr(120,1080,840,200,30);ctx.fill();ctx.fillStyle='#d8d4cc';rr(160,1020,240,90,30);ctx.fill();ell(280,1010,46,40,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(280,996,46,Math.PI,2*Math.PI);ctx.fill();ctx.fillStyle='#3a4a6a';rr(360,1040,580,120,40);ctx.fill();
    const op=Math.sin(t*0.9)>0.7;if(op){ctx.fillStyle='rgba(255,240,210,0.2)';ctx.fillRect(820,500,10,560)}heartbeat(t,0.3);endCard(seg,t)},
};
const CAM={hook:[1.15,1.0],alone:[1.0,1.05],same:[1.0,1.04],trash:[1.0,1.05],back:[1.0,1.0],record:[1.0,1.06],light:[1.0,1.05],fog:[1.0,1.08],lift:[1.0,1.08],reflection:[1.0,1.1],last:[1.0,1.05]};
