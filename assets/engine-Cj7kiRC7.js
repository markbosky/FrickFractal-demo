import{$ as e,F as t,H as n,I as r,J as i,K as a,M as o,O as s,P as c,Q as l,R as u,U as d,V as f,Y as p,Z as m,a as h,b as g,c as _,d as v,g as y,h as b,j as x,k as S,l as C,m as w,n as T,o as E,p as D,q as O,r as k,s as A,t as j,u as M,x as N,y as P,z as ee}from"./index-OTmbXToJ.js";var F=e=>Math.min(1,Math.max(0,e)),I=[[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]];function te(e,t,n=2){let r=-d(e,t),i=r*r-d(e,e)+n*n;if(i<0)return;let a=Math.sqrt(i);if(!(r+a<=0))return[Math.max(0,r-a),r+a]}function L(e,t){let n=p(t,e.b);if(n.state===`invalid`)throw Error(`Invalid bulb distance`);return n}function R(e,t){return Math.max(1e-6,t*e.pixel*.32/e.samples)}function ne(e,t){let n=e.b.kind===`Menger sponge`?[0,12]:te(e.eye,t,e.bound);if(!n)return;let[r,i]=n,o=r;for(let n=0;n<e.steps&&r<=i;n++){let n=L(e,a(e.eye,t,r));if(n.distance<=R(e,r)){for(let n=0;n<4;n++){let n=(r+o)*.5;L(e,a(e.eye,t,n)).distance<=R(e,n)?r=n:o=n}let n=a(e.eye,t,r);return{t:r,p:n,e:R(e,r),trap:L(e,n).trap}}o=r,r+=Math.min(.25,.72*n.distance)}}function re(e,t,n){let r=[0,0,0];for(let i of I)r=a(r,i,L(e,a(t,i,n)).distance);return i(r,i(t))}function ie(e,t,n,r){let i=1,o=3*r,s=a(t,n,3*r);for(let t=0;t<e.shadows&&o<2;t++){let t=L(e,a(s,e.light,o)).distance;if(i=Math.min(i,12*t/o),i<.01)break;o+=Math.max(2*r,Math.min(.16,t*.82))}return 1-e.b.shadows*(1-i)}function ae(e,t,n,r){let i=0;for(let o=0;o<e.ao;o++){let s=r*2+.16*((o+1)/e.ao)**2;i+=F(1-2*L(e,a(t,n,s)).distance/s)}return 1-e.b.ao*i/Math.max(1,e.ao)}function oe(e,t,n){let r=i(a(a(e.forward,e.right,(t-e.w/2)*e.pixel),e.up,(e.h/2-n)*e.pixel)),o=ne(e,r),s=Math.exp(-4*((t-e.w/2)**2+(n-e.h*.35)**2)/e.h**2),c=[.001+.012*s,.002+.023*s,.005+.044*s];if(!o)return{rgb:c,depth:0};let{p:l,t:u,e:f,trap:p}=o,m=re(e,l,1.4*f),h=ae(e,l,m,f),g=F(d(m,e.light)),_=g>0?e.b.key*ie(e,l,m,f):0,v=(1-F(-d(m,r)))**3,y=F(d(m,i(a(e.light,r,-1))))**44,b=F(.18+.66*p+.16*Math.cos(14*p)),x=1-Math.exp(-e.b.fog*.23*u),S=[1,.87,.7],C=[.35,.68,1],w=e.b.kind===`Menger sponge`,T=w?Math.PI*3*l[2]+p*4:p*14+2.4*l[2]+d(m,r)*1.4,E=(.5+.5*Math.cos(T))**5,D=.5+.5*Math.cos(T*2+1.2),O=[.16+.84*D,.24+.55*(1-D),1-.74*D],k=e.rim*(w?.06+.92*E:.026+.46*E*(.25+v)),A=e.mid?F(.3*b+.52*D+.18*g):b,j=e.mid&&A>=.5?e.mid:e.dark,M=e.mid&&A<.5?e.mid:e.bright,N=e.mid?2*A-Number(A>=.5):A;return{rgb:c.map((t,n)=>{let r=(j[n]??0)*(1-N)+(M[n]??0)*N,i=_*(S[n]??0)*(r*g+.46*y)+(C[n]??0)*(e.b.fill*(.18+.26*(1+m[2]))*r+e.rim*v);return t*x+(h*i+k*((e.mid?e.bright:O)[n]??0))*(1-x)}),depth:u}}function z(e){let t=new Uint8ClampedArray(e.w*e.h*4),n=new Float32Array(e.w*e.h);for(let r=0;r<e.h;r++)for(let i=0;i<e.w;i++){let o=r*e.w+i,s=[0,0,0];for(let t=0;t<e.samples;t++)for(let c=0;c<e.samples;c++){let l=oe(e,i+(t+.5)/e.samples,r+(c+.5)/e.samples);n[o]=l.depth,s=a(s,l.rgb,1/(e.samples*e.samples))}for(let[e,n]of s.entries())t[4*o+e]=255*Math.sqrt(n/(1+n));t[4*o+3]=255}return{image:t,depth:n}}async function se(t,n,r,i,a){if(!t.bulb)throw Error(`Missing Mandelbulb settings`);let o=O({...t,bulb:t.bulb},n,r,i),s=`${a?`WebGPU`:`CPU`} · ${t.bulb.kind??`Mandelbulb`}`;return{...a?await(await e(async()=>{let{gpu:e}=await import(`./gpu-Btiw1v63.js`);return{gpu:e}},[])).gpu(a,o):{image:z(o).image,bytes:0},backend:o.clipped?`${s} · Camera backed out`:s}}var ce=`struct Params {
 size:vec2f, cap:f32, mode:f32,
 center:vec2f, c:vec2f,
 span:f32, trap:f32, length:f32, scale:f32,
}
@group(0) @binding(0) var<uniform> p: Params;
@group(0) @binding(1) var<storage,read> path:array<f32>;
@group(0) @binding(2) var<storage,read_write> samples:array<vec4f>;
fn product(a:vec2f,b:vec2f)->vec2f{
 return vec2f(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);
}
fn newton(pixel:vec2f)->vec4f{
 var z=pixel;
 var trap=1e20;
 for(var step=0u;step<=u32(p.cap);step++){
   trap=min(trap,abs(length(z)-p.trap));
   var sum=vec2f(0);
   for(var i=0u;i<u32(p.length);i++){
     let v=z-vec2f(path[2*i],path[2*i+1]);
     let d=dot(v,v);
     if(d<=1e-6){
       let time=f32(step)+1-log2(log(max(d,1e-12))/log(1e-6));
       return vec4f(f32(i),select(time,0.0,step==0u),select(1.0,0.0,step>8u),trap);
     }
     sum+=v/d;
   }
   let denom=dot(sum,sum);
   if(!(denom>1e-12)){break;}
   z-=sum/denom;
 }
 return vec4f(-1,p.cap,0,trap);
}
@compute @workgroup_size(8,8)
fn main(@builtin(global_invocation_id) id:vec3u){
 if(any(id.xy>=vec2u(p.size))){return;}
 let index=id.y*u32(p.size.x)+id.x;
 let uv=(vec2f(id.xy)+0.5-p.size*0.5)*vec2f(1,-1)/p.size.y;
 let offset=uv*p.span;
 if(p.mode==4){samples[index]=newton(p.center+offset);return;}
 let julia=p.mode==1;
 let cubic=p.mode==2;
 let ship=p.mode==3;
 let deep=p.length>0;
 let pixel=select(p.center+offset,offset/p.scale,deep);
 let zero=vec2f(0);
 var delta=select(zero,pixel,julia);
 let c=select(pixel,select(p.c,zero,deep),julia);
 let limit=select(4.0,max(4.0,dot(p.c,p.c)),julia);
 var derivative=vec2f(select(0.0,1.0,julia),0);
 var trap=1e20;
 var k=0u;
 var ds=1.0;
 // -2 asks the host to recompute from a fresh fixed-point orbit.
 var result=vec4f(-2,0,0,0);
 for(var n=0u;n<=u32(p.cap);n++){
  var base=zero;
  var residual=-limit;
  if(deep){
   if(k>=u32(p.length)){break;}
   base=vec2f(path[k],path[k+1]);
   residual=path[k+2];
   if(n==0 && julia && all(p.c==zero) && abs(dot(base,delta))<1e-6*length(delta)){break;}
  }
  let diff=delta*p.scale;
  let z=base+diff;
  let r2=dot(z,z);
  if(n>0||julia){trap=min(trap,abs(sqrt(r2)-p.trap));}
  if(residual/p.scale+2*dot(base,delta)+dot(delta,diff)>0){
   let l=0.5*log(r2);
   let d=select(l*sqrt(r2)/length(derivative)*ds,0.0,ship||all(derivative==zero));
   result=vec4f(f32(n),f32(n)+1-log(l)/log(select(2.0,3.0,cubic)),d,trap);
   break;
  }
  if(n==u32(p.cap)){result=vec4f(-1,p.cap,0,trap);break;}
  if(deep && (r2<1e-6*dot(base,base)||k+3>=u32(p.length))){
   if(julia||r2<1e-14*dot(base,base)){break;}
   k=0u; base=zero; delta=z/p.scale;
  }
  let square=product(z,z);
  derivative=product(select(2*z,3*square,cubic),derivative)+vec2f(select(ds,0.0,julia),0);
  if(any(abs(derivative)>vec2f(1e14))){derivative*=1e-12;ds*=1e-12;}
  if(deep){
   delta=product(2*base+p.scale*delta,delta)+c;
   k+=3u;
  }else if(cubic){delta=product(square,z)+c;}
  else if(ship){delta=vec2f(square.x,abs(square.y))+c;}
  else{delta=square+c;}
 }
 samples[index]=result;
}
`;function le(e,t,n,i,a,s=0){let c=+a.re,l=+a.im,u=o(a),d=e.length/(4*t);for(let a=0;a<d;a++){let o=l+(n/2-(s+a)-.5)*u/n;for(let s=0;s<t;s++){let l=4*(a*t+s),d=e[l]??-1;if(d>=0&&d<20)continue;let f=c+(s+.5-t/2)*u/n,p=0,m=0,h=1/0,g=0,_=0,v=0;for(;;){let t=p*p+m*m;if(v&&(h=Math.min(h,Math.abs(Math.sqrt(t)-i.trap))),t>4){let n=r(v,t,0,h,2);e[l]=n.n,e[l+1]=n.smooth;break}if(v===i.cap||v>0&&p===g&&m===_){e[l]=-1,e[l+1]=i.cap;break}v&v-1||(g=p,_=m);let n=p*p-m*m+f;m=2*Math.abs(p*m)+o,p=n,v++}e[l+2]=0,e[l+3]=h}}}var ue=new WeakMap;async function B(e,t,n,r,i,a,s,c){let l=ue.get(e);l||(l=e.createComputePipelineAsync({layout:`auto`,compute:{module:e.createShaderModule({code:ce}),entryPoint:`main`}}),ue.set(e,l));let u=await l,d=t*n*16,p=[];function m(t,n){let r=e.createBuffer({size:t,usage:n});return p.push(r),r}let{UNIFORM:h,COPY_DST:g,STORAGE:_,COPY_SRC:v,MAP_READ:y}=GPUBufferUsage;try{let l=m(48,h|g),p=r.mode===`Newton`?r.roots??f(5,1):void 0,b=p?new Float32Array(p.flatMap(({x:e,y:t})=>[e,t])):a&&new Float32Array(a),x=m(b?.byteLength??12,_|g),S=m(d,_|v),C=m(d,y|g);e.queue.writeBuffer(l,0,new Float32Array([t,n,r.cap,ee.indexOf(r.mode),+i.re,+i.im,r.cx,r.cy,o(i),r.trap,p?.length??a?.length??0,a?o(i):1])),b&&e.queue.writeBuffer(x,0,b);let w=e.createBindGroup({layout:u.getBindGroupLayout(0),entries:[l,x,S].map((e,t)=>({binding:t,resource:{buffer:e}}))}),T=e.createCommandEncoder(),E=T.beginComputePass();E.setPipeline(u),E.setBindGroup(0,w),E.dispatchWorkgroups(Math.ceil(t/8),Math.ceil(n/8)),E.end(),T.copyBufferToBuffer(S,0,C,0,d),e.queue.submit([T.finish()]),await C.mapAsync(GPUMapMode.READ);let D=s??new Float32Array(t*n*4);return D.set(new Float32Array(C.getMappedRange())),r.mode===`Burning Ship`&&(c?await c.refine(D,t,n,r,i):le(D,t,n,r,i)),D}finally{for(let e of p)e.destroy()}}function de(e){let t;function n(){let e=t?.values.buffer;t=void 0,e&&`transfer`in e&&typeof e.transfer==`function`&&e.transfer(0)}return Object.assign(async(r,i,a,o,s,c)=>{if(c||o.mode!==`Burning Ship`&&o.mode!==`Multibrot`)return n(),B(r,i,a,o,s,c);let l=JSON.stringify([i,a,o.mode,o.cap,o.cx,o.cy,o.trap,s.re,s.im,s.zoom]);if(t?.device===r&&t.key===l)return t.values;let u=t?.device===r&&t.values.length===i*a*4?structuredClone(t.values,{transfer:[t.values.buffer]}):void 0;u?t=void 0:n();let d=await B(r,i,a,o,s,void 0,u,e);return t={device:r,key:l,values:d},d},{release:n})}var fe=`// Projected surfaces and lights share a linear floating-point accumulation buffer.
struct Params {
  screen: vec4f,   // width, height, columns, rows
  motion: vec4f,   // phase, bass, voice, layer count
  grade: vec4f,    // exposure, glow, open ends, flow
  low: vec4f,
  mid: vec4f,
  high: vec4f,
}
@group(0) @binding(0) var<uniform> p: Params;
@group(0) @binding(1) var<storage,read> data: array<vec4f>;
@group(0) @binding(2) var image: texture_2d<f32>;
@group(0) @binding(3) var linearFilter: sampler;

fn clip(q: vec2f) -> vec4f {
  return vec4f((2.*q/p.screen.xy-1.)*vec2f(1.,-1.),.5,1.);
}

fn dye(h: f32) -> vec3f {
  let base=mix(p.low.rgb,p.mid.rgb,smoothstep(.13,.58,h));
  let upper=mix(p.high.rgb,vec3f(1.),.6*smoothstep(.87,1.15,h));
  return mix(base,upper,smoothstep(.51,.86,h));
}
struct Cloth {
  @builtin(position) position: vec4f,
  @location(0) xyz: vec3f,
  @location(1) param: vec3f
}
@vertex fn sheet(@builtin(vertex_index) id:u32,@builtin(instance_index) strip:u32)->Cloth {
  let rows=u32(p.screen.w);
  let k=strip/rows;
  let row=strip%rows+id%2u;
  let r=data[(k*(rows+1u)+row)*(u32(p.screen.z)+1u)+id/2u];
  let normalized=(r.xy*2.-p.screen.xy)/p.screen.y;
  return Cloth(clip(r.xy),vec3f(normalized,r.z),vec3f(r.w,f32(row)/p.screen.w,f32(k)));
}
// Integrate the fine rib pattern to its average as it approaches pixel size.
fn filament(x:f32,size:f32)->f32{
  let stepSize=max(fwidth(x),.0001);
  let sigma=min(.5,size+stepSize*.49);
  let q=(fract(x)-.5)/sigma;
  return mix(exp(-q*q)*size/sigma,1.772*size,smoothstep(.38,1.26,stepSize));
}
@fragment fn silk(v:Cloth)-> @location(0) vec4f {
  let u=v.param.x;
  let b=v.param.y;
  let k=round(v.param.z);
  let layer=(k+.5)/p.motion.w;
  let t=p.motion.x;
  let n=normalize(cross(dpdx(v.xyz),dpdy(v.xyz))+vec3f(1.e-10));
  let eye=normalize(vec3f(0.,0.,5.)-v.xyz);
  let sun=normalize(vec3f(.72*sin(t)-.44,.54+.29*cos(t),.48));
  let halfLight=abs(dot(n,normalize(eye+sun)));
  let glint=pow(min(1.,halfLight),36.)+.54*pow(min(1.,halfLight),128.);
  let edge=pow(clamp(1.-abs(dot(n,eye)),0.,1.),2.4);
  let face=dot(n,sun);
  let veil=smoothstep(0.,.026,b)*(1.-smoothstep(.974,1.,b));
  let depth=.34+.71*smoothstep(-1.04,1.12,v.xyz.z);
  let petal=sin(3.14159265*u);
  let ray=sin(2.*t-5.8*u+layer*9.+.36*cos(3.*b-u*8.));
  let wave=sin(9.1*u+k*2.4+t+.38*sin(17.*u-5.*b));
  let ripple=sin(b*14.2+u*7.+k+t);
  let vein=(b-.5)*(.88+.15*cos(t+u*8.+k*2.4))+.5+.021*sin(k+17.*u+t+b*3.);
  let thread=filament(vein*14.,.043);
  let fiber=filament(vein*40.+ripple*.42,.041);
  let band=filament(vein*4.+.5,.038);
  let seam=filament(b*.96+.52,.023)+.41*filament(b,.037);
  let lace=(.22+.78*wave*wave)*(.105+1.31*thread+.61*fiber+.48*band);
  let streak=exp(-86.*(ray-.91)*(ray-.91))*(.22+.59*abs(p.motion.z));
  let crest=pow(clamp(.5+.5*sin(23.*u+layer*8.-t+1.52*ripple),0.,1.),4.);
  let diffuse=(.13+.76*face*face)*(.07+.25*petal*petal+.073*crest);
  let pigment=.47+.14*wave+.14*ray+.13*sin(t+v.xyz.y*2.+3.*v.xyz.z)
    +.11*sin(3.3*v.xyz.x-t+.7*v.xyz.y+2.*layer)+.064*p.motion.z+.05*cos(k*1.51+u*2.);
  let light=dye(pigment)*(diffuse+lace*.77)+dye(.71+.13*ray+.14*wave)*(.16+lace)*(.98*edge+.36*streak)
    +dye(.94+.12*wave)*(glint*(.19+.39*thread)+seam*(.29+.56*edge+.3*streak)+.052*crest*thread);
  let aperture=mix(.72,.16+.84*petal*petal,p.grade.z);
  let power=depth*veil*aperture*(.74+.44*ray+.12*ripple)*p.grade.w*(1.+.17*p.motion.y);
  return vec4f(light*power,0.);
}

struct Spark {
  @builtin(position) position: vec4f,
  @location(0) coord: vec3f,
  @location(1) color: vec3f,
  @location(2) blur: f32
}
@vertex fn scatter(@builtin(vertex_index) v:u32,@builtin(instance_index) id:u32) -> Spark {
  let ends=data[2u*id];
  let attr=data[2u*id+1u];
  let defocus=clamp(abs(.29-attr.w)*.89,0.,1.);
  let blur=1.+defocus*defocus*3.7;
  let size=max(1.27,attr.x*p.screen.y*.001);
  let radius=size*blur;
  let along=ends.zw-ends.xy;
  let len=length(along);
  let axis=select(vec2f(1.,0.),along/max(.0001,len),len>.0001);
  let side=vec2f(-axis.y,axis.x);
  let a=mix(-radius,len+radius,f32(v%2u));
  let b=radius*(2.*f32(v/2u)-1.);
  let energy=attr.y*1.57/(blur*blur*sqrt(1.+.52*len/radius));
  let small=min(1.,attr.x*p.screen.y*.001/size);
  return Spark(clip(ends.xy+a*axis+b*side),vec3f(a/radius,b/radius,len/radius),
    dye(attr.z)*energy*small*small,defocus);
}
@fragment fn glint(v:Spark)-> @location(0) vec4f {
  let x=v.coord.x;
  let l=v.coord.z;
  let q=vec2f(x-clamp(x,0.,l),v.coord.y);
  let d=dot(q,q);
  let tail=1.-smoothstep(-.2,max(.1,l)+.28,x)*min(.92,l);
  let brightness=exp(-d*5.4)+v.blur*.046*exp(-38.*(d-.55)*(d-.55));
  return vec4f(v.color*brightness*tail,0.);
}

struct Quad { @builtin(position) position:vec4f,@location(0) uv:vec2f }
@vertex fn full(@builtin(vertex_index) i:u32)->Quad {
  let uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Quad(vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.),uv);
}
@fragment fn reduce(v:Quad)-> @location(0) vec4f {
  return textureSampleLevel(image,linearFilter,v.uv,0.);
}
@fragment fn finish(v:Quad)-> @location(0) vec4f {
  let uv=v.uv;
  let center=(uv-.5)*vec2f(1.5,1.);
  let radius=length(center);
  let h=log2(p.screen.y/1080.);
  var aura=vec3f(0.);
  for(var j=0;j<5;j++){
    let level=clamp(h+2.+1.37*f32(j),1.,f32(textureNumLevels(image)-1u));
    let offset=exp2(level)*.96/p.screen.xy;
    var sum=vec3f(0.);
    for(var k=0;k<5;k++){
      let angle=1.25663706*f32(k)+1.78*level;
      sum+=textureSampleLevel(image,linearFilter,uv+offset*vec2f(cos(angle),sin(angle)),level).rgb;
    }
    aura+=sum*(.022+.0081*f32(j));
  }
  let sky=(p.low.rgb*.019+p.mid.rgb*.004+vec3f(.0004,.0006,.001))*exp(-3.*radius*radius);
  let base=textureSampleLevel(image,linearFilter,uv,0.).rgb;
  let x=(base+aura*p.grade.y*1.46+sky)*(1.-.65*smoothstep(.36,1.08,radius))*p.grade.x;
  let film=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  let gray=dot(film,vec3f(.2126,.7152,.0722));
  let color=pow(clamp(mix(vec3f(gray),film,1.13),vec3f(0.),vec3f(1.)),vec3f(.455));
  let grain=fract(52.982*fract(dot(v.position.xy,vec2f(.06711,.00584))));
  return vec4f(color+(grain-.5)/255.,1.);
}
`,V=`rgba16float`,pe=4,me={operation:`add`,srcFactor:`one`,dstFactor:`one`};async function he(e){let t=e.createShaderModule({code:fe,label:`FrickFractal · light and particles`}),n=(n,r)=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:t,entryPoint:n},fragment:{module:t,entryPoint:r,targets:[{format:V,blend:{color:me,alpha:me}}]},primitive:{topology:`triangle-strip`},multisample:{count:pe}}),r=(n,r)=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:t,entryPoint:`full`},fragment:{module:t,entryPoint:n,targets:[{format:r}]}}),[i,a,o,s]=await Promise.all([n(`sheet`,`silk`),n(`scatter`,`glint`),r(`reduce`,V),r(`finish`,`rgba8unorm`)]);return{sheets:i,sparks:a,reduce:o,finish:s,sampler:e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`})}}var ge=new WeakMap;function _e(e,t){let n=e=>[...e.map(e=>(e/255)**2.2),0],r=Number([`Aurora`,`Corolla`,`Double helix`,`Seed`,`Wings`,`Eclipse`].includes(t.profile)),i=`density`in t?1:{Corolla:.77,Seed:1,Wings:1.15,Aurora:1.42,"Double helix":1.32,Bell:1.48,Vortex:1.4,Eclipse:1.16,"Field knot":1,Crown:1,Chambers:1.12,Horn:1.15,Twins:1.17}[t.profile];return new Float32Array([e.w,e.h,e.columns,e.rows,e.t,e.bass,e.voice,e.layers,1.14*e.gain,e.glow,r,i*Math.sqrt(20/Math.max(4,e.layers)),...n(e.color.low),...n(e.color.mid),...n(e.color.high)])}async function ve(e,t,n,r,i,a){let o=ge.get(a);o||(o=he(a),ge.set(a,o));let s=await o,c=k(e,t,n,r,i,!0),l=[r,i],u=Math.ceil(r/64)*256,d=Math.min(10,1+Math.floor(Math.log2(Math.min(r,i)))),f=[];a.pushErrorScope(`out-of-memory`),a.pushErrorScope(`validation`);let p=!0;try{let{RENDER_ATTACHMENT:e,TEXTURE_BINDING:t,COPY_SRC:o}=GPUTextureUsage,{STORAGE:m,UNIFORM:h,MAP_READ:g,COPY_DST:_}=GPUBufferUsage;function v(e,t,n){let r=a.createBuffer({size:e,usage:t});return f.push(r),n&&a.queue.writeBuffer(r,0,n),r}function y(e){let t=a.createTexture(e);return f.push(t),t}let b=y({format:V,size:l,sampleCount:pe,usage:e}),x=y({format:V,size:l,mipLevelCount:d,usage:e|t}),S=y({format:`rgba8unorm`,size:l,usage:e|o}),C=e=>x.createView({baseMipLevel:e,mipLevelCount:1}),w=_e(c,n),T=v(w.byteLength,_|h,w),E=v(u*i,_|g),D=a.createCommandEncoder(),O=D.beginRenderPass({colorAttachments:[{view:b.createView(),resolveTarget:C(0),clearValue:[0,0,0,0],loadOp:`clear`,storeOp:`discard`}]});function k(e,t,n,r){if(!r)return;let i=v(t.byteLength,m|_,t);O.setPipeline(e),O.setBindGroup(0,a.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:T}},{binding:1,resource:{buffer:i}}]})),O.draw(n,r)}k(s.sheets,c.points,2*(c.columns+1),c.rows*c.layers),k(s.sparks,c.sparks,4,c.sparks.length/8),O.end();for(let e=1;e<=d;e++){let t=e===d,n=t?s.finish:s.reduce,r=D.beginRenderPass({colorAttachments:[{view:t?S.createView():C(e),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}]}),i=[{binding:2,resource:t?x.createView():C(e-1)},{binding:3,resource:s.sampler}];t&&i.push({binding:0,resource:{buffer:T}}),r.setPipeline(n),r.setBindGroup(0,a.createBindGroup({layout:n.getBindGroupLayout(0),entries:i})),r.draw(3),r.end()}D.copyTextureToBuffer({texture:S},{buffer:E,bytesPerRow:u},l),a.queue.submit([D.finish()]);let A=Promise.all([a.popErrorScope(),a.popErrorScope()]);p=!1;let[j,M]=await A;if(M)return;if(j)throw Error(j.message);await E.mapAsync(GPUMapMode.READ);let N=new Uint8ClampedArray(4*r*i),P=new Uint8Array(E.getMappedRange());if(u===4*r)N.set(P);else for(let e=0;e<i;e++)N.set(P.subarray(e*u,e*u+4*r),e*4*r);if(E.unmap(),N[3]!==255)throw Error(`Incomplete lighting pass`);return{image:N,bytes:E.size+T.size+c.sparks.byteLength+c.points.byteLength,backend:`WebGPU · ${n.kind}`}}finally{p&&(a.popErrorScope(),a.popErrorScope());for(let e of f)e.destroy()}}var H=288,U=162,W=H*U,ye=8;function be(e,t,n,r,i,a,o,s){for(let c=0;c<i*a;c++){let l=c%i===0?c+i-1:c-1,u=c%i===i-1?c-i+1:c+1,d=c<i?c+i*(a-1):c-i,f=c>=i*(a-1)?c-i*(a-1):c+i,p=e[c]??0,m=t[c]??0,h=p*m*m;n[c]=p+.16*((e[l]??0)+(e[u]??0)+(e[d]??0)+(e[f]??0)-4*p)-h+o*(1-p),r[c]=m+.08*((t[l]??0)+(t[u]??0)+(t[d]??0)+(t[f]??0)-4*m)+h-(o+s)*m}}var G=new Map;function xe(e,t,n){let r=[e,t,n].join(`/`),i=G.get(r);if(i)return i;let a=new Float32Array(W).fill(1),o=new Float32Array(W),s=new Float32Array(W),c=new Float32Array(W),l=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296);for(let e=0;e<154;e++){let e=Math.floor(H*l()),t=Math.floor(U*l());for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){if(n*n+r*r>16)continue;let i=(t+r+U)%U*H+(e+n+H)%H;a[i]=.45,o[i]=.28+.12*l()}}let u=[];for(let e=0;e<1312;e++)be(a,o,s,c,H,U,t,n),[a,s]=[s,a],[o,c]=[c,o],e>=160&&e%ye===0&&u.push(Uint16Array.from(o,e=>Math.round(65535*Math.min(1,Math.max(0,e)))));return G.size>=2&&G.delete(G.keys().next().value??``),G.set(r,u),u}function K(e,t,n,r,i){return t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)))}function Se(e,t,n,r,i){return .5*(n-e+i*(2*(2*e-5*t+4*n-r)+3*i*(3*(t-n)+r-e)))}function Ce(e,t,n,r){let i=xe(e.seed,t.cx,t.cy),a=e.patternPhase??0,s=a/(2*Math.PI)%1*128,u=Math.floor(s),d=s-u,f=i[u+16],p=i[Math.min(143,u+16+1)];if(!f||!p)throw Error(`Missing chemical state`);let h=u+16-128,g=i[h],_=i[h+1],v=Math.max(0,(h+d)/16),y=v*v*(3-2*v),b=new Float32Array(W);for(let e=0;e<W;e++)b[e]=(((f[e]??0)*(1-d)+(p[e]??0)*d)*(1-y)+((g?.[e]??0)*(1-d)+(_?.[e]??0)*d)*y)/65535;let x=c(t,e.progress??0),S=new Uint8ClampedArray(n*r*4),C=e.lowMotion?0:e.motion??1,w=e.lowMotion?0:(e.scale??1)-1,T=Math.max(.5,1.24+.14*C*Math.sin(a)+w*1.4),E=o(x)*U/(3*r*T),D=m(e),O=new Float32Array(12288),k=(e.contrast??1.32)/1.32;for(let e=0;e<4096;e++){let t=e/4095,n=.5+.5*Math.cos(16*t-2*a),r=Math.exp(-(((t-.25-.045*Math.sin(a))/.037)**2)),i=Math.exp(-(((t-.74)/.095)**2)),o=(.13+.87*n**3)*Math.min(1,t*5);for(let n=0;n<3;n++)O[e*3+n]=k*((D.low[n]??0)*(.065+.46*o)+(D.mid[n]??0)*(.86*r+.48*o)+(D.high[n]??0)*(.76*i+.33*t*t))}let A=1+1.25*(e.highlight??0),j=new Float32Array(291),M=new Float32Array(291),N=Math.cos(a)*2.6,P=Math.sin(a)*2.6;for(let t=0;t<r;t++){let i=U/2-+x.im*U/3+(t+.5-r/2)*E+C*7*Math.sin(a),o=(Math.floor(i)%U+U)%U,s=i-Math.floor(i),c=(o+U-1)%U*H,u=(o+1)%U*H,d=(o+2)%U*H;for(let e=0;e<291;e++){let t=(e+H-1)%H,n=b[c+t]??0,r=b[o*H+t]??0,i=b[u+t]??0,a=b[d+t]??0;j[e]=K(n,r,i,a,s),M[e]=Se(n,r,i,a,s)}let f=C*(9*Math.cos(a)+3*Math.sin(2*a+i*.083)),p=(e.flow??0)*Math.sin(i*.18+a),m=H/2+ +x.re*U/3+(.5-n/2)*E+f+3.5*p;for(let e=0;e<n;e++){let r=m+e*E+p*1.4*Math.sin((e*E+f)*.14-a),i=Math.floor(r),o=r-i,s=(i%H+H)%H,c=j[s]??0,u=j[s+1]??0,d=j[s+2]??0,h=j[s+3]??0,g=K(c,u,d,h,o),_=Se(c,u,d,h,o),v=K(M[s]??0,M[s+1]??0,M[s+2]??0,M[s+3]??0,o),y=3*Math.max(0,Math.min(4095,Math.round(g*10240*A))),b=Math.max(.28,1+N*_+P*v),x=4*(t*n+e),C=Math.max(O[y]??0,O[y+1]??0,O[y+2]??0),w=b*l(C*b);for(let e=0;e<3;e++)S[x+e]=(O[y+e]??0)*w;S[x+3]=255}}return{image:S,bytes:0,backend:`CPU · Gray–Scott`}}function we(e,t){if(!Number.isInteger(t)||t<1||t>(e?4:6))throw RangeError(`Invalid curve order`);let n=[{x:0,y:0}],r=1;for(let i=0;i<t;i++){let t=[];if(e){for(let e=0;e<3;e++)for(let i=0;i<3;i++){let a=e%2?2-i:i;for(let{x:i,y:o}of n)t.push({x:a*r+(e%2?r-1-i:i),y:e*r+(a%2?r-1-o:o)})}r*=3}else{for(let{x:e,y:r}of n)t.push({x:r,y:e});for(let{x:e,y:i}of n)t.push({x:e,y:i+r});for(let{x:e,y:i}of n)t.push({x:e+r,y:i+r});for(let{x:e,y:i}of n)t.push({x:2*r-1-i,y:r-1-e});r*=2}n=t}return n}function Te(e,t,n,r){let i=t.mode===`Peano curve`,a=we(i,t.order??(i?3:5)),s=c(t,e.progress??0),u=e.rotation*Math.PI/180,d=Math.abs(Math.cos(u))+Math.abs(Math.sin(u)),f=Math.sqrt(a.length),p=r/o(s),h=2.72*p/(f*d),g=e.lowMotion?0:e.patternPhase??0,_=Math.cos(u)*h,v=Math.sin(u)*h,y=Math.max(.58,h*(t.stroke??.32)*Math.max(.25,Math.min(1.5,e.scale??1))/2),b=new Uint8ClampedArray(n*r*4),x=m(e);for(let e=3;e<b.length;e+=4)b[e]=255;let S=0,C=0;for(let[i,o]of a.entries()){let c=o.x-(f-1)/2,u=o.y-(f-1)/2,d=n/2-Number(s.re)*p+_*c-v*u,m=r/2+Number(s.im)*p-v*c-_*u;if(i){let o=d-S,s=m-C,c=y+1,u=Math.max(0,Math.floor(Math.min(S,d)-c)),f=Math.min(n,Math.ceil(Math.max(S,d)+c)),p=Math.max(0,Math.floor(Math.min(C,m)-c)),_=Math.min(r,Math.ceil(Math.max(C,m)+c)),v=(i-.5)/(a.length-1),w=1-Math.cos(2*Math.PI*v*t.cycles-g),T=w<1?x.low:x.mid,E=w<1?x.mid:x.high,D=w<1?w:w-1,O=(.8+.2*Math.cos(6*Math.PI*v-g))*(1+(e.highlight??0))*(e.contrast??1.32)/1.32,k=T.map((e,t)=>(e+((E[t]??0)-e)*D)*O),A=l(Math.max(...k));for(let e=p;e<_;e++)for(let t=u;t<f;t++){let r=t+.5-S,i=e+.5-C,a=Math.max(0,Math.min(1,(r*o+i*s)/(h*h))),c=Math.sqrt((r-a*o)**2+(i-a*s)**2),l=Math.min(1,y+.5-c);if(l<=0)continue;let u=4*(e*n+t);for(let e=0;e<3;e++)b[u+e]=Math.max(b[u+e]??0,(k[e]??0)*l*A)}}S=d,C=m}return{image:b,bytes:0,backend:`CPU · ${t.mode}`}}var q={builtins:[`js-string`],importedStringConstants:`wasm:js/string-constants`},Ee=async e=>{let t=await fetch(e),n=t.headers.get(`Content-Type`)||``;if(`compileStreaming`in WebAssembly&&n.startsWith(`application/wasm`))return WebAssembly.compileStreaming(t,q);{let e=await t.arrayBuffer();return WebAssembly.compile(e,q)}},De=async e=>{if(e.startsWith(`data:`)){let t=e.replace(/^data:.*?base64,/,``),n;if(typeof Buffer==`function`&&typeof Buffer.from==`function`)n=Buffer.from(t,`base64`);else if(typeof atob==`function`){let e=atob(t);n=new Uint8Array(e.length);for(let t=0;t<e.length;t++)n[t]=e.charCodeAt(t)}else throw Error(`Failed to decode base64-encoded data URL, Buffer and atob are not supported`);return WebAssembly.compile(n,q)}return Ee(e)},Oe=async(e,t={})=>WebAssembly.instantiate(await De(e),t),ke=e=>Oe(`/FrickFractal-demo/assets/center-p22wqLtc.wasm`,e),Ae,J=new Map;async function je(e,n){Ae??=ke().then(e=>e.exports);let i=await Ae,a=e.mode===`Julia`,c=s(n.re),l=s(n.im),u=e.picked?s(e.picked.re):x(e.cx),d=e.picked?s(e.picked.im):x(e.cy);function f(t,n){let r=new DataView(i.memory.buffer),o=i.input();for(let e of[c+x(t),l+x(n),u,d])for(let t=0;t<4;t++,o+=8,e>>=64n)r.setBigUint64(o,e,!0);let s=i.run(e.cap,+a);return new Float64Array(i.memory.buffer,i.output(),3*((s<0?e.cap:s)+1))}let p=JSON.stringify([n.re,n.im,a,String(u),String(d),224,e.cap]),m=J.get(p);m||(m=f(0,0).slice(),J.size>=8&&J.clear(),J.set(p,m));let h=m,g={rebased:0,repaired:0};function _(n,i){g.repaired++;let o=f(n,i),s=+a,c=0,l=1/0;for(let t=0;t<o.length;t+=3){let n=o[t]??0,i=o[t+1]??0;if((t||a)&&(l=Math.min(l,Math.abs(Math.sqrt(n*n+i*i)-e.trap))),(o[t+2]??0)>0)return r(t/3,n*n+i*i,s*s+c*c,l);let u=2*(n*s-i*c)+ +!a;c=2*(n*c+i*s),s=u}return t(e.cap,l)}function v(i,s){if(a&&e.cx===0&&e.cy===0&&Math.abs((h[2]??0)+3+2*((h[0]??0)*i+(h[1]??0)*s))<1e-15*Math.hypot(i,s))return _(i,s);let c=o(n)<1e-12?2**-96:1,l=a?i/c:0,u=a?s/c:0,d=+a,f=0,p=1/0;for(let n=0,o=0;;n++,o+=3){let m=h[o]??0,v=h[o+1]??0,y=m+c*l,b=v+c*u,x=y*y+b*b;if((n||a)&&(p=Math.min(p,Math.abs(Math.sqrt(x)-e.trap))),(h[o+2]??0)+c*(2*(m*l+v*u)+c*(l*l+u*u))>0)return r(n,x,d*d+f*f,p);if(n===e.cap)return t(e.cap,p);if(x<1e-10*(m*m+v*v)||o+3>=h.length){if(g.rebased++,a||x<1e-20*(m*m+v*v))return _(i,s);o=0,l=y,u=b,c=1}let S=2*(y*d-b*f)+ +!a;f=2*(y*f+b*d),d=S;let C=h[o]??0,w=h[o+1]??0,T=2*(C*l-w*u)+c*(l*l-u*u)+(a?0:i/c);u=2*(C*u+w*l+c*l*u)+(a?0:s/c),l=T,c!==1&&c*(Math.abs(l)+Math.abs(u))>1e-8&&(l*=c,u*=c,c=1)}}return{sample:v,repair:_,stats:g,ref:h}}var Me=`struct Params {
 size:vec2f, center:vec2f,
 step:f32, co:f32, si:f32, cap:f32,
 a:f32,b:f32,c:f32,d:f32,
 attractor:f32,count:f32,stride:f32,pad:f32,
}
@group(0) @binding(0) var<uniform> p:Params;
@group(0) @binding(1) var<storage,read_write> field:array<atomic<u32>>;
fn rotate(z:vec2f)->vec2f{
 return vec2f(z.x*p.co-z.y*p.si,z.x*p.si+z.y*p.co);
}
fn folds(point:vec2f)->f32{
 var theta=0.0;
 if(any(point!=vec2f(0))){theta=atan2(point.y,point.x);}
 let a=abs(theta-2*p.a*floor(theta/(2*p.a)+0.5));
 var z=length(point)*vec2f(cos(a),sin(a));
 var glow=0.0;
 for(var j=0u;j<u32(p.cap);j++){
  let uv=abs(z)*p.d-vec2f(1,0.54);
  z=vec2f(p.b*uv.x-p.c*uv.y,p.c*uv.x+p.b*uv.y);
  let r=length(z);
  if(r>5){break;}
  let d=min(abs(r-0.64),abs(z.y)*1.5);
  glow+=1/((1+55*d)*(1+0.14*f32(j)));
 }
 return glow;
}
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id:vec3u){
 let i=id.x+id.y*u32(p.stride);
 if(i>=u32(p.count)){return;}
 let w=u32(p.size.x);
 if(p.attractor>0){
  var z=vec2f(f32((i%65521u)*1597u%65521u)/32760-1,f32((i%65519u)*4093u%65519u)/32759-1);
  for(var j=-24;j<i32(p.cap);j++){
   let ab=vec2f(p.a,p.b);
   z=sin(ab*z.yx)+vec2f(p.c,p.d)*cos(ab*z);
   if(j<0){continue;}
   let pos=floor(p.size*0.5+(rotate(z)-p.center)*vec2f(1,-1)/p.step);
   if(all(pos>=vec2f(0))&&all(pos<p.size)){
    atomicAdd(&field[u32(pos.y)*w+u32(pos.x)],1u);
   }
  }
  return;
 }
 let point=rotate(p.center+(vec2f(f32(i%w),f32(i/w))+0.5-p.size*0.5)*vec2f(1,-1)*p.step);
 let u=rotate(vec2f(p.step*0.25,0));
 let v=vec2f(-u.y,u.x);
 let glow=0.25*(folds(point+u+v)+folds(point+u-v)+folds(point-u+v)+folds(point-u-v));
 atomicStore(&field[i],bitcast<u32>(glow));
}
`;function Ne(e,t,n,r){let i=e.progress??0,a=c(t,i),s=e.lowMotion?0:e.motion??1,l=e.patternPhase??0,u=e.lowMotion?0:(e.scale??1)-1,d=e.lowMotion?0:(e.swirl??.1)-.1,f=t.mode===`Strange attractor`,p=e.lowMotion?void 0:e.sceneTime,m=p?.keyed,h,g,_;if(f){h=p?.024*Math.min(1,m?.averageMotion??s)*(1-Math.cos(Math.PI*p.progress)):.048*s*Math.sin(l),g=1+.024*s*Math.sin(l)+u*.32;let e=p?.38:1;_=[t.cx+e*.065*s*Math.sin(l),t.cy+e*.05*s*Math.cos(l),(t.coeffC??1)+e*d*2,(t.coeffD??.7)+e*u]}else{let e;if(p){let n=S(t),r=2*Math.PI/11,i=m?r*m.turnSeconds:s*l,a=r*(m?.motionSeconds??s*p.seconds);h=.14*i+n*(.43*a+.18*Math.sin(2*a));let o=r*p.seconds,c=(1-n)*.67*l+n*2*o,f=(1-n)*l+n*o;e=t.cy+s*(.08+.21*n)*Math.sin(c)+d*(.8+3.2*n),g=1+(.045+.115*n)*s*Math.sin(f)+u*(.4+1.2*n)}else h=s*(.67*Math.sin(l)+.15*Math.sin(2*l)),e=t.cy+s*.29*Math.sin(l*2)+d*4,g=1+.16*s*Math.sin(l)+u*1.6;_=[Math.PI/(t.sectors??6),Math.cos(e),Math.sin(e),t.cx]}let v=e.rotation*Math.PI/180+h;return[n,r,+a.re,+a.im,o(a)/r/Math.max(.4,g)*(f?1.62:1),Math.cos(v),Math.sin(v),t.cap,..._]}function Y(e,t,n){let[,,,,,r,i,a,o,s,c,l]=n,u=Math.atan2(t*r+e*i,e*r-t*i),d=Math.abs(u-2*o*Math.floor(u/(2*o)+.5)),f=Math.sqrt(e*e+t*t),p=f*Math.cos(d),m=f*Math.sin(d),h=0;for(let e=0;e<a;e++){let t=Math.abs(p)*l-1,n=Math.abs(m)*l-.54;p=s*t-c*n,m=c*t+s*n;let r=Math.sqrt(p*p+m*m);if(r>5)break;let i=Math.min(Math.abs(r-.64),Math.abs(m)*1.5);h+=1/((1+55*i)*(1+.14*e))}return h}function Pe(e,t,n,r,i,a){return[Math.sin(n*t)+i*Math.cos(n*e),Math.sin(r*e)+a*Math.cos(r*t)]}var Fe=16;function Ie(e,t){let[n,r,i,a,o,s,c,l,u,d,f,p]=e,m=new Float32Array(n*r);if(!t){for(let t=0;t<n*r;t++){let s=i+(t%n+.5-n/2)*o,c=a+(r/2-Math.floor(t/n)-.5)*o,l=o/4;m[t]=(Y(s-l,c-l,e)+Y(s-l,c+l,e)+Y(s+l,c-l,e)+Y(s+l,c+l,e))/4}return m}let h=Math.ceil(n*r*Fe/l);for(let e=0;e<h;e++){let t=e*1597%65521/32760-1,h=e*4093%65519/32759-1;for(let e=-24;e<l;e++){if([t,h]=Pe(t,h,u,d,f,p),e<0)continue;let l=Math.floor(n/2+(t*s-h*c-i)/o),g=Math.floor(r/2-(t*c+h*s-a)/o);l>=0&&l<n&&g>=0&&g<r&&(m[g*n+l]=(m[g*n+l]??0)+1)}}return m}var Le=new WeakMap;async function Re(e,t,n){let r=Le.get(e);r||(r=e.createComputePipelineAsync({layout:`auto`,compute:{module:e.createShaderModule({code:Me}),entryPoint:`main`}}),Le.set(e,r));let i=await r,a=t[0]*t[1]*4,o=n?Math.ceil(t[0]*t[1]*Fe/t[7]):t[0]*t[1],{UNIFORM:s,STORAGE:c,COPY_DST:l,COPY_SRC:u,MAP_READ:d}=GPUBufferUsage,f=[];function p(t,n){let r=e.createBuffer({size:t,usage:n});return f.push(r),r}try{let r=p(64,s|l),f=p(a,c|u),m=p(a,d|l),h=Math.ceil(o/64),g=Math.min(32768,h);e.queue.writeBuffer(r,0,new Float32Array([...t,+n,o,g*64,0]));let _=e.createBindGroup({layout:i.getBindGroupLayout(0),entries:[r,f].map((e,t)=>({binding:t,resource:{buffer:e}}))}),v=e.createCommandEncoder(),y=v.beginComputePass();return y.setPipeline(i),y.setBindGroup(0,_),y.dispatchWorkgroups(g,Math.ceil(h/g)),y.end(),v.copyBufferToBuffer(f,0,m,0,a),e.queue.submit([v.finish()]),await m.mapAsync(GPUMapMode.READ),n?new Uint32Array(m.getMappedRange()).slice():new Float32Array(m.getMappedRange()).slice()}finally{for(let e of f)e.destroy()}}async function ze(e,t,n,r,i){let a=Ne(e,t,n,r),o=t.mode===`Strange attractor`,s=i?await Re(i,a,o):Ie(a,o),c=m(e),u=new Uint8ClampedArray(n*r*4),d=(e.contrast??1.32)/1.32,f=2*Math.PI*((e.highlight??0)+t.cycles*(e.progress??0)),p=new Uint8ClampedArray(16384),h=new Float32Array(3);for(let e=0;e<4096;e++){let t=e/1024,n=(1-Math.cos(2.8*t+f))/2,r=n<.5?c.low:c.mid,i=n<.5?c.mid:c.high,a=n<.5?2*n:2*n-1,o=d*(1-Math.exp(-1.45*t*t));for(let e=0;e<3;e++)h[e]=3+((r[e]??0)*(1-a)+(i[e]??0)*a)*o+Math.max(0,t-1.25)*62;let s=l(Math.max(h[0]??0,h[1]??0,h[2]??0));for(let t=0;t<3;t++)p[4*e+t]=(h[t]??0)*s;p[4*e+3]=255}for(let e=0;e<n*r;e++){let t=s[e]??0;o&&(e>=n&&e<n*(r-1)&&e%n>0&&e%n<n-1&&(t=(4*t+(s[e-1]??0)+(s[e+1]??0)+(s[e-n]??0)+(s[e+n]??0))/8),t=Math.log1p(t*.22)/3.2);let i=4*Math.min(4095,Math.floor(1024*t));for(let t=0;t<4;t++)u[4*e+t]=p[i+t]??0}return{image:u,backend:`${i?`WebGPU`:`CPU`} · ${t.mode}`,bytes:i?64+8*n*r:0}}function Be(e,t,n=Math.fround){let r=o(e)/t;return[+e.re,+e.im].some(e=>n(e+r)===n(e)||n(e-r)===n(e))}async function Ve(e,t,r,i,a=B){if(!e.escape)throw Error(`Missing plane`);if(e.escape.geometry?.kind===`Torus braid`&&i)return j(e,e.escape,e.escape.geometry,t,r,i);if(i&&e.escape.geometry&&n(e.escape.geometry)){let n=await ve(e,e.escape,e.escape.geometry,t,r,i);if(n)return n}if(e.escape.geometry)return T(e,e.escape,e.escape.geometry,t,r);if(e.escape.mode===`Hilbert curve`||e.escape.mode===`Peano curve`)return Te(e,e.escape,t,r);if(e.escape.mode===`Reaction-diffusion`)return Ce(e,e.escape,t,r);if(e.escape.mode===`Kaleidoscopic IFS`||e.escape.mode===`Strange attractor`)return ze(e,e.escape,t,r,i);let s=e.escape.mode===`Newton`,l=s?{...e.escape,roots:e.roots??f(e.escape.rootCount??5,e.escape.rootRadius??1)}:e.escape,d=e.progress??0,p=c(l,d),h=o(p)/r,g=l.mode===`Mandelbrot`||l.mode===`Julia`,_=l.animate?Math.max(p.zoom,...l.path.map(e=>e.zoom)):p.zoom,v=g&&(_>=4||Be(p,r))?await je(l,p):void 0,y=i&&(g||_<4)&&(!Be(p,r)||v)?i:void 0,b=y?await a(y,t,r,l,p,v?.ref):void 0,x=m(e),S=new Float32Array(3072);for(let e=0;e<1024;e++){let t=e*Math.PI/512,n=(1-Math.cos(t+.24*Math.sin(4*t)))*.5,r=n<.5?x.low:x.mid,i=n<.5?x.mid:x.high,a=n<.5?2*n:2*n-1;for(let t=0;t<3;t++)S[3*e+t]=((r[t]??0)*(1-a)+(i[t]??0)*a)*(.17+.83*n)}let C=new Uint8ClampedArray(t*r*4),w=l.relief?new Float32Array(t*r):void 0,E=l.infinite?(p.zoom-32)*16/20:0,D=1024*(d*l.cycles+(e.highlight??0));function O(e,n,i){let a=(e-t/2)*h,o=(r/2-n)*h;return b&&i>=0&&v?v.repair(a,o):v?v.sample(a,o):u(l,+p.re+a,+p.im+o)}let k=(e.contrast??1)/1.32,A=e.edgeLight??0;for(let e=0;e<r;e++)for(let n=0;n<t;n++){let r=e*t+n,i=4*r,a=b&&b[i]!==-2?void 0:O(n+.5,e+.5,i),o=a?.n??b?.[i]??-2,c=a?.smooth??b?.[i+1]??0,u=a?.distance??b?.[i+2]??0,d=a?.trap??b?.[i+3]??0;w&&(w[r]=Math.log1p(Math.max(0,c-E)));let f=l.aa&&(o<0||u<h*1.5)?4:1,p=0,m=0,g=0;for(let t=0;t<f;t++){if(f===4){let r=O(n+(t<2?.25:.75),e+(t%2?.75:.25),-1);o=r.n,c=r.smooth,u=r.distance,d=r.trap}if(o<0&&!l.inside){p+=3,m+=5,g+=12;continue}let r=l.strength/(1+30*d),i=s?o*391+c*68:96*(c-E),a=D+(o<0?80+320*d:i)+500*r,_=Math.floor(a),v=3*(_&1023),y=3*(_+1&1023),b=a-_,x=k*(o>=0?1+A/(1+u/h):1)*(o<0?.42:s&&l.shade?.32+.94*Math.min(1,c/12):l.shade&&u>0?.48+.52*Math.min(1,u/(h*3)):1);p+=((S[v]??0)*(1-b)+(S[y]??0)*b)*x,m+=((S[v+1]??0)*(1-b)+(S[y+1]??0)*b)*x,g+=((S[v+2]??0)*(1-b)+(S[y+2]??0)*b)*x}C[i]=p/f,C[i+1]=m/f,C[i+2]=g/f,C[i+3]=255}if(w){let e=new Float32Array(t*r);for(let n=t+1;n<t*(r-1)-1;n++)e[n]=((w[n-1]??0)+(w[n+1]??0)+(w[n-t]??0)+(w[n+t]??0)+4*(w[n]??0))/8;for(let n=2;n<r-2;n++)for(let r=2;r<t-2;r++){let i=n*t+r,a=6*((e[i+1]??0)-(e[i-1]??0)),o=6*((e[i+t]??0)-(e[i-t]??0)),s=.32+Math.max(0,(.68+.4*a+.58*o)/Math.sqrt(1+a*a+o*o));for(let e=4*i;e<4*i+3;e++)C[e]=(C[e]??0)*s}}return{image:C,backend:(y?`WebGPU`:`CPU`)+(v?` · Q224 perturbation`:y?` · f32`:` · float64`),bytes:y?t*r*32+48+(v?.ref.byteLength??24)/2:0}}var He=`struct FlameMap {
  a:vec4f, b:vec4f, mixWeights:vec4f,
  // CDF endpoint, first term, number of terms, post-affine enabled.
  info:vec4f, postX:vec4f, postY:vec4f
}
struct Term { spec:vec4f, param:vec4f }
struct Bin { count: atomic<u32>, r: atomic<u32>, g: atomic<u32>, b: atomic<u32> }
struct Params {
  seed: u32, width: u32, height: u32, chains: u32,
  camera: vec4f,
  colors: array<vec4f, 3>,
  row: u32, rows: u32, flags:u32, offset:u32,
  weave:vec4f,
  phase:vec4f,
  maps:array<FlameMap,mapCapacity>,
  terms:array<Term,termCapacity>,
  lut:array<vec4f,256>
}
@group(0) @binding(0) var<uniform> p: Params;
@group(0) @binding(1) var<storage,read_write> bins: array<Bin>;
@group(0) @binding(2) var<storage,read_write> raw: array<vec4f>;
@group(0) @binding(3) var<storage,read_write> pixels: array<u32>;

// The sample pass borrows the first output word for a reset count.
@group(0) @binding(4) var<storage,read_write> resets:atomic<u32>;
@group(0) @binding(5) var<storage,read_write> words:array<vec4u>;
const postMask=95u; // All color and reconstruction flags except geometry-only weave.

fn random(chain:u32, i:u32, slot:u32) -> f32 {
  var v = p.seed ^ (chain * 0x9e3779b9u) ^ (i * 0x85ebca6bu) ^ (slot * 0xc2b2ae35u);
  v = (v ^ (v >> 16u)) * 0x7feb352du;
  v = (v ^ (v >> 15u)) * 0x846ca68bu;
  return f32((v ^ (v >> 16u)) >> 8u) / 16777216.;
}

override groupSize: u32 = 128;
@compute @workgroup_size(groupSize)
fn sampleChains(@builtin(global_invocation_id) id:vec3u) {
  if (id.x >= p.chains) { return; }
  let chain=id.x+p.offset;
  var point = 2. * vec2f(random(chain,0,1),random(chain,0,2)) - 1.;
  var color = random(chain,0,3);
  for(var i=0u; i<84u; i++){
    let choice=random(chain,i,0);
    var index=0u;
    while(index+1u<u32(p.phase.y) && choice>=p.maps[index].info.x){index++;}
    let transform=p.maps[index];
    let a=transform.a;
    let b=transform.b;
    let weights=transform.mixWeights;
    let h = vec3f(point,1.);
    let q = vec2f(dot(a.xyz,h),dot(b.xyz,h));
    let r2 = dot(q,q);
    let swirl = q * sin(r2) + vec2f(-q.y,q.x)*cos(r2);
    point = weights.x*q + weights.y*sin(q) + weights.z*q/max(r2,1e-12) + weights.w*swirl;
    for(var k=0u;k<u32(transform.info.z);k++){
      let term=p.terms[u32(transform.info.y)+k];
      let spec=term.spec;
      point+=spec.y*variation(u32(spec.x),q,term.param,spec.z,vec4f(a.yz,b.yz),random(chain,i,u32(spec.w)));
    }
    if(transform.info.w>0.){
      let value=vec3f(point,1.);
      point=vec2f(dot(transform.postX.xyz,value),dot(transform.postY.xyz,value));
    }
    if(!all(abs(point)<vec2f(1e15))){
      atomicAdd(&resets,1u);
      point=2.*vec2f(random(chain,i+1u,1),random(chain,i+1u,2))-1.;
      color=random(chain,i+1u,3);
      continue;
    }
    color = mix(color,a.w,b.w);
    if (i<20u) { continue; }
    var plotted=point;
    if((p.flags&32u)!=0u && length(point)>0.){
      let r=length(point);
      let t=atan2(point.y,point.x);
      let angle=t+p.weave.x*sin(p.weave.z*log(1.+r)+p.phase.x);
      plotted=r*(1.+p.weave.y*cos(p.weave.w*t-p.phase.x))*vec2f(cos(angle),sin(angle));
    }
    // Rotate in y-up coordinates before flipping the raster y axis.
    let rot = vec2f(dot(plotted,vec2f(p.camera.x,-p.camera.y)),-dot(plotted,p.camera.yx));
    let size = vec2f(f32(p.width),f32(p.height));
    let pos = floor(.5*size + p.camera.z*(rot-vec2f(p.colors[1].w,-p.colors[2].w)));
    if (any(pos<vec2f(0.)) || any(pos>=size)) { continue; }
    if(u32(pos.y)<p.row || u32(pos.y)>=p.row+p.rows){continue;}
    let key = (u32(pos.y)-p.row)*p.width+u32(pos.x);
    let k = select(0u,1u,color>=.5);
    var rgb = vec3u(round(mix(p.colors[k].rgb,p.colors[k+1u].rgb,2.*color-f32(k))));
    if((p.flags&postMask)!=0u){
      // Stable stochastic rounding preserves dark linear contributions in expectation.
      rgb=min(vec3u(255u),vec3u(p.lut[u32(round(clamp(color,0.,1.)*255.))].rgb+random(chain,i,6)));
    }
    atomicAdd(&bins[key].count,1u);
    atomicAdd(&bins[key].r,rgb.x);
    atomicAdd(&bins[key].g,rgb.y);
    atomicAdd(&bins[key].b,rgb.z);
  }
}

@compute @workgroup_size(8,8)
fn tone(@builtin(global_invocation_id) id:vec3u) {
  if(id.x>=p.width || id.y>=p.rows){ return; }
  let i=id.y*p.width+id.x;
  let bin=words[i];
  let count=f32(bin.x);
  let rgb=vec3f(bin.yzw);
  if((p.flags&postMask)!=0u){
    let d=log(1.+count*p.camera.w)/5.;
    let c=p.colors[0].w;
    let gain=select(sqrt(d)*c,d*c*c,(p.flags&1u)!=0u);
    words[i]=bitcast<vec4u>(vec4f(rgb*(gain/(255.*max(count,1.))),count*p.camera.w));
    return;
  }
  let power=sqrt(min(1.,log(1.+count*p.camera.w)/5.));
  words[i]=bitcast<vec4u>(unpack4x8unorm(pack4x8unorm(vec4f(rgb*(p.colors[0].w*power/(255.*max(count,1.))),1.))));
}

fn tap(pos:vec2i,x:i32,y:i32)->vec3f{
  let q=vec2u(clamp(pos+vec2i(x,y),vec2i(0),vec2i(i32(p.width)-1,i32(p.rows)-1)));
  return raw[q.y*p.width+q.x].rgb;
}
fn ring(q:vec2i,r:i32)->vec3f{
  return .25*(tap(q,r,0)+tap(q,-r,0)+tap(q,0,r)+tap(q,0,-r));
}
fn develop(q:vec2i,i:u32)->u32{
  let center=raw[i];
  var v=.25*center.rgb+.5*ring(q,1)+(tap(q,1,1)+tap(q,-1,1)+tap(q,1,-1)+tap(q,-1,-1))/16.;
  if((p.flags&10u)!=0u){
    var near=vec3f(0.);
    var far=vec3f(0.);
    let radius=select(2,3,(p.flags&8u)!=0u);
    for(var y=-radius;y<=radius;y++){
      for(var x=-radius;x<=radius;x++){
        let sample=tap(q,x,y);
        near+=sample*f32((3-abs(x))*(3-abs(y)));
        far+=sample;
      }
    }
    near/=81.;
    if((p.flags&2u)!=0u){
      let dense=center.w/(center.w+4.);
      v+=(center.rgb-v)*.40*dense+(near-v)*.32*(1.-dense);
    }
    if((p.flags&8u)!=0u){v+=.024*near+far*(.012/49.);}
  }
  let peak=max(v.r,max(v.g,v.b));
  if((p.flags&4u)!=0u && peak>0.7){v*=(1.-.09/(peak-.4))/peak;}
  if((p.flags&1u)!=0u){v=select(12.92*v,1.055*pow(v,vec3f(1./2.4))-.055,v>vec3f(.0031308));}
  if((p.flags&16u)!=0u){
    let noise=f32((u32(q.x)*1973u+(u32(q.y)+p.row)*9277u)&255u)/256.-.5;
    v+=noise/255.;
  }
  return pack4x8unorm(vec4f(v,1.));
}

@compute @workgroup_size(8,8)
fn filterImage(@builtin(global_invocation_id) id:vec3u) {
  if(id.x>=p.width || id.y>=p.rows){ return; }
  let i=id.y*p.width+id.x;
  if((p.flags&postMask)!=0u){pixels[i]=develop(vec2i(id.xy),i);return;}
  if(id.x==0u || id.y==0u || id.x+1u==p.width || id.y+1u==p.rows){
    pixels[i]=pack4x8unorm(raw[i]); return;
  }
  var result=vec4f(0.);
  for(var row=0u;row<3u;row++){
    let j=i+row*p.width-p.width;
    result+=(raw[j-1u]+2.*raw[j]+raw[j+1u])*select(1.,2.,row==1u);
  }
  pixels[i]=pack4x8unorm(result/16.);
}
`,Ue=`// Codes follow the versioned scene variation order.
fn variation(id:u32,q:vec2f,param:vec4f,waves:f32,affine:vec4f,coin:f32)->vec2f{
  let pi=3.141592653589793;
  let r=length(q);
  let d=max(r,1e-6);
  var t=0.;
  if(r>0.){t=atan2(q.x,q.y);}
  switch id {
    case 0u:{return vec2f((q.x-q.y)*(q.x+q.y),2.*q.x*q.y)/d;}
    case 1u:{return vec2f(t/pi,r-1.);}
    case 2u:{return r*vec2f(sin(t+r),cos(t-r));}
    case 3u:{return r*vec2f(sin(t*r),-cos(t*r));}
    case 4u:{return (t/pi)*vec2f(sin(pi*r),cos(pi*r));}
    case 5u:{return vec2f(cos(t)+sin(r),sin(t)-cos(r))/d;}
    case 6u:{return vec2f(sin(t)/d,r*cos(t));}
    case 7u:{return vec2f(sin(t)*cos(r),cos(t)*sin(r));}
    case 8u:{return select(1.,-1.,coin>=.5)*sqrt(r)*vec2f(cos(.5*t),sin(.5*t));}
    case 9u:{return q+affine.xz*sin(q.yx/max(affine.yw*affine.yw,vec2f(1e-12)));}
    case 10u:{
      let a=1.+param.x*q.x+param.y*(q.x*q.x-q.y*q.y);
      let b=param.x*q.y+2.*param.y*q.x*q.y;
      return vec2f(q.x*a+q.y*b,q.y*a-q.x*b)/max(a*a+b*b,1e-12);
    }
    default:{return r*mix(param.z,param.w,.5+.5*sin(t*waves))*vec2f(cos(t),sin(t));}
  }
}
`;async function We(e){let t=[[3,4,0],[-.24,-.7,1],[0,0,0],[-1,0,0],[.5,-.8,1]],n=[1,.25,1,0,-.5,2],r=new Float32Array(t.flatMap(e=>[...e,0])),i=e.createBuffer({size:r.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),a=w.length*t.length*8,o=e.createBuffer({size:a,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),s=e.createBuffer({size:a,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{e.queue.writeBuffer(i,0,r);let c=e.createShaderModule({code:Ue+`
@group(0) @binding(0) var<storage,read> inputs:array<vec4f>;
@group(0) @binding(1) var<storage,read_write> outputs:array<vec2f>;
@compute @workgroup_size(1)
fn verify(@builtin(global_invocation_id) id:vec3u) {
let value=inputs[id.y];
outputs[id.x*arrayLength(&inputs)+id.y]=variation(id.x,value.xy,vec4f(.4,.15,.7,1.3),5.,vec4f(.25,1.,-.5,2.),value.z);
}`}),l=await e.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:`verify`}}),u=e.createCommandEncoder(),d=u.beginComputePass();d.setPipeline(l),d.setBindGroup(0,e.createBindGroup({layout:l.getBindGroupLayout(0),entries:[i,o].map((e,t)=>({resource:{buffer:e},binding:t}))})),d.dispatchWorkgroups(w.length,t.length),d.end(),u.copyBufferToBuffer(o,0,s,0,a),e.queue.submit([u.finish()]),await s.mapAsync(GPUMapMode.READ);let f=new Float32Array(s.getMappedRange()),p=0;for(let[e,i]of w.entries())for(let a=0;a<t.length;a++){let o=b(i,r[a*4]??0,r[a*4+1]??0,D,n,r[a*4+2]);for(let[n,r]of[o.x,o.y].entries()){let o=f[(e*t.length+a)*2+n]??NaN,s=Math.abs(r-o)/Math.max(1,Math.abs(r));if(!(s<.001))throw Error(`${i} case ${a}: ${o} vs ${r}`);p=Math.max(s,p)}}return p}finally{i.destroy(),o.destroy(),s.destroy()}}function Ge(){return[1,2,5,16].map(e=>{let t=Array.from({length:e},(t,n)=>{let r=2*Math.PI*n/e,i=e===16?Array.from({length:16},(e,t)=>({...D,kind:`Curl`,c1:(t-8)*.015,c2:.03,amount:t===15?-.09:.064})):[{...D,kind:`Linear`,amount:.68},{...D,kind:`Sinusoidal`,amount:.13},{...D,kind:`Curl`,c1:.3,amount:.22},{...D,kind:`Curl`,c1:-.4,amount:-.09},{...D,kind:`Horseshoe`,amount:.04}];return e===2&&i.push({...D,kind:`Julia`,amount:.08},{...D,kind:`Julia`,amount:-.04}),{id:String.fromCharCode(97+n),pre:[.36,-.05,.39*Math.cos(r),.05,.36,.24*Math.sin(r)],post:[.96,.09,.013,-.04,.89,-.021],weight:e>2&&n===1?0:1+n%4,color:(n+.2)/e,speed:.53,base:0,swirlResponse:0,motionRate:.04,gain:1,variations:i}});return{..._,transforms:t,rotation:17}})}var Ke=`const mapCapacity=16u; const termCapacity=256u;
`+Ue+He,qe=32,Je=24,X=qe+Je*16,Ye=X+2048,Z=(Ye+1024)*4,Q=E();function Xe(e,t,n,r,i=1024){let a=new Float64Array(e*t*4);for(let o of N(n,r,i))A({maps:M(o.frame,o.settings),seed:o.settings.seed,chains:o.count,offset:o.offset,steps:64},e,t,Q,o.settings,a);return r.enhanced&&P(r.enhanced)&-33?y(a,e,t,64*i,r.contrast??1,r.enhanced):C(a,e,t,64*i,r.contrast)}async function $(e,t,n,r,i=128,a=n){let o=Math.min(a,n),s=t*Math.min(o+6,n)*4;if(Z>e.limits.maxUniformBufferBindingSize||r*64>=16843009||s*4>e.limits.maxStorageBufferBindingSize||s*4>e.limits.maxBufferSize)throw Error(`Flame exceeds device or atomic batch limits`);let c=e.createShaderModule({code:Ke}),l=(t,n)=>e.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:t,constants:n}}),u=await Promise.all([l(`sampleChains`,{groupSize:i}),l(`tone`),l(`filterImage`)]);e.pushErrorScope(`out-of-memory`),e.pushErrorScope(`validation`);let d=(t,n)=>e.createBuffer({size:t,usage:n}),{UNIFORM:f,STORAGE:p,COPY_DST:_,COPY_SRC:v,MAP_READ:y}=GPUBufferUsage,b=d(Z,f|_),x=d(s*4,p|_|v),S=d(s,p|v|_),C=d(s,_|y),T=[b,x,S],E=[b,x,x,S,S,x];function D(){for(let e of[...T,C])e.destroy()}let O=u.map((t,n)=>{let r=n===0?[0,1,4]:n===1?[0,5]:[0,2,3];return{pipeline:t,group:e.createBindGroup({layout:t.getBindGroupLayout(0),entries:r.map(e=>({binding:e,resource:{buffer:E[e]}}))})}}),k=(await Promise.all([e.popErrorScope(),e.popErrorScope()])).find(Boolean);if(k)throw D(),Error(k.message);let[A,...j]=O;if(!A)throw Error(`Missing sample pipeline`);let{pipeline:ee,group:F}=A;async function I(a,o,c,l,u){let f=N(a,o,r);for(let{settings:a,frame:s,offset:c,count:d}of f){let f=a.rotation*Math.PI/180,p=m(a),_=a.enhanced,v=P(_),y=M(s,a),C=h(y);if(y.length>16||y.some(e=>(e.layers?.length??0)>16))throw Error(`Flame exceeds map or term capacity`);let T=new Float32Array(Z/4);T[29]=y.length,_&&v&&(T.set([_.a,_.b,_.k,_.m,a.phase??0],24),v&-33&&T.set(g(p,_),Ye)),new Uint32Array(T.buffer).set([l,u,v,c],20),new Uint32Array(T.buffer).set([a.seed,t,n,d]),T.set([Math.cos(f),Math.sin(f),(a.scale??1)*n/(2*Q.radius),t*n/(r*64),...p.low,o.contrast??1,...p.mid,a.x??0,...p.high,a.y??0],4);let E=0;for(let[e,t]of y.entries()){let n=t.post??[1,0,0,0,1,0];T.set([...t.pre.slice(0,3),t.color,...t.pre.slice(3),t.speed??.5,...t.mix,C[e]??1,E,t.layers?.length??0,+!!t.post,...n.slice(0,3),0,...n.slice(3),0],qe+Je*e);let r=0;for(let e of t.layers??[]){let t=e.kind===`Julia`?4+4*r++:0;T.set([w.indexOf(e.kind),e.amount,e.waves,t,e.c1,e.c2,e.low,e.high],X+8*E++)}}let D=v&-33?T.length:X+8*E;e.queue.writeBuffer(b,0,T,0,D);let O=e.createCommandEncoder();c||(O.clearBuffer(x),O.clearBuffer(S,0,4));let k=O.beginComputePass();k.setPipeline(ee),k.setBindGroup(0,F),k.dispatchWorkgroups(Math.ceil(d/i)),k.end(),e.queue.submit([O.finish()])}let p=e.createCommandEncoder(),v=c?d(s*4+4,_|y):void 0;v&&(p.copyBufferToBuffer(x,0,v,0,s*4),p.copyBufferToBuffer(S,0,v,s*4,4));for(let{pipeline:e,group:n}of j){let r=p.beginComputePass();r.setPipeline(e),r.setBindGroup(0,n),r.dispatchWorkgroups(Math.ceil(t/8),Math.ceil(u/8)),r.end()}p.copyBufferToBuffer(S,0,C,0,s),e.queue.submit([p.finish()]);try{await C.mapAsync(GPUMapMode.READ);let e=new Uint8ClampedArray(C.getMappedRange()).slice(),t,n;if(v){await v.mapAsync(GPUMapMode.READ);let e=new Uint32Array(v.getMappedRange());t=e.slice(0,-1),n=e.at(-1)}return{image:e,histogram:t,resets:n}}finally{C.unmap(),v?.destroy()}}async function te(e,r,i=!1){if(o===n)return I(e,r,i,0,n);if(i)throw Error(`Histogram readback requires full-frame buffers`);let a=new Uint8ClampedArray(t*n*4);for(let i=0;i<n;i+=o){let s=Math.max(0,i-3),c=Math.min(n,i+o),l=await I(e,r,!1,s,Math.min(n,c+3)-s);a.set(l.image.subarray((i-s)*t*4,(c-s)*t*4),i*t*4)}return{image:a,histogram:void 0,resets:void 0}}return{render:te,dispose:D,allocatedBytes:[...T,C].reduce((e,t)=>e+t.size,0)}}async function Ze(e,t,n,r){for(let i=n;;i=Math.ceil(i/2))try{return await $(e,t,n,r,128,i)}catch(e){if(i<=128)throw e}}async function Qe(e){let t=2048,n=A({maps:M(0),seed:_.seed,chains:t,steps:64},320,180,Q,_),r={..._,...v(2),rotation:37,x:.07,y:-.12},i=A({maps:M(27,r),seed:r.seed,chains:t,steps:64},320,180,Q,r),a=Ge().map(e=>({settings:e,expected:A({maps:M(27,e),seed:e.seed,chains:t,steps:64},320,180,Q,e)})),o=await We(e),s=[];for(let c of[64,128,256]){if(c>Math.min(e.limits.maxComputeWorkgroupSizeX,e.limits.maxComputeInvocationsPerWorkgroup))continue;let l=await $(e,320,180,t,c);try{let{histogram:u,image:d,resets:f}=await l.render(0,_,!0),p=await $(e,320,180,t,c,47);try{let e=await p.render(0,_);if(!d.every((t,n)=>e.image[n]===t))throw Error(`Stripe seam mismatch`)}finally{p.dispose()}if(!u)throw Error(`No histogram`);let m=0,h=0,g=0;for(let[e,t]of u.entries()){let r=Math.abs(t-(n.bins[e]??0));e%4==0?(m+=t,h+=r):g+=r}let v=await l.render(27,r,!0);if(!v.histogram)throw Error(`Missing rotated histogram`);let y=0;for(let e=0;e<v.histogram.length;e+=4)y+=Math.abs((v.histogram[e]??0)-(i.bins[e]??0));let b=[];for(let{settings:e,expected:t}of a){let n=await l.render(27,e,!0);if(!n.histogram||n.resets!==0)throw Error(`Invalid flexible Flame histogram`);let r=0,i=0,a=0;for(let[e,o]of n.histogram.entries()){let n=Math.abs(o-(t.bins[e]??0));e%4==0?(r+=n,a+=o):i+=n}b.push({count:e.transforms?.length,hits:a,delta:r/t.accepted,rgb:i/(765*t.accepted)})}let x=[];for(let e=0;e<9;e++){let t=performance.now();await l.render(e,_),x.push(performance.now()-t)}x.sort((e,t)=>e-t),s.push({group:c,variationError:o,flexible:b,rotatedError:y/i.accepted,resets:f,hits:m,cpuHits:n.accepted,countError:h/n.accepted,rgbError:g/(765*n.accepted),medianMs:x[4],p95Ms:x[8]})}finally{l.dispose()}}return s}export{Ve as a,Ie as c,B as d,le as f,Ze as i,je as l,z as m,Xe as n,Re as o,se as p,$ as r,Ne as s,Qe as t,de as u};