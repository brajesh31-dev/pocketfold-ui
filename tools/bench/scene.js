/** Three.js is MIT-licensed; see embedded notice. Models and lighting are original to this preview. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const v=(x,y,z)=>new T.Vector3(x,y,z),grey=0xb8b3a1;
const theta=1/180*Math.PI;
function sceneFor(el,matImages,reduced){
 const r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.setClearColor(0xe9e4d8);
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.27;
 const world=new T.Scene();world.background=new T.Color(0xe4ded0);
 const cam=new T.OrthographicCamera(-3.5,3.5,2.28,-2.28,.1,70);
 cam.position.set(0,5.65,7.7);cam.lookAt(0,.88,0);
 const fill=new T.HemisphereLight(0xfff6df,0x736952,1.28);world.add(fill);
 const key=new T.DirectionalLight(0xffefcc,3.05);key.position.set(-3.7,7.4,4.45);
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);
 Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22});
 key.shadow.bias=-.0003;key.shadow.normalBias=.026;key.shadow.radius=3;world.add(key);
 const rim=new T.DirectionalLight(0xdcefff,1.25);rim.position.set(5,3.6,-4);world.add(rim);
 const bounce=new T.DirectionalLight(0xfff6df,.48);bounce.position.set(3,3,5);world.add(bounce);
 const soft=document.createElement('canvas');soft.width=384;soft.height=192;
 const ctx=soft.getContext('2d');ctx.fillStyle='#483d34';ctx.fillRect(0,0,384,192);
 const grad=ctx.createLinearGradient(0,0,0,192);grad.addColorStop(0,'#d9d5c6');grad.addColorStop(.44,'#998f7e');grad.addColorStop(1,'#534a42');ctx.fillStyle=grad;ctx.fillRect(0,0,384,192);
 for(const [x,y,w,h,c] of [[56,61,52,101,'#fbf1cf'],[139,9,96,27,'#fffcf0'],[255,41,31,84,'#dce9f8'],[338,31,21,68,'#eee2c8']]){
  ctx.fillStyle=c;ctx.shadowBlur=19;ctx.shadowColor=c;ctx.fillRect(x,y,w,h);
 }
 const e=new T.CanvasTexture(soft);e.mapping=T.EquirectangularReflectionMapping;e.colorSpace=T.SRGBColorSpace;
 const pm=new T.PMREMGenerator(r);const environment=pm.fromEquirectangular(e);world.environment=environment.texture;
 world.environmentIntensity=.93;e.dispose();pm.dispose();
 const floor=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshStandardMaterial({color:0xddd6c1,roughness:.86}));
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;world.add(floor);
 r.domElement.className='material-render'; r.domElement.setAttribute('aria-hidden','true');el.prepend(r.domElement);
 let dirty=true,aim=0;
 const resized=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){r.setSize(w,h,false);const real=3.43*h/w;cam.left=-3.43;cam.right=3.43;cam.top=real;cam.bottom=-real;cam.updateProjectionMatrix();dirty=true;}};
 resized();
 const observer=new ResizeObserver(resized);observer.observe(el);
 const move=e=>{if(!reduced()){aim=(e.clientX-el.getBoundingClientRect().left)/el.clientWidth-.5;dirty=true}};
 const leave=()=>{aim=0;dirty=true};
 el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
 const invalidate=()=>{dirty=true};
 const tex=(uri,srgb=true)=>{const t=new T.TextureLoader().load(uri,invalidate);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=r.capabilities.getMaxAnisotropy();return t};
 const paperMap=tex(matImages.paper),brassMap=tex(matImages.brass),grain=tex(matImages.brass,false);
 const m={
  brass:new T.MeshPhysicalMaterial({color:0xc3a16d,roughness:.32,metalness:.9,map:brassMap,bumpMap:grain,bumpScale:.023,clearcoat:.21,clearcoatRoughness:.48,anisotropy:.45}),
  brassDark:new T.MeshStandardMaterial({color:0x756147,roughness:.38,metalness:.81}),
  steel:new T.MeshPhysicalMaterial({color:0x4e6870,metalness:.59,roughness:.3,clearcoat:.42,clearcoatRoughness:.28}),
  dark:new T.MeshStandardMaterial({color:0x26363a,metalness:.35,roughness:.65}),
  timber:new T.MeshStandardMaterial({color:0x979c87,metalness:.28,roughness:.59}),
  paper:new T.MeshPhysicalMaterial({map:paperMap,color:0xffefc8,roughness:.83,clearcoat:.02,side:T.DoubleSide}),
  pale:new T.MeshStandardMaterial({map:paperMap,color:0xe6eee6,roughness:.75}),
  thread:new T.MeshStandardMaterial({color:0x8c7251,metalness:.36,roughness:.69}),
  orange:new T.MeshStandardMaterial({color:0xa35439,roughness:.59}),
  ink:new T.MeshStandardMaterial({color:0x233439,roughness:.8})
 };
 function choose(name){return m[name]??name}
 function mesh(geo,material,parent,x=0,y=0,z=0){
  const obj=new T.Mesh(geo,choose(material));obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true;(parent??world).add(obj);return obj;
 }
 const box=(w,h,d,radius,material,parent,x=0,y=0,z=0)=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(radius,w*.49,h*.49,d*.49)),material,parent,x,y,z);
 const cylinder=(a,b,h,material,parent,x=0,y=0,z=0)=>mesh(new T.CylinderGeometry(a,b,h,40),material,parent,x,y,z);
 const torus=(r,d,material,parent,x,y,z)=>mesh(new T.TorusGeometry(r,d,12,42),material,parent,x,y,z);
 const group=(x=0,y=0,z=0,parent=world)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g};
 function rod(p,q,radius,material,parent){
  const d=q.clone().sub(p),center=q.clone().add(p).multiplyScalar(.5);
  const c=cylinder(radius,radius,d.length(),material,parent,center.x,center.y,center.z);
  c.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return c;
 }
 function screw(x,y,z,parent,front=false){
  const g=group(x,y,z,parent);if(front)g.rotation.x=Math.PI/2;
  cylinder(.064,.067,.033,'brassDark',g);
  cylinder(.052,.05,.032,'brass',g,0,.014,0);const s=box(.079,.008,.013,.003,'dark',g,0,.034,0);s.rotation.y=.4+x;
  return g;
 }
 function label(title,secondary,w,h,parent,x,y,z,opts={}){
  const c=document.createElement('canvas');c.width=512;c.height=144;const cx=c.getContext('2d');
  if(opts.bg){cx.fillStyle=opts.bg;cx.fillRect(0,0,512,144);}
  cx.fillStyle=opts.color??'#344743';cx.textAlign='center';cx.textBaseline='middle';cx.font='bold 47px monospace';cx.fillText(title,256,secondary?53:77);
  if(secondary){cx.font='25px monospace';cx.fillText(secondary,256,113)}
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const tag=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,opacity:opts.opacity??.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),parent,x,y,z);
  tag.rotation.x=opts.front?0:-Math.PI/2;tag.castShadow=false;return tag;
 }
 function screen(x,y,z){const p=v(x,y,z).project(cam);return [(p.x+1)*50,(1-p.y)*50]}
 return {world,cam,m,mesh,box,cylinder,torus,rod,screw,group,label,screen,invalidate,
 dispose(){observer.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);
  const textures=new Set([paperMap,brassMap,grain]);
  world.traverse(o=>{o.geometry?.dispose();if(o.material){if(o.material.map)textures.add(o.material.map);o.material.dispose()}});
  for(const texture of textures)texture.dispose();environment.dispose();r.dispose();r.forceContextLoss();r.domElement.remove();
 },
   render(force){if(!dirty&&!force)return;key.position.x=-3.7+aim*2.2;rim.position.x=5+aim*1.5;r.render(world,cam);dirty=false;}
 };
}
export function fiberScene(holder,matImages,reduced){
 const s=sceneFor(holder,matImages,reduced),{box,cylinder,mesh,screw,group,label}=s;
 box(5.7,.25,2.72,.13,'dark',null,0,.14,.04);box(5.76,.28,2.77,.14,'timber',null,0,.32,0);
 box(5.52,.055,2.52,.055,'steel',null,0,.47,0);
 box(5.18,.11,.74,.045,'dark',null,0,.54,.32);
 for(const z of [.05,.58])box(5.12,.046,.069,.02,'brass',null,0,.61,z);
 for(const x of [-2.52,2.52])for(const z of [-1.02,1.02])screw(x,.48,z);
 for(let i=0;i<=35;i++)box(.011,.009,i%5===0?.13:.069,.002,i%5===0?'brass':'dark',null,-2.39+i*.135,.51,.861);
 label('FIBER BEND','F L E X   S T A T I O N',2.19,.39,null,-1.27,.508,-.836,{color:'#253b42',bg:'#bac4aa'});
 label('04  /  RAG','COTTON  ·  GRAIN LONG',1.66,.36,null,1.60,.509,-.84,{color:'#ebe1c9',bg:'#35494d'});
 label('36 mm',null,.72,.19,null,-2.04,.512,1.095,{color:'#ebdec5'});
 label('0',null,.27,.17,null,2.32,.512,1.10,{color:'#ebdec5'});
 const jaw=(x)=>{
  const j=group(x,.63,.24);
  box(.7,.17,1.35,.059,'dark',j,0,.09,0);box(.65,.54,1.26,.081,'brass',j,0,.34,0);
  box(.69,.064,1.15,.028,'brassDark',j,0,.573,0);
  box(.6,.051,.99,.025,'brass',j,0,.635,0);
  for(const z of [-.36,.36])screw(0,.67,z,j);
  for(let i=0;i<8;i++)box(.021,.06,.28,.011,'brassDark',j,-.245+.07*i,.554,.5);
  box(.41,.042,.19,.019,'orange',j,0,.626,-.49);
  return j;
 };
 const fixed=jaw(-1.92),right=jaw(2.13);
 const N=68,M=10,pos=[],uvs=[],indices=[];
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){pos.push(0,0,0);uvs.push(i/N,j/M);}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;indices.push(a,b,a+1,b,b+1,a+1);}
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);
 const strip=mesh(geometry,'paper',null);strip.frustumCulled=false;
 const edge=mesh(geometry,new T.MeshStandardMaterial({color:0xba9d6c,map:s.m.paper.map,roughness:.9,side:T.DoubleSide}),null);edge.position.y=-.025;edge.frustumCulled=false;
 let prev=Infinity;
 function update(bend){
  const same=Math.abs(bend-prev)<.027;
  if(!same){prev=bend;const x=2.13-bend*.044;right.position.x=x;
    const pa=geometry.getAttribute('position');const h=Math.sqrt(Math.max(0,bend)/36)*1.41;
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
     const t=i/N,u=j/M-.5,arch=Math.sin(Math.PI*t),grain=Math.sin(11*t+2*u)*.011+(u*u)*.045;
     pa.setXYZ(i*(M+1)+j,-1.85+(x+1.8)*t,1.025+arch*(h+u*.12)+grain,u*.93+.25);
    }
    pa.needsUpdate=true;geometry.computeVertexNormals();
  }
  const [x,y]=s.screen(right.position.x,1.25,.47);holder.style.setProperty('--grip',x+'%');const grab=holder.querySelector('.grip');grab.style.top=y+'%';
  s.render(!same);
 }
 return {update,dispose:s.dispose};
}
export function balanceScene(desk,matImages,reduced){
 const s=sceneFor(desk,matImages,reduced),{box,cylinder,torus,group,rod,screw,label,mesh}=s;
 box(3.34,.23,1.62,.11,'dark',null,0,.15,0);
 box(3.28,.39,1.57,.13,'steel',null,0,.34,0);
 box(1.26,.21,.029,.012,'brass',null,0,.37,.797);
 label('P–07', 'STOCK   BALANCE',1.07,.19,null,0,.37,.821,{front:true,color:'#3c3225'});
 for(const x of [-.56,.56])screw(x,.37,.82,s.world,true);
 cylinder(.44,.55,.1,'brassDark',null,0,.61,0);
 cylinder(.39,.44,.10,'brass',null,0,.69,0);
 cylinder(.125,.295,1.91,'brass',null,0,1.64,0);
 cylinder(.17,.17,.104,'brassDark',null,0,2.57,0);
 cylinder(.133,.128,.18,'steel',null,0,2.70,0);
 const beam=group(0,2.75,0);
 const line=new T.CatmullRomCurve3([v(-2.15,.03,0),v(-1.53,.09,0),v(0,0,0),v(1.53,.09,0),v(2.15,.03,0)]);
 mesh(new T.TubeGeometry(line,40,.076,14,false),'brass',beam);
 for(const x of [-2.14,2.14]){
  torus(.108,.025,'brass',beam,x,.02,0);const g=group(x,0,0,beam);screw(0,0,.109,g,true);
 }
 const pin=cylinder(.213,.213,.18,'brass',null,0,2.75,.105);pin.rotation.x=Math.PI/2;
 const disc=cylinder(.154,.154,.194,'steel',null,0,2.75,.142);disc.rotation.x=Math.PI/2;
 screw(0,2.75,.254,s.world,true);
 rod(v(0,0,.19),v(0,-.58,.19),.019,'orange',beam);
 for(let i=0;i<9;i++){
  const a=(-4+i)*.16;const x=Math.sin(a)*.63,y=2.75-Math.cos(a)*.63;
  rod(v(x,y,.18),v(x*1.14,2.75+(y-2.75)*1.14,.183),i===4?.014:.009,i===4?'orange':'dark',s.world);
 }
 const pans=[];
 for(const side of [-1,1]){
  const pan=group(side*2.14,2.74,0);
  const stack=group(0,-1.29,0,pan);
  for(const deg of [22,145,263]){
   const k=deg*theta,u=Math.cos(k)*.73,z=Math.sin(k)*.57;
   rod(v(0,-.025,0),v(u,-1.36,z),.012,'thread',pan);
  }
  cylinder(.81,.68,.115,'brass',pan,0,-1.405,0);
  cylinder(.748,.745,.022,'brassDark',pan,0,-1.341,0);
  const rim=torus(.775,.032,'brass',pan,0,-1.331,0);rim.rotation.x=Math.PI/2;
  const marks=[];
  for(let j=0;j<3;j++){
   const st=group(0,j*.059,0,stack);
   const rect=box(1.11,.056,.79,.017,side===-1?'paper':'pale',st,0,0,.04);
   st.rotation.y=(j-1)*.10+(side===-1?.09:-.04);
   if(j===1)box(.58,.004,.013,.001,'brassDark',st,.12,.032,.17);
   marks.push(st);
  }
  label(side===-1?'COTTON  /  8g':'VELLUM  /  12g',null,1.48,.34,null,side*2.10,.015,1.44,{color:'#3a4a44',bg:'#e4ddc7'});
  pans.push({pan,marks});
 }
 let prev=Infinity,key='';
 function update(deg,counts){
  const tag=counts.join(':');const same=Math.abs(deg-prev)<.027&&key===tag;
  if(!same){
   prev=deg;key=tag;beam.rotation.z=-deg*theta;
   pans.forEach(({pan,marks},i)=>{
    const side=i?1:-1,p=side*2.14;
    pan.position.x=Math.cos(deg*theta)*p;pan.position.y=2.75-Math.sin(deg*theta)*p;
    for(let j=0;j<3;j++)marks[j].visible=j<counts[i];
    if(!reduced()) pan.rotation.y=Math.sin(deg*.1)*.063;
    const q=s.screen(pan.position.x,pan.position.y-1.38,.34);
    const btn=desk.querySelectorAll('.pan')[i];btn.style.setProperty('--pan-top',q[1]+'%');
   });
  }
  s.render(!same);
 }
 return {update,dispose:s.dispose};
}
