// These are harmonic oscillators, not a numerical integrator. The exhibit uses
// a perspective drawing of a small-angle model, with time in seconds.
function buildStudy(w,h,seed,mode,control=false,paired=false){
  const r=rng(seed),g=ctx,small=w<h*.88,size=min(w/1210,h/890);
  const tones=[
    ['#80ffde','#68d1ff','#fff3ac','#ff8860','#051c27'],
    ['#ff9861','#f75b42','#ffc465','#ffd7bc','#2e1218'],
    ['#a9c2ff','#c9abff','#ff77bb','#79ecff','#121439']
  ][mode];
  const base=tones[4],night='#03060d',initial=seed%5;
  const bobs=Array.from({length:18},(_,i)=>({
    length:450*(24/(24+i))**2,cycles:control?24:24+i,z:(i-8.5)*52,
    color:tones[(floor(i/4.5)+seed%4+3)%4],pitch:[0,2,4,7,9][(i+initial)%5]+12*floor((i+initial)/6)
  }));
  const bg=makeCanvas(w,h),paint=bg.getContext('2d',{willReadFrequently:true});
  const wash=paint.createRadialGradient(w*.5,h*.43,0,w*.52,h*.49,max(w,h)*.69);
  wash.addColorStop(0,base);wash.addColorStop(1,night);paint.fillStyle=wash;paint.fillRect(0,0,w,h);
  for(let i=0;i<1300;i++){
    paint.fillStyle=r()<.5?'#fdf5c83a':'#c2e5ed24';
    paint.fillRect(r()*w,r()*h,r()*2,1.5)
  }
  function sphere(col){
    const b=makeCanvas(220,220),c=b.getContext('2d',{willReadFrequently:true});c.translate(110,110);
    let glass=c.createRadialGradient(-12,-16,0,0,0,41);
    for(let [at,hex] of [[0,'#fff'],[.1,col],[.35,col+'99'],[.61,base],[.79,col+'bd'],[.89,'#fff'],[.93,col],[1,'#fff']])glass.addColorStop(at,hex);
    c.fillStyle=glass;c.beginPath();c.arc(0,0,40,0,TAU);c.fill();
    c.lineWidth=2;c.strokeStyle=col;c.stroke();
    c.fillStyle='#fff';c.beginPath();c.ellipse(-17,-24,11,4,-.6,0,TAU);c.fill();
    c.beginPath();c.ellipse(13,26,9,3,-.6,0,TAU);c.fill();
    let glow=c.createRadialGradient(0,0,33,0,0,110);
    glow.addColorStop(0,col+'6a');glow.addColorStop(1,col+'00');c.fillStyle=glow;c.fillRect(-110,-110,220,220);
    return b;
  }
  bobs.forEach(b=>b.img=sphere(b.color));
  const omega=b=>TAU*b.cycles/60;
  const angle=(b,t)=>.87*cos(omega(b)*t);
  function chime(audio,from,to){
    // Each zero of cos is a single note. On seeking or hiding the page no time elapses here.
    for(const b of bobs){
      const n=t=>floor(t*b.cycles/30+.5);
      if(n(from)===n(to))continue;
      const start=audio.currentTime+.006;
      const freq=[164.81,110,220][mode]*2**(b.pitch/12);
      [1,[2.01,3.98,2.67][mode]].forEach((o,i)=>{
        const osc=audio.createOscillator(),env=audio.createGain();
        osc.frequency.value=freq*o;
        env.gain.setValueAtTime(0,start);
        env.gain.linearRampToValueAtTime(i?.009:.038,start+.009);
        env.gain.exponentialRampToValueAtTime(.0001,start+(i?.24:.94));
        osc.connect(env).connect(audio.destination);
        osc.start(start);osc.stop(start+1);
      })
    }
  }
  function render(t,v){
    g.globalCompositeOperation='source-over';g.drawImage(bg,0,0);
    const a=(v/100-.5)*PI*1.34+1.37, tilt=small?.73:.42;
    const project=(x,y,z)=>{
      const xx=x*cos(a)+z*sin(a),zz=x*sin(a)-z*cos(a);
      const d=1560/(1560-zz*cos(tilt)-y*sin(tilt));
      return [w*.5+sin(a)*cos(a)*98*size+xx*size*d,h*(small?.432:.481)+(y*cos(tilt)-zz*sin(tilt))*size*d,d]
    };
    function path(pts,color,width){
      g.beginPath();for(let q of pts)g.lineTo(q[0],q[1]);g.strokeStyle=color;g.lineWidth=max(.42,width*size);g.stroke()
    }
    function spot(p,rad,col){
      g.fillStyle=col;g.beginPath();g.arc(p[0],p[1],rad*p[2]*size,0,TAU);g.fill()
    }
    function position(b,ph){
      return project(b.length*sin(ph),-188+b.length*cos(ph),b.z);
    }
    // Suspended brass spine and the fine registration lines behind the sculpture.
    for(let i=-6;i<=6;i++)path([project(i*68,286,-650),project(i*68,286,650)],'#a7d8ef18',.7);
    for(let i=-10;i<=10;i++)path([project(-440,286,i*60),project(440,286,i*60)],'#a7d8ef14',.65);
    for(let z of [-460,460])path([project(0,-1000,z),project(0,-187,z)],'#efd4b974',1.5);
    for(let i=-3;i<=3;i++)path([project(0,-188+i,-475),project(0,-188+i,475)],['#614741','#916751','#ffebc4','#e2a568','#795543','#493b39','#181719'][i+3],1.2);
    const all=bobs.map(b=>{
      let ph=angle(b,t),ball=position(b,ph),pivot=project(0,-188,b.z);
      let arc=Array.from({length:41},(_,i)=>position(b,(i-20)*.0435));
      path(arc,b.color+'43',.88);
      spot(arc[20],1.8,b.color+'d1');spot(pivot,4.2,'#edcc92');
      return {b,ph,ball,pivot}
    }).sort((i,j)=>i.ball[2]-j.ball[2]);
    for(const {b,ph,ball,pivot} of all){
      path([pivot,ball],'#ffebcf93',.96);
      for(let i=0;i<18;i++){
        if(paired&&(i+1)*.028>t)break;
        let alpha=floor(168*(1-i/18)**1.7).toString(16).padStart(2,'0');
        let trail=[position(b,angle(b,t-i*.028)),position(b,angle(b,t-(i+1)*.028))];
        path(trail,b.color+alpha,(1-i/18)*2.7);
      }
      const radius=15.6*ball[2]*size,beam=pow(max(0,1-abs(ph)*5),2);
      if(beam){
        g.globalCompositeOperation='lighter';
        g.globalAlpha=beam*.6;spot(ball,25,b.color+'55');
        path([project(-120,0,b.z),ball,project(120,0,b.z)],b.color+'55',1);
        g.globalAlpha=1;g.globalCompositeOperation='source-over';
      }
      const d=radius*2.75;g.drawImage(b.img,ball[0]-d,ball[1]-d,d*2,d*2);
      spot(ball,3.9,'#fff9ee');
    }
    // Horizontal phase comb. Each spoke flashes on the same clock as its sound.
    g.save();g.translate(w*.5,h*(small?.66:.805));g.scale(size,size);
    for(let [i,b] of bobs.entries()){
      let x=(i-8.5)*17,y=angle(b,t)*23;
      g.fillStyle=b.color+'40';g.fillRect(x-1,-24,2,48);
      g.fillStyle=b.color;g.fillRect(x-3,y-2,6,4);
    }
    g.restore();
  }
  return {render,chime}
}
