// Ink wash, in back-to-front order. We only paint the expensive mountains once.
function buildStudy(w,h,seed,mode){
  const r=rng(seed), scale=h/900, wide=w/scale, mid=wide*.5, bank=623;
  const palette=[
    ['#71aaa9','#fff0cb','#ff7440','#d6dcb5','#8bbcb2','#459b99','#0f797d','#075361','#062c38','#031f26','#f9ce76','#178483'],
    ['#b15f56','#ffddb0','#fff2ab','#f8ae7f','#e6805a','#b05449','#7e3940','#472d40','#261f34','#141526','#ffc678','#a7504c'],
    ['#07162f','#839fbe','#fff8d4','#6a88a1','#456786','#2f577c','#143561','#10234d','#091532','#020b1a','#d7eaff','#294365']
  ][mode];
  const [sky,haze,sun,,,,,,ink,black,gold,water]=palette;
  const paper=makeCanvas(w,h),c=paper.getContext('2d',{willReadFrequently:true});
  function gradient(g,y1,y2,...colors){
    const l=g.createLinearGradient(0,y1,0,y2);
    colors.forEach((b,i)=>l.addColorStop(i/(colors.length-1),b));return l;
  }
  function line(g,p,stroke,l=1,fill){
    g.beginPath();g.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    if(fill){g.fillStyle=fill;g.fill()}
    if(stroke){g.lineWidth=l;g.strokeStyle=stroke;g.stroke()}
  }
  function dot(g,x,y,rx,ry,col){
    g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()
  }
  c.scale(scale,scale);
  c.fillStyle=gradient(c,0,bank,sky,haze,haze);c.fillRect(0,0,wide,900);
  const sx=mid+min(169,wide*.19),sy=234;
  const bloom=c.createRadialGradient(sx,sy,20,sx,sy,240);
  bloom.addColorStop(0,sun+'61');bloom.addColorStop(1,sun+'00');
  c.fillStyle=bloom;c.fillRect(sx-250,0,500,500);
  dot(c,sx,sy,67,67,sun);
  for(let i=0;i<220;i++){
    let x=r()*wide,y=40+r()*410;
    if(mode===2)dot(c,x,y,r()*1.3,.89,'#fff9');
    else dot(c,x,y,10+r()*200,r()*2.6,haze+'35');
  }
  function pine(g,x,y,s,col){
    g.save();g.translate(x,y+2);g.scale(s,s);const d=r()<.5?-1:1;
    line(g,[0,0,-3*d,-15,3*d,-32,1*d,-44],col,2.5);
    for(let j=0;j<6;j++){
      const v=j%2?1:-1,ty=-12-j*5.9;
      const tx=(18-j*2.6)*v*(.6+.8*r());
      line(g,[d*(j-3),ty+4,tx,ty-3],col,1.6);
      for(let k=0;k<5;k++)dot(g,tx+r()*12-6,ty-r()*5-1,3+r()*6,1+r()*3,col);
    }
    g.restore();
  }
  function tower(g,x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    line(g,[0,0,0,-118],black,1.6);
    for(let i=0;i<5;i++){
      const a=19-i*2.35,b=-i*17;
      g.fillStyle=black;g.fillRect(-a*.73,b-18,a*1.46,20);
      for(let j=-1;j<2;j++){g.fillStyle=gold;g.fillRect(a*j*.38-1,b-12,2,6)}
      line(g,[-a*1.48,b-21,-a*1.26,b-15,a*1.26,b-15,a*1.48,b-21,a*.72,b-19,0,b-31,-a*.72,b-19,-a*1.48,b-21],null,1,black);
      line(g,[-a*1.48,b-21,-a*.72,b-19,0,b-31,a*.72,b-19,a*1.48,b-21],gold,1);
    }
    dot(g,0,-112,2.7,2.7,gold);g.restore()
  }
  // Deterministic octave noise bends each ridge without introducing texture assets.
  const table=Array.from({length:2048},()=>r()-.5);
  function noise(x){
    const n=floor(x),f=x-n,q=f*f*(3-2*f);
    return table[n&2047]*(1-q)+table[(n+1)&2047]*q;
  }
  function fb(x){return noise(x*.008)*94+noise(x*.033)*33+noise(x*.11)*11+noise(x*.35)*4}
  const layers=[];
  for(let j=0;j<7;j++){
    let speed=1.4+j*j*.30,margin=Math.ceil(speed*76+80),len=Math.ceil(wide+2*margin);
    const layer=makeCanvas(Math.ceil(len*scale),Math.ceil((bank+3)*scale));
    const g=layer.getContext('2d',{willReadFrequently:true});g.scale(scale,scale);
    const horizon=bank-(6-j)*23,peaks=[],base=palette[3+j],shadow=palette[min(j+4,9)];
    let anchor=margin+mid-min(378,wide*.315),right=margin+mid+min(530,wide*.42);
    for(let k=-200;k<len+180;k+=80+r()*130){
      let x=k+60*r(),edge=min(1,abs(x-margin-mid)/(wide*.43));
      let height=(60+r()*270+edge*140)*(j<2?.84:1);
      if(j>1)height*=pow(edge,.82);
      if(j>=4)height*=.25+edge*.5;
      if(j===6)height*=.64;
      peaks.push([x,height,24+r()*109]);
    }
    if(j===2)peaks.push([right-50,414,119],[anchor+95,378,110]);
    if(j===3)peaks.push([anchor-125,441,148],[right+115,496,169]);
    if(j===4)peaks.push([anchor,257,118],[right-36,182,100]);
    if(j===5)peaks.push([right+134,240,140]);
    let profile=new Float32Array(len+1);
    for(let x=0;x<=len;x++){
      let v=0;
      for(let [cx,top,rad] of peaks){
        if(abs(cx-x)>rad*3)continue;
        let a=abs((x-cx)/rad);v=max(v,top/(1+a**2.55));
      }
      let fade=j<2?1:clamp(abs(x-mid-margin)/(wide*.29));
      profile[x]=horizon-v-(fb(x+j*217)*(.34+fade*.55)+noise(x*.022+j*58)*55)*fade;
      if(j>=3)profile[x]+=(1-fade)*(j===3?95:150);
      if(j<4)profile[x]+=max(0,318-profile[x])*Math.exp(-(((x-sx-margin)/122)**2));
      if(j===4&&abs(x-anchor)<22) profile[x]=horizon-256;
    }
    g.beginPath();g.moveTo(0,bank+4);
    for(let x=0;x<=len;x++)g.lineTo(x,profile[x]);
    g.lineTo(len,bank+4);g.closePath();
    g.fillStyle=gradient(g,140,horizon,shadow,base,j===6?base:palette[max(j+1,3)]);
    g.fill();g.save();g.clip();
    // Brush facets turn at ledges. Each fine line stays registered to its cliff.
    for(let x=0;x<len;x+=1+floor(r()*5)){
      let y=profile[x],depth=horizon-y;
      if(depth<1)continue;
      let length=depth*(.15+r()*.9), slope=profile[min(len,x+6)]-profile[max(0,x-6)];
      let shift=slope*.44+(r()-.5)*30,span=10+r()*32;
      let shade=slope<0?shadow:haze;
      g.globalAlpha=.06+.16*r();
      line(g,[x,y-5,x+span,y-10,x+shift+span*.2,y+length*.55,x+shift*2,y+length,x+shift-8,y+length*.47],null,0,shade);
      g.globalAlpha=.16+r()*.33;
      line(g,[x,y,x+shift*.52,y+length*.29,x+shift-4,y+length*.56,x+shift*1.5,y+length*.74],slope<0?shadow:gold,.3+r()*.8);
      for(let n=0;n<4;n++){
        let yy=y+r()*depth*.89;
        dot(g,x+8*r(),yy,.3+r()*2,r()*3,r()>.4?base:haze);
      }
    }
    g.globalAlpha=1;
    g.fillStyle=gradient(g,horizon-155,horizon,haze+'00',haze+(j<5?'ac':j===5?'5a':'00'));
    g.fillRect(0,horizon-155,len,200);g.restore();
    g.strokeStyle=gold;g.globalAlpha=.68;g.lineWidth=j>2?1.2:.7;
    g.beginPath();for(let x=0;x<len;x++)g.lineTo(x,profile[x]);g.stroke();g.globalAlpha=1;
    if(j>=2){
      for(let x=2;x<len-2;x+=floor(5+r()*15)){
        if(profile[x]>bank-6||r()<.25||abs(profile[x+2]-profile[x-2])>7)continue;
        pine(g,x,profile[x],(.12+r()**3*.87)*(.2+j*.12),shadow);
      }
      if(j===4)tower(g,anchor,horizon-253,.87);
      if(j===5)tower(g,right+113,profile[floor(right+113)]+8,.5);
    }
    layers.push({layer,speed,margin});
  }
  const detail=makeCanvas(w,h),d=detail.getContext('2d',{willReadFrequently:true});d.scale(scale,scale);
  const glaze=gradient(d,bank,900,water+'20',water+'a0',black+'f9');d.fillStyle=glaze;d.fillRect(0,bank,wide,290);
  for(let n=0;n<wide*1.4;n++){
    let x=r()*wide,y=bank+r()*277;
    dot(d,x,y,r()*(2+(y-bank)*.084),r()*.78,r()>.37?haze+'41':black+'3c');
  }
  for(let side of [-1,1]){
    d.save();d.translate(side===1?0:wide,0);d.scale(side,1);
    let z=side===1?855:790,edge=min(wide*.18,208);
    line(d,[0,z-86,edge*.43,z-30,edge*.53,z-21,edge,z,edge*1.55,z+13,0,915],null,0,black);
    for(let j=0;j<21;j++){let x=r()*edge;pine(d,x,z-69+(x/edge)*72,r()*1.65+.23,black)}
    d.restore()
  }
  const grain=makeCanvas(256,256),gg=grain.getContext('2d',{willReadFrequently:true});
  for(let i=0;i<19500;i++){gg.fillStyle=r()<.54?'#faf2c71c':'#04151318';gg.fillRect(r()*256,r()*256,1,1)}
  const pattern=ctx.createPattern(grain,'repeat');
  const frame=makeCanvas(w,h),f=frame.getContext('2d',{willReadFrequently:true});
  function boat(x,y,a){
    const g=ctx;g.save();g.translate(x,y);g.scale(a,a);
    line(g,[-50,-9,-23,-4,27,-5,52,-11,32,1,-27,2,-50,-9],gold,1.2,black);
    line(g,[0,-6,0,-102],black,2);
    for(let j=0;j<7;j++){
      let b=-95+11*j,off=z=>-8-26*sin((z+109)/110*PI*.87);
      line(g,[4,b,off(b),b+5,off(b+11),b+16,4,b+10,4,b],black,.8,j%2?'#eb4e24':'#cd371b');
    }
    line(g,[4,-76,25,-31,3,-21],black,1,'#fa9a40');
    line(g,[-24,-6,-18,-16,0,-16,7,-6],gold,1,black);
    dot(g,22,-15,2.7,3,black);line(g,[19,-6,22,-12,25,-5],black,3);line(g,[12,-6,44,-20],black,1.2);
    g.restore()
  }
  return {render(t,v,traced=false,control=false){
    const phase=t/60*TAU;
    f.drawImage(paper,0,0);
    for(let {layer,margin,speed} of layers){
      const dx=(v-36+sin(phase)*5)*(control?5:speed);
      f.drawImage(layer,Math.round((-margin-dx)*scale),0)
    }
    ctx.setTransform(1,0,0,1,0,0);
    let start=Math.round(bank*scale);
    ctx.drawImage(frame,0,0,w,start,0,0,w,start);
    ctx.fillStyle=water;ctx.fillRect(0,start,w,h-start);
    for(let y=start;y<h;){
      let z=(y-start)/(h-start),dh=1+floor(z*4),oy=min(start-dh,max(0,floor(start-z*scale*269+sin(y*.72+phase*13)*z*13)));
      let dx=(sin(y*.17+phase*7)+sin(y*.075-phase*13)+cos(y*1.318+phase*11))*(.85+z*9)*scale;
      ctx.drawImage(frame,0,oy,w,dh,Math.round(dx),y,w,dh);y+=dh;
    }
    ctx.drawImage(detail,0,0);
    ctx.save();ctx.scale(scale,scale);
    for(let j=0;j<115;j++){
      const z=(j/115)**1.35;
      dot(ctx,sx+sin(j*190.8+phase*2)*(z*87+17),bank+z*270,1+(1+cos(j*3.97-phase*9))*(6+z*11),.6+z*.6,sun+'bb');
    }
    let bx=mid+wide*(.026+.14*sin(phase)-.002*(v-36)),by=(wide<650?674:703)+2*sin(phase*17);
    for(let j=0;j<35;j++)dot(ctx,bx+10*sin(phase*7+j*3.1),by+j*2.3,2+(34-j)*.64,1.25,j%3?'#ba321597':gold+'61');
    boat(bx,by,min(1.15,wide/600+.12));
    for(let j=0;j<16;j++){
      let x=mid+min(wide*.29,350)*sin(phase+.2)-110+j*14,y=285+abs(j-6)*6+sin(j*189+phase*4)*14;
      let s=3+(j*17%7),a=s*(.27+.6*sin(j+phase*42));
      line(ctx,[x-s,y-a,x-s*.4,y-a*.8,x,y,x+s*.56,y-a*.7,x+s,y-a*.5],ink,1.6);
    }
    ctx.restore();ctx.fillStyle=pattern;ctx.fillRect(0,0,w,h);
  }}
}
