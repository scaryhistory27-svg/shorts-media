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
function bar(x,y,w,h,v,col,txt){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();rr(x,y,Math.max(h,w*v),h,h/2);ctx.fillStyle=col;ctx.fill();ctx.font='800 34px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(txt,x,y-16)}
// IT'S HAPPENING TO YOU #39 — carbon monoxide alarm at 3 AM
function night(t,o={}){layer(3,()=>{room3(t,{wall:'#232a3a',floor:'#2e2a30',back:[220,420,860,1060]});ctx.fillStyle='#0e1426';rr(620,480,200,260,10);ctx.fill();ctx.strokeStyle='#3a4256';ctx.lineWidth=10;ctx.strokeRect(620,480,200,260);for(let i=0;i<20;i++)ell(640+(i*37)%180,500+(i*53)%220,2,2,'rgba(255,255,255,0.5)')});
  if(o.gas){for(let i=0;i<34;i++){const x=((i*131+t*(14+i%5*6))%1300)-100,y=420+((i*89+Math.sin(t+i)*30)%900);ell(x,y,10+i%3*4,10+i%3*4,`rgba(190,200,215,${0.10+0.08*o.gas})`)}}
  grade(0.05,0.35)}
function alarm(x,y,s,t,on=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);sph(0,0,70,'#e8ecf0');ell(0,0,46,46,'#d0d6dc');for(let i=0;i<6;i++)ell(-20+(i%3)*20,-12+Math.floor(i/3)*24,5,5,'#9aa4ae');const b=on&&(t*2.2)%2.2<1.2&&Math.floor(t*7)%2?1:0;ell(44,-40,9,9,b?'#ff3030':'#5a1010');if(b)glow(44,-40,80,'rgba(255,40,40,A)',0.7);ctx.fillStyle='#333';ctx.font='800 18px Inter';ctx.textAlign='center';ctx.fillText('CO',0,46);ctx.restore()}
function bed(t){box3(120,1180,620,150,60,'#4a4f6a',{dx:0,dy:-0.4});ctx.fillStyle='#e8e8f0';rr(140,1120,170,70,30);ctx.fill();ctx.fillStyle='#5a6a9a';rr(300,1110,440,90,30);ctx.fill()}
function lying(t,o={}){ctx.save();ctx.translate(480,1150);ctx.rotate(-1.45);toon(0,0,0.85,t,{...BENNY,eyes:o.eyes||'closed',brow:o.brow,armL:o.armL||0.2,armR:o.armR||0.2,look:0});ctx.restore()}
function blood(t,co){labBg(t);for(let i=0;i<12;i++){const x=150+(i%4)*260+Math.sin(t+i)*20,y=420+Math.floor(i/4)*300+Math.cos(t*0.8+i)*20;ell(x,y,80,56,'#d23a4a');ell(x,y,40,26,'#a82838');const bad=i<co*12;for(let j=0;j<3;j++){const a=t*1.5+j*2.1+i;const ox=x+Math.cos(a)*100,oy=y+Math.sin(a)*70;ell(ox,oy,16,16,bad?'#8a93a0':'#5fd4ff');if(bad)ell(ox+14,oy,12,12,'#555c66')}}}
const SCN={
  hook:(lt,p,t)=>{night(t,{gas:0.6});alarm(300,440,1.3,t);bed(t);lying(t,{eyes:lt>0.8?'wide':'closed',brow:'raised'});meter('ALARM','CO',t,'#ff5a5a');capShade()},
  beep:(lt,p,t)=>{night(t,{gas:0.6});alarm(540,700,2.6,t);for(let i=0;i<4;i++){const on=((t*2.2)%2.2)>i*0.28;ctx.fillStyle=on?'#ff5a5a':'#333';rr(330+i*110,1020,80,30,15);ctx.fill()}meter('PATTERN','4 BEEPS',t,'#ff5a5a');capShade()},
  head:(lt,p,t)=>{night(t,{gas:0.8});bed(t);const k=ease(clamp(lt/1.5,0,1));toon(lerp(260,420,k),1280,1,t+Math.sin(t*3)*0.1,{...BENNY,eyes:'narrow',brow:'angry',armR:2.6,armL:0.3,look:0.2});meter('HEAD','POUNDING',t,'#ff5a5a');capShade()},
  invisible:(lt,p,t)=>{night(t,{gas:1});toon(540,1290,1.05,t,{...BENNY,eyes:'wide',look:Math.sin(t*1.5)*0.8,brow:'raised'});ctx.fillStyle='rgba(255,255,255,0.85)';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(lt<1.2?'COLOR: NONE':lt<2.4?'SMELL: NONE':'TASTE: NONE',540,420);meter('CO','INVISIBLE',t,'#ff5a5a');capShade()},
  xray:(lt,p,t)=>{blood(t,ease(clamp(lt/3,0,1)));meter('GRIP','200× O₂',t,'#ff5a5a');capShade()},
  brain:(lt,p,t)=>{night(t,{gas:1});toon(540+Math.sin(t*1.3)*30,1290,1.05,t,{...BENNY,eyes:'narrow',brow:'raised',look:Math.sin(t)*0.5,armL:0.4,armR:0.4});ctx.fillStyle=`rgba(0,0,0,${0.25+0.2*Math.sin(t*2)})`;ctx.fillRect(-200,-200,W+400,H+400);meter('BRAIN O₂','DROPPING',t,'#ff5a5a');capShade()},
  mistake:(lt,p,t)=>{night(t,{gas:1});alarm(300,560,1.4,t,lt<1.5);toon(470,1290,1.05,t,{...BENNY,eyes:'narrow',armR:2.2,look:0.5});if(lt>1.5){sph(380,800,26,'#c8a040');ctx.fillStyle='#333';ctx.fillRect(366,778,28,10)}if(lt>2.4)bigX(540,820,0.9,t);meter('MISTAKE','BATTERY OUT',t,'#ff5a5a');capShade()},
  truth:(lt,p,t)=>{labBg(t);ctx.textAlign='center';ctx.font='900 46px Inter';ctx.fillStyle='#ffd23a';ctx.fillText('LOW BATTERY',300,520);ctx.fillStyle='#ff5a5a';ctx.fillText('CO ALARM',780,520);alarm(300,760,1.2,t,(t%3)<0.15);alarm(780,760,1.2,t,1);ctx.font='800 34px "JetBrains Mono"';ctx.fillStyle='#fff';ctx.fillText('1 CHIRP / MIN',300,920);ctx.fillText('4 BEEPS · REPEAT',780,920);capShade()},
  step1:(lt,p,t)=>{night(t,{gas:1});toon(540,1290,1.05,t,{...BENNY,eyes:'wide',brow:'angry',look:0});ctx.fillStyle='rgba(255,255,255,0.8)';ctx.font='900 50px Inter';ctx.textAlign='center';ctx.fillText('SOURCE?',300,640);bigX(300,620,0.6,t);meter('STEP 1','DON\'T SEARCH',t,'#5fd46a');capShade()},
  wake:(lt,p,t)=>{night(t,{gas:1});const k=ease(clamp(lt/3.5,0,1));toon(lerp(260,980,k),1290,1.05,t,{...BENNY,walk:1.4,eyes:'wide',armR:1.4,look:1});toon(lerp(140,860,k),1300,0.8,t+1,{coat:'#5a9a6a',hair:'#2a1a10',skin:'#d8a27a',walk:1.4,eyes:'narrow',look:1});{const dx=lerp(40,740,k),b=Math.abs(Math.sin(t*9))*8;ell(dx,1330-b,46,24,'#b07a40');ell(dx+44,1306-b,22,18,'#b07a40');ell(dx+52,1300-b,5,5,'#111');for(const lx of[-28,-10,14,30])ctx.fillStyle='#8a5a2a',ctx.fillRect(dx+lx,1340-b,8,26+Math.sin(t*12+lx)*4)}meter('STEP 2','EVERYONE OUT',t,'#5fd46a');capShade()},
  door:(lt,p,t)=>{ctx.fillStyle='#0c1426';ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.6);ctx.fillStyle='#5a6476';ctx.fillRect(-200,1250,W+400,700);box3(560,600,420,650,40,'#3a3a4a',{dx:0,dy:-0.3});ctx.fillStyle='rgba(255,220,150,0.5)';ctx.fillRect(700,860,140,390);const k=ease(clamp(lt/2,0,1));toon(lerp(770,380,k),1320,1,t,{...BENNY,walk:k<1?1.2:0,look:-1,eyes:'narrow'});meter('STEP 3','DON\'T GO BACK',t,'#5fd46a');capShade()},
  call:(lt,p,t)=>{ctx.fillStyle='#0c1426';ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.6);phone911(540,820,t,'911');meter('STEP 4','CALL 911',t,'#5fd46a');capShade()},
  fresh:(lt,p,t)=>{ctx.fillStyle='#14203a';ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.8);ctx.fillStyle='#5a6476';ctx.fillRect(-200,1250,W+400,700);const f=Math.floor(t*3)%2;glow(900,700,260,f?'rgba(255,40,40,A)':'rgba(40,90,255,A)',0.5);toon(480,1310,1.05,t,{...BENNY,eyes:lt>1.5?'closed':'narrow',brow:'raised',armL:0.3,armR:0.3,look:0});for(let i=0;i<3;i++){const k=(t*0.7+i/3)%1;ell(560+k*80,1010-k*60,14+k*30,10+k*20,`rgba(230,240,255,${0.5*(1-k)})`)}meter('HEADACHE','FADING',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{ctx.fillStyle='#14203a';ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.8);ctx.fillStyle='#5a6476';ctx.fillRect(-200,1250,W+400,700);toon(540,1310,1.1,t,{...BENNY,look:0,brow:'raised',talk:talkNow(seg,t)});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],beep:[1.0,1.06],head:[1.0,1.04],invisible:[1.0,1.05],xray:[1.0,1.04],brain:[1.0,1.06],mistake:[1.0,1.05],truth:[1.0,1.03],step1:[1.0,1.05],wake:[1.0,1.03],door:[1.0,1.04],call:[1.0,1.06],fresh:[1.0,1.05],ask:[1.05,1.0]};
