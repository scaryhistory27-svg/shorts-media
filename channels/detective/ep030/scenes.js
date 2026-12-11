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

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
// IT'S HAPPENING TO YOU #27 — hand stuck in the garbage disposal
const SK='#f0c29a';
function sinkRoom(t,dim=0){layer(3,()=>{room3(t,{wall:'#cdd8d2',floor:'#6a7a74',back:[200,400,880,1040]});ctx.fillStyle='#8aa4b8';ctx.fillRect(320,470,440,300);ctx.fillStyle='#d8eef8';ctx.fillRect(334,484,412,272);ctx.fillStyle='rgba(255,200,120,0.4)';ctx.fillRect(334,640,412,116);
  // switch on wall
  ctx.fillStyle='#f4f4f0';rr(820,820,70,110,10);ctx.fill();ctx.fillStyle='#d0d0c8';rr(840,840,30,70,6);ctx.fill()},1.5);layer(1.6,()=>pendant(540,250,t));if(dim){ctx.fillStyle=`rgba(4,8,16,${dim})`;ctx.fillRect(-200,-200,W+400,H+400)}}
function counter(t){box3(80,1080,920,90,70,'#e0e4e4',{dx:0,dy:-0.4});ctx.fillStyle='#4a5a64';ctx.fillRect(100,1170,880,400);ctx.fillStyle='#3a4852';for(let i=0;i<3;i++)ctx.fillRect(130+i*290,1200,250,340);ctx.fillStyle='#9aa';rr(470,1050,140,30,10);ctx.fill()}
// x-ray cutaway of sink + disposal + hand
function cut(t,o={}){labBg(t);const sw=o.swell||0,tw=o.twist||0,out=o.out||0;
  ctx.strokeStyle='rgba(150,230,255,0.8)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(140,420);ctx.lineTo(220,700);ctx.lineTo(440,700);ctx.lineTo(440,760);ctx.moveTo(640,760);ctx.lineTo(640,700);ctx.lineTo(860,700);ctx.lineTo(940,420);ctx.stroke();
  // disposal body
  ctx.fillStyle='rgba(95,212,255,0.10)';rr(360,760,360,420,40);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(95,212,255,0.18)';rr(400,1060,280,70,20);ctx.fill();
  ctx.save();ctx.translate(540,1040);ctx.rotate(o.spin?t*8:0);ctx.fillStyle='rgba(200,240,255,0.5)';ctx.fillRect(-120,-8,240,16);ell(-110,0,14,14,'rgba(200,240,255,0.7)');ell(110,0,14,14,'rgba(200,240,255,0.7)');ctx.restore();
  // ring
  if(!o.noRing){glow(600,1010,60,'rgba(255,210,90,A)',0.6);ctx.strokeStyle='#ffd23a';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(600,1010,22,12,0,0,7);ctx.stroke()}
  // power LED
  ell(690,800,12,12,o.power===0?'#5fd46a':'#ff3a3a');glow(690,800,40,o.power===0?'rgba(95,212,106,A)':'rgba(255,58,58,A)',0.6);
  // arm + hand
  ctx.save();ctx.beginPath();ctx.rect(-200,300,W+400,H);ctx.clip();ctx.translate(0,-out*520);ctx.fillStyle=SK;ctx.beginPath();ctx.moveTo(470-sw*10,330);ctx.lineTo(610+sw*10,330);ctx.lineTo(600+sw*14,800);ctx.lineTo(480-sw*14,800);ctx.fill();
  ctx.save();ctx.translate(540,880);ctx.rotate(Math.sin(tw*Math.PI*2)*0.35);ctx.scale(1+sw*0.25,1);ctx.fillStyle=SK;ctx.beginPath();ctx.ellipse(0,0,70,90,0,0,7);ctx.fill();for(let i=0;i<4;i++){rr(-56+i*30,40,24,90-Math.abs(i-1.5)*14,12);ctx.fill()}
  if(sw>0){ctx.fillStyle=`rgba(255,80,80,${0.35*sw})`;ctx.beginPath();ctx.ellipse(0,0,74,94,0,0,7);ctx.fill()}ctx.restore();ctx.restore();{const g=ctx.createLinearGradient(0,300,0,420);g.addColorStop(0,'#071222');g.addColorStop(1,'rgba(7,18,34,0)');ctx.fillStyle=g;ctx.fillRect(-200,300,W+400,120)}
  // rubber flange squeezing the wrist
  ctx.fillStyle='rgba(40,40,40,0.85)';ctx.fillRect(430,750,70-sw*8,22);ctx.fillRect(580+sw*8,750,70-sw*8,22);
  if(o.soap){for(let i=0;i<8;i++){const ph=(t*0.8+i/8)%1;ell(500+(i%2)*80,lerp(720,860,ph),9,12,`rgba(120,230,120,${0.8*(1-ph)})`)}glow(540,760,120,'rgba(120,230,120,A)',0.3)}}
function wallSwitch(t,on){ctx.fillStyle='#0d1626';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#cdd8d2';ctx.fillRect(140,300,800,900);ctx.fillStyle='#f4f4f0';rr(380,480,320,520,40);ctx.fill();ctx.fillStyle='#d0d0c8';rr(470,560,140,360,24);ctx.fill();ctx.fillStyle='#e8e8e0';rr(480,on?570:740,120,170,20);ctx.fill();
  ctx.fillStyle='#2a2a2a';ctx.font='900 36px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('DISPOSAL',540,1060)}
function arrowsOut(x,y,t,col){ctx.strokeStyle=col;ctx.lineWidth=8;for(const s of[-1,1]){const k=(t*2)%1;ctx.beginPath();ctx.moveTo(x+s*(90+k*30),y);ctx.lineTo(x+s*(150+k*30),y);ctx.stroke()}}
const SCN={
  hook:(lt,p,t)=>{sinkRoom(t);toon(540,1330,1.5,t,{...BENNY,look:0,brow:'worried',eyes:'wide',armR:0.15});counter(t);timerBox('6:18 PM');meter('HAND','STUCK',t,'#ff5a5a');capShade()},
  ring:(lt,p,t)=>{cut(t,{});const k=ease(clamp(lt/1.2,0,1));if(k<1){ctx.strokeStyle='#ffd23a';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(600,lerp(500,1010,k),22,12,0,0,7);ctx.stroke()}meter('WRIST','TRAPPED',t,'#ff5a5a');capShade()},
  heart:(lt,p,t)=>{cut(t,{swell:ease(clamp(lt/2.5,0,1))*0.7});const bpm=Math.round(lerp(72,130,ease(clamp(lt/2,0,1))));meter('HEART RATE',bpm+' BPM',t,'#ff5a5a');heartbeat(t,0.35);capShade()},
  switch:(lt,p,t)=>{wallSwitch(t,0);const k=0.5+0.5*Math.sin(t*6);glow(540,740,300,'rgba(255,58,58,A)',0.25*k);ctx.strokeStyle='#ff5a5a';ctx.lineWidth=6;ctx.setLineDash([16,12]);rr(360,460,360,560,46);ctx.stroke();ctx.setLineDash([]);meter('DANGER','ONE BUMP',t,'#ff5a5a');capShade()},
  yank:(lt,p,t)=>{sinkRoom(t,0.2);const j=Math.sin(t*14)*10;toon(540+j,1330-Math.abs(j),1.5,t,{...BENNY,look:-0.2,brow:'angry',eyes:'narrow',armR:0.15});counter(t);bigX(800,700,0.7,t);meter('MISTAKE','YANKING',t,'#ff5a5a');capShade()},
  swell:(lt,p,t)=>{cut(t,{swell:0.7+0.3*ease(clamp(lt/2,0,1)),out:Math.max(0,Math.sin(t*9))*0.02});arrowsOut(540,880,t,'#ff5a5a');meter('SWELLING','TIGHTER',t,'#ff5a5a');capShade()},
  power:(lt,p,t)=>{cut(t,{swell:0.8});godRays(540,200,1.57,800,300,'255,214,150',0.08);meter('THE MOVE','POWER OFF',t,'#5fd46a');capShade()},
  unplug:(lt,p,t)=>{ctx.fillStyle='#1a2430';ctx.fillRect(-200,-200,W+400,H+400);box3(120,420,840,780,40,'#3a4852',{dx:0,dy:-0.4});ctx.fillStyle='#24303a';ctx.fillRect(160,460,760,700);ctx.fillStyle='#8a96a0';rr(380,440,320,500,60);ctx.fill();
    ctx.fillStyle='#f4f4f0';rr(760,700,110,150,14);ctx.fill();ell(795,760,8,14,'#333');ell(835,760,8,14,'#333');const k=ease(clamp((lt-0.6)/0.8,0,1));ctx.save();ctx.translate(lerp(815,620,k),lerp(780,820,k));ctx.fillStyle='#2a2a2a';rr(-40,-30,80,60,10);ctx.fill();ctx.strokeStyle='#2a2a2a';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(-140,40,-260,-180);ctx.stroke();ctx.fillStyle=SK;ell(10,0,46,40,SK);ctx.restore();
    meter('POWER',k>0.9?'UNPLUGGED':'…',t,'#5fd46a');capShade()},
  nobody:(lt,p,t)=>{wallSwitch(t,lt>0.8);if(lt>0.8){bigX(540,740,0.9,t)}meter('DISPOSAL','DEAD',t,'#5fd46a');capShade()},
  soap:(lt,p,t)=>{cut(t,{swell:0.7,soap:1,power:0});ctx.save();ctx.translate(780,560);ctx.rotate(-2.2);ctx.fillStyle='#5fd46a';rr(-50,-90,100,180,20);ctx.fill();ctx.fillStyle='#e8f8e8';rr(-20,-120,40,40,8);ctx.fill();ctx.restore();meter('SOAP','SLIPPERY',t,'#5fd46a');capShade()},
  relax:(lt,p,t)=>{sinkRoom(t,0.1);toon(540,1330,1.5,t,{...BENNY,look:0,brow:'neutral',eyes:'closed',armR:0.15});counter(t);for(let i=0;i<6;i++){const ph=(t*0.5+i/6)%1;ell(600+Math.sin(i*2)*30,700-ph*240,8,8,`rgba(200,240,255,${0.7*(1-ph)})`)}const bpm=Math.round(lerp(130,95,ease(clamp(lt/2.4,0,1))));meter('HEART RATE',bpm+' BPM',t,'#5fd46a');capShade()},
  twist:(lt,p,t)=>{cut(t,{swell:lerp(0.7,0.3,clamp(lt/2.5,0,1)),soap:1,power:0,twist:lt*0.6});ctx.strokeStyle=Y;ctx.lineWidth=8;ctx.beginPath();ctx.arc(540,880,150,-0.6+t*2,1.4+t*2);ctx.stroke();meter('TWIST','SLOWLY',t,'#5fd46a');capShade()},
  call:(lt,p,t)=>{sinkRoom(t,0.2);toon(380,1330,1.45,t,{...BENNY,look:0.6,talk:1,brow:'worried',armR:0.15});counter(t);const k=ease(clamp(lt/0.8,0,1));phone911(lerp(900,740,k),760,t,'911');meter('BACKUP','CALL 911',t,'#ff5a5a');capShade()},
  free:(lt,p,t)=>{cut(t,{power:0,soap:1,out:ease(clamp(lt/1.6,0,1))});glow(540,600,300,'rgba(95,212,106,A)',0.2*ease(clamp(lt/1.6,0,1)));meter('YOUR HAND','FREE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{sinkRoom(t,0.1);toon(540,1330,1.5,t,{...BENNY,look:0.2,brow:'raised',armR:-0.4});counter(t);endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],ring:[1.0,1.05],heart:[1.0,1.06],switch:[1.0,1.08],yank:[1.0,1.04],swell:[1.0,1.06],power:[1.0,1.04],unplug:[1.0,1.06],nobody:[1.0,1.05],soap:[1.0,1.05],relax:[1.0,1.04],twist:[1.0,1.05],call:[1.0,1.05],free:[1.0,1.06],ask:[1.0,1.04]};
