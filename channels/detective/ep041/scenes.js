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
function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
// IT'S HAPPENING TO YOU #38 — stuck in tidal mud as the tide comes in
const SK='#f0c29a',MUD='#5a4a3c';
function dusk(t){const g=ctx.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#2a2a4a');g.addColorStop(0.7,'#b06a5a');g.addColorStop(1,'#e8a070');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ell(820,820,60,60,'#ffd8a0');glow(820,820,260,'rgba(255,190,120,A)',0.35);ctx.fillStyle='#3a3050';ctx.beginPath();ctx.moveTo(-200,900);[[100,760],[300,820],[520,740],[760,830],[1000,770],[1280,820]].forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(1300,900);ctx.fill()}
function flat(t,wk){dolly(t,12,4);dusk(t);layer(1.5,()=>{ctx.fillStyle=MUD;ctx.fillRect(-200,880,W+400,1200);ctx.fillStyle='rgba(200,190,200,0.12)';for(let i=0;i<20;i++)ell((i*157)%1200,920+(i*71)%600,90,8,'rgba(220,200,200,0.12)');
  const wy=lerp(900,1150,wk);ctx.fillStyle='#4a6a8a';ctx.fillRect(-200,880,W+400,wy-880);for(let i=0;i<10;i++){const x=((i*140+t*60)%1300)-100;ctx.strokeStyle='rgba(230,240,255,0.6)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,wy);ctx.quadraticCurveTo(x+40,wy-10,x+80,wy);ctx.stroke()}
  ctx.fillStyle='#3a3430';ctx.beginPath();ctx.moveTo(-200,1500);ctx.lineTo(-200,1180);ctx.lineTo(60,1220);ctx.lineTo(180,1340);ctx.lineTo(120,1500);ctx.fill()})}
function stuck(x,y,s,t,o={}){toon(x,y,s,t,{...BENNY,look:o.look??0.2,brow:o.brow||'sad',eyes:o.eyes,armR:o.armR,armL:o.armL,talk:o.talk});ctx.fillStyle=MUD;ctx.beginPath();ctx.ellipse(x,y-(o.depth??70)*s+40*s,150*s,50*s,0,0,7);ctx.fill();ctx.fillRect(x-150*s,y-(o.depth??70)*s+40*s,300*s,(o.depth??70)*s+40);ctx.strokeStyle='rgba(30,24,20,0.6)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y-(o.depth??70)*s+40*s,150*s,50*s,0,Math.PI,0);ctx.stroke()}
function crossLeg(t,o={}){labBg(t);ctx.fillStyle='rgba(90,74,60,0.9)';ctx.fillRect(-200,760,W+400,800);ctx.fillStyle='#fff';ctx.font='900 40px Inter';ctx.textAlign='center';ctx.fillText('MUD',820,840);const up=o.up||0,wg=o.wiggle?Math.sin(t*5)*0.12:0;ctx.save();ctx.translate(540,1250-up*60);ctx.rotate(wg);ctx.fillStyle=BENNY.pants;rr(-55,-700,110,700,50);ctx.fill();ctx.fillStyle='#2a2a30';rr(-70,-20,170,90,30);ctx.fill();ctx.restore();
  if(o.suck){for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t;const r=150-((t*80+i*20)%80);ctx.strokeStyle='#ff5a5a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(540+Math.cos(a)*(r+40),1250+Math.sin(a)*(r+40)*0.6);ctx.lineTo(540+Math.cos(a)*r,1250+Math.sin(a)*r*0.6);ctx.stroke()}}
  if(o.seep){for(let i=0;i<14;i++){const k=((t*0.5+i/14)%1),sd=i%2?1:-1;ell(540+sd*(70+Math.sin(t*3+i)*8),lerp(780,1260,k),9,14,'rgba(120,190,255,0.9)')}}}
const SCN={
  hook:(lt,p,t)=>{flat(t,lerp(0,0.15,lt/3));stuck(540,1260,1,t,{eyes:'wide',brow:'raised',armL:0.6,armR:0.9});meter('TIDE','RISING',t,'#ff5a5a');capShade()},
  short:(lt,p,t)=>{flat(t,0.15);const k=ease(clamp(lt/2,0,1));if(k<1)toon(lerp(200,540,k),1260,1,t,{...BENNY,walk:1.2,look:0.2});else stuck(540,1260,1,t,{look:-0.4,eyes:'wide',armR:0.8});meter('BOOTS','STUCK',t,'#ff5a5a');capShade()},
  water:(lt,p,t)=>{flat(t,lerp(0.15,0.35,ease(clamp(lt/3,0,1))));stuck(540,1260,1,t,{look:0.9,eyes:'wide',armL:0.5});meter('WATER','100 YD',t,CY);capShade()},
  panic:(lt,p,t)=>{flat(t,0.35);stuck(540+Math.sin(t*20)*4,1260,1,t,{eyes:'wide',armR:2.2,armL:2.2,brow:'angry'});heartbeat(t,0.3);meter('HEART RATE',Math.round(lerp(95,145,ease(clamp(lt/1.5,0,1))))+' BPM',t,'#ff5a5a');capShade()},
  mistake:(lt,p,t)=>{crossLeg(t,{up:Math.abs(Math.sin(t*4))*0.4,suck:1});if(lt>1.8)bigX(540,500,0.9,t);meter('SUCTION','MAX',t,'#ff5a5a');capShade()},
  call:(lt,p,t)=>{flat(t,0.4);ctx.fillStyle='rgba(4,8,16,0.5)';ctx.fillRect(-200,-200,W+400,H+400);phone911(540,860,t,'911');meter('STEP 1','CALL NOW',t,'#5fd46a');capShade()},
  wiggle:(lt,p,t)=>{crossLeg(t,{wiggle:1});meter('STEP 2','WIGGLE',t,'#5fd46a');capShade()},
  seep:(lt,p,t)=>{crossLeg(t,{wiggle:1,seep:1,up:ease(clamp(lt/3,0,1))*0.6});meter('SUCTION','BREAKING',t,'#5fd46a');capShade()},
  lean:(lt,p,t)=>{flat(t,0.5);const k=ease(clamp(lt/1.6,0,1));ctx.save();ctx.translate(540,1260);ctx.rotate(-k*1.1);stuck(0,0,1,t,{depth:lerp(70,40,k),armL:2.4,armR:2.4,eyes:'narrow'});ctx.restore();meter('STEP 3','LEAN BACK',t,'#5fd46a');capShade()},
  float:(lt,p,t)=>{labBg(t);ctx.fillStyle='rgba(90,74,60,0.9)';ctx.fillRect(-200,900,W+400,700);ctx.save();ctx.translate(540,1050);ctx.rotate(-1.4);toon(0,0,0.9,t,{...BENNY,look:0,eyes:'narrow'});ctx.restore();ctx.fillStyle='rgba(90,74,60,0.55)';ctx.fillRect(-200,1000,W+400,600);bar(200,560,680,46,0.5,'#5fd4ff','YOU ≈ 1.0 g/cm³');bar(200,700,680,46,0.95,'#c8a070','MUD ≈ 1.6–2 g/cm³');capShade()},
  drop:(lt,p,t)=>{flat(t,0.55);const k=clamp((lt-0.5)/1,0,1);ctx.save();ctx.translate(540,1150);ctx.rotate(-1.1);stuck(0,0,1,t,{depth:40,armL:2.4,armR:1.4,eyes:'narrow'});ctx.restore();ctx.fillStyle='#2a5a3a';rr(lerp(560,780,k),lerp(900,1180,k*k),140,170,30);ctx.fill();meter('WEIGHT','−15 LB',t,'#5fd46a');capShade()},
  free:(lt,p,t)=>{flat(t,0.65);const k=ease(clamp(lt/3,0,1));ctx.save();ctx.translate(lerp(560,250,k),1230);ctx.rotate(-1.45);toon(0,0,0.9,t,{...BENNY,look:0.1,armL:2.5+Math.sin(t*5)*0.4,armR:2.5-Math.sin(t*5)*0.4,eyes:'narrow'});ctx.restore();meter('STEP 4','CRAWL OUT',t,'#5fd46a');capShade()},
  rocks:(lt,p,t)=>{flat(t,lerp(0.7,1,ease(clamp(lt/2.5,0,1))));toon(110,1250,1,t,{...BENNY,look:0.4,brow:'raised',eyes:lt>1.5?'closed':'wide'});meter('TIDE','TOO LATE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{flat(t,1);toon(110,1250,1.05,t,{...BENNY,look:0.3,brow:'raised',talk:talkNow(seg,t)});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],short:[1.0,1.04],water:[1.0,1.05],panic:[1.0,1.06],mistake:[1.0,1.05],call:[1.0,1.06],wiggle:[1.0,1.04],seep:[1.0,1.05],lean:[1.0,1.04],float:[1.0,1.04],drop:[1.0,1.05],free:[1.0,1.04],rocks:[1.0,1.05],ask:[1.05,1.0]};
function bar(x,y,w,h,v,col,txt){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();rr(x,y,Math.max(h,w*v),h,h/2);ctx.fillStyle=col;ctx.fill();ctx.font='800 34px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(txt,x,y-16)}
