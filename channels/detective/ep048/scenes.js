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
// IT'S HAPPENING TO YOU #40 — a live power line falls across your car
function stormRoad(t,o={}){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#0a0f1c');g.addColorStop(1,'#26304a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  layer(1,()=>{ctx.fillStyle='#0c1220';for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-100+i*150,1000);ctx.lineTo(-40+i*150,640+(i%3)*60);ctx.lineTo(20+i*150,1000);ctx.fill()}});
  ctx.fillStyle='#1c2230';ctx.fillRect(-200,980,W+400,900);ctx.fillStyle='rgba(120,140,180,0.25)';for(let i=0;i<6;i++)ctx.fillRect(-200+((i*260+t*0)%1500),1240,140,10);
  if(Math.sin(t*0.9)>0.97){ctx.fillStyle='rgba(220,230,255,0.25)';ctx.fillRect(-200,-200,W+400,H+400)}
  ctx.strokeStyle='rgba(170,190,230,0.35)';ctx.lineWidth=2;for(let i=0;i<70;i++){const x=(i*73+t*240)%1300-100,y=(i*131+t*900)%1900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+34);ctx.stroke()}
  if(o.rings){for(let i=0;i<4;i++){const r=((t*120+i*110)%440)+80;ctx.strokeStyle=`rgba(120,200,255,${0.5*(1-r/520)})`;ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(o.rx||540,1180,r,r*0.25,0,0,7);ctx.stroke()}}
  grade(0.05,0.35)}
function pole(x,y,t,tilt){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.fillStyle='#4a3a2a';ctx.fillRect(-16,-700,32,700);ctx.fillRect(-90,-660,180,18);ctx.restore()}
function sparks(x,y,t,n=14){for(let i=0;i<n;i++){const a=(i*2.4+t*9)%6.28,r=((t*300+i*37)%90);ctx.strokeStyle=`rgba(255,${200+i*3},120,${1-r/90})`;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*0.4,y+Math.sin(a)*r*0.4);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r-10);ctx.stroke()}glow(x,y,160,'rgba(255,220,140,A)',0.5*(0.6+0.4*Math.sin(t*30)))}
function car(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);shadow(0,10,330,40);box3(-320,-150,640,140,60,o.col||'#3a6aa8',{dx:0,dy:-0.4});ctx.fillStyle=o.col||'#3a6aa8';ctx.beginPath();ctx.moveTo(-190,-150);ctx.lineTo(-120,-270);ctx.lineTo(140,-270);ctx.lineTo(220,-150);ctx.fill();ctx.fillStyle='#1a2a3e';ctx.beginPath();ctx.moveTo(-165,-158);ctx.lineTo(-110,-255);ctx.lineTo(10,-255);ctx.lineTo(10,-158);ctx.fill();ctx.beginPath();ctx.moveTo(26,-158);ctx.lineTo(26,-255);ctx.lineTo(130,-255);ctx.lineTo(196,-158);ctx.fill();
  if(o.benny){ctx.save();ctx.beginPath();ctx.rect(-160,-255,170,97);ctx.clip();toon(-70,40,0.62,t,{...BENNY,eyes:o.eyes||'wide',brow:o.brow||'raised',look:o.look||0.3,armL:o.armL||0.4,armR:o.armR||0.4});ctx.restore()}
  for(const wx of[-200,200]){ell(wx,-10,62,62,'#111');ell(wx,-10,28,28,'#666')}ell(305,-95,18,12,'rgba(255,240,190,0.95)');glow(330,-95,220,'rgba(255,240,190,A)',0.25);if(o.fire){for(let i=0;i<10;i++){const k=(t*1.6+i/10)%1;ell(-260+i*20,-170-k*160,26*(1-k)+8,34*(1-k)+8,`rgba(255,${120+i*10},40,${0.8*(1-k)})`)}glow(-180,-220,300,'rgba(255,120,40,A)',0.5)}ctx.restore()}
function wireOnCar(t,x0,y0){ctx.strokeStyle='#050505';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(700,780,560,1010);ctx.quadraticCurveTo(450,1200,120,1230);ctx.stroke();sparks(120,1230,t,10);sparks(560,1010,t+0.5,8)}
function body(t,k){labBg(t);ctx.save();ctx.translate(540,1100);toon(0,0,1.5,t,{...BENNY,eyes:'wide',brow:'raised',armL:0.3,armR:0.3});ctx.restore();ctx.strokeStyle='#ffe05a';ctx.lineWidth=10;ctx.shadowColor='#ffe05a';ctx.shadowBlur=30;ctx.beginPath();const pts=[[700,520],[600,620],[640,760],[560,900],[600,1040],[520,1180],[560,1320]];const n=Math.floor(k*pts.length);pts.slice(0,Math.max(2,n)).forEach((p,i)=>i?ctx.lineTo(p[0]+Math.sin(t*40+i)*8,p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.shadowBlur=0}
// ch4 #43 — broken down in the desert with one bottle of water
// #45 — e-bike lithium battery thermal runaway in the hallway (FDNY / UL FSRI guidance)
function hall(t,o={}){const sm=o.smoke||0;ctx.fillStyle='#1a1c26';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#262a38';ctx.beginPath();ctx.moveTo(-100,-100);ctx.lineTo(380,420);ctx.lineTo(380,1000);ctx.lineTo(-100,1300);ctx.fill();ctx.fillStyle='#20232f';ctx.beginPath();ctx.moveTo(W+100,-100);ctx.lineTo(700,420);ctx.lineTo(700,1000);ctx.lineTo(W+100,1300);ctx.fill();
  ctx.fillStyle='#14161e';ctx.fillRect(380,420,320,580);ctx.fillStyle='#5a3a26';rr(450,520,180,480,4);ctx.fill();ell(605,770,9,9,'#d9b030');ctx.fillStyle='#2a2622';ctx.beginPath();ctx.moveTo(-100,1300);ctx.lineTo(380,1000);ctx.lineTo(700,1000);ctx.lineTo(W+100,1300);ctx.lineTo(W+100,H+100);ctx.lineTo(-100,H+100);ctx.fill();
  if(o.doorsL){ctx.fillStyle=o.closed?'#4a3426':'#0a0a0e';ctx.beginPath();ctx.moveTo(60,560);ctx.lineTo(220,660);ctx.lineTo(220,1100);ctx.lineTo(60,1190);ctx.fill()}
  lightCone(540,380,0.3,800,300,'255,220,170',0.06);if(sm>0){for(let i=0;i<10;i++){const f=(t*0.15+i/10)%1;ell(540+Math.sin(i*3+t*0.5)*300,900-f*700,200+f*200,90+f*60,`rgba(40,40,46,${0.45*sm*(1-f*0.5)})`)}ctx.fillStyle=`rgba(30,30,34,${0.35*sm})`;ctx.fillRect(-100,-100,W+200,500)}}
function ebike(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#15171e';ctx.lineWidth=14;[[-170,0],[170,0]].forEach(([wx])=>{ctx.beginPath();ctx.arc(wx,-90,90,0,7);ctx.stroke();ctx.strokeStyle='#3a3e4a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(wx,-90,60,0,7);ctx.stroke();ctx.strokeStyle='#15171e';ctx.lineWidth=14});
  ctx.strokeStyle='#2a6a9a';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-170,-90);ctx.lineTo(-40,-220);ctx.lineTo(120,-220);ctx.lineTo(170,-90);ctx.moveTo(-40,-220);ctx.lineTo(-10,-90);ctx.lineTo(-170,-90);ctx.moveTo(120,-220);ctx.lineTo(140,-300);ctx.stroke();ctx.fillStyle='#111';rr(-80,-250,100,24,10);ctx.fill();
  const h=o.heat||0,sw=1+0.12*h+(h>0.5?Math.sin(t*20)*0.02*h:0);ctx.save();ctx.translate(40,-200);ctx.scale(sw,sw);ctx.fillStyle=`rgb(${40+h*180|0},${44+h*30|0},${52-h*20|0})`;rr(-60,-28,120,56,12);ctx.fill();ctx.restore();
  if(h>0.3)glow(40,-200,160*h,'rgba(255,110,40,A)',0.5*h);if(o.plug){ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(100,-200);ctx.quadraticCurveTo(260,-60,300,-260);ctx.stroke()}ctx.restore();
  if(o.fire){for(let i=0;i<16;i++){const f=(t*1.6+i/16)%1,dx=Math.sin(i*2.1)*60*o.fire;ctx.fillStyle=`rgba(255,${200-f*150|0},40,${(1-f)*0.8*o.fire})`;ctx.beginPath();ctx.arc(x+40*s+dx+f*dx,y-200*s-f*260*o.fire,(26-f*14)*o.fire+4,0,7);ctx.fill()}}
  if(o.hiss){ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=3;for(let i=0;i<4;i++){const f=(t*1.5+i/4)%1;ctx.beginPath();ctx.moveTo(x+40*s+f*90,y-240*s-f*80);ctx.lineTo(x+40*s+f*120,y-240*s-f*110);ctx.stroke()}}}
function cells(t,k){const n=8;for(let i=0;i<n;i++){const x=180+i*92,hot=clamp(k*n-i,0,1);ctx.fillStyle=`rgb(${60+hot*195|0},${70+hot*60|0},${80-hot*40|0})`;rr(x-34,640,68,300,20);ctx.fill();if(hot>0.6)glow(x,790,120,'rgba(255,120,40,A)',0.45*hot);ctx.fillStyle='#ccd';rr(x-16,622,32,22,6);ctx.fill()}}
function street(t){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#0b1022');g.addColorStop(1,'#1e2236');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);stars(t,0.4);ctx.fillStyle='#262a38';ctx.fillRect(120,300,560,860);for(let r=0;r<5;r++)for(let c=0;c<3;c++){const lit=(r*3+c)%4===0;ctx.fillStyle=lit?'rgba(255,210,140,0.85)':'#12141c';ctx.fillRect(170+c*170,360+r*150,90,90)}glow(300,520,140,'rgba(255,120,40,A)',0.35+0.1*Math.sin(t*5));ctx.fillStyle='#2c2c30';ctx.fillRect(-100,1160,W+200,H)}
function walkerB(x,y,s,t,o){toon(x,y,s,t,Object.assign({},BENNY,o))}
const SCN={
  hook:(lt,p,t)=>{hall(t);ebike(560,1180,1.0,t,{heat:0.5,hiss:1,plug:1});walkerB(270,1320,1.15,t,{eyes:'wide',brow:'raised',look:1});capShade()},
  charging:(lt,p,t)=>{hall(t);ebike(560,1180,1.0,t,{heat:0.2,plug:1});clock('2:07',880,340,52,'#ff3a3a',t,'AM');meter('CHARGING','ALL NIGHT',t,'#ffe05a');capShade()},
  swell:(lt,p,t)=>{ctx.fillStyle='#14161e';ctx.fillRect(-100,-100,W+200,H+200);ebike(480,1300,2.2,t,{heat:0.4+0.4*ease(clamp(lt/3,0,1)),hiss:1});meter('BATTERY','SWELLING',t,'#ff5a5a');capShade()},
  grab:(lt,p,t)=>{hall(t,{smoke:0.2});ebike(620,1180,1.0,t,{heat:0.8,hiss:1});walkerB(lerp(200,380,ease(clamp(lt/2,0,1))),1320,1.2,t,{eyes:'narrow',look:1,armR:1.4});meter('INSTINCT','GRAB IT',t,'#ff5a5a');capShade()},
  dont:(lt,p,t)=>{hall(t,{smoke:0.3});ebike(620,1180,1.0,t,{heat:0.9,hiss:1});walkerB(380,1320,1.2,t,{eyes:'wide',brow:'raised',look:1});if(lt>0.3)bigX(620,960,0.9,t);meter('THERMAL','RUNAWAY',t,'#ff5a5a');capShade()},
  domino:(lt,p,t)=>{labBg(t);cells(t,ease(clamp(lt/3.2,0,1)));meter('CELL BY CELL','HEAT SPREADS',t,'#ff5a5a');capShade()},
  flames:(lt,p,t)=>{hall(t,{smoke:0.6});ebike(560,1180,1.0,t,{heat:1,fire:ease(clamp(lt/1,0,1))});glow(560,950,500,'rgba(255,100,30,A)',0.3);meter('SMOKE','TOXIC',t,'#ff5a5a');capShade()},
  blocked:(lt,p,t)=>{hall(t,{smoke:0.7});ebike(540,1100,0.9,t,{heat:1,fire:1});ctx.strokeStyle='#ff5a5a';ctx.lineWidth=8;ctx.strokeRect(440,510,200,500);meter('FRONT DOOR','BLOCKED',t,'#ff5a5a');capShade()},
  out:(lt,p,t)=>{hall(t,{smoke:0.5,doorsL:1});ebike(760,1100,0.7,t,{heat:1,fire:1});const k=ease(clamp(lt/3,0,1));walkerB(lerp(500,140,k),1330,1.2,t,{eyes:'narrow',look:-1,armR:2.2});meter('STEP 1','GET OUT',t,'#5fe08a');capShade()},
  close:(lt,p,t)=>{hall(t,{smoke:0.4*(1-clamp(lt/2,0,1)),doorsL:1,closed:lt>0.8});walkerB(300,1330,1.2,t,{eyes:'narrow',look:-1,armL:1.6});meter('STEP 2','CLOSE DOORS',t,'#5fe08a');capShade()},
  call:(lt,p,t)=>{street(t);walkerB(760,1320,1.2,t,{eyes:'narrow',look:-1,armR:2.2});phone911(820,800,t,'CALLING 911');meter('STEP 3','CALL 911',t,'#5fe08a');capShade()},
  never:(lt,p,t)=>{hall(t);ebike(560,1180,1.0,t,{plug:1});ctx.strokeStyle='#ff5a5a';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(300,700);ctx.lineTo(820,1220);ctx.stroke();meter('NEXT TIME','NOT BY EXITS',t,'#5fe08a');capShade()},
  ask:(lt,p,t,d,seg)=>{street(t);walkerB(540,1320,1.25,t,{eyes:'happy',look:1});endCard(seg,t)}
};
const CAM={hook:[1.1,1.0],charging:[1.0,1.04],swell:[1.0,1.08],grab:[1.0,1.04],dont:[1.05,1.1],domino:[1.0,1.04],flames:[1.0,1.08],blocked:[1.0,1.05],out:[1.0,1.04],close:[1.0,1.04],call:[1.0,1.04],never:[1.0,1.04],ask:[1.0,1.04]};
