var e=new WeakMap;async function t(t,n,r,i){let a=e.get(t);a||(a=new Map,e.set(t,a));let o=i?`measure`:`render`,s=!n.b.kind&&n.b.power===8,c=s?`${o}8`:o,l=a.get(c);l||(l=t.createComputePipelineAsync({layout:`auto`,compute:{module:t.createShaderModule({code:`struct Camera {
  size: vec2f, pixel: f32, samples: f32,
  eye: vec3f, power: f32,
  forward: vec3f, bailout: f32,
  right: vec3f, iterations: f32,
  up: vec3f, steps: f32,
  light: vec3f, key: f32,
  dark: vec3f, fill: f32,
  bright: vec3f, rim: f32,
  shadows: f32, ao: f32, fog: f32, inspect: f32,
  shadowCount: f32, aoCount: f32, twist: vec2f,
  kind:f32, real:f32, imaginary:f32, slice:f32,
  boxScale:f32, bound:f32,aperture:f32,useRamp:f32,
  mid:vec3f, pad:f32,
}
@group(0) @binding(0) var<uniform> c: Camera;
@group(0) @binding(1) var<storage,read_write> output: array<u32>;
@group(0) @binding(2) var<storage,read> probes: array<vec4f>;

override powerEightBulb: bool = false;

fn eighth(v: vec2f) -> vec2f {
  var q=v;
  for(var i=0;i<3;i++){q=vec2f(q.x*q.x-q.y*q.y,2*q.x*q.y);}
  return q;
}

// At power eight the polynomial already maps radii below 1e-15 to zero
// in f32. The derivative resets to one there without an extra branch.
fn powerEightField(p:vec3f)->vec2f{
  var z=p;
  var dr=1.0;
  var r=length(z);
  var trap=r;
  for(var i=0u;i<u32(c.iterations)&&r<=c.bailout;i++){
    let rho=length(z.xy);
    let r2=r*r;
    let polar=eighth(vec2f(z.z,rho));
    var az=vec2f(1,0);
    if(rho>1e-15){az=eighth(z.xy/rho);}
    z=vec3f(az*polar.y,polar.x);
    z=p+vec3f(c.twist.x*z.x-c.twist.y*z.z,z.y,c.twist.y*z.x+c.twist.x*z.z);
    dr=min(1e30,8*(r2*r2*r2*r)*min(dr,1e21)+1);
    r=length(z);
    trap=min(trap,r);
  }
  if(!(r>=0 && r<1e18 && dr>=1 && dr<=1e31)){return vec2f(-1);}
  if(r<=c.bailout){return vec2f(0,trap);}
  return vec2f(0.5*log(r)*r/dr,trap);
}

// x = distance, y = orbit minimum. Negative distance signals invalid arithmetic.
fn field(p: vec3f) -> vec2f {
  if(powerEightBulb){return powerEightField(p);}
  if(c.kind==2){
    var d=-1.0;
    var scale=1.0;
    var trap=0.0;
    for(var i=0u;i<u32(c.iterations);i++){
      let a=abs(p*scale-2*floor((p*scale+1)*0.5));
      let mid=max(min(a.x,a.y),min(max(a.x,a.y),a.z));
      let cut=(c.aperture-mid)/scale;
      if(cut>d){d=cut;trap=f32(i+1u)/c.iterations;}
      scale*=3;
    }
    d=min(d,1.56-max(abs(p.x),abs(p.y)));
    return vec2f(max(0,d),trap);
  }
  if(c.kind==1 || c.kind==3){
    let box=c.kind==3;
    var q=select(vec4f(p,c.slice),vec4f(p*2.8,0),box);
    var dr=1.0;
    var trap=1e20;
    for(var i=0u;i<=u32(c.iterations);i++){
      let r2=dot(q,q);
      let r=sqrt(r2);
      trap=min(trap,select(r,r/2.8,box));
      if(r>c.bailout){
        if(box){return vec2f(r/(2.8*dr),trap);}
        return vec2f(0.5*r*log(r)/max(1,dr),trap);
      }
      if(i==u32(c.iterations)){break;}
      if(box){
        let z=2*clamp(q.xyz,vec3f(-1),vec3f(1))-q.xyz;
        let k=c.boxScale/clamp(dot(z,z),0.25,1);
        q=vec4f(p*2.8+k*vec3f(c.twist.x*z.x-c.twist.y*z.z,z.y,c.twist.y*z.x+c.twist.x*z.z),0);
        dr=min(1e30,abs(k)*dr+1);
      }else{
        dr=min(1e30,2*r*dr);
        q=2*q.x*q+vec4f(c.real-r2,c.imaginary,0.12,0.08);
      }
    }
    return vec2f(0,trap);
  }
  var z=p;
  var dr=1.0;
  var trap=1e20;
  for(var i=0u;i<=u32(c.iterations);i++){
    let r=length(z);
    if(!(r>=0 && r<1e18 && dr>=1 && dr<=1e31)){return vec2f(-1);}
    trap=min(trap,r);
    if(r>c.bailout){return vec2f(0.5*log(r)*r/dr,trap);}
    if(i==u32(c.iterations)){break;}
    if(r<1e-15){z=p; dr=1; continue;}
    let rho=length(z.xy);
    let factor=pow(r,c.power-1);
    let radius=r*factor;
    if(rho<1e-15){
      let negative=z.z<0 && u32(c.power)%2u==1u;
      z=vec3f(0,0,select(radius,-radius,negative));
    }else{
      let theta=c.power*acos(clamp(z.z/r,-1,1));
      let phi=c.power*atan2(z.y,z.x);
      z=radius*vec3f(sin(theta)*vec2f(cos(phi),sin(phi)),cos(theta));
    }
    z=p+vec3f(c.twist.x*z.x-c.twist.y*z.z,z.y,c.twist.y*z.x+c.twist.x*z.z);
    dr=min(1e30,c.power*factor*min(dr,1e21)+1);
  }
  return vec2f(0,trap);
}
fn safe(v:vec3f, fallback:vec3f)->vec3f{
  if(dot(v,v)<1e-28){return fallback;}
  return normalize(v);
}
fn normal(p:vec3f,e:f32)->vec3f{
  let k=vec2f(1,-1);
  let gradient=k.xyy*field(p+e*k.xyy).x+k.yyx*field(p+e*k.yyx).x+
               k.yxy*field(p+e*k.yxy).x+k.xxx*field(p+e*k.xxx).x;
  return safe(gradient,safe(p,vec3f(0,0,1)));
}
fn visibility(p:vec3f,n:vec3f,e:f32)->f32{
  var shadow=1.0;
  var t=3*e;
  let origin=p+3*e*n;
  for(var i=0u;i<u32(c.shadowCount)&&t<2;i++){
    let d=field(origin+t*c.light).x;
    shadow=min(shadow,12*d/t);
    if(shadow<0.01){break;}
    t+=max(2*e,min(0.16,d*0.82));
  }
  return mix(1.0,saturate(shadow),c.shadows);
}
fn occlusion(p:vec3f,n:vec3f,e:f32)->f32{
  var sum=0.0;
  for(var i=0u;i<u32(c.aoCount);i++){
    let u=f32(i+1)/c.aoCount;
    let t=2*e+0.16*u*u;
    sum+=saturate(1-2*field(p+n*t).x/t);
  }
  return 1-c.ao*sum/max(1.0,c.aoCount);
}
fn epsilon(t:f32)->f32{return max(1e-6,t*c.pixel*0.32/c.samples);}
fn trace(pixel:vec2f)->vec4f{
  let xy=(pixel-0.5*c.size)*c.pixel;
  let d=normalize(c.forward+xy.x*c.right-xy.y*c.up);
  let q=(pixel-vec2f(0.5,0.35)*c.size)/c.size.y;
  let sky=vec3f(0.001,0.002,0.005)+vec3f(0.012,0.023,0.044)*exp(-4*dot(q,q));
  let mid=-dot(c.eye,d);
  let disc=mid*mid-dot(c.eye,c.eye)+c.bound*c.bound;
  let intersects=c.kind==2 || disc>=0;
  var t=select(max(0.0,mid-sqrt(max(0,disc))),0.0,c.kind==2);
  var lo=t;
  let far=select(mid+sqrt(max(0,disc)),12.0,c.kind==2);
  var invalid=false;
  var hit=false;
  for(var i=0u;intersects&&i<u32(c.steps)&&t<=far;i++){
    let de=field(c.eye+d*t).x;
    if(de<0){invalid=true;break;}
    if(de<=epsilon(t)){
      hit=true;
      break;
    }
    lo=t;
    t+=min(0.25,0.72*de);
  }
  // Regroup rays before refining hits. Otherwise each group of rays that hits
  // at a different step can run the expensive lighting code separately.
  workgroupBarrier();
  if(invalid){return vec4f(0,0,0,-1);}
  if(!hit){return vec4f(sky,0);}
  for(var j=0;j<4;j++){
    let m=(lo+t)*0.5;
    if(field(c.eye+d*m).x<=epsilon(m)){t=m;}else{lo=m;}
  }
  let e=epsilon(t);
  let p=c.eye+d*t;
  let trap=field(p).y;
  let n=normal(p,e*1.4);
  let ao=occlusion(p,n,e);
  let ndl=saturate(dot(n,c.light));
  var key=0.0;
  if(ndl>0){key=c.key*visibility(p,n,e);}
  let fresnel=pow(1-saturate(-dot(n,d)),3.0);
  let spec=pow(saturate(dot(n,safe(c.light-d,vec3f(0,0,1)))),44.0);
  let depthMix=saturate(0.18+0.66*trap+0.16*cos(14*trap));
  let tunnel=c.kind==2;
  let phase=select(trap*14+2.4*p.z+dot(n,d)*1.4,9.42477796*p.z+trap*4,tunnel);
  let band=pow(0.5+0.5*cos(phase),5.0);
  let hue=0.5+0.5*cos(phase*2+1.2);
  var accent=vec3f(0.16+0.84*hue,0.24+0.55*(1-hue),1-0.74*hue);
  var color=mix(c.dark,c.bright,depthMix);
  if(c.useRamp>0){
    let u=saturate(0.3*depthMix+0.52*hue+0.18*ndl);
    color=select(mix(c.dark,c.mid,2*u),mix(c.mid,c.bright,2*u-1),u>=0.5);
    accent=c.bright;
  }
  let lit=key*vec3f(1,0.87,0.7)*(color*ndl+0.46*spec)+
    vec3f(0.35,0.68,1)*(c.fill*(0.18+0.26*(1+n.z))*color+c.rim*fresnel);
  let glow=c.rim*select(0.026+0.46*band*(0.25+fresnel),0.06+0.92*band,tunnel);
  return vec4f(mix(sky,ao*lit+glow*accent,exp(-c.fog*0.23*t)),t);
}
@compute @workgroup_size(8,8)
fn render(@builtin(global_invocation_id) id:vec3u){
  // All invocations must reach every sample barrier, even on partial edge tiles.
  let inside=all(id.xy<vec2u(c.size));
  var valid=true;
  let count=u32(c.size.x)*u32(c.size.y);
  let i=id.y*u32(c.size.x)+id.x;
  var rgb=vec3f(0);
  for(var x=0u;x<u32(c.samples);x++){
    for(var y=0u;y<u32(c.samples);y++){
      let hit=trace(vec2f(id.xy)+(vec2f(f32(x),f32(y))+0.5)/c.samples);
      if(hit.w<0){valid=false;}
      if(inside && c.inspect>0){output[i+count]=bitcast<u32>(hit.w);}
      rgb+=hit.xyz/(c.samples*c.samples);
    }
  }
  if(!inside){return;}
  if(!valid){output[i]=0u;return;}
  output[i]=pack4x8unorm(vec4f(sqrt(rgb/(1+rgb)),1));
}
@compute @workgroup_size(1)
fn measure(@builtin(global_invocation_id) id:vec3u){
  output[id.x]=bitcast<u32>(field(probes[id.x].xyz).x);
}
`}),entryPoint:o,constants:{powerEightBulb:Number(s)}}}),a.set(c,l));let u=await l,{b:d}=n,f=new Float32Array([n.w,n.h,n.pixel,n.samples,...n.eye,d.power,...n.forward,d.bailout,...n.right,d.iterations,...n.up,n.steps,...n.light,d.key,...n.dark,d.fill,...n.bright,n.rim,d.shadows,d.ao,d.fog,+r,n.shadows,n.ao,...d.twist??[1,0],d.kind===`Quaternion Julia`?1:d.kind===`Menger sponge`?2:d.kind===`Mandelbox`?3:0,d.real??-.2,d.imaginary??.58,d.slice??0,d.boxScale??2,n.bound,d.aperture,Number(!!n.mid),...n.mid??[0,0,0],0]),p=i?4*i.length:n.w*n.h*(r?8:4),m=[];function h(e,n){let r=t.createBuffer({size:e,usage:n});return m.push(r),r}let{UNIFORM:g,COPY_DST:_,COPY_SRC:v,STORAGE:y,MAP_READ:b}=GPUBufferUsage;try{let e=h(f.byteLength,g|_);t.queue.writeBuffer(e,0,f);let r=h(p,y|v),a=h(p,b|_),o=[e,r];if(i){let e=new Float32Array(i.flatMap(e=>[...e,0])),n=h(e.byteLength,y|_);t.queue.writeBuffer(n,0,e),o.push(n)}let s=t.createBindGroup({layout:u.getBindGroupLayout(0),entries:o.map((e,t)=>({binding:t,resource:{buffer:e}}))}),c=t.createCommandEncoder(),l=c.beginComputePass();return l.setPipeline(u),l.setBindGroup(0,s),i?l.dispatchWorkgroups(i.length):l.dispatchWorkgroups(Math.ceil(n.w/8),Math.ceil(n.h/8)),l.end(),c.copyBufferToBuffer(r,0,a,0,p),t.queue.submit([c.finish()]),await a.mapAsync(GPUMapMode.READ),{data:a.getMappedRange().slice(0),bytes:m.reduce((e,t)=>e+t.size,0)}}finally{for(let e of m)e.destroy()}}async function n(e,n,r=!1){let{data:i,bytes:a}=await t(e,n,r),o=new Uint8ClampedArray(i,0,n.w*n.h*4);for(let e=3;e<o.length;e+=4)if(o[e]!==255)throw Error(`Invalid WebGPU Mandelbulb result`);return{image:o,bytes:a,depth:new Float32Array(i,n.w*n.h*4)}}async function r(e,n,r){return new Float32Array((await t(e,n,!1,r)).data)}export{n as gpu,r as measure};