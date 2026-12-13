// Lightwell. Lengths are in metres. z points up, and incoming light points down.
function bend(x,y,eta=1/1.333){
  // Tangent of the transmitted tilt divided by surface slope.
  const c=1/Math.sqrt(1+x*x+y*y)
  const a=(Math.sqrt(1-eta*eta*(1-c*c))-eta*c)*c
  return a/(eta+a)
}
function surfaceField(w=384,h=288){
  const nx=w>>1,ny=h>>1,step=nx+1,sx=new Float32Array(step*(ny+1)),sy=new Float32Array(sx.length)
  const flux=new Float32Array(w*h),soft=new Float32Array(w*h)
  const length=4,dx=length/nx,pi2=2*Math.PI
  // Integer wave counts match on opposite sides of a 4 by 3 m pool.
  const waves=[
    [4,1,.109,.4],[1,-4,.105,1.7],[3,3,.071,1],[6,-2,.058,2.5],
    [-5,-2,.068,3],[-1,6,.056,.7],[-7,3,.038,3.6],[9,2,.027,1.2],
    [3,8,.029,1.9],[-2,-8,.023,4.5],[10,-5,.019,5.7],[7,7,.019,1.2]
  ].map(([i,j,a,p])=>{
    let x=i*pi2/4,y=j*pi2/3,k=Math.hypot(x,y)
    return {x,y,ax:a*x/k,ay:a*y/k,p,omega:Math.sqrt(9.81*k)*.38,
      cos:Float64Array.from({length:step},(_,q)=>Math.cos(q*dx*x)),
      sin:Float64Array.from({length:step},(_,q)=>Math.sin(q*dx*x))}
  })
  function slopes(t,strength,drops){
    sx.fill(0);sy.fill(0)
    if(strength)for(const b of waves){
      for(let y=0;y<=ny;y++){
        let p=b.p+dx*y*b.y-t*b.omega,a=strength*Math.cos(p),s=strength*Math.sin(p)
        for(let x=0,j=y*step;x<=nx;x++,j++){
          const z=a*b.cos[x]-s*b.sin[x]
          sx[j]+=b.ax*z;sy[j]+=b.ay*z
        }
      }
    }
    for(const d of drops){
      const age=t-d.time
      if(age<0||age>=3)continue
      const rad=.14+.72*age,amp=.36*(1-age/3)**2
      for(let y=0;y<=ny;y++){
        let dy=(y/ny-d.y)*3;dy-=3*Math.round(dy/3)
        for(let x=0,j=y*step;x<=nx;x++,j++){
          let rx=(x/nx-d.x)*4;rx-=4*Math.round(rx/4)
          const dist=Math.sqrt(rx*rx+dy*dy),gap=dist-rad
          if(dist<1e-6||Math.abs(gap)>.46)continue
          const z=amp*Math.sin(30*gap)*Math.exp(-28*gap*gap)/dist
          sx[j]+=rx*z;sy[j]+=dy*z
        }
      }
    }
  }
  function solve(t,depth,strength,drops=[],eta=1/1.333){
    if(depth===0||(!drops.length&&!strength)||eta===1){flux.fill(1);return flux}
    slopes(t,strength,drops)
    flux.fill(0)
    const travel=depth*w/length
    // Two samples along each axis. Bilinear splats conserve the four quarter-rays.
    for(let i=0;i<2*h;i++){
      const y=i*.5+.25,iy=i>>2,v=((i&3)+.5)/4
      for(let j=0;j<2*w;j++){
        const x=j*.5+.25,k=iy*step+(j>>2),u=((j&3)+.5)/4
        const ax=sx[k]+u*(sx[k+1]-sx[k]),bx=sx[k+step]+u*(sx[k+step+1]-sx[k+step])
        const ay=sy[k]+u*(sy[k+1]-sy[k]),by=sy[k+step]+u*(sy[k+step+1]-sy[k+step])
        const a=ax+v*(bx-ax),b=ay+v*(by-ay)
        const s=bend(a,b,eta)*travel
        let xx=x-.5+s*a,yy=y-.5+s*b
        if(xx<0)xx+=w;else if(xx>=w)xx-=w
        if(yy<0)yy+=h;else if(yy>=h)yy-=h
        const X=xx|0,Y=yy|0,right=X===w-1?0:X+1,row=Y*w,down=Y===h-1?0:row+w
        const fx=xx-X,fy=(yy-Y)*.25
        flux[row+X]+=(1-fx)*(.25-fy);flux[row+right]+=fx*(.25-fy)
        flux[down+X]+=(1-fx)*fy;flux[down+right]+=fx*fy
      }
    }
    for(let y=0;y<h;y++)for(let x=0,k=y*w;x<w;x++,k++){
      soft[k]=(flux[x?k-1:k+w-1]+2*flux[k]+flux[x===w-1?k-w+1:k+1])*.25
    }
    for(let k=0;k<flux.length;k++){
      flux[k]=(soft[k<w?k+flux.length-w:k-w]+2*soft[k]+soft[k>=flux.length-w?k+w-flux.length:k+w])*.25
    }
    return flux
  }
  return {solve,w,h}
}
if(typeof module!=='undefined')module.exports={bend,surfaceField}
