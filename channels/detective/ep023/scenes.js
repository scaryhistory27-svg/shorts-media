const Y='#ffd23a',PINK='#ff5fa8',CY='#5fd4ff';
const BENNY={coat:'#ff7a2a',hair:'#6a3a1e',skin:'#f0c29a',iris:'#3a6a9a',pants:'#2a3a5a'};
const DOC={coat:'#f2f4f6',hair:'#2a2a2a',skin:'#c99a78',glasses:true,tie:'#2a6a9a'};
const talkNow=(seg,t)=>{const w=seg.words;return t>=w[0].s&&t<=w[w.length-1].s+0.3?1:0};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
const PATH=[[0,-520],[4,-430],[8,-330],[14,-265],[60,-215],[85,-190],[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0],[-120,-10],[-130,-120],[0,-140],[130,-120],[130,40],[40,70],[0,130]];
const PK=[0,0.05,0.1,0.15,0.3,0.35,0.42,0.48,0.54,0.6,0.66,0.72,0.77,0.82,0.86,0.9,0.95,0.98,1];
function along(k){k=clamp(k,0,1);let i=0;while(i<PK.length-2&&PK[i+1]<k)i++;const f=(k-PK[i])/Math.max(1e-6,PK[i+1]-PK[i]);return[lerp(PATH[i][0],PATH[i+1][0],f),lerp(PATH[i][1],PATH[i+1][1],f)]}
function xray(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  glow(0,-200,520,'rgba(95,212,255,A)',0.18);ctx.fillStyle='rgba(95,212,255,0.10)';ctx.strokeStyle='rgba(150,230,255,0.75)';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,-600,105,0,7);ctx.fill();ctx.stroke();rr(-48,-505,96,70,20);ctx.fill();rr(-200,-445,400,600,120);ctx.fill();ctx.stroke();
  // ribs + spine (soft)
  ctx.strokeStyle='rgba(220,245,255,0.25)';ctx.lineWidth=8;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,-380+i*38,150-i*8,26,0,Math.PI*0.05,Math.PI*0.95);ctx.stroke()}ctx.beginPath();ctx.moveTo(0,-440);ctx.lineTo(0,120);ctx.stroke();
  // esophagus
  ctx.strokeStyle='rgba(255,170,190,0.7)';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-520);ctx.quadraticCurveTo(8,-380,14,-262);ctx.stroke();
  // stomach
  const sq=o.squeeze?Math.sin(t*6)*6:0;ctx.fillStyle='rgba(255,140,160,0.55)';ctx.beginPath();ctx.ellipse(62,-205,100+sq,70-sq*0.5,0.35,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,210,0.9)';ctx.lineWidth=5;ctx.stroke();
  if(o.acid)for(let i=0;i<9;i++){const a=t*2+i*0.7;ell(62+Math.cos(a)*60,-200+Math.sin(a*1.3)*35,8,8,'rgba(170,255,120,0.75)')}
  // small intestine (zig-zag tube) + large intestine (frame)
  ctx.strokeStyle='rgba(255,190,150,0.7)';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(85,-190);[[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0]].forEach(p=>ctx.lineTo(p[0],p[1]+(o.squeeze?Math.sin(t*5+p[1])*3:0)));ctx.stroke();
  ctx.strokeStyle='rgba(230,160,110,0.75)';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-120,-10);ctx.lineTo(-130,-120);ctx.lineTo(0,-140);ctx.lineTo(130,-120);ctx.lineTo(130,40);ctx.lineTo(40,70);ctx.lineTo(0,130);ctx.stroke();
  // gum
  if(o.k!=null){const [gx,gy]=along(o.k);glow(gx,gy,70,'rgba(255,95,168,A)',0.8);sph(gx,gy,o.gr||24,PINK)}
  ctx.restore()}
function meter(lab,val,t,col=PINK){ctx.save();const x=660,y=480;rr(x,y,380,120,24);ctx.fillStyle='rgba(8,16,30,0.82)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#9fb8cc';ctx.font='800 26px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText(lab,x+22,y+44);
  ctx.fillStyle=col;ctx.font='900 40px Inter';ctx.fillText(val,x+22,y+96);ell(x+350,y+30,8,8,Math.floor(t*2)%2?col:'#333');ctx.restore()}
function timerBox(txt){ctx.save();ctx.font='900 58px "JetBrains Mono"';ctx.textAlign='center';const w=ctx.measureText(txt).width+60;rr(540-w/2,1120,w,96,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=Y;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=Y;ctx.fillText(txt,540,1188);ctx.restore()}
function labBg(t){ctx.fillStyle='#071222';ctx.fillRect(-200,-200,W+400,H+400);ctx.strokeStyle='rgba(95,212,255,0.08)';ctx.lineWidth=2;for(let i=-2;i<14;i++){ctx.beginPath();ctx.moveTo(i*90+((t*20)%90),0);ctx.lineTo(i*90+((t*20)%90),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*150);ctx.lineTo(W,i*150);ctx.stroke()}}
function kitchen(t){layer(3,()=>{room3(t,{wall:'#e8d9c0',floor:'#a8875a',back:[220,420,860,1060]});box3(240,820,600,240,60,'#c8d4dc',{dx:0,dy:-0.4});ctx.fillStyle='#8aa8bc';ctx.fillRect(260,840,560,30);ctx.fillStyle='#6a8aa0';ctx.fillRect(300,520,200,200);ctx.fillStyle='#bfe4ff';ctx.fillRect(310,530,180,180)},1.5);layer(1.6,()=>pendant(540,300,t))}
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.6){const k=t-last-0.6,a=ease(clamp(k/0.4,0,1));ctx.fillStyle=`rgba(6,12,24,${0.86*a})`;ctx.fillRect(-200,-200,W+400,H+400);
  ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';const sc=lerp(1.6,1,ease(clamp(k/0.3,0,1)));ctx.translate(540,860);ctx.scale(sc,sc);ctx.font='900 92px Inter';ctx.fillStyle=Y;ctx.shadowColor=Y;ctx.shadowBlur=30;ctx.fillText(TL.endTitle,0,0);ctx.restore();
  ctx.save();ctx.globalAlpha=ease(clamp((k-0.5)/0.4,0,1));ctx.textAlign='center';ctx.font='800 44px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,960);ctx.font='800 36px "JetBrains Mono"';ctx.fillStyle=CY;ctx.fillText('+ SUBSCRIBE TO SURVIVE THE NEXT ONE',540,1060);ctx.restore()}};
function sign3(x,y,w,h,lines,t){box3(x,y,w,h,14,'#e8e0cc',{dx:-0.3,dy:-0.4});ctx.fillStyle='#2a2620';ctx.textAlign='center';let yy=y+18;lines.forEach(([txt,size,col])=>{yy+=size+12;ctx.fillStyle=col||'#2a2620';ctx.font=`900 ${size}px "JetBrains Mono"`;ctx.fillText(txt,x+w/2,yy)})}



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function water(t,lvl,a=0.75){const y=1240-lvl;ctx.fillStyle=`rgba(40,80,110,${a})`;ctx.beginPath();ctx.moveTo(-200,y);for(let x=-200;x<=1280;x+=40)ctx.lineTo(x,y+Math.sin(x*0.02+t*3)*8);ctx.lineTo(1280,2000);ctx.lineTo(-200,2000);ctx.fill();ctx.fillStyle='rgba(180,220,255,0.3)';ctx.fillRect(-200,y,W+400,5)}
function basement(t,lvl=0,spark=0){layer(3,()=>{room3(t,{wall:'#4a4a44',floor:'#3a3832',ceil:'#24241e',back:[200,420,880,1040]});ctx.fillStyle='#d8d8d0';rr(250,880,180,240,10);ctx.fill();ctx.fillStyle='#8a8a84';ell(340,990,60,60,'#8a8a84');ctx.fillStyle='#c8c8c0';rr(740,960,60,80,8);ctx.fill();ell(760,990,6,10,'#222');ell(780,990,6,10,'#222');if(spark&&Math.sin(t*25)>0.3){glow(770,1000,90,'rgba(160,220,255,A)',0.9);ctx.strokeStyle='#e8f6ff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(770,1000);ctx.lineTo(800,960);ctx.lineTo(790,940);ctx.stroke()}},1.5);ell(540,330,30,30,'#fff8d8');glow(540,330,240,'rgba(255,240,200,A)',0.35);water(t,lvl)}
function breaker(x,y,t,k){box3(x-170,y-240,340,480,30,'#8a8a90',{dx:-0.3,dy:-0.4});for(let i=0;i<6;i++){const on=i===2?k<0.5:1;ctx.fillStyle='#2a2a30';ctx.fillRect(x-120,y-200+i*70,240,50);ctx.fillStyle=on?'#ffd23a':'#3a3a40';ctx.fillRect(on?x-110:x+30,y-195+i*70,80,40)}ctx.fillStyle='#fff';ctx.font='900 30px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('MAIN',x,y+270)}
function stairsUp(t,k){ctx.fillStyle='#24241e';ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<9;i++){ctx.fillStyle=`rgb(${80-i*4},${66-i*3},${50-i*2})`;ctx.fillRect(200+i*28,1200-i*80,680-i*56,40)}toon(lerp(560,480,k),lerp(1260,700,k),lerp(1.0,0.7,k),t,{...BENNY,walk:1,look:-0.3});water(t,120)}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);basement(t,lerp(80,200,clamp(lt/2,0,1)),1);toon(560,1180,1.05,t,{...BENNY,look:0.6,brow:'sad'});timerBox('11:48 PM');meter('WATER','RISING',t,'#5fd4ff');capShade()},
  rain:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#0a0e18');g.addColorStop(1,'#1a2232');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);box3(240,640,600,480,50,'#3a3a44',{dx:-0.3,dy:-0.4});ctx.fillStyle='#ffd88a';ctx.fillRect(320,720,120,100);ctx.strokeStyle='rgba(180,210,240,0.6)';ctx.lineWidth=3;for(let i=0;i<120;i++){const x=(i*97+t*300)%1300-100,y=(i*151+t*1400)%1900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-10,y+40);ctx.stroke()}water(t,60);meter('RAIN','6 HOURS',t,CY);capShade()},
  step:(lt,p,t)=>{basement(t,180,1);const k=clamp(lt/2,0,1);toon(lerp(560,480,k),lerp(1180,1240,k),1.05,t,{...BENNY,walk:1,look:0.5});meter('MOST PEOPLE','WADE IN',t,Y);capShade()},
  mistake:(lt,p,t)=>{basement(t,180,1);toon(480,1240,1.05,t,{...BENNY,look:0.5});if(lt>0.5)bigX(480,860,1.2,t);meter('WADE IN?','NO ✗',t,'#ff5a5a');capShade()},
  outlet:(lt,p,t)=>{basement(t,lerp(150,260,clamp(lt/2,0,1)),1);meter('OUTLETS','UNDERWATER',t,'#ff5a5a');capShade()},
  current:(lt,p,t)=>{labBg(t);water(t,500,0.6);for(let i=0;i<10;i++){const a=t*3+i*0.63,r=(t*160+i*40)%420;ctx.strokeStyle=`rgba(200,240,255,${1-r/420})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(540,1000,r,a,a+0.5);ctx.stroke()}meter('WATER','LIVE CURRENT',t,'#ff5a5a')},
  heart:(lt,p,t)=>{labBg(t);const b=Math.abs(Math.sin(t*7));glow(540,760,200,'rgba(255,90,90,A)',0.4+0.3*b);ell(540,760,90+b*14,100+b*14,'#ff5a6a');meter('HEART','140 BPM ↑',t,'#ff5a5a')},
  up:(lt,p,t)=>{stairsUp(t,clamp(lt/2.5,0,1));meter('STAY','ON THE STAIRS',t,'#aaff78');capShade()},
  breaker:(lt,p,t)=>{ctx.fillStyle='#2a2a2e';ctx.fillRect(-200,-200,W+400,H+400);breaker(540,780,t,clamp(lt/1.5,0,1));meter('ONLY IF','DRY TO REACH',t,Y)},
  call:(lt,p,t)=>{ctx.fillStyle='#1a1e28';ctx.fillRect(-200,-200,W+400,H+400);toon(380,1260,1.05,t,{...BENNY,look:0.6,armR:-2.0,talk:Math.floor(t*5)%2});phone(720,760,0.7,0.1,()=>{ctx.fillStyle='#0a1a24';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#7ad4ff';ctx.font='900 46px Inter';ctx.textAlign='center';ctx.fillText('POWER',0,-60);ctx.fillText('COMPANY',0,0);ell(0,180,60,60,Math.floor(t*3)%2?'#2a9ad4':'#1a5a8a')});meter('CALL','UTILITY ✓',t,'#aaff78');capShade()},
  gen:(lt,p,t)=>{basement(t,0,0);box3(600,900,240,200,40,'#d8a020',{dx:-0.3,dy:-0.4});bigX(720,980,1.0,t);meter('GENERATOR','NEVER INSIDE',t,'#ff5a5a');capShade()},
  rise:(lt,p,t)=>{stairsUp(t,1);water(t,lerp(120,320,clamp(lt/2,0,1)));meter('IF IT RISES','GET OUT ✓',t,'#aaff78');capShade()},
  ask:(lt,p,t,d,seg)=>{ctx.fillStyle='#1a1e28';ctx.fillRect(-200,-200,W+400,H+400);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],rain:[1.0,1.05],step:[1.0,1.05],mistake:[1.0,1.05],outlet:[1.0,1.06],current:[1.0,1.06],heart:[1.0,1.05],up:[1.0,1.05],breaker:[1.0,1.05],call:[1.0,1.05],gen:[1.0,1.05],rise:[1.0,1.05],ask:[1.05,1.0]};
