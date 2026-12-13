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
// IT'S HAPPENING TO YOU #31 — water bulging through the ceiling
function living(t,o={}){layer(3,()=>{room3(t,{wall:'#4a5a6a',floor:'#5a4630',ceil:'#6e6a62',back:[200,440,880,1080]});
  ctx.fillStyle='#2a3448';ctx.fillRect(620,540,200,220);ctx.fillStyle='rgba(120,150,200,0.25)';ctx.fillRect(630,550,180,200);
  // couch
  box3(250,900,420,150,60,'#6a4a5a',{dx:-0.3,dy:-0.4});box3(250,840,420,70,40,'#7a5a6a',{dx:-0.3,dy:-0.4});
  // lamp
  ctx.fillStyle='#3a3a40';ctx.fillRect(780,760,10,300);ctx.fillStyle=o.dark?'#5a5040':'#f0d8a0';ctx.beginPath();ctx.moveTo(745,760);ctx.lineTo(825,760);ctx.lineTo(805,700);ctx.lineTo(765,700);ctx.fill()},1.5);
  if(!o.dark)glow(785,740,260,'rgba(255,210,140,A)',0.16);
  const b=o.bulge??1,cx=o.bx||470;if(b>0){ctx.fillStyle=`rgba(120,90,50,${0.35*b})`;ctx.beginPath();ctx.ellipse(cx,360,260*b+30,46,0,0,7);ctx.fill();
    const sag=b*(150+Math.sin(t*2)*6);const g=ctx.createRadialGradient(cx,360+sag*0.5,10,cx,360,240);g.addColorStop(0,'#8a7050');g.addColorStop(1,'#bdb4a4');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,360,230*b+10,sag,0,0,Math.PI);ctx.fill();
    ctx.strokeStyle='rgba(80,60,40,0.5)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(cx,360,230*b+10,sag,0,0,Math.PI);ctx.stroke();
    if(o.drip!==0)for(let i=0;i<3;i++){const ph=(t*1.3+i/3)%1;ell(cx+(i-1)*30,360+sag+ph*(o.dripTo||560),7,11,'rgba(150,200,255,0.85)')}}
  if(o.dark){ctx.fillStyle=`rgba(2,4,10,${o.dark})`;ctx.fillRect(-200,-200,W+400,H+400)}}
function bucket(x,y,fill,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='#2a6ab0';ctx.beginPath();ctx.moveTo(-80,-120);ctx.lineTo(80,-120);ctx.lineTo(62,0);ctx.lineTo(-62,0);ctx.fill();ctx.fillStyle='#3a8ad0';ctx.beginPath();ctx.ellipse(0,-120,80,18,0,0,7);ctx.fill();
  if(fill>0){ctx.fillStyle='rgba(120,190,255,0.85)';ctx.beginPath();ctx.ellipse(0,-120+(1-fill)*10,72,14,0,0,7);ctx.fill()}ctx.strokeStyle='#1a3a60';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,-130,86,Math.PI*1.05,Math.PI*1.95);ctx.stroke();ctx.restore()}
function valve(x,y,rot,t){ctx.save();ctx.fillStyle='#8a929c';ctx.fillRect(-200,y-30,W+400,60);ctx.fillStyle='#6a727c';ctx.fillRect(x-60,y-50,120,100);ctx.translate(x,y-130);ctx.rotate(rot);ctx.strokeStyle='#d23a3a';ctx.lineWidth=22;ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.stroke();for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2);ctx.fillStyle='#d23a3a';ctx.fillRect(-8,0,16,110);ctx.restore()}ell(0,0,26,26,'#a02a2a');ctx.restore();ctx.fillStyle='#4a525c';ctx.fillRect(x-14,y-130,28,90)}
function panel(t,flip){ctx.fillStyle='#14181f';ctx.fillRect(-200,-200,W+400,H+400);box3(300,430,480,780,40,'#9aa2ac',{dx:-0.2,dy:-0.3});ctx.fillStyle='#2a2e36';ctx.fillRect(330,460,420,720);for(let r=0;r<8;r++)for(let c=0;c<2;c++){const x=380+c*200,y=490+r*85,tgt=(r===3&&c===1);const on=tgt?1-flip:1;ctx.fillStyle='#1a1e24';rr(x,y,140,60,8);ctx.fill();ctx.fillStyle=tgt?(on>0.5?'#e8e8e8':'#ff5a5a'):'#d8d8d8';rr(x+(on>0.5?80:10),y+10,50,40,6);ctx.fill();if(tgt){ctx.fillStyle='#ffd23a';ctx.font='800 20px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText('LIVING RM',x+150-300,y+40)}}
  if(flip>0.5)glow(660,770,140,'rgba(255,90,90,A)',0.3)}
function upstairs(t,k){ctx.fillStyle='#0c1220';ctx.fillRect(-200,-200,W+400,H+400);
  // cutaway: floor above, joists, ceiling drywall below
  ctx.fillStyle='#5a4630';ctx.fillRect(0,520,W,40);for(let i=0;i<8;i++){ctx.fillStyle='#8a6a40';ctx.fillRect(40+i*140,560,40,200)}ctx.fillStyle='#d8d2c4';ctx.fillRect(0,760,W,30);
  ctx.fillStyle='#a8b0ba';ctx.fillRect(0,640,W,26);const bx=560;ctx.fillStyle='#2a3038';ctx.fillRect(bx-14,630,28,46);
  for(let i=0;i<14;i++){const ph=(t*2+i/14)%1;ell(bx+Math.cos(i*2.4)*ph*160,653+Math.sin(i*1.7)*ph*60,8,8,`rgba(140,200,255,${0.9*(1-ph)})`)}
  const lv=ease(clamp(k,0,1));ctx.fillStyle='rgba(110,180,255,0.6)';ctx.fillRect(80,760-lv*60,920,lv*60);
  ctx.fillStyle='#ffd23a';ctx.font='800 30px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('BURST PIPE',bx,610);ctx.fillText('YOUR CEILING ↓',540,850)}
const SCN={
  hook:(lt,p,t)=>{living(t,{bulge:0.8+0.2*ease(clamp(lt/2,0,1))});toon(640,1260,1.1,t,{...BENNY,look:-0.4,brow:'worried',eyes:'wide'});meter('CEILING','BULGING',t,'#ff5a5a');capShade()},
  stain:(lt,p,t)=>{const k=ease(clamp(lt/3,0,1));living(t,{bulge:lerp(0.35,0.9,k),dark:0.15});toon(lerp(980,700,ease(clamp(lt/1.6,0,1))),1260,1.1,t,{...BENNY,walk:lt<1.6?1:0,look:-0.6,brow:'worried'});meter('STAIN','SPREADING',t,'#ffd23a');capShade()},
  heart:(lt,p,t)=>{living(t,{bulge:1});ctx.save();ctx.strokeStyle='rgba(150,200,255,0.5)';ctx.lineWidth=4;for(let i=0;i<3;i++){const ph=(t*0.9+i/3)%1;ctx.beginPath();ctx.ellipse(470,300,80+ph*200,14+ph*20,0,0,7);ctx.globalAlpha=1-ph;ctx.stroke()}ctx.restore();toon(640,1260,1.1,t,{...BENNY,look:-0.5,brow:'worried',eyes:'wide',armL:1.0});const bpm=Math.round(lerp(96,120,ease(clamp(lt/1.5,0,1))));meter('HEART RATE',bpm+' BPM',t,'#ff5a5a');capShade()},
  pipe:(lt,p,t)=>{upstairs(t,lt/3);meter('LEAK','UPSTAIRS',t,'#5fd4ff');capShade()},
  weight:(lt,p,t)=>{labBg(t);for(let i=0;i<6;i++){const k=ease(clamp((lt-i*0.3)/0.4,0,1));if(k<=0)continue;const x=260+(i%3)*280,y=lerp(300,i<3?1000:760,k);ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(140,200,255,0.75)';rr(-80,-180,160,180,20);ctx.fill();ctx.fillStyle='#e8eef4';rr(-30,-215,60,40,8);ctx.fill();ctx.fillStyle='#0a2238';ctx.font='900 34px Inter';ctx.textAlign='center';ctx.fillText('8.3 LB',0,-70);ctx.restore()}meter('1 GALLON','8.3 LB',t,'#5fd4ff');capShade()},
  mistake:(lt,p,t)=>{living(t,{bulge:1,drip:0});toon(470,1260,1.1,t,{...BENNY,look:0,brow:'worried',armL:-2.6,armR:-2.6});if(lt>1.6)bigX(540,760,1.4,t);meter('DON\'T','PUSH IT',t,'#ff5a5a');capShade()},
  give:(lt,p,t)=>{const k=clamp((lt-0.8)/0.6,0,1);living(t,{bulge:1-k,drip:0});ctx.strokeStyle='#ff3a3a';ctx.setLineDash([18,12]);ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(470,1180,230,50,0,0,7);ctx.stroke();ctx.setLineDash([]);if(k>0){for(let i=0;i<6;i++){const y=lerp(380,1150,ease(k))+i*12,x=380+i*36;ctx.fillStyle='#bdb4a4';ctx.save();ctx.translate(x,y);ctx.rotate(i*0.6+k*2);ctx.fillRect(-40,-14,80,28);ctx.restore()}ctx.fillStyle='rgba(140,200,255,0.6)';ctx.beginPath();ctx.ellipse(470,1180,240*k,40*k,0,0,7);ctx.fill()}
    ctx.fillStyle='#ff5a5a';ctx.font='900 44px Inter';ctx.textAlign='center';ctx.fillText('DANGER ZONE',470,1290);toon(900,1260,0.9,t,{...BENNY,look:-0.6,brow:'worried',eyes:'wide'});capShade()},
  valve:(lt,p,t)=>{ctx.fillStyle='#1a1e26';ctx.fillRect(-200,-200,W+400,H+400);const r=ease(clamp((lt-0.5)/1.6,0,1))*Math.PI*2.5;valve(540,900,r,t);toon(240,1260,1.0,t,{...BENNY,look:0.6,brow:'focused',armR:-1.6});if(t>28.3)meter('WATER MAIN',r>7?'OFF':'CLOSING',t,r>7?'#5fd46a':'#ffd23a');capShade()},
  breaker:(lt,p,t)=>{const f=clamp((lt-1.0)/0.3,0,1);panel(t,f);toon(880,1260,1.0,t,{...BENNY,look:-0.6,brow:'focused',armL:-1.2});meter('BREAKER',f>0.5?'OFF':'ON',t,f>0.5?'#5fd46a':'#ff5a5a');capShade()},
  bucket:(lt,p,t)=>{living(t,{bulge:1,dripTo:620});const k=ease(clamp(lt/2,0,1));const x=lerp(1000,600,k);toon(x,1260,1.1,t,{...BENNY,walk:k<1?1:0,look:-0.5,brow:'focused'});bucket(lerp(x-150,470,k),k<1?1080:1000,0.1,t);capShade()},
  poke:(lt,p,t)=>{living(t,{bulge:1,dripTo:620});bucket(470,1000,0.15,t);toon(760,1260,1.1,t,{...BENNY,look:-0.6,brow:'focused',armL:-2.4});ctx.strokeStyle='#c8c8d0';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(660,600);ctx.lineTo(500,470);ctx.stroke();ctx.fillStyle='#ffd23a';ctx.fillRect(640,585,40,40);meter('STAND','TO THE SIDE',t,'#5fd46a');capShade()},
  drain:(lt,p,t)=>{const k=ease(clamp(lt/3,0,1));living(t,{bulge:1-0.8*k,drip:0});ctx.strokeStyle='rgba(140,200,255,0.85)';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(470,450-80*k);ctx.lineTo(470+Math.sin(t*20)*3,880);ctx.stroke();bucket(470,1000,0.2+0.7*k,t);toon(800,1260,1.1,t,{...BENNY,look:-0.6,brow:'raised'});meter('BUCKET',Math.round(20+70*k)+'% FULL',t,'#5fd4ff');capShade()},
  call:(lt,p,t)=>{living(t,{bulge:0.15,drip:0,dark:0.3});phone911(540,840,t,'PLUMBER');ctx.save();ctx.translate(820,1060);ctx.rotate(0.1);ctx.fillStyle='#eee';rr(-90,-60,180,120,10);ctx.fill();ctx.fillStyle='#333';ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.restore();if(Math.sin(t*3)>0.9){ctx.fillStyle='rgba(255,255,255,0.4)';ctx.fillRect(-200,-200,W+400,H+400)}meter('INSURANCE','PHOTOS',t,'#5fd46a');capShade()},
  calm:(lt,p,t)=>{living(t,{bulge:0});bucket(470,1000,0.9,t);toon(650,1260,1.1,t,{...BENNY,look:-0.2,brow:'raised',eyes:lt>1.6?'closed':'narrow'});const bpm=Math.round(lerp(120,78,ease(clamp(lt/2.4,0,1))));meter('HEART RATE',bpm+' BPM',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{living(t,{bulge:0});bucket(470,1000,0.9,t);toon(640,1260,1.1,t,{...BENNY,look:0.1,brow:'raised',talk:talkNow(seg,t)});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],stain:[1.0,1.05],heart:[1.0,1.08],pipe:[1.0,1.05],weight:[1.0,1.04],mistake:[1.0,1.06],give:[1.0,1.05],valve:[1.0,1.05],breaker:[1.0,1.06],bucket:[1.0,1.04],poke:[1.0,1.06],drain:[1.0,1.05],call:[1.0,1.04],calm:[1.0,1.04],ask:[1.05,1.0]};
