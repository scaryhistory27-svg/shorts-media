// IT'S HAPPENING TO YOU #24 — a big dog is charging at you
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
// suburban sidewalk at dusk (pseudo-3D)
function street(t){const g=ctx.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#2a2a52');g.addColorStop(1,'#e08a5a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  layer(1,()=>{for(let i=0;i<4;i++){const x=-60+i*300;box3(x,620,220,260,80,['#6a5a7a','#5a6a7a','#7a6a5a','#5a7a6a'][i],{dx:0.35,dy:-0.3});ctx.fillStyle='#3a2a3a';ctx.beginPath();ctx.moveTo(x-20,620);ctx.lineTo(x+110,520);ctx.lineTo(x+240,620);ctx.fill();ctx.fillStyle='rgba(255,210,130,0.85)';ctx.fillRect(x+40,680,50,50);ctx.fillRect(x+130,680,50,50)}},0.6);
  ctx.fillStyle='#3f5a3a';ctx.fillRect(-200,880,W+400,120);ctx.fillStyle='#8a8a8e';ctx.beginPath();ctx.moveTo(-200,1000);ctx.lineTo(1280,1000);ctx.lineTo(1280,1300);ctx.lineTo(-200,1300);ctx.fill();ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.lineWidth=4;for(let i=-2;i<10;i++){ctx.beginPath();ctx.moveTo(i*160,1000);ctx.lineTo(i*160-80,1300);ctx.stroke()}
  ctx.fillStyle='#2e2e34';ctx.fillRect(-200,1300,W+400,900);grade(0.2,0.15)}
// dog: big, dark brown; run cycle; o.bark opens mouth; o.calm lowers head/tail wag
function dog(x,y,s,t,o={}){const {run=0,dir=-1,bark=0,calm=0}=o;shadow(x,y+4,120*s,22*s);ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);const ph=t*14*run,bob=run?Math.abs(Math.sin(ph))*-14:Math.sin(t*3)*2;
  const col='#5a3a22',dk='#3a2414';ctx.lineCap='round';
  [[-70,0],[-50,Math.PI],[60,Math.PI/2],[80,Math.PI*1.5]].forEach(([lx,o2],i)=>{const sw=Math.sin(ph+o2)*30*run;cap3(lx,-90+bob,lx+sw,-6,16,i%2?dk:col)});
  body3(20,-175+bob,270,105,50,col);
  const ty=calm?-150:-190;ctx.strokeStyle=col;ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-105,-150+bob);ctx.quadraticCurveTo(-150,ty+bob,-150+Math.sin(t*(calm?14:4))*16,ty-20+bob);ctx.stroke();
  const hy=(calm?-140:-190)+bob;sph(150,hy,52,col);sph(198,hy+16,30,col);ell(222,hy+6,12,10,'#111');
  ctx.fillStyle=dk;ctx.beginPath();ctx.moveTo(118,hy-40);ctx.lineTo(132,hy-86);ctx.lineTo(160,hy-46);ctx.fill();
  ell(168,hy-12,8,8,'#fff');ell(170,hy-12,4,6,'#111');ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(154,hy-26);ctx.lineTo(182,hy-20+(calm?-6:6));ctx.stroke();
  const m=bark?Math.abs(Math.sin(t*12))*22:0;ctx.fillStyle='#2a0a0a';ctx.beginPath();ctx.moveTo(176,hy+28);ctx.lineTo(228,hy+30);ctx.lineTo(220,hy+30+m);ctx.lineTo(180,hy+34+m*0.6);ctx.fill();if(bark){ctx.fillStyle='#fff';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(184+i*10,hy+30);ctx.lineTo(188+i*10,hy+40);ctx.lineTo(192+i*10,hy+30);ctx.fill()}}
  ctx.restore()}
function barkFx(x,y,t){ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=5;for(let i=0;i<3;i++){const r=40+((t*3+i/3)%1)*90;ctx.beginPath();ctx.arc(x,y,r,-0.6,0.6);ctx.stroke()}}
const DOGX=(lt,a,b,d)=>lerp(a,b,ease(clamp(lt/d,0,1)));
const SCN={
  hook:(lt,p,t)=>{dolly(t,30,0);street(t);dog(DOGX(lt,980,700,2.4),1180,1.15,t,{run:1,bark:1});barkFx(560,960,t);toon(250,1200,0.85,t,{...BENNY,look:0.8,brow:'sad'});timerBox('6:12 PM');meter('DOG','CHARGING',t,'#ff5a5a');capShade()},
  close:(lt,p,t)=>{street(t);const z=1+0.3*ease(clamp(lt/2.4,0,1));ctx.save();ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-540,-1050);dog(720,1180,1.3,t,{run:1,bark:1});ctx.restore();barkFx(520,920,t);meter('DISTANCE','CLOSING',t,'#ff5a5a');capShade()},
  heart:(lt,p,t)=>{labBg(t);xray(540,950,1.0,t,{lungs:1,heart:1});meter('HEART','POUNDING',t,'#ff5a5a');capShade()},
  run:(lt,p,t)=>{street(t);const k=ease(clamp(lt/1.8,0,1));toon(lerp(400,120,k),1200,0.85,t,{...BENNY,walk:1,dir:-1,brow:'sad'});dog(lerp(900,520,k),1180,1.0,t,{run:1,bark:1});bigX(540,700,1,t);capShade()},
  speed:(lt,p,t)=>{labBg(t);ctx.font='800 44px Inter';ctx.textAlign='left';ctx.fillStyle='#fff';const k=ease(clamp(lt/1.6,0,1));ctx.fillText('YOU',140,800);ctx.fillStyle='rgba(95,212,255,0.9)';rr(300,760,300*k,60,18);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('DOG',140,960);ctx.fillStyle='rgba(255,90,90,0.9)';rr(300,920,600*k,60,18);ctx.fill();meter('CHASE','YOU LOSE',t,'#ff5a5a');capShade()},
  prey:(lt,p,t)=>{street(t);ctx.fillStyle='rgba(120,0,0,0.25)';ctx.fillRect(0,0,W,H);dog(700,1180,1.1,t,{run:0.6,bark:0});toon(300,1200,0.85,t,{...BENNY,walk:1,dir:-1,brow:'sad'});meter('RUNNING','= PREY',t,'#ff5a5a');capShade()},
  stare:(lt,p,t)=>{street(t);dog(720,1180,1.1,t,{bark:1});toon(320,1200,0.85,t,{...BENNY,look:1,brow:'sad',talk:1});bigX(320,780,0.6,t);meter("DON'T",'SCREAM · STARE',t,Y);capShade()},
  tree:(lt,p,t)=>{street(t);godRays(320,500,1.9,700,200);toon(320,1200,0.9,t,{...BENNY,look:0.3});dog(760,1180,1.1,t,{bark:lt<1});meter('THE MOVE','BE A TREE',t,'#5fd46a');capShade()},
  still:(lt,p,t)=>{street(t);toon(320,1200,0.9,t,{...BENNY,look:0.4,brow:'sad'});ctx.strokeStyle='#5fd46a';ctx.lineWidth=5;ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(360,1000);ctx.lineTo(640,1160);ctx.stroke();ctx.setLineDash([]);dog(720,1180,1.1,t,{bark:0});meter('EYES','AT ITS FEET',t,'#5fd46a');capShade()},
  calm:(lt,p,t)=>{street(t);toon(320,1200,0.9,t,{...BENNY,look:0.5,talk:1});dog(740,1180,1.1,t,{bark:0,calm:lt>1});ctx.font='900 64px Inter';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('"NO. GO HOME."',540,760);capShade()},
  sniff:(lt,p,t)=>{street(t);toon(320,1200,0.9,t,{...BENNY,look:0.3});const k=ease(clamp(lt/2.2,0,1));dog(lerp(700,560,k),1180,1.05,t,{calm:1,run:k<1?0.3:0});meter('MOST DOGS','STOP + SNIFF',t,'#5fd46a');capShade()},
  back:(lt,p,t)=>{street(t);const k=ease(clamp(lt/2.4,0,1));toon(lerp(320,170,k),1200,0.9,t,{...BENNY,walk:0.4,look:0.6});dog(600,1180,1.05,t,{calm:1});meter('BACK AWAY','SLOWLY',t,Y);capShade()},
  jacket:(lt,p,t)=>{street(t);toon(320,1200,0.9,t,{...BENNY,look:0.6,armR:1});ctx.fillStyle='#2a5a8a';rr(400,930,120,150,20);ctx.fill();dog(640,1180,1.05,t,{bark:1});meter('IF IT JUMPS','BAG IN FRONT',t,Y);capShade()},
  ball:(lt,p,t)=>{labBg(t);ctx.fillStyle='rgba(95,212,255,0.25)';ell(540,880,220,150,'rgba(95,212,255,0.25)');ctx.save();ctx.translate(540,900);ctx.rotate(0.3);toon(0,120,0.7,t,{...BENNY,look:0,brow:'sad'});ctx.restore();ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.beginPath();ctx.arc(540,880,250,0,Math.PI*2);ctx.stroke();meter('KNOCKED DOWN','BALL · NECK',t,Y);capShade()},
  safe:(lt,p,t)=>{street(t);const k=ease(clamp(lt/2.4,0,1));dog(lerp(640,1150,k),1180,1.0,t,{run:0.5,dir:1,calm:1});toon(320,1200,0.9,t,{...BENNY,look:0.6});meter('YOU','SAFE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{street(t);toon(320,1200,0.9,t,{...BENNY,look:0.2});endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],close:[1.0,1.04],heart:[1.0,1.04],run:[1.0,1.05],speed:[1.0,1.04],prey:[1.0,1.06],stare:[1.0,1.05],tree:[1.0,1.06],still:[1.0,1.05],calm:[1.0,1.05],sniff:[1.0,1.05],back:[1.0,1.05],jacket:[1.0,1.06],ball:[1.0,1.04],safe:[1.0,1.05],ask:[1.0,1.04]};
