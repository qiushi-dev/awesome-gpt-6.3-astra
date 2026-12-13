// Same tile, same palette, same count. Only its translation changes across a moving mask.
function buildStudy(w,h,seed,mode){
  const g=ctx,r=rng(seed),s=min(w/1100,h/770),cx=w/2,cy=h*(w<h?.425:.46);
  const span=max(320,Math.round(456*s)), field=makeCanvas(span,span),p=field.getContext('2d',{willReadFrequently:true});
  p.fillStyle='#03162a';p.fillRect(0,0,span,span);
  for(let i=0;i<4200;i++){
    let a=r(),x=r()*span,y=r()*span,b=span/456*(a>.97?2:.45+.91*r());
    let color=['#02deee','#7cf2e4','#2f899d','#c9f8fa','#4068c7','#ffbd78'][a>.971?5:floor(r()*5)];
    p.fillStyle=color;p.globalAlpha=.37+.61*r();p.beginPath();p.arc(x,y,b,0,TAU);p.fill()
  }
  const vignette=g.createRadialGradient(cx,cy,0,cx,cy,max(w,h)*.68);
  vignette.addColorStop(0,'#00262600');vignette.addColorStop(.65,'#01192948');vignette.addColorStop(1,'#010915ed');
  function scatter(t,n){
    const x=Math.round(span*((t/24*n)%1)),y=Math.round(span*(t/24));
    for(let dx=x-span;dx<w;dx+=span)for(let dy=y-span;dy<h;dy+=span)g.drawImage(field,dx,dy);
  }
  function body(t){
    const a=t*TAU/24,flap=sin(a*7),tail=sin(a*9),outline=new Path2D(),veins=new Path2D();
    if(mode===0){
      // A manta seen from above. Wing tips move with respect to its shoulders.
      for(let d of [-1,1]){
        const x=410-23*flap,y=-77+98*flap;
        outline.moveTo(0,-141);outline.quadraticCurveTo(48*d,-125,63*d,-176);
        outline.bezierCurveTo(99*d,-181,66*d,-108,123*d,-101);
        outline.bezierCurveTo(221*d,-80,280*d,y-12,x*d,y);
        outline.bezierCurveTo(295*d,y+24,217*d,96,49*d,114);
        outline.quadraticCurveTo(41*d,141,14*d,140);outline.lineTo(0,135);
        for(let j=0;j<9;j++){
          veins.moveTo((40+j*3)*d,-89+j*20);
          veins.quadraticCurveTo(187*d,-69+j*15,(x-45-j*16)*d,y+7+j*7);
        }
        veins.moveTo(69*d,-108);veins.arc(65*d,-108,6,0,TAU);
      }
      outline.moveTo(-10,120);outline.bezierCurveTo(-2,203,111*tail,254,38*flap,325);
      outline.bezierCurveTo(130*tail,238,18,193,11,119);outline.closePath();
    }else if(mode===1){
      let k=tail*62;
      outline.moveTo(-422,-37);outline.bezierCurveTo(-412,-118,-242,-144,-74,-84);
      outline.bezierCurveTo(14,-68,59,-50,88,-60);outline.lineTo(140,-99);outline.lineTo(136,-54);
      outline.quadraticCurveTo(244,-18,320,k);
      outline.quadraticCurveTo(379,k-93,451,k-81);outline.lineTo(389,k+9);
      outline.quadraticCurveTo(413,k+25,449,k+81);outline.quadraticCurveTo(349,k+70,320,k+24);
      outline.quadraticCurveTo(146,65,12,86);outline.quadraticCurveTo(80,144,110,194);
      outline.quadraticCurveTo(-30,186,-121,87);outline.bezierCurveTo(-252,108,-434,56,-422,-37);
      outline.closePath();veins.arc(-254,-30,7,0,TAU);
      for(let j=0;j<7;j++){veins.moveTo(-407,-21+6*j);veins.quadraticCurveTo(-281,14+j*9,-135,18+j*9)}
    }else{
      let x=230+flap*25;
      outline.moveTo(-x,-30);outline.bezierCurveTo(-x,-326,x,-326,x,-30);
      for(let i=0;i<10;i++)outline.quadraticCurveTo(x*(.9-i*.2),15,x*(.8-i*.2),-30);
      outline.closePath();
      for(let i=-5;i<=5;i++){
        let xx=i*x/6,y=285-abs(i)*13+33*sin(a*3+i*49),b=sin(a*6+i)*62;
        outline.moveTo(xx-10,-24);outline.bezierCurveTo(xx+b,81,xx-b*1.8,y-70,xx+b,y);
        outline.bezierCurveTo(xx-b*1.55,y-76,xx+b+18,70,xx+12,-24);
        outline.closePath();veins.moveTo(0,-236);veins.quadraticCurveTo(xx,-180,xx,-33);
      }
    }
    return [outline,veins];
  }
  function render(t,v,show){
    g.reset?.();scatter(t,2);
    if(v>0||show){
      const a=t*TAU/24,[outline,veins]=body(t);
      g.save();g.translate(cx+sin(a*2)*43*s,cy+cos(a*3)*35*s);
      g.scale(s,s);g.rotate((mode===0?.22:-.08)+.14*sin(a*2));
      if(v>0){
        g.save();g.clip(outline);g.setTransform(1,0,0,1,0,0);
        scatter(t,2-v*.095);g.restore()
      }
      if(show){
        g.fillStyle='#30ecca42';g.strokeStyle='#bcfff0';g.lineWidth=2.6;
        g.shadowColor='#10ffeb';g.shadowBlur=12*s;g.fill(outline);g.stroke(outline);
        g.strokeStyle='#c0fff495';g.lineWidth=1;g.stroke(veins)
      }
      g.restore()
    }
    g.fillStyle=vignette;g.fillRect(0,0,w,h)
  }
  return {render}
}
