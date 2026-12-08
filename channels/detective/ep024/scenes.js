// It's Happening To You #21: your Christmas tree just caught fire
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
function tree(x,y,s,t,fire=0,dry=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#5a3a22';ctx.fillRect(-14,-40,28,60);ctx.fillStyle='#b02a2a';rr(-60,10,120,40,8);ctx.fill();
  const col=dry?'#3a5a2a':'#1f6a34';for(let i=0;i<4;i++){const w=200-i*42,yy=-40-i*95;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-w,yy);ctx.lineTo(0,yy-150);ctx.lineTo(w,yy);ctx.fill()}
  ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(0,-470);for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?12:30;ctx.lineTo(Math.cos(a)*r,-440+Math.sin(a)*r)}ctx.fill();
  for(let i=0;i<22;i++){const yy=-60-((i*53)%360),xx=((i*71)%(300-((-yy)/2)))-(150-((-yy)/4));const on=Math.sin(t*4+i)>0;ell(xx,yy,7,7,on?['#ff5a5a','#5fd4ff','#ffd23a','#aaff78'][i%4]:'#333');if(on)glow(xx,yy,22,'rgba(255,220,150,A)',0.3)}
  if(fire>0){const f=fire;for(let i=0;i<16;i++){const fx=Math.sin(i*2.3)*150*f,fy=-30-((i*37)%400)*f,fl=Math.sin(t*12+i)*0.25+1;glow(fx,fy,(60+i*4)*f*fl,'rgba(255,140,40,A)',0.55);glow(fx,fy-20,(30+i*2)*f*fl,'rgba(255,230,120,A)',0.6)}}
  ctx.restore()}
function smoke(t,k,y0=200){for(let i=0;i<18;i++){const x=((i*131+t*30)%1300)-110,y=y0+Math.sin(i+t*0.5)*40+(i%4)*60;glow(x,y,180+i*6,'rgba(20,18,20,A)',0.35*k)}}
function living(t,fire=0,smk=0){dolly(t,26,0);layer(3,()=>{room3(t,{wall:'#4a3a44',floor:'#5a3e2a',ceil:'#1c1a20',back:[200,420,880,1080]});box3(560,900,300,160,50,'#6a4a5a',{dx:-0.3,dy:-0.4})});layer(1.5,()=>{tree(300,1080,0.95,t,fire)});if(fire>0.1){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(255,120,40,${0.18*fire})`;ctx.fillRect(-200,-200,W+400,H+400);ctx.restore()}if(smk)smoke(t,smk)}
const SCN={
  hook:(lt,p,t)=>{living(t,lerp(0.15,0.4,clamp(lt/2,0,1)));toon(720,1200,1.0,t,{...BENNY,look:-0.7,brow:'sad'});timerBox('7:42 PM');meter('TREE','ON FIRE',t,'#ff5a5a');capShade()},
  spark:(lt,p,t)=>{ctx.fillStyle='#120e12';ctx.fillRect(-200,-200,W+400,H+400);const z=2.2;ctx.save();ctx.translate(540,800);ctx.scale(z,z);ctx.translate(-300,-860);tree(300,1080,0.95,t,lt>0.8?0.15:0);ctx.restore();if(lt<1){for(let i=0;i<6;i++){const a=t*20+i;ell(540+Math.cos(a)*30*lt,780+Math.sin(a)*30*lt,4,4,'#fff3a0')}}meter('OLD LIGHTS','SPARK',t,Y)},
  water:(lt,p,t)=>{living(t,0.45);const k=clamp(lt/2,0,1);toon(lerp(900,640,k),1220,1.0,t,{...BENNY,walk:1,look:-0.8,dir:-1,armR:-1.6});box3(lerp(830,570,k),980,70,60,20,'#9aa8b8',{dx:-0.3,dy:-0.4});meter('MOST PEOPLE','GRAB WATER',t,Y);capShade()},
  mistake:(lt,p,t)=>{living(t,lerp(0.5,1,clamp(lt/2.5,0,1)));toon(700,1220,1.0,t,{...BENNY,look:-0.7,brow:'sad'});if(lt>0.4)bigX(700,860,1.1,t);timerBox(String(Math.max(0,30-Math.floor(lt*6))).padStart(2,'0')+' SEC');meter('DRY TREE','≈ 30 SEC',t,'#ff5a5a');capShade()},
  flash:(lt,p,t)=>{living(t,1,clamp(lt/2,0,1)*0.6);ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=`rgba(255,90,30,${0.2+0.15*Math.sin(t*9)})`;ctx.fillRect(-200,-200,W+400,H+400);ctx.restore();meter('ROOM','FLASHOVER',t,'#ff5a5a')},
  smoke:(lt,p,t)=>{labBg(t);smoke(t,1,500);xray(540,1000,0.9,t,{lungs:1,heart:1});meter('SMOKE','TOXIC',t,'#ff5a5a')},
  heart:(lt,p,t)=>{labBg(t);const b=Math.abs(Math.sin(t*7.5));glow(540,760,200,'rgba(255,90,90,A)',0.4+0.3*b);ell(540,760,90+b*14,100+b*14,'#ff5a6a');meter('HEART','150 BPM ↑',t,'#ff5a5a')},
  yell:(lt,p,t,d,seg)=>{living(t,1,0.5);toon(720,1220,1.05,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised',armR:-2.2});meter('YELL','"FIRE!"',t,Y);capShade()},
  low:(lt,p,t)=>{living(t,1,0.9);const k=clamp(lt/3,0,1);ctx.save();ctx.translate(0,140);toon(lerp(860,1000,k),1200,0.9,t,{...BENNY,walk:1,look:0.6});ctx.restore();ctx.fillStyle='rgba(180,230,255,0.08)';ctx.fillRect(-200,1150,W+400,300);meter('STAY','LOW ✓',t,'#aaff78');capShade()},
  door:(lt,p,t)=>{ctx.fillStyle='#14161c';ctx.fillRect(-200,-200,W+400,H+400);const k=ease(clamp(lt/1.6,0,1));ctx.fillStyle='#ff7a2a';ctx.fillRect(390,420,300,640);glow(540,740,260,'rgba(255,120,40,A)',0.4*(1-k));ctx.fillStyle='#6a4a32';ctx.fillRect(390,420,300*k,640);ell(390+300*k-30,760,10,10,'#d8c8a0');toon(820,1220,1.0,t,{...BENNY,look:-0.6,armR:-1.2});meter('DOOR','CLOSED ✓',t,'#aaff78');capShade()},
  back:(lt,p,t)=>{ctx.fillStyle='#0a0c14';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#2a2430';ctx.fillRect(140,520,800,560);ctx.beginPath();ctx.moveTo(100,520);ctx.lineTo(540,300);ctx.lineTo(980,520);ctx.fill();glow(400,760,200,'rgba(255,120,40,A)',0.5+0.2*Math.sin(t*8));ctx.fillStyle='#ff8a3a';ctx.fillRect(330,680,140,140);bigX(540,640,0.9,t);toon(780,1250,1.0,t,{...BENNY,look:-0.5,brow:'sad'});meter('GO BACK?','NEVER ✗',t,'#ff5a5a');capShade()},
  call:(lt,p,t,d,seg)=>{ctx.fillStyle='#0a0c14';ctx.fillRect(-200,-200,W+400,H+400);glow(200,700,260,'rgba(255,120,40,A)',0.25);toon(380,1260,1.05,t,{...BENNY,look:0.6,armR:-2.0,talk:talkNow(seg,t)});phone(720,760,0.7,0.1,()=>{ctx.fillStyle='#0a1a24';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#ff5a5a';ctx.font='900 120px Inter';ctx.textAlign='center';ctx.fillText('911',0,0)});meter('CALL','911 ✓',t,'#aaff78')},
  next:(lt,p,t)=>{dolly(t,26,0);layer(3,()=>{room3(t,{wall:'#4a3a44',floor:'#5a3e2a',ceil:'#1c1a20',back:[200,420,880,1080]})});layer(1.5,()=>{tree(420,1080,0.95,t,0,0)});const k=clamp(lt/2,0,1);toon(760,1220,1.0,t,{...BENNY,look:-0.6,armR:-1.4});box3(640,1020,60,50,16,'#5fd4ff',{dx:-0.3,dy:-0.4});for(let i=0;i<5;i++){const kk=((t*1.2+i/5)%1);ell(610-kk*80,1030+kk*60,5,8,'#5fd4ff')}meter('TREE','WATER DAILY ✓',t,'#aaff78');capShade()},
  ask:(lt,p,t,d,seg)=>{ctx.fillStyle='#1a1e28';ctx.fillRect(-200,-200,W+400,H+400);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],spark:[1.0,1.08],water:[1.0,1.05],mistake:[1.0,1.06],flash:[1.0,1.1],smoke:[1.0,1.05],heart:[1.0,1.05],yell:[1.0,1.05],low:[1.0,1.04],door:[1.0,1.05],back:[1.0,1.05],call:[1.0,1.05],next:[1.0,1.05],ask:[1.05,1.0]};
