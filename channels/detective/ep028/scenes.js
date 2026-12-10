// IT'S HAPPENING TO YOU #25 — anaphylaxis at dinner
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
function bedroom(t,dim=1){layer(3,()=>{room3(t,{wall:'#1e2a3a',floor:'#2a2018',ceil:'#0c1018',back:[200,420,880,1040]});ctx.fillStyle='#0a1422';ctx.fillRect(620,520,200,240);ctx.fillStyle='rgba(140,170,220,0.25)';ctx.fillRect(630,530,180,220);stars(t,0.2)},1.5);ctx.fillStyle=`rgba(0,0,0,${0.35*dim})`;ctx.fillRect(-200,-200,W+400,H+400)}
function gas(t,a=0.5,y0=700){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<9;i++){const x=((i*170+t*40*(1+i%3))%1500)-200,y=y0+Math.sin(t*0.7+i)*120+i*50;const g=ctx.createRadialGradient(x,y,10,x,y,260);g.addColorStop(0,`rgba(${GAS},${a*0.35})`);g.addColorStop(1,`rgba(${GAS},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,260,0,7);ctx.fill()}ctx.restore()}
function bed(x,y,t,o={}){box3(x-260,y-60,520,120,60,'#3a4a6a',{dx:-0.3,dy:-0.4});box3(x-280,y-170,40,230,30,'#5a3a2a',{dx:-0.3,dy:-0.4});ctx.fillStyle='#d8dce8';rr(x-230,y-110,120,60,24);ctx.fill();
  if(o.benny){ctx.save();ctx.translate(x-150,y-80);ctx.rotate(-1.45);toon(0,0,0.6,t,{...BENNY,look:0,brow:'sad',eyes:o.eyes||'closed'});ctx.restore();ctx.fillStyle='#4a6a9a';rr(x-120,y-120,380,90,30);ctx.fill()}}

function dinner(t,dim=0){layer(3,()=>{room3(t,{wall:'#3a2a24',floor:'#4a3426',ceil:'#1a1210',back:[200,420,880,1040]});ctx.fillStyle='#1a2030';ctx.fillRect(640,520,180,220);ctx.fillStyle='rgba(255,190,120,0.18)';ctx.fillRect(650,530,160,200)},1.5);layer(1.6,()=>pendant(540,300,t))}
function table(t,o={}){box3(180,1120,720,70,90,'#6a4a32',{dx:0,dy:-0.4});ctx.fillStyle='#5a3a26';ctx.fillRect(220,1190,30,230);ctx.fillRect(830,1190,30,230);
  // takeout box + bowl of noodles with sauce
  box3(260,1040,150,80,50,'#e8e0d0',{dx:-0.3,dy:-0.4});ctx.fillStyle='#c83a2a';ctx.font='900 26px Inter';ctx.textAlign='center';ctx.fillText('THAI',335,1092);
  ell(560,1108,120,30,'#f0ece4');ell(560,1100,100,22,'#c88a3a');for(let i=0;i<7;i++)ell(500+i*20,1098+Math.sin(i*2)*6,6,4,'#e8c878');
  if(o.nuts)for(let i=0;i<6;i++){const a=t*1.2+i;glow(500+i*24,1096,30,'rgba(255,90,90,A)',0.25+0.2*Math.sin(t*5+i));ell(500+i*24,1096,7,5,'#d8a860')}
  // fork
  ctx.strokeStyle='#ccc';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(700,1110);ctx.lineTo(780,1080);ctx.stroke()}
function hivesOn(x,y,s,t,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<Math.floor(22*k);i++){const a=i*2.39,r=18+(i*13)%60;ell(Math.cos(a)*r*0.9,-318+Math.sin(a)*r*0.75,5+(i%3)*2,4+(i%2)*2,'rgba(230,60,70,0.75)')}
  for(let i=0;i<Math.floor(14*k);i++){const a=i*1.7;ell(-30+Math.cos(a)*40,-230+(i*11)%70,6,5,'rgba(230,60,70,0.7)')}ctx.restore()}
function lips(x,y,s,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,-286,14+10*k,5+5*k,'#d0505a');ctx.restore()}
function vessels(t,k){labBg(t);ctx.save();ctx.translate(540,780);for(let i=0;i<3;i++){const y=-200+i*190,w=60+90*k+Math.sin(t*4+i)*4;ctx.fillStyle='rgba(255,90,110,0.25)';rr(-420,y-w/2,840,w,w/2);ctx.fill();ctx.strokeStyle='rgba(255,140,160,0.8)';ctx.lineWidth=5;ctx.stroke();
  for(let j=0;j<7;j++){const xx=((j*140+t*(160-120*k))%900)-450;ell(xx,y,18,12,'rgba(255,80,90,0.9)')}}ctx.restore()}
function gauge(x,y,v,t,lab){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#334';ctx.lineWidth=26;ctx.beginPath();ctx.arc(0,0,150,Math.PI,2*Math.PI);ctx.stroke();ctx.strokeStyle=v<0.4?'#ff5a5a':'#5fd46a';ctx.beginPath();ctx.arc(0,0,150,Math.PI,Math.PI+Math.PI*v);ctx.stroke();
  const a=Math.PI+Math.PI*v;ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*130,Math.sin(a)*130);ctx.stroke();ell(0,0,14,14,'#fff');ctx.fillStyle='#9fb8cc';ctx.font='800 30px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText(lab,0,60);ctx.restore()}
function airway(t,k){labBg(t);ctx.save();ctx.translate(470,1000);
  // head + neck outline
  ctx.strokeStyle='rgba(150,230,255,0.7)';ctx.lineWidth=5;ctx.fillStyle='rgba(95,212,255,0.08)';ctx.beginPath();ctx.arc(0,-330,170,0,7);ctx.fill();ctx.stroke();rr(-90,-170,180,420,40);ctx.fill();ctx.stroke();
  // airway tube narrowing
  const w=70*(1-0.78*k)+Math.sin(t*6)*3;ctx.fillStyle='rgba(255,140,160,0.45)';ctx.fillRect(-60,-200,120,450);ctx.fillStyle='#071222';rr(-w/2,-200,w,450,w/2);ctx.fill();
  // air particles
  for(let i=0;i<8;i++){const ph=((t*(1.4-k)+i/8)%1);ell(Math.sin(i*3)*w*0.25,250-ph*450,6,6,`rgba(200,240,255,${0.8*(1-k*0.7)})`)}
  ctx.restore()}
function pen(x,y,rot,s=1,cap=1){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle='#f4f4f0';rr(-26,-150,52,240,24);ctx.fill();ctx.fillStyle='#ff8a1a';rr(-26,70,52,50,20);ctx.fill();if(cap){ctx.fillStyle='#2a7ad8';rr(-22,-190,44,50,14);ctx.fill()}
  ctx.fillStyle='#e8eef4';rr(-16,-120,32,120,10);ctx.fill();ctx.fillStyle='#ffd23a';ctx.fillRect(-16,-60,32,20);ctx.restore()}
function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{dinner(t);toon(540,1180,0.9,t,{...BENNY,look:0,brow:'worried',eyes:'wide',armR:-0.9});table(t);timerBox('7:42 PM');meter('THROAT','TIGHT',t,'#ff5a5a');capShade()},
  sauce:(lt,p,t)=>{dinner(t);const k=ease(clamp(lt/1.4,0,1));toon(540,1180,0.9,t,{...BENNY,look:0.6*k,brow:'worried'});table(t,{nuts:true});ctx.save();ctx.translate(290,760);const s=1+0.08*Math.sin(t*6);ctx.scale(s,s);ctx.fillStyle='#ff5a5a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText('PEANUTS',0,0);ctx.restore();meter('SAUCE','PEANUTS',t,'#ff5a5a');capShade()},
  hives:(lt,p,t)=>{dinner(t,0.4);const k=ease(clamp(lt/2.2,0,1));ctx.save();ctx.translate(540,1560);ctx.scale(1.7,1.7);toon(0,0,1,t,{...BENNY,look:-0.1,brow:'worried',eyes:'wide'});hivesOn(0,0,1,t,k);lips(0,0,1,k);ctx.restore();meter('SKIN','HIVES',t,'#ff5a5a');capShade()},
  pressure:(lt,p,t)=>{const k=ease(clamp(lt/2.4,0,1));vessels(t,k);gauge(540,1250,lerp(0.75,0.18,k),t,'BLOOD PRESSURE');meter('VESSELS','WIDE OPEN',t,'#ff5a5a');capShade()},
  airway:(lt,p,t)=>{airway(t,ease(clamp(0.3+lt/2.6,0,1)));meter('AIRWAY','SWELLING',t,'#ff5a5a');capShade()},
  pill:(lt,p,t)=>{dinner(t,0.4);const k=ease(clamp(lt/1.3,0,1));toon(lerp(380,540,k),1180,0.9,t,{...BENNY,walk:k<1?1:0,look:0.3,brow:'worried',armR:-1.1});ctx.fillStyle='#fff';ell(640,880,14,8,'#fff');ctx.fillStyle='#8ad';rr(700,900,60,90,10);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.85)';ctx.font='900 46px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText(':'+String(Math.floor(lt*7)%60).padStart(2,'0'),300,760);meter('ALLERGY PILL','WAITING…',t,Y);capShade()},
  mistake:(lt,p,t)=>{dinner(t,0.5);toon(540,1180,0.9,t,{...BENNY,look:0,brow:'worried',eyes:'narrow'});ctx.fillStyle='#8ad';rr(700,900,60,90,10);ctx.fill();bigX(730,945,0.8,t);meter('TOO SLOW','MINUTES',t,'#ff5a5a');capShade()},
  pen:(lt,p,t)=>{dinner(t,0.2);godRays(540,300,1.57,900,300,'255,214,150',0.12);const k=ease(clamp(lt/1.0,0,1));toon(380,1180,0.85,t,{...BENNY,look:0.6,brow:'worried',armR:-0.6});pen(lerp(900,700,k),lerp(1300,900,k),lerp(1.2,0.2,k),1.1,1);glow(700,900,200,'rgba(255,138,26,A)',0.25*k);meter('THE MOVE','EPI PEN',t,'#5fd46a');capShade()},
  thigh:(lt,p,t)=>{dinner(t,0.3);toon(540,1180,0.95,t,{...BENNY,look:-0.3,brow:'worried'});const k=ease(clamp(lt/0.9,0,1));pen(lerp(760,640,k),lerp(860,1000,k),-0.25,0.9,0);if(k>=1){glow(640,1060,120,'rgba(255,214,90,A)',0.5*(0.6+0.4*Math.sin(t*10)))}
    ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.setLineDash([14,10]);ctx.beginPath();ctx.arc(620,1060,70,0,7);ctx.stroke();ctx.setLineDash([]);meter('OUTER THIGH','PUSH HARD',t,'#5fd46a');capShade()},
  hold:(lt,p,t)=>{dinner(t,0.3);toon(540,1180,0.95,t,{...BENNY,look:-0.3,brow:'worried'});pen(640,1000,-0.25,0.9,0);const n=Math.max(1,3-Math.floor(lt*1.6));ctx.save();ctx.font='900 160px Inter';ctx.textAlign='center';ctx.fillStyle=Y;ctx.shadowColor=Y;ctx.shadowBlur=30;ctx.fillText(n,300,800);ctx.restore();meter('HOLD','STEADY',t,'#5fd46a');capShade()},
  call:(lt,p,t)=>{dinner(t,0.4);toon(380,1180,0.9,t,{...BENNY,look:0.6,talk:1,brow:'worried'});const k=ease(clamp(lt/0.8,0,1));phone911(lerp(900,720,k),860,t,'911');meter('CALL','911',t,'#ff5a5a');capShade()},
  wave:(lt,p,t)=>{labBg(t);ctx.save();ctx.strokeStyle='#ff5a5a';ctx.lineWidth=8;ctx.beginPath();for(let x=80;x<=1000;x+=6){const u=(x-80)/920,c=Math.min(1,lt/2.2);const y=1000-(Math.exp(-Math.pow((u-0.2)/0.07,2))*300+Math.exp(-Math.pow((u-0.8)/0.07,2))*260*(u<c?1:0));x===80?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
    ctx.fillStyle='#9fb8cc';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('NOW',240,1060);ctx.fillText('HOURS LATER',820,1060);ctx.restore();meter('REACTION','2ND WAVE',t,'#ff5a5a');capShade()},
  lie:(lt,p,t)=>{dinner(t,0.4);const k=ease(clamp(lt/1.8,0,1));ctx.fillStyle='#5a4a6a';box3(260,1180,560,70,60,'#4a5a7a',{dx:-0.3,dy:-0.4});ctx.save();ctx.translate(lerp(540,360,k),lerp(1180,1135,k));ctx.rotate(-1.45*k);toon(0,0,0.75,t,{...BENNY,look:0,brow:'worried',eyes:k>0.9?'closed':'open'});ctx.restore();if(k<0.2)bigX(540,720,0.6,t);meter('POSITION','LIE DOWN',t,'#5fd46a');capShade()},
  safe:(lt,p,t)=>{dinner(t,0.1);godRays(780,560,2.4,900,260);airwayMini(t);toon(540,1180,0.9,t,{...BENNY,look:0,brow:'neutral',talk:0});meter('YOU','BREATHING',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{dinner(t,0.3);toon(540,1180,0.9,t,{...BENNY,look:0.2});table(t);endCard(seg,t)},
};
function airwayMini(t){for(let i=0;i<10;i++){const ph=(t*0.6+i/10)%1;ell(540+Math.sin(i*2)*40,760-ph*300,8,8,`rgba(200,240,255,${0.7*(1-ph)})`)}}
const CAM={hook:[1.1,1.0],sauce:[1.0,1.05],hives:[1.0,1.06],pressure:[1.0,1.04],airway:[1.0,1.06],pill:[1.0,1.05],mistake:[1.0,1.05],pen:[1.0,1.06],thigh:[1.0,1.08],hold:[1.0,1.04],call:[1.0,1.05],wave:[1.0,1.04],lie:[1.0,1.05],safe:[1.0,1.06],ask:[1.0,1.04]};
