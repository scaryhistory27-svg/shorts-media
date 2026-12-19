// FearFiles: Occupied — smart thermostat says 2 people home, I live alone; motion sensors light up room by room toward my bedroom; my profile flips from Owner to Guest; now it says 1 person home.
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
const ME={top:'#2e6a5a',topD:'#1e4e42',pants:'#22262e'};
const ROOMS={BEDROOM:[-160,-250,150,150],HALLWAY:[0,-250,160,150],KITCHEN:[-160,-90,150,150],LIVING:[0,-90,160,150],BASEMENT:[-160,70,320,130]};
function appUI(t,o={}){ctx.fillStyle='#0d1118';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#8fd0ff';ctx.font='800 22px Inter';ctx.textAlign='left';ctx.fillText('Hearth',-150,-320);
  ctx.fillStyle=o.occ===1?'#ff5a5a':'#fff';ctx.font='900 40px Inter';ctx.fillText((o.occ||2)+' HOME',-150,-276);
  for(const k in ROOMS){const r=ROOMS[k];const on=(o.on||[]).includes(k);const a=on?0.55+0.45*Math.abs(Math.sin(t*5)):0;ctx.fillStyle=on?`rgba(255,90,60,${a*0.6})`:'#161c28';ctx.fillRect(r[0]+4,r[1]+4,r[2]-8,r[3]-8);ctx.strokeStyle=on?'#ff6a4a':'#2c3648';ctx.lineWidth=3;ctx.strokeRect(r[0]+4,r[1]+4,r[2]-8,r[3]-8);
    ctx.fillStyle=on?'#fff':'#5a6a80';ctx.font='700 15px "JetBrains Mono"';ctx.fillText(k,r[0]+14,r[1]+28);if(on&&o.times&&o.times[k]){ctx.font='800 18px "JetBrains Mono"';ctx.fillText(o.times[k],r[0]+14,r[1]+r[3]-20)}}
  if(o.me)ell(-85,-170,12,12,'#4ad0ff');
  ctx.fillStyle='#1a2230';rr(-160,240,320,110,16);ctx.fill();ctx.fillStyle='#8a9ab0';ctx.font='700 18px Inter';ctx.fillText('YOU',-140,276);ctx.fillStyle=o.guest?'#ff5a5a':'#6aff9a';ctx.font='900 34px Inter';ctx.fillText(o.guest?'GUEST':'OWNER',-140,320)}
function bedroom(t,o={}){ctx.fillStyle='#090b12';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#10131c';ctx.fillRect(-100,1150,W+200,800);
  ctx.fillStyle='#1a1e2a';ctx.fillRect(700,420,300,720);ctx.strokeStyle='#262b3a';ctx.lineWidth=12;ctx.strokeRect(700,420,300,720);ell(730,800,10,10,'#3a3f50');
  const sl=o.shadow||0;if(sl){ctx.fillStyle=`rgba(255,200,140,0.35)`;ctx.fillRect(706,1132,288,8);ctx.fillStyle='#000';ctx.fillRect(800,1130,70*sl,12)}
  ctx.fillStyle='#262a3a';rr(-40,1000,640,230,30);ctx.fill();ctx.fillStyle='#3a4060';rr(-40,960,640,120,40);ctx.fill();ctx.fillStyle='#d8dde8';rr(0,930,200,90,30);ctx.fill();
  ctx.save();ctx.translate(560,560);ell(0,0,70,70,'#16191f');ell(0,0,62,62,o.thermo?`rgba(60,150,255,${0.5+0.3*Math.sin(t*3)})`:'#0c0e12');if(o.thermo){glow(0,0,220,'rgba(60,150,255,A)',0.35);ctx.fillStyle='#fff';ctx.font='800 40px Inter';ctx.textAlign='center';ctx.fillText(o.deg||'68°',0,14)}ctx.restore()}
function lyingMe(t,o={}){ctx.save();ctx.translate(250,950);const b=Math.sin(t*(o.fast?5:1.6))*3;ell(-40,-10+b*0.3,48,52,'#e0b48c');ctx.fillStyle='#1e1a18';ctx.beginPath();ctx.ellipse(-50,-40,54,30,0,Math.PI,0);ctx.fill();ell(-55,-12,7,o.wide?9:5,'#111');ell(-25,-12,7,o.wide?9:5,'#111');ctx.fillStyle='#4a5a8a';rr(-10,10+b,300,90,40);ctx.fill();
  if(o.phone){ctx.save();ctx.translate(-120,60);ctx.rotate(-0.4);ctx.fillStyle='#111';rr(-30,-55,60,110,10);ctx.fill();ctx.fillStyle='#7ab8ff';rr(-24,-48,48,96,6);ctx.fill();glow(0,0,200,'rgba(120,180,255,A)',0.25);ctx.restore()}ctx.restore()}
function breathPuff(x,y,t){const k=(t*0.8)%1;for(let i=0;i<3;i++)ell(x-k*90-i*30,y-k*40-i*12,20+k*40+i*10,14+k*24,`rgba(230,240,255,${(1-k)*0.35})`)}
const SCN={
  hook:(lt,p,t)=>{ctx.fillStyle='#06080c';ctx.fillRect(-100,-100,W+200,H+200);phone(540,790,1.2,Math.sin(t*0.8)*0.02,()=>appUI(t,{occ:2,on:[]}));heartbeat(t,0.15)},
  app:(lt,p,t)=>{bedroom(t);walker(moveAlong(clamp(lt/2.2,0,1),980,620),1300,1.15,t,Object.assign({speed:lt<2.2?1:0,dir:-1,look:-1,reach:lt>2.2?1:0},ME));phone(300,560,0.75,0.05,()=>appUI(t,{occ:2}))},
  bed:(lt,p,t)=>{bedroom(t,{shadow:lt>1.3&&lt<1.8?1:0});lyingMe(t,{phone:1});const f=lt>2?1:0;if(f){ctx.fillStyle='rgba(255,90,60,0.12)';ctx.fillRect(-100,-100,W+200,H+200)}},
  plan:(lt,p,t,d,seg)=>{ctx.fillStyle='#06080c';ctx.fillRect(-100,-100,W+200,H+200);const n=nth(seg);const on=n?['KITCHEN']:['BASEMENT'];phone(540,790,1.2,0,()=>appUI(t,{occ:2,on,me:1,times:{BASEMENT:'11:02 PM',KITCHEN:'11:04 PM'}}));if(n){ctx.strokeStyle='#ff5a5a';ctx.lineWidth=6;ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(400,880);ctx.lineTo(400,720);ctx.stroke();ctx.setLineDash([])}},
  still:(lt,p,t)=>{bedroom(t,{shadow:0});lyingMe(t,{phone:1,wide:1,fast:1});heartbeat(t,0.4)},
  door:(lt,p,t)=>{bedroom(t,{shadow:ease(clamp(lt/1.5,0,1))});const k=lt>1.2?1:0;ctx.save();ctx.translate(850,1136);ctx.fillStyle='#000';for(const x of[-40,30])ctx.fillRect(x*k-20,-6,40,14);ctx.restore();lyingMe(t,{wide:1,fast:1});heartbeat(t,0.5)},
  thermo:(lt,p,t)=>{bedroom(t,{thermo:lt>0.6?1:0,deg:'68°'});lyingMe(t,{wide:1});if(lt>0.6){ctx.fillStyle='#8fd0ff';ctx.font='800 36px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('WELCOME HOME',560,720)}},
  guest:(lt,p,t,d)=>{ctx.fillStyle='#06080c';ctx.fillRect(-100,-100,W+200,H+200);phone(540,790,1.2,0,()=>appUI(t,{occ:2,on:['HALLWAY'],me:1,guest:lt>d-1.1,times:{HALLWAY:'11:06 PM'}}));heartbeat(t,0.45)},
  breath:(lt,p,t)=>{bedroom(t,{thermo:1,deg:Math.round(lerp(68,51,clamp(lt/3,0,1)))+'°'});lyingMe(t,{wide:1});breathPuff(170,950,t);ctx.fillStyle='#8fd0ff';ctx.font='900 44px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('HEAT: OFF',560,720)},
  one:(lt,p,t,d,seg)=>{ctx.fillStyle='#06080c';ctx.fillRect(-100,-100,W+200,H+200);phone(540,790,1.2,0,()=>appUI(t,{occ:1,on:lt>1.5?['BEDROOM']:[],guest:1}));heartbeat(t,0.5);endCard(seg,t)},
};
const CAM={hook:[1.12,1.0],app:[1.0,1.05],bed:[1.0,1.08],plan:[1.0,1.06],still:[1.0,1.1],door:[1.0,1.12],thermo:[1.0,1.08],guest:[1.0,1.06],breath:[1.0,1.1],one:[1.0,1.12]};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
