const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles "3 AM forum story" Short template (owner A/B test 2026-12-20). ORIGINAL fiction, generic forum card (no Reddit name/logo/UI).
// Episode scenes.js = this file + per-episode attachment drawings + SCN/CAM. Captions (engine) read the current line; the card shows the post so far.
// Set const POST={sub:'3AM STORIES',user:'u/…',age:'2h',votes:'4.1k',title:'…',flair:'TRUE? NO.'} before SCN.
function forumBg(t,k=0){ctx.fillStyle='#07080c';ctx.fillRect(-100,-100,W+200,H+200);
  const g=ctx.createRadialGradient(540,700,80,540,700,900);g.addColorStop(0,`rgba(40,60,110,${0.35+0.1*Math.sin(t*0.8)})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  fog(t,200,1700,'120,140,190',0.05);const r=rnd(9);for(let i=0;i<40;i++){const x=(r()*W+t*(6+r()*10))%W,y=(r()*H+t*(12+r()*18))%H;ell(x,y,1.5+r()*2,1.5+r()*2,`rgba(200,210,235,${0.15+0.2*Math.abs(Math.sin(t+i))})`)}
  if(k>0)heartbeat(t,0.25*k)}
function wrapLines(txt,maxW){const ws=txt.split(' ');const out=[];let cur='';for(const w of ws){const s=cur?cur+' '+w:w;if(ctx.measureText(s).width>maxW&&cur){out.push(cur);cur=w}else cur=s}if(cur)out.push(cur);return out}
// card: post header + title + body (previous lines, grey; scrolls) + optional attachment box (drawn by att(x,y,w,h,lt,t))
function postCard(seg,lt,t,att,o={}){const idx=TL.segs.indexOf(seg);const sway=Math.sin(t*0.9)*0.006;ctx.save();ctx.translate(540,700);ctx.rotate(sway);ctx.translate(-540,-700);
  const x0=70,x1=1010,y0=230,y1=1190;ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=40;rr(x0,y0,x1-x0,y1-y0,34);ctx.fillStyle='rgba(16,17,22,0.96)';ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#2c2f3a';ctx.lineWidth=3;ctx.stroke();
  ell(x0+62,y0+62,30,30,'#c8323a');ctx.fillStyle='#fff';ctx.font='900 30px Inter';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('3',x0+62,y0+63);
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font='700 30px Inter';ctx.fillStyle='#eef';ctx.fillText(POST.sub,x0+110,y0+56);ctx.font='500 24px Inter';ctx.fillStyle='#8a90a0';ctx.fillText(POST.user+' · '+POST.age,x0+110,y0+90);
  ctx.font='800 22px Inter';const fw=ctx.measureText(POST.flair).width+28;rr(x1-40-fw,y0+42,fw,40,20);ctx.fillStyle='#3a1418';ctx.fill();ctx.fillStyle='#ff6a6a';ctx.fillText(POST.flair,x1-26-fw,y0+70);
  ctx.font='900 40px Inter';ctx.fillStyle='#f4f1ea';let ty=y0+160;for(const l of wrapLines(POST.title,x1-x0-90)){ctx.fillText(l,x0+44,ty);ty+=50}
  ctx.fillStyle='#2c2f3a';ctx.fillRect(x0+44,ty-14,x1-x0-88,3);
  let by=ty+40;const bodyTop=by;let attH=0;
  if(att){attH=Math.min(o.attH||380,380);const ax=x0+44,aw=x1-x0-88;ctx.save();rr(ax,by,aw,attH,20);ctx.clip();ctx.fillStyle='#0c0d12';ctx.fillRect(ax,by,aw,attH);const k=ease(clamp(lt/0.45,0,1));ctx.globalAlpha=k;att(ax,by,aw,attH,lt,t);ctx.restore();ctx.strokeStyle='#2c2f3a';ctx.lineWidth=3;rr(ax,by,aw,attH,20);ctx.stroke();by+=attH+34}
  ctx.font='500 34px Inter';const prev=[];for(let i=0;i<idx;i++)prev.push(...wrapLines(TL.segs[i].words.map(w=>w.w).join(' '),x1-x0-88).map(s=>[s,i]),['',i]);
  const room=Math.floor((y1-90-by)/46);const pv=prev.filter((x,k)=>!(x[0]===''&&k===prev.length-1));const show=pv.slice(Math.max(0,pv.length-room));
  show.forEach(([s,i],k)=>{const near=i>=idx-1;ctx.fillStyle=near?'#c9ccd6':'#5e6270';ctx.fillText(s,x0+44,by+k*46+30)});
  ctx.font='600 24px Inter';ctx.fillStyle='#7a8090';ctx.fillText('▲ '+POST.votes+'   💬 '+Math.round(parseFloat(POST.votes)*41)+'   ⤴ Share',x0+44,y1-36);
  if(Math.floor(t*2)%2===0){ctx.fillStyle='#ff3a3a';ell(x1-50,y1-46,7,7,'#ff3a3a')}
  ctx.restore()}
// generic attachment frames
function polaroid(ax,ay,aw,ah,draw){ctx.fillStyle='#e9e4d6';rr(ax+aw/2-200,ay+20,400,ah-40,10);ctx.fill();ctx.save();ctx.beginPath();ctx.rect(ax+aw/2-180,ay+40,360,ah-120);ctx.clip();draw(ax+aw/2,ay+40+(ah-120)/2);ctx.restore()}
function cat(x,y,s,t,o={}){const {pose='sit',dir=1,fur=0,eyes=1,col='#1a1416',walk=0}=o;glow(x,y-90*s,200*s,'rgba(150,120,200,A)',0.22);ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineCap='round';
  const br=1+0.02*Math.sin(t*3),ph=t*6*walk;
  if(pose==='sit'){ell(0,-60,52*br,70,col);ell(10,-150,46,40,col);ctx.beginPath();ctx.moveTo(-18,-180);ctx.lineTo(-10,-215);ctx.lineTo(8,-185);ctx.fill();ctx.beginPath();ctx.moveTo(20,-182);ctx.lineTo(40,-212);ctx.lineTo(46,-172);ctx.fill();
    ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-45,-10);ctx.quadraticCurveTo(-110,-20+Math.sin(t*2)*20,-90,-90+Math.sin(t*2.3)*15);ctx.stroke();
    if(eyes){glow(26,-155,40,'rgba(190,255,120,A)',0.35*eyes);ell(4,-155,9,7*eyes,'#c8ff7a');ell(34,-155,9,7*eyes,'#c8ff7a');ell(4,-155,2.5,6*eyes,'#111');ell(34,-155,2.5,6*eyes,'#111')}}
  else{const low=pose==='crouch'?30:0;const sp=fur?1.15:1;
    ell(0,-70+low,95*sp,42*sp,col);ell(90,-100+low*1.2,40,36,col);ctx.beginPath();ctx.moveTo(72,-128+low);ctx.lineTo(78,-160+low);ctx.lineTo(92,-130+low);ctx.fill();ctx.beginPath();ctx.moveTo(100,-130+low);ctx.lineTo(116,-158+low);ctx.lineTo(122,-120+low);ctx.fill();
    ctx.lineWidth=14;[[-60,0],[-40,Math.PI],[50,Math.PI/2],[70,Math.PI*1.5]].forEach(([lx,o2])=>{const sw=Math.sin(ph+o2)*16*walk;ctx.beginPath();ctx.moveTo(lx,-60+low);ctx.lineTo(lx+sw,-4);ctx.stroke()});
    ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-90,-80+low);const up=fur?-170:-120;ctx.quadraticCurveTo(-150,-100,-140+Math.sin(t*3)*8,up+low);ctx.stroke();
    if(fur){ctx.lineWidth=4;for(let i=0;i<14;i++){const a=-Math.PI+i/13*Math.PI;ctx.beginPath();ctx.moveTo(Math.cos(a)*90*sp,-70+low+Math.sin(a)*40*sp);ctx.lineTo(Math.cos(a)*108*sp,-70+low+Math.sin(a)*54*sp);ctx.stroke()}}
    if(eyes){glow(100,-104+low,36,'rgba(190,255,120,A)',0.35);ell(92,-104+low,7,6,'#c8ff7a');ell(110,-104+low,7,6,'#c8ff7a')}}
  ctx.restore()}
const POST={sub:'3AM STORIES',user:'u/pepper_and_me',age:'2h',votes:'3.8k',title:'Found a missing poster for my cat taped to my door. She was on my lap.',flair:'NEED ADVICE'};
function flyer(ax,ay,aw,ah,lt,t,o={}){ctx.fillStyle='#14151a';ctx.fillRect(ax,ay,aw,ah);ctx.save();ctx.translate(ax+aw/2,ay+ah/2);ctx.rotate(-0.04+Math.sin(t*0.7)*0.01);
  ctx.fillStyle='#efeadb';ctx.fillRect(-170,-ah/2+20,340,ah-40);ctx.fillStyle='#c8323a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText('MISSING',0,-ah/2+80);
  ctx.fillStyle='#2a2a30';ctx.fillRect(-120,-ah/2+100,240,160);ctx.save();ctx.beginPath();ctx.rect(-120,-ah/2+100,240,160);ctx.clip();ctx.fillStyle='#3a3a48';ctx.fillRect(-120,-ah/2+100,240,160);ctx.fillStyle='#4a5470';ctx.fillRect(o.win?-110:60,-ah/2+110,o.win?90:50,70);cat(0,-ah/2+250,0.55,t,{pose:'sit',col:'#1a1416'});ctx.restore();
  ctx.fillStyle='#22222a';ctx.font='italic 700 30px Georgia';ctx.fillText('"PEPPER"',0,-ah/2+300);ctx.font='600 24px Georgia';ctx.fillText(o.date||'Missing since Dec 22',0,-ah/2+336);
  if(o.extra){ctx.fillStyle='#8a1a1a';ctx.font='italic 800 30px Georgia';ctx.globalAlpha=clamp((lt-0.6)/0.8,0,1);ctx.fillText('Last seen with her owner.',0,-ah/2+360)}
  ctx.restore();ctx.fillStyle='#c9a24a';ctx.fillRect(ax+aw/2-40,ay+12,80,24)}
function lap(ax,ay,aw,ah,lt,t,o={}){ctx.fillStyle='#0e0f16';ctx.fillRect(ax,ay,aw,ah);glow(ax+aw*0.7,ay+60,320,'rgba(255,190,120,A)',0.25*(o.lamp??1));
  ctx.fillStyle='#2a2f44';rr(ax+60,ay+ah-150,aw-120,180,60);ctx.fill();cat(ax+aw/2,ay+ah-80,0.9,t,{pose:'sit',col:'#1a1416',eyes:o.stare?1:0.2});
  ctx.fillStyle='#e0b48a';ell(ax+aw/2-150,ay+ah-90,46,22,'#e0b48a');ell(ax+aw/2+170,ay+ah-70,46,22,'#e0b48a')}
function windowAtt(ax,ay,aw,ah,lt,t,o={}){ctx.fillStyle='#0a0b10';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2,cy=ay+ah/2;ctx.fillStyle='#141a2a';ctx.fillRect(cx-170,cy-150,340,300);
  ctx.strokeStyle='#2a3040';ctx.lineWidth=10;ctx.strokeRect(cx-170,cy-150,340,300);ctx.beginPath();ctx.moveTo(cx,cy-150);ctx.lineTo(cx,cy+150);ctx.moveTo(cx-170,cy);ctx.lineTo(cx+170,cy);ctx.stroke();
  const c=o.closed?1:ease(clamp(lt/1.5,0,1))*0.3;ctx.fillStyle='#3a2230';ctx.fillRect(cx-200,cy-180,200*(0.3+0.7*c),360);ctx.fillRect(cx+200-200*(0.3+0.7*c),cy-180,200*(0.3+0.7*c),360);
  if(o.flash){const f=Math.max(0,Math.sin(t*3));glow(cx+60,cy-20,140,'rgba(255,255,255,A)',0.6*f*f*f)}
  if(o.cat)cat(ax+130,ay+ah-20,0.75,t,{pose:'sit',dir:1,eyes:1,col:'#1a1416'})}
function callAtt(ax,ay,aw,ah,lt,t,o={}){ctx.fillStyle='#0b0c12';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2;const sh=lt<2.5?Math.sin(t*60)*4:0;ctx.save();ctx.translate(cx+sh,ay+ah/2);
  rr(-130,-ah/2+20,260,ah-40,36);ctx.fillStyle='#16181f';ctx.fill();ctx.strokeStyle='#30343f';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='600 22px Inter';ctx.fillText(o.time||'2:40 AM',0,-ah/2+70);
  ctx.font='800 30px Inter';ctx.fillText(o.who||'Unknown',0,-ah/2+130);ctx.font='500 20px Inter';ctx.fillStyle='#8a90a0';ctx.fillText(o.sub||'incoming call…',0,-ah/2+164);
  ell(-60,ah/2-80,32,32,'#e0443e');ell(60,ah/2-80,32,32,o.on?'#2bd46a':'#2a7a40');if(o.on){ctx.fillStyle='#2bd46a';ctx.font='700 22px "JetBrains Mono"';ctx.fillText('0:'+String(Math.floor(lt)).padStart(2,'0'),0,10)}ctx.restore();
  if(!o.on){for(let i=0;i<3;i++){const k=(t*1.2+i/3)%1;ctx.strokeStyle=`rgba(255,255,255,${0.3*(1-k)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,ay+ah/2,140+k*120,0,7);ctx.stroke()}}}
function printerAtt(ax,ay,aw,ah,lt,t){ctx.fillStyle='#0b0c12';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2,cy=ay+ah/2;ctx.strokeStyle='#ff4a4a';ctx.lineWidth=12;
  ctx.fillStyle='#262a36';rr(cx-160,cy-40,320,120,16);ctx.fill();ctx.fillStyle='#efeadb';ctx.fillRect(cx-110,cy-120+Math.sin(t*2)*4,220,90);ctx.fillStyle='#1a1a20';ctx.fillRect(cx-120,cy-48,240,12);
  if(lt>0.8){ctx.beginPath();ctx.moveTo(cx-190,cy-150);ctx.lineTo(cx+190,cy+130);ctx.moveTo(cx+190,cy-150);ctx.lineTo(cx-190,cy+130);ctx.stroke()}
  ctx.fillStyle='#ff6a6a';ctx.font='900 30px Inter';ctx.textAlign='center';ctx.fillText('NO PRINTER',cx,ay+ah-24)}
const SCN={
  hook:(lt,p,t)=>{forumBg(t);postCard(TL.segs[0],lt,t,(a,b,c,d,l,tt)=>lap(a,b,c,d,l,tt),{attH:440})},
  door:(lt,p,t,d,seg)=>{forumBg(t);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>flyer(a,b,c,d2,l,tt),{attH:460})},
  date:(lt,p,t,d,seg)=>{forumBg(t,0.3);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>{flyer(a,b,c,d2,l,tt);const k=ease(clamp(l/0.6,0,1));ctx.strokeStyle='#ff3a3a';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(a+c/2,b+d2-60,150*k+10,34*k+4,0,0,7);ctx.stroke()},{attH:460})},
  photo:(lt,p,t,d,seg)=>{forumBg(t,0.4);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>{ctx.save();const z=1+0.6*ease(clamp(l/2,0,1));ctx.translate(a+c/2,b+d2/2);ctx.scale(z,z);ctx.translate(-(a+c/2),-(b+d2/2));flyer(a,b,c,d2,l,tt,{win:1});ctx.restore()},{attH:460})},
  stare:(lt,p,t,d,seg)=>{forumBg(t,0.5);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>windowAtt(a,b,c,d2,l,tt,{cat:1}),{attH:440})},
  call:(lt,p,t,d,seg)=>{forumBg(t,0.6);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>callAtt(a,b,c,d2,l,tt,{on:nth(seg)>0}),{attH:440})},
  printer:(lt,p,t,d,seg)=>{forumBg(t,0.4);postCard(seg,lt,t,printerAtt,{attH:400})},
  outside:(lt,p,t,d,seg)=>{forumBg(t,0.9);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>windowAtt(a,b,c,d2,l,tt,{closed:1,flash:1}),{attH:440})},
  lapnow:(lt,p,t,d,seg)=>{forumBg(t,0.8);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>lap(a,b,c,d2,l,tt,{stare:1,lamp:0.4}),{attH:440})},
  last:(lt,p,t,d,seg)=>{forumBg(t,1);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>flyer(a,b,c,d2,l,tt,{extra:1}),{attH:460});endCard(seg,t)}
};
const CAM={hook:[1.06,1.0],door:[1.0,1.04],date:[1.0,1.05],photo:[1.0,1.04],stare:[1.0,1.05],call:[1.0,1.05],printer:[1.0,1.04],outside:[1.0,1.06],lapnow:[1.0,1.05],last:[1.0,1.04]};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
