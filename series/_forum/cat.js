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
