const ME={top:'#4a5a6a',topD:'#3a4a5a',pants:'#2a2a34'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 116px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function bedroom(t){ctx.fillStyle='#090a10';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#141624';ctx.fillRect(-100,-100,W+200,1120);ctx.fillStyle='#1d1814';ctx.fillRect(-100,1020,W+200,H);ctx.fillStyle='#1a1e2c';rr(640,420,240,600,6);ctx.fill();ell(840,720,10,10,'#5a5a6a');lightCone(760,400,0.2,700,300,'120,140,220',0.05)}
function bedS(x,y){ctx.fillStyle='#2a2e44';rr(x-300,y-110,600,170,24);ctx.fill();ctx.fillStyle='#d8dce8';rr(x-270,y-160,200,70,26);ctx.fill();ell(x-170,y-150,46,40,'#e8c8a8');ctx.fillStyle='#4a5a6a';rr(x-120,y-150,380,70,30);ctx.fill()}
// FearFiles: The Thump — my rabbit thumps at the closet every night (rabbits thump to warn); something was behind the coats; tonight he thumps at me.
function rabbit(x,y,s,t,o={}){const th=o.thump?Math.max(0,Math.sin(t*o.thump*Math.PI*2)):0,j=th>0.9?-14:0;ctx.save();ctx.translate(x,y+j);ctx.scale(s*(o.dir||1),s);
  ell(0,-70,110,70,'#cfc6b8');ell(-90,-30,46,40,'#bfb5a6');ctx.save();ctx.translate(-90,0);ctx.rotate(th>0.9?0.35:0);ell(-10,8,56,16,'#b5ab9c');ctx.restore();ell(-120,-90,22,22,'#f2eee8');
  ell(90,-120,60,54,'#cfc6b8');const ea=o.alert?0:0.5;[[70,-1],[100,1]].forEach(([ex,k])=>{ctx.save();ctx.translate(ex,-165);ctx.rotate(-0.15*k+ea*(k>0?0.6:0.3)+Math.sin(t*3+ex)*0.04);ell(0,-70,18,72,'#cfc6b8');ell(0,-70,9,56,'#e8b8b0');ctx.restore()});
  ell(130,-130,9,10,'#111');ell(133,-133,3,3,'#fff');ell(148,-108,7,5,'#d89a9a');if(o.shake)ctx.translate(Math.sin(t*40)*2,0);ell(40,-20,20,12,'#b5ab9c');ctx.restore();
  if(th>0.9){ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=4;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x-90*s*(o.dir||1),y+10,30+i*24,Math.PI*1.05,Math.PI*1.95);ctx.stroke()}}}
function closet(x,y,t,k,o={}){ctx.fillStyle='#22263a';rr(x-200,y-640,400,640,6);ctx.fill();ctx.fillStyle='#05060a';ctx.fillRect(x-180,y-620,360,620);
  if(k>0){ctx.strokeStyle='#5a5a6a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-170,y-560);ctx.lineTo(x+170,y-560);ctx.stroke();const cols=['#3a2a2a','#2a3a4a','#4a3a24','#2e2e38'];for(let i=0;i<4;i++){const cx=x-120+i*80+Math.sin(t*1.3+i)*(o.sway?6:1);ctx.fillStyle=cols[i];ctx.beginPath();ctx.moveTo(cx-34,y-550);ctx.lineTo(cx+34,y-550);ctx.lineTo(cx+44,y-230);ctx.lineTo(cx-44,y-230);ctx.fill()}
    if(o.fig){const a=o.fig;glow(x+10,y-420,170,'rgba(150,170,255,A)',0.18*a);ctx.globalAlpha=a;ctx.fillStyle='#010103';ell(x+10,y-470,40,48,'#010103');ctx.fillRect(x-32,y-425,84,400);ctx.globalAlpha=1}
    ctx.fillStyle='#2e3346';ctx.save();ctx.translate(x-180,y-620);ctx.scale(1-k*0.85,1);ctx.fillRect(0,0,180,620);ctx.restore();ctx.save();ctx.translate(x+180,y-620);ctx.scale(-(1-k*0.85),1);ctx.fillRect(0,0,180,620);ctx.restore()}
  else{ctx.fillStyle='#2e3346';ctx.fillRect(x-180,y-620,178,620);ctx.fillRect(x+2,y-620,178,620);ell(x-20,y-300,8,8,'#8a8a9a');ell(x+20,y-300,8,8,'#8a8a9a')}}
function clockR(t,txt){clock(txt,880,330,48,'#ff3a3a',t,'AM')}
const SCN={
  hook:(lt,p,t)=>{bedroom(t);closet(760,1060,t,0);rabbit(330,1250,1.15,t,{thump:0.9,alert:1,dir:1});heartbeat(t,0.15)},
  warn:(lt,p,t)=>{ctx.fillStyle='#0a0a10';ctx.fillRect(-100,-100,W+200,H+200);lightCone(540,200,0.35,1100,500,'200,210,255',0.06);rabbit(500,1200,2.2,t,{thump:1.1,alert:1,dir:1})},
  nightly:(lt,p,t)=>{bedroom(t);closet(760,1060,t,0);bedS(300,1260);rabbit(470,1300,0.8,t,{thump:0.8,alert:1,dir:1});clockR(t,'2:40')},
  check:(lt,p,t)=>{bedroom(t);const k=ease(clamp(lt/1.2,0,1));closet(600,1060,t,k,{sway:1});walker(lerp(1000,820,ease(clamp(lt/2,0,1))),1450,1.6,t,Object.assign({speed:lt<2?1:0,look:-1,reach:k},ME))},
  open:(lt,p,t)=>{bedroom(t);closet(760,1060,t,1,{sway:0});bedS(300,1260);ell(300,1110,46,40,'#e8c8a8');rabbit(470,1300,0.8,t,{alert:1,dir:1});clockR(t,'2:40')},
  hide:(lt,p,t)=>{bedroom(t);closet(760,1060,t,1);bedS(300,1260);const k=ease(clamp(lt/1.5,0,1));rabbit(lerp(470,260,k),1300+k*40,0.8-0.2*k,t,{thump:lt<0.6?2:0,alert:1,dir:-1,shake:1});heartbeat(t,0.35)},
  breath:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,1250);ctx.scale(1.6,1.6);closet(0,0,t,1,{sway:1});ctx.restore();for(let i=0;i<5;i++){const f=(t*0.5+i/5)%1;ctx.fillStyle=`rgba(200,210,255,${0.08*(1-f)})`;ell(560+f*60,640-f*40,30+f*90,20+f*50,`rgba(200,210,255,${0.08*(1-f)})`)}heartbeat(t,0.5)},
  behind:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,1250);ctx.scale(1.6,1.6);closet(0,0,t,1,{sway:1,fig:ease(clamp((lt-0.3)/1.0,0,1))});ctx.restore();heartbeat(t,0.6)},
  slam:(lt,p,t)=>{bedroom(t);closet(760,1060,t,lt<0.25?1-lt*4:0);walker(620,1450,1.6,t,Object.assign({speed:0,look:1,reach:1,scared:0.8},ME));clockR(t,'5:58')},
  morning:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#3a4256');g.addColorStop(1,'#5a5a66');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#3a3430';ctx.fillRect(-100,1020,W+200,H);lightCone(200,0,0.3,1200,600,'255,230,190',0.12);const k=ease(clamp(lt/1.2,0,1));closet(700,1060,t,k);walker(380,1450,1.6,t,Object.assign({speed:0,look:1,reach:0.6},ME))},
  tonight:(lt,p,t)=>{bedroom(t);closet(760,1060,t,0);bedS(300,1260);rabbit(560,1300,0.85,t,{alert:1,dir:1});clockR(t,'2:40')},
  atme:(lt,p,t,d,seg)=>{bedroom(t);closet(860,1060,t,0);bedS(300,1260);ell(140,1080,46,40,'#e8c8a8');rabbit(620,1300,0.95,t,{thump:1.2,alert:1,dir:-1});heartbeat(t,0.6);endCard(seg,t)}
};
const CAM={hook:[1.1,1.0],warn:[1.0,1.06],nightly:[1.0,1.04],check:[1.0,1.04],open:[1.0,1.05],hide:[1.0,1.06],breath:[1.0,1.08],behind:[1.05,1.15],slam:[1.0,1.04],morning:[1.0,1.03],tonight:[1.0,1.04],atme:[1.0,1.08]};
