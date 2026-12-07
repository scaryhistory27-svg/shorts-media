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
function stormSky(t,dark=0.3){const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#1a2a1e');g.addColorStop(1,'#4a5a3a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<6;i++){ctx.fillStyle=`rgba(20,26,22,${0.5+dark*0.3})`;ell(((i*260+t*40)%1500)-200,200+i*40,320,90,`rgba(20,26,22,${0.5+dark*0.3})`)}}
function funnel(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<14;i++){const yy=-i*50,w=30+i*i*1.6,sh=Math.sin(t*3+i*0.5)*20;ctx.fillStyle=`rgba(40,46,40,${0.85-i*0.03})`;ctx.beginPath();ctx.ellipse(sh,yy,w,18,0,0,7);ctx.fill()}for(let i=0;i<20;i++){const a=t*4+i,r=60+(i%5)*30;ell(Math.cos(a)*r,-40-(i*13)%200,5,5,'rgba(80,70,60,0.8)')}ctx.restore()}
function house(t,cut=0){layer(3,()=>{room3(t,{wall:'#3a3a40',floor:'#4a3a2a',ceil:'#1a1a20',back:[200,420,880,1040]});ctx.fillStyle='#202830';ctx.fillRect(620,500,220,260);ctx.fillStyle='rgba(150,170,140,0.35)';ctx.fillRect(630,510,200,240);const sh=Math.sin(t*20)*cut*4;ctx.strokeStyle='#1a1a1e';ctx.lineWidth=8;ctx.strokeRect(630+sh,510,200,240)},1.5)}
function siren(x,y,t){ctx.fillStyle='#5a5a60';ctx.fillRect(x-8,y,16,500);ctx.fillStyle='#8a8a90';rr(x-50,y-60,100,70,20);ctx.fill();for(let i=0;i<3;i++){const r=((t*200+i*80)%240);ctx.strokeStyle=`rgba(255,200,80,${1-r/240})`;ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y-25,60+r,Math.PI*1.2,Math.PI*1.8);ctx.stroke()}}
function stairsDown(t,k){ctx.fillStyle='#14141a';ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<10;i++){ctx.fillStyle=`rgb(${70-i*5},${56-i*4},${44-i*3})`;ctx.fillRect(200+i*30,600+i*70,680-i*60,40)}toon(lerp(420,600,k),lerp(780,1260,k),lerp(0.7,1.0,k),t,{...BENNY,walk:1,look:0.4})}
function closet(t){ctx.fillStyle='#16161c';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#22222a';ctx.fillRect(220,320,640,1000);ctx.fillStyle='#2a2a34';for(let i=0;i<5;i++)ctx.fillRect(250+i*120,360,14,280);glow(540,420,200,'rgba(255,220,150,A)',0.2)}
function mattress(x,y,k){ctx.save();ctx.translate(x,y);ctx.rotate(lerp(-0.6,0,k));ctx.fillStyle='#d8d0e8';rr(-260,-90,520,150,30);ctx.fill();ctx.strokeStyle='#a8a0c0';ctx.lineWidth=5;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*70,-80);ctx.lineTo(i*70,50);ctx.stroke()}ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);stormSky(t);siren(820,520,t);funnel(300,1080,lerp(0.6,1,clamp(lt/2,0,1)),t);ctx.fillStyle='#2a2a30';ctx.fillRect(-200,1080,W+400,800);toon(620,1260,1.1,t,{...BENNY,look:-0.8,brow:'sad',armR:-1.2});timerBox('4:17 PM');meter('WARNING','TORNADO',t,'#ff5a5a');capShade()},
  phone:(lt,p,t)=>{house(t);phone(540,800,0.95,Math.sin(t*20)*0.03,()=>{ctx.fillStyle='#3a0a0a';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#fff';ctx.font='900 40px Inter';ctx.textAlign='center';ctx.fillText('⚠ EMERGENCY',0,-200);ctx.font='800 34px Inter';ctx.fillText('TORNADO',0,-120);ctx.fillText('WARNING',0,-70);ctx.font='700 26px Inter';ctx.fillText('TAKE SHELTER NOW',0,20)});timerBox('~10 MIN')},
  window:(lt,p,t)=>{house(t,1);toon(lerp(400,640,clamp(lt/2,0,1)),1260,1.05,t,{...BENNY,walk:lt<2?1:0,look:1});meter('MOST PEOPLE','LOOK OUT',t,Y);capShade()},
  mistake:(lt,p,t)=>{house(t,1);toon(640,1260,1.05,t,{...BENNY,look:1});if(lt>0.6){bigX(730,630,1.1,t)}meter('WINDOWS','DANGER ✗',t,'#ff5a5a');capShade()},
  glass:(lt,p,t)=>{stormSky(t,0.6);for(let i=0;i<24;i++){const a=i*0.7,r=(lt*500+i*30)%900;ctx.save();ctx.translate(540+Math.cos(a)*r,800+Math.sin(a)*r*0.6);ctx.rotate(t*5+i);ctx.fillStyle='rgba(200,230,255,0.75)';ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(14,12);ctx.lineTo(-12,10);ctx.fill();ctx.restore()}meter('WIND','300+ KM/H',t,'#ff5a5a');capShade()},
  heart:(lt,p,t)=>{labBg(t);const b=Math.abs(Math.sin(t*7));glow(540,760,200,'rgba(255,90,90,A)',0.4+0.3*b);ell(540,760,90+b*14,100+b*14,'#ff5a6a');meter('ADRENALINE','MAX',t,'#ff5a5a')},
  down:(lt,p,t)=>{stairsDown(t,clamp(lt/2.5,0,1));meter('GO','LOWEST FLOOR',t,'#aaff78');capShade()},
  inner:(lt,p,t)=>{closet(t);toon(540,1260,1.05,t,{...BENNY,look:0,brow:'sad'});meter('ROOM','NO WINDOWS ✓',t,'#aaff78');capShade()},
  cover:(lt,p,t)=>{closet(t);toon(540,1260,1.0,t,{...BENNY,look:0,armR:-2.2,armL:-2.2,brow:'sad'});mattress(540,900,ease(clamp(lt/1.5,0,1)));meter('HEAD','COVERED ✓',t,'#aaff78');capShade()},
  helmet:(lt,p,t)=>{closet(t);toon(540,1260,1.1,t,{...BENNY,look:0,brow:'sad'});ctx.fillStyle='#e04a2a';ctx.beginPath();ctx.arc(540,800,92,Math.PI,0);ctx.fill();meter('BIKE HELMET','YES ✓',t,'#aaff78');capShade()},
  roar:(lt,p,t)=>{closet(t);ctx.save();ctx.translate(Math.sin(t*40)*8,Math.cos(t*37)*6);toon(540,1260,1.0,t,{...BENNY,look:0,armR:-2.2,armL:-2.2,brow:'sad'});mattress(540,900,1);ctx.restore();ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(-200,-200,W+400,H+400);timerBox('4:29 PM');meter('SOUND','FREIGHT TRAIN',t,'#ff5a5a');capShade()},
  quiet:(lt,p,t)=>{closet(t);glow(540,600,300,'rgba(255,240,200,A)',clamp(lt/2,0,0.4));toon(540,1260,1.1,t,{...BENNY,look:0,brow:'raised'});meter('STORM','PASSED ✓',t,'#aaff78');timerBox('4:33 PM');capShade()},
  ask:(lt,p,t,d,seg)=>{house(t);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],phone:[1.0,1.06],window:[1.0,1.05],mistake:[1.0,1.05],glass:[1.0,1.08],heart:[1.0,1.05],down:[1.0,1.05],inner:[1.0,1.05],cover:[1.0,1.05],helmet:[1.0,1.05],roar:[1.0,1.08],quiet:[1.0,1.04],ask:[1.05,1.0]};
