// FearFiles: The Stairs — 13 stairs, then 14, then I never reach the bottom; something below counts back.
const ME={top:'#6a4a2a',topD:'#5a3a20',pants:'#2a2a34'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 104px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function stairs(t,n=13,dark=0,off=0){ctx.fillStyle='#0c0b10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#1e1a1c';ctx.fillRect(-100,-100,W+200,H+200);for(let i=0;i<n;i++){const k=(i+off)/n,y=1500-i*(1100/13)+off*80,w=lerp(760,360,i/16);ctx.fillStyle=`rgb(${74-i*3},${52-i*2},${36-i*2})`;ctx.fillRect(540-w/2,y-40,w,40);ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(540-w/2,y,w,8)}ctx.fillStyle='#2a2018';ctx.fillRect(100,-100,30,H+200);if(dark){ctx.fillStyle=`rgba(0,0,0,${dark})`;ctx.fillRect(-100,-100,W+200,H+200)}}
function counter(n,col=C.yel){ctx.fillStyle=col;ctx.font='900 140px "JetBrains Mono"';ctx.textAlign='center';ctx.shadowColor=col;ctx.shadowBlur=30;ctx.fillText(n,540,520);ctx.shadowBlur=0}
const SCN={
  hook:(lt,p,t,d,seg)=>{stairs(t,13,0.3);walker(540,1520,1.2,t,Object.assign({speed:0,look:0,scared:0.5},ME));heartbeat(t,0.15)},
  thirteen:(lt,p,t)=>{stairs(t,13,0.1);const k=clamp(lt/3,0,1);walker(540,lerp(1520,900,k),lerp(1.2,0.7,k),t,Object.assign({speed:0.8,look:0},ME));counter(Math.min(13,Math.floor(k*13)+1))},
  dark:(lt,p,t)=>{stairs(t,13,0.75);lightCone(540,1600,Math.PI,900,200,'255,240,200',0.12*Math.abs(Math.sin(t*2)));walker(540,lerp(1520,1100,clamp(lt/3,0,1)),1.1,t,Object.assign({speed:0.6,look:0,scared:0.6},ME))},
  count:(lt,p,t,d,seg)=>{const two=nth(seg)===1;stairs(t,two?18:13,0.75,two?(t*0.5)%1:0);counter(two?(lt<0.9?'15':'16'):'13',two?C.red:C.yel);heartbeat(t,two?0.45:0.2)},
  morning:(lt,p,t)=>{stairs(t,14,0);lightCone(900,-50,0.4,1400,500,'255,240,200',0.1);counter(lt<0.9?'13':'14',lt<0.9?C.yel:C.red);walker(820,1480,1.0,t,Object.assign({speed:0,look:-1,scared:lt>0.9?1:0},ME))},
  measure:(lt,p,t)=>{stairs(t,14,0.1);ctx.strokeStyle=C.yel;ctx.lineWidth=6;ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(880,1500);ctx.lineTo(880,1500-14*(1100/13));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=C.red;ctx.font='900 60px Inter';ctx.textAlign='center';ctx.fillText('+1',920,700)},
  down:(lt,p,t)=>{stairs(t,16,0.8,(t*0.4)%1);walker(540,1200,1.0,t,Object.assign({speed:0.6,look:0,scared:0.8,dir:-1},ME));heartbeat(t,0.35)},
  bottom:(lt,p,t)=>{stairs(t,22,0.85,(t*0.8)%1);ctx.fillStyle='#000';ctx.fillRect(-100,1300,W+200,700);heartbeat(t,0.45)},
  voice:(lt,p,t,d,seg)=>{stairs(t,22,0.9,(t*0.3)%1);ctx.fillStyle='#000';ctx.fillRect(-100,1200,W+200,800);for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,80,80,${0.5-0.12*i})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(540,1400,80+i*60+((t*60)%60),Math.PI*1.1,Math.PI*1.9);ctx.stroke()}if(nth(seg)===1)counter('17',C.red);heartbeat(t,0.55);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],thirteen:[1.0,1.05],dark:[1.0,1.06],count:[1.0,1.08],morning:[1.0,1.05],measure:[1.0,1.05],down:[1.0,1.06],bottom:[1.0,1.1],voice:[1.0,1.1]};
