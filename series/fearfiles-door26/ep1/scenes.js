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
// FearFiles 3 AM story: the 26th door (original fiction)
const POST={sub:'3AM STORIES',user:'u/tinsel_and_static',age:'1h',votes:'5.2k',title:'There\'s a door number 26 on my advent calendar. I opened it.',flair:'SOMEONE HELP'};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function calendar(ax,ay,aw,ah,lt,t,o={}){ctx.fillStyle='#0d0f14';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2,cy=ay+ah/2;ctx.save();ctx.translate(cx,cy);ctx.rotate(-0.02+Math.sin(t*0.6)*0.006);
  ctx.fillStyle='#7a1c22';rr(-330,-ah/2+20,660,ah-40,14);ctx.fill();glow(0,-ah/2+40,260,'rgba(255,210,140,A)',0.15);
  ctx.fillStyle='#f4e3b0';ctx.font='italic 800 30px Georgia';ctx.textAlign='center';ctx.fillText('Merry Christmas',0,-ah/2+58);
  const cols=8,rows=3,cw=70,chh=62;let n=0;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){n++;const x=-cols*cw/2+c*cw+4,y=-ah/2+80+r*(chh+8);const open=(o.open||[]).includes(n);
    ctx.fillStyle=open?'#1a0a0c':'#a8323a';rr(x,y,cw-8,chh,6);ctx.fill();ctx.strokeStyle='#e8c36a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#f4e3b0';ctx.font='800 22px Inter';ctx.fillText(n,x+(cw-8)/2,y+chh/2+8)}
  const extra=o.extra||[];extra.forEach((num,i)=>{const x=-extra.length*65+i*130+10,y=-ah/2+80+rows*(chh+8)+12;const k=o.hl===num?0.6+0.4*Math.sin(t*5):0;ctx.fillStyle=o.openX&&o.openX.includes(num)?'#050506':'#3a0c10';rr(x,y,110,ah/2-60-(-ah/2+80+rows*(chh+8)+12)+ah/2-40,8);ctx.fill();
    ctx.strokeStyle=`rgba(255,80,80,${0.4+k})`;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#ff6a6a';ctx.font='900 34px Inter';ctx.fillText(num,x+55,y+54)});ctx.restore()}
function housePhoto(cx,cy,t,o={}){ctx.fillStyle='#0a0c18';ctx.fillRect(cx-180,cy-140,360,280);for(let i=0;i<20;i++)ell(cx-170+((i*53)%340),cy-130+((i*31)%90),1.5,1.5,'rgba(255,255,255,0.6)');
  ctx.fillStyle='#1a1c28';ctx.beginPath();ctx.moveTo(cx-130,cy+140);ctx.lineTo(cx-130,cy-10);ctx.lineTo(cx,cy-90);ctx.lineTo(cx+130,cy-10);ctx.lineTo(cx+130,cy+140);ctx.fill();
  ctx.fillStyle='#ffcf7a';ctx.fillRect(cx+30,cy+10,60,60);glow(cx+60,cy+40,80,'rgba(255,200,120,A)',0.4);if(o.figure){ctx.fillStyle='#0a0606';ell(cx+60,cy+30,12,14,'#0a0606');ctx.fillRect(cx+46,cy+42,28,30)}
  ctx.fillStyle='#2a2030';ctx.fillRect(cx-90,cy+40,40,100);ctx.fillStyle='#fff';ctx.font='600 16px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText(o.stamp||'12·21  23:58',cx-170,cy+130)}
function couchPhoto(cx,cy,t){ctx.fillStyle='#14121a';ctx.fillRect(cx-180,cy-140,360,280);glow(cx,cy-120,320,'rgba(255,255,255,A)',0.35);ctx.fillStyle='#3a2f44';rr(cx-150,cy-10,300,110,20);ctx.fill();rr(cx-150,cy-60,300,70,20);ctx.fill();
  ell(cx-10,cy-80,34,38,'#1a1418');ctx.fillStyle='#1a1418';rr(cx-50,cy-50,80,70,20);ctx.fill();ctx.fillStyle='rgba(140,180,255,0.5)';rr(cx+70,cy-40,60,40,6);ctx.fill();ctx.fillStyle='#fff';ctx.font='600 16px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText('12·22  00:41',cx-170,cy+130)}
function photoAtt(draw,z=1){return (ax,ay,aw,ah,lt,t)=>{ctx.fillStyle='#0c0d12';ctx.fillRect(ax,ay,aw,ah);ctx.save();const cx=ax+aw/2,cy=ay+ah/2;ctx.translate(cx,cy);ctx.rotate(0.03);const zz=1+(z-1)*ease(clamp(lt/2.5,0,1));ctx.scale(zz,zz);ctx.translate(-cx,-cy);
  ctx.fillStyle='#e9e4d6';rr(cx-200,cy-ah/2+14,400,ah-28,8);ctx.fill();draw(cx,cy-12,t,lt);ctx.restore()}}
function hallAtt(ax,ay,aw,ah,lt,t){ctx.fillStyle='#050608';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2,cy=ay+ah/2;ctx.fillStyle='#0d0f16';ctx.beginPath();ctx.moveTo(cx-220,ay+ah);ctx.lineTo(cx-70,cy-120);ctx.lineTo(cx+70,cy-120);ctx.lineTo(cx+220,ay+ah);ctx.fill();
  ctx.fillStyle='#08090d';ctx.fillRect(cx-60,cy-120,120,200);const f=lt>1.4&&lt<1.7?1:0;if(f){ctx.fillStyle='rgba(255,255,255,0.85)';ctx.fillRect(ax,ay,aw,ah)}
  if(lt>1.7){ctx.fillStyle='rgba(0,0,0,0.9)';ell(cx,cy-40,16,18,'#000');ctx.fillRect(cx-18,cy-24,36,90)}}
function typingAtt(ax,ay,aw,ah,lt,t){ctx.fillStyle='#0b0c12';ctx.fillRect(ax,ay,aw,ah);const cx=ax+aw/2;for(let i=0;i<5;i++){const x=ax+60+i*170;glow(x,ay+60,90,'rgba(255,220,150,A)',0.25);ell(x,ay+60,14,14,'#ffe0a0')}
  ctx.fillStyle='#1a1c24';rr(cx-260,ay+ah-170,520,150,16);ctx.fill();ctx.fillStyle='#c9ccd6';ctx.font='500 26px Inter';ctx.textAlign='left';const s='every light is on'.slice(0,Math.floor(lt*8));ctx.fillText(s+(Math.floor(t*2)%2?'|':''),cx-230,ay+ah-90)}
const SCN={
  hook:(lt,p,t,d,seg)=>{forumBg(t);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>calendar(a,b,c,d2,l,tt,{open:[...Array(21).keys()].map(i=>i+1),extra:[26],hl:26,openX:[26]}),{attH:420})},
  cheap:(lt,p,t,d,seg)=>{forumBg(t);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>{calendar(a,b,c,d2,l,tt,{open:[...Array(Math.min(21,Math.floor(l*8))).keys()].map(i=>i+1)})},{attH:420})},
  hidden:(lt,p,t,d,seg)=>{forumBg(t,0.2);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>calendar(a,b,c,d2,l,tt,{open:[...Array(21).keys()].map(i=>i+1),extra:[26],hl:26}),{attH:420})},
  house:(lt,p,t,d,seg)=>{forumBg(t,0.3);postCard(seg,lt,t,photoAtt((x,y,tt)=>housePhoto(x,y,tt,{figure:nth(seg)>0}),nth(seg)>0?1.5:1),{attH:420})},
  door25:(lt,p,t,d,seg)=>{forumBg(t,0.5);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>calendar(a,b,c,d2,l,tt,{open:[...Array(22).keys()].map(i=>i+1).concat([25]),extra:[25,26],openX:[25,26],hl:25}),{attH:420})},
  couch:(lt,p,t,d,seg)=>{forumBg(t,0.6);postCard(seg,lt,t,photoAtt((x,y,tt)=>couchPhoto(x,y,tt),1.3),{attH:420})},
  hall:(lt,p,t,d,seg)=>{forumBg(t,0.8);postCard(seg,lt,t,hallAtt,{attH:420})},
  typing:(lt,p,t,d,seg)=>{forumBg(t,0.7);postCard(seg,lt,t,typingAtt,{attH:400})},
  last:(lt,p,t,d,seg)=>{forumBg(t,1);postCard(seg,lt,t,(a,b,c,d2,l,tt)=>calendar(a,b,c,d2,l,tt,{open:[...Array(22).keys()].map(i=>i+1).concat([25]),extra:[25,26,27],openX:[25,26],hl:27}),{attH:420});endCard(seg,t)}
};
const CAM={hook:[1.06,1.0],cheap:[1.0,1.04],hidden:[1.0,1.05],house:[1.0,1.04],door25:[1.0,1.05],couch:[1.0,1.05],hall:[1.0,1.06],typing:[1.0,1.04],last:[1.0,1.04]};
