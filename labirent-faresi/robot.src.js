import * as THREE from './vendor/three.module.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import RAPIER from './vendor/rapier3d.js';

const DT=1/240,EPISODE_SECONDS=6,BATCH_SIZE=4,TARGET_R=3.4,TARGET_RADIUS=.55;
const TARGETS=[[TARGET_R,0],[2.4,2.4],[0,TARGET_R],[-2.4,2.4],[-TARGET_R,0],[-2.4,-2.4],[0,-TARGET_R],[2.4,-2.4]];
const paramInfo=[
 {key:'freq',ad:'Adım hızı',min:.45,max:1.15,birim:' adım/sn',fmt:v=>v.toFixed(1)},
 {key:'amp',ad:'Bacak açma',min:.15,max:.65,birim:'°',fmt:v=>Math.round(v*57.3)},
 {key:'knee',ad:'Dizini kaldırma',min:.2,max:1.4,birim:'°',fmt:v=>Math.round(v*57.3)},
 {key:'kshift',ad:'Diz zamanlaması',min:-.4,max:.4,birim:'%',fmt:v=>Math.round((v+.4)/.8*100)},
 {key:'lean',ad:'Gövde eğimi',min:-.08,max:.08,birim:'°',fmt:v=>Math.round(v*57.3)},
 {key:'comp',ad:'Ayak bileği uyumu',min:.4,max:1.2,birim:'%',fmt:v=>Math.round((v-.4)/.8*100)},
 {key:'turn',ad:'Hedefe dönüş',min:0,max:18,birim:'%',fmt:v=>Math.round(v/18*100)}
];
const $=id=>document.getElementById(id);
const ui={
 durum:$('durum'),bolum:$('oBolum'),mesafe:$('oMesafe'),enIyi:$('oEnIyi'),grup:$('oGrup'),
 egit:$('egit'),izle:$('izle'),dene:$('dene'),sifirla:$('sifirla'),hiz:$('hiz'),grafik:$('grafik'),mini:$('miniHarita'),
 parametreler:$('parametreler'),manuel:$('manuel'),yukleme:$('yukleme'),yuklemeMesaj:$('yuklemeMesaj')
};
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function fract(v){return v-Math.floor(v)}
function randn(){
 let u=0,v=0;
 while(!u)u=Math.random();
 while(!v)v=Math.random();
 return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);
}
function mapGenes(u){
 const p={};
 for(let i=0;i<paramInfo.length;i++){
  const q=paramInfo[i];
  p[q.key]=q.min+clamp(u[i],0,1)*(q.max-q.min);
 }
 return p;
}
function wrapAngle(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function hedefAd(t){
 const a=Math.atan2(t[1],t[0])*180/Math.PI,m=Math.abs(a),s=a>0?'sol':'sağ';
 if(m<22.5)return 'önünde';
 if(m>157.5)return 'arkasında';
 if(m<67.5)return s+' önde';
 if(m>112.5)return s+' arkada';
 return s==='sol'?'solunda':'sağında';
}
function uprightness(q){return 1-2*(q.x*q.x+q.z*q.z)}
function rewardWeights(){return{hiz:+$('wHiz').value,denge:+$('wDenge').value,enerji:+$('wEnerji').value}}

class RobotSimulation{
 constructor(){
  this.world=null;
  this.torso=null;
  this.legs=[];
  this.time=0;
  this.params=null;
  this.metrics=null;
 }
 reset(params,weights=rewardWeights(),target=TARGETS[0]){
  this.params=params;
  this.targetX=target[0];
  this.targetZ=target[1];
  this.targetStart=Math.hypot(this.targetX,this.targetZ);
  this.weights=weights;
  if(this.world)this.world.free();
  this.world=new RAPIER.World({x:0,y:-9.81,z:0});
  this.world.timestep=DT;
  this.world.numSolverIterations=12;
  const ground=this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0,-.08,0));
  this.world.createCollider(RAPIER.ColliderDesc.cuboid(30,.08,12).setFriction(1.9).setRestitution(0),ground);
  this.buildRobot();
  this.time=0;
  this.metrics={distance:0,progress:0,targetDist:this.targetStart,alive:0,maxDrift:0,upSum:0,upCount:0,energy:0,path:[],fallen:false,reached:false,remaining:this.targetStart,minY:9,endX:0,startX:this.torso.translation().x};
 }
 body(pos,ld=.03,ad=.1){
  const rb=this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(pos.x,pos.y,pos.z).setLinearDamping(ld).setAngularDamping(ad));
  rb.setAdditionalSolverIterations(4);
  return rb;
 }
 collider(rb,desc,friction){
  this.world.createCollider(desc.setFriction(friction).setRestitution(0),rb);
 }
 joint(a,b,anchor1,anchor2,lo,hi,maxForce){
  const data=RAPIER.JointData.revolute(anchor1,anchor2,{x:0,y:0,z:1});
  const j=this.world.createImpulseJoint(data,a,b,true);
  j.setContactsEnabled(false);
  j.configureMotorModel(RAPIER.MotorModel.ForceBased);
  j.setMotorMaxForce(maxForce);
  j.configureMotorPosition(0,750,45);
  j.setLimits(lo,hi);
  return j;
 }
 buildRobot(){
  this.legs=[];
  this.torso=this.body({x:0,y:1.16,z:0});
  this.collider(this.torso,RAPIER.ColliderDesc.cuboid(.16,.22,.12).setMass(7),.7);
  for(const [name,z,phase] of [['L',.09,0],['R',-.09,.5]]){
   const thigh=this.body({x:0,y:.73,z});
   this.collider(thigh,RAPIER.ColliderDesc.capsule(.16,.045).setMass(.75),.8);
   const shin=this.body({x:0,y:.31,z});
   this.collider(shin,RAPIER.ColliderDesc.capsule(.16,.04).setMass(.5),.8);
   const foot=this.body({x:.035,y:.055,z},.05,.15);
   this.collider(foot,RAPIER.ColliderDesc.cuboid(.13,.035,.075).setMass(.32),2.1);
   const hj=this.joint(this.torso,thigh,{x:0,y:-.22,z},{x:0,y:.21,z:0},-1.4,1.4,180);
   const kj=this.joint(thigh,shin,{x:0,y:-.21,z:0},{x:0,y:.21,z:0},-2.2,.1,180);
   const aj=this.joint(shin,foot,{x:0,y:-.21,z:0},{x:-.065,y:.035,z:0},-1,1,110);
   this.legs.push({name,z,phase,thigh,shin,foot,hj,kj,aj});
  }
 }
 step(){
  const p=this.params;
  for(const leg of this.legs){
   const phase=fract(this.time*p.freq+leg.phase);
   const swing=Math.sin(2*Math.PI*phase);
   const hip=p.amp*swing+p.lean;
   const knee=-p.knee*Math.max(0,Math.sin(2*Math.PI*(phase+p.kshift)));
   const ankle=-(hip+knee)*p.comp;
   leg.hj.configureMotorPosition(hip,750,45);
   leg.kj.configureMotorPosition(knee,750,45);
   leg.aj.configureMotorPosition(ankle,600,36);
  }
  const q=this.torso.rotation(),av=this.torso.angvel();
  const ux=2*(q.x*q.y-q.w*q.z),uz=2*(q.y*q.z+q.w*q.x);
  const fx=1-2*(q.y*q.y+q.z*q.z),fz=2*(q.x*q.z-q.w*q.y);
  const simdi=this.torso.translation();
  const istenen=Math.atan2(-(this.targetZ-simdi.z),this.targetX-simdi.x);
  const yon=Math.atan2(-fz,fx);
  const yonHata=wrapAngle(istenen-yon);
  this.torso.applyTorqueImpulse({x:(-45*uz-7*av.x)*DT,y:(p.turn*yonHata-3.85*av.y)*DT,z:(45*ux-7*av.z)*DT},true);
  this.world.step();
  this.time+=DT;
  const pos=this.torso.translation(),rot=this.torso.rotation(),up=uprightness(rot);
  const m=this.metrics;
  m.distance=pos.x-m.startX;
  m.endX=pos.x;
  m.targetDist=Math.hypot(this.targetX-pos.x,this.targetZ-pos.z);
  m.progress=this.targetStart-m.targetDist;
  m.remaining=Math.max(0,m.targetDist);
  if(!m.fallen&&!m.reached&&m.targetDist<=TARGET_RADIUS&&up>.7)m.reached=true;
  m.alive=this.time;
  m.maxDrift=Math.max(m.maxDrift,Math.abs(pos.z));
  m.upSum+=Math.max(0,up);
  m.upCount++;
  if(m.upCount%24===0)m.path.push([pos.x,pos.z]);
  m.minY=Math.min(m.minY,pos.y);
  for(const leg of this.legs){
   for(const part of [leg.thigh,leg.shin,leg.foot]){
    const w=part.angvel();
    m.energy+=Math.sqrt(w.x*w.x+w.y*w.y+w.z*w.z)*DT;
   }
  }
  if(!m.fallen&&this.time>.4&&(up<.55||pos.y<.78))m.fallen=true;
 }
 result(){
  const m=this.metrics,w=this.weights,upAvg=m.upSum/Math.max(1,m.upCount);
  const hedefBonus=m.reached?15*w.hiz+(EPISODE_SECONDS-m.alive)*2*w.hiz:0;
  const reward=m.progress*7*w.hiz+m.alive*1.2*w.denge+upAvg*1.5*w.denge-m.energy*.025*w.enerji-(m.fallen?5*w.denge:0)+hedefBonus;
  return{reward,distance:m.progress,forward:m.distance,remaining:m.remaining,reached:m.reached,target:[this.targetX,this.targetZ],alive:m.alive,fallen:m.fallen,drift:m.maxDrift,energy:m.energy,upAvg,minY:m.minY};
 }
}

function makeVisuals(canvas){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.08;
 const scene=new THREE.Scene();
 scene.fog=new THREE.Fog(0xe7d9b8,16,72);
 const skyMat=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new THREE.Color(0x9cb6c6)},mid:{value:new THREE.Color(0xf2e4c6)},bot:{value:new THREE.Color(0xe3d3ae)}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 vP;uniform vec3 top,mid,bot;void main(){float h=normalize(vP).y*.5+.5;vec3 c=mix(bot,mid,smoothstep(0.,.42,h));c=mix(c,top,smoothstep(.42,1.,h));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>}'
 });
 scene.add(new THREE.Mesh(new THREE.SphereGeometry(90,32,20),skyMat));
 const pmrem=new THREE.PMREMGenerator(renderer);
 const envScene=new THREE.Scene();
 envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50,16,12),skyMat));
 const envGround=new THREE.Mesh(new THREE.CircleGeometry(45,24),new THREE.MeshBasicMaterial({color:0xd8cfae}));
 envGround.rotation.x=-Math.PI/2;envGround.position.y=-1.5;
 envScene.add(envGround);
 scene.environment=pmrem.fromScene(envScene).texture;
 pmrem.dispose();
 const camera=new THREE.PerspectiveCamera(44,1,.05,120);
 camera.position.set(4.8,2.7,6.6);
 const controls=new OrbitControls(camera,canvas);
 controls.enableDamping=true;
 controls.target.set(2.1,.95,0);
 controls.maxPolarAngle=Math.PI*.49;
 controls.minDistance=1.4;
 controls.maxDistance=16;
 const hemi=new THREE.HemisphereLight(0xfff6de,0x8a7a5e,1.15);
 scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff0d4,3.2);
 sun.position.set(5,8,4);
 sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);
 sun.shadow.camera.left=-7;
 sun.shadow.camera.right=9;
 sun.shadow.camera.top=7;
 sun.shadow.camera.bottom=-7;
 sun.shadow.camera.near=1;
 sun.shadow.camera.far=25;
 sun.shadow.bias=-.0004;
 sun.shadow.normalBias=.02;
 sun.shadow.radius=3;
 scene.add(sun);
 const rim=new THREE.DirectionalLight(0xbccfe4,.65);
 rim.position.set(-5,3.5,-6);
 scene.add(rim);
 const gc=document.createElement('canvas');gc.width=gc.height=256;
 const gg=gc.getContext('2d');
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){
  gg.fillStyle=(x+y)%2?'#a59773':'#b3a483';
  gg.fillRect(x*64,y*64,64,64);
 }
 for(let i=0;i<1600;i++){
  gg.fillStyle=`rgba(${70+Math.random()*50|0},${60+Math.random()*45|0},${35+Math.random()*30|0},${.04+Math.random()*.07})`;
  gg.fillRect(Math.random()*256,Math.random()*256,1.5,1.5);
 }
 gg.strokeStyle='rgba(70,58,38,.25)';gg.lineWidth=1;
 for(let i=0;i<=4;i++){
  gg.beginPath();gg.moveTo(i*64,0);gg.lineTo(i*64,256);gg.stroke();
  gg.beginPath();gg.moveTo(0,i*64);gg.lineTo(256,i*64);gg.stroke();
 }
 const gTex=new THREE.CanvasTexture(gc);
 gTex.wrapS=gTex.wrapT=THREE.RepeatWrapping;gTex.repeat.set(24,24);
 gTex.colorSpace=THREE.SRGBColorSpace;
 const ground=new THREE.Mesh(new THREE.CircleGeometry(80,64),new THREE.MeshStandardMaterial({map:gTex,roughness:.96,metalness:0}));
 ground.rotation.x=-Math.PI/2;
 ground.position.y=-.001;
 ground.receiveShadow=true;
 scene.add(ground);
 const startPad=new THREE.Mesh(new THREE.TorusGeometry(.42,.022,10,48),new THREE.MeshStandardMaterial({color:0xb5372c,roughness:.55}));
 startPad.rotation.x=-Math.PI/2;
 startPad.position.set(0,.012,0);
 scene.add(startPad);
 const hedefGrup=new THREE.Group();
 hedefGrup.position.set(TARGET_R,0,0);
 const hedefMat=new THREE.MeshStandardMaterial({color:0x2e7d52,roughness:.38,metalness:.35});
 const postGeo=new THREE.CylinderGeometry(.032,.045,1.3,14);
 for(const z of[-.6,.6]){
  const post=new THREE.Mesh(postGeo,hedefMat);
  post.position.set(0,.65,z);
  post.castShadow=true;
  hedefGrup.add(post);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.055,14,10),hedefMat);
  top.position.set(0,1.32,z);
  top.castShadow=true;
  hedefGrup.add(top);
 }
 const ust=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,1.32,12),hedefMat);
 ust.rotation.x=Math.PI/2;
 ust.position.set(0,1.3,0);
 ust.castShadow=true;
 hedefGrup.add(ust);
 const bayrak=new THREE.Mesh(new THREE.BoxGeometry(.02,.3,.5),new THREE.MeshStandardMaterial({color:0xb5372c,roughness:.55,side:THREE.DoubleSide}));
 bayrak.position.set(0,1.53,0);
 bayrak.castShadow=true;
 hedefGrup.add(bayrak);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(TARGET_RADIUS,.024,10,64),new THREE.MeshStandardMaterial({color:0x2e7d52,roughness:.4,emissive:0x2e7d52,emissiveIntensity:.55}));
 ring.rotation.x=-Math.PI/2;
 ring.position.y=.016;
 hedefGrup.add(ring);
 const disc=new THREE.Mesh(new THREE.CylinderGeometry(TARGET_RADIUS,TARGET_RADIUS,.012,48),new THREE.MeshBasicMaterial({color:0x2e7d52,transparent:true,opacity:.16}));
 disc.position.y=.008;
 hedefGrup.add(disc);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(TARGET_RADIUS*.72,TARGET_RADIUS*.88,2.3,32,1,true),new THREE.MeshBasicMaterial({color:0x3c9a6c,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));
 beam.position.y=1.15;
 hedefGrup.add(beam);
 scene.add(hedefGrup);
 const matGovde=new THREE.MeshStandardMaterial({color:0x3d4c42,roughness:.4,metalness:.5});
 const matBacak=new THREE.MeshStandardMaterial({color:0xc28235,roughness:.4,metalness:.45});
 const matAlt=new THREE.MeshStandardMaterial({color:0x2f3437,roughness:.45,metalness:.55});
 const matEklem=new THREE.MeshStandardMaterial({color:0xb5372c,roughness:.35,metalness:.4});
 const matYuz=new THREE.MeshStandardMaterial({color:0xd9c2a0,roughness:.55,metalness:.08});
 const matCam=new THREE.MeshStandardMaterial({color:0x8fd0e2,roughness:.15,metalness:.6,emissive:0x3a7d8e,emissiveIntensity:.35});
 const ledMat=new THREE.MeshStandardMaterial({color:0x241a10,emissive:0xffb84a,emissiveIntensity:1.3});
 const antMat=new THREE.MeshStandardMaterial({color:0x2b2118,emissive:0xff5a3c,emissiveIntensity:1.5});
 const torso=new THREE.Mesh(new THREE.BoxGeometry(.30,.44,.28),matGovde);
 torso.castShadow=true;
 torso.receiveShadow=true;
 scene.add(torso);
 const chest=new THREE.Mesh(new THREE.BoxGeometry(.25,.19,.34),matAlt);
 chest.position.set(0,.08,0);
 chest.castShadow=true;
 torso.add(chest);
 const backpack=new THREE.Mesh(new THREE.BoxGeometry(.09,.3,.2),matAlt);
 backpack.position.set(-.18,.02,0);
 backpack.castShadow=true;
 torso.add(backpack);
 const ledGeo=new THREE.SphereGeometry(.012,8,6);
 for(let i=0;i<3;i++){
  const l=new THREE.Mesh(ledGeo,ledMat);
  l.position.set(.126,.12-i*.05,.05-i*.05);
  torso.add(l);
 }
 const pelvis=new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.24),matAlt);
 pelvis.position.set(0,-.22,0);
 pelvis.castShadow=true;
 torso.add(pelvis);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.08,14),matAlt);
 neck.position.set(0,.25,0);
 neck.castShadow=true;
 torso.add(neck);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.125,22,16),matYuz);
 head.scale.set(.9,1.05,.92);
 head.position.set(.015,.36,0);
 head.castShadow=true;
 torso.add(head);
 const ant=new THREE.Mesh(new THREE.CylinderGeometry(.008,.01,.12,8),matAlt);
 ant.position.set(-.03,.13,0);
 head.add(ant);
 const antTip=new THREE.Mesh(new THREE.SphereGeometry(.016,10,8),antMat);
 antTip.position.set(-.03,.2,0);
 head.add(antTip);
 const visor=new THREE.Mesh(new THREE.BoxGeometry(.035,.055,.15),matCam);
 visor.position.set(.105,.015,0);
 visor.castShadow=true;
 head.add(visor);
 const eyeGeo=new THREE.SphereGeometry(.014,10,8);
 const eyeMat=new THREE.MeshStandardMaterial({color:0x241a10,emissive:0xffd76a,emissiveIntensity:1.1});
 for(const z of [-.045,.045]){
  const eye=new THREE.Mesh(eyeGeo,eyeMat);
  eye.position.set(.126,.025,z);
  head.add(eye);
 }
 const shoulderBar=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.43,14),matEklem);
 shoulderBar.rotation.x=Math.PI/2;
 shoulderBar.position.set(0,.15,0);
 shoulderBar.castShadow=true;
 torso.add(shoulderBar);
 const armUpperGeo=new THREE.CapsuleGeometry(.035,.17,7,12);
 const armLowerGeo=new THREE.CapsuleGeometry(.03,.16,7,12);
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();
  shoulder.position.set(0,.14,side*.22);
  shoulder.rotation.x=side*.12;
  torso.add(shoulder);
  const upperArm=new THREE.Mesh(armUpperGeo,matBacak);
  upperArm.position.set(0,-.12,0);
  upperArm.castShadow=true;
  shoulder.add(upperArm);
  const elbow=new THREE.Mesh(new THREE.SphereGeometry(.04,12,10),matEklem);
  elbow.position.set(.015,-.235,0);
  elbow.castShadow=true;
  shoulder.add(elbow);
  const lowerArm=new THREE.Mesh(armLowerGeo,matAlt);
  lowerArm.position.set(.045,-.34,0);
  lowerArm.rotation.z=-.22;
  lowerArm.castShadow=true;
  shoulder.add(lowerArm);
  const hand=new THREE.Mesh(new THREE.SphereGeometry(.043,12,10),matYuz);
  hand.position.set(.08,-.45,0);
  hand.castShadow=true;
  shoulder.add(hand);
 }
 const gyroMount=new THREE.Group();
 gyroMount.position.set(-.18,.04,0);
 torso.add(gyroMount);
 const gyroRing=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,10,24),matEklem);
 gyroRing.rotation.y=Math.PI/2;
 gyroRing.castShadow=true;
 gyroMount.add(gyroRing);
 const gyro=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.018,20),matCam);
 gyro.rotation.z=Math.PI/2;
 gyro.castShadow=true;
 gyroMount.add(gyro);
 const parts={torso,gyro,hedef:hedefGrup};
 const thighGeo=new THREE.CapsuleGeometry(.052,.31,7,12);
 const shinGeo=new THREE.CapsuleGeometry(.046,.31,7,12);
 const footGeo=new THREE.BoxGeometry(.26,.07,.15);
 const jointGeo=new THREE.SphereGeometry(.052,14,10);
 for(const leg of ['L','R']){
  const thigh=new THREE.Mesh(thighGeo,matBacak);
  thigh.castShadow=true;
  thigh.receiveShadow=true;
  scene.add(thigh);
  parts[leg+'thigh']=thigh;
  const shin=new THREE.Mesh(shinGeo,matAlt);
  shin.castShadow=true;
  shin.receiveShadow=true;
  scene.add(shin);
  parts[leg+'shin']=shin;
  const foot=new THREE.Mesh(footGeo,matEklem);
  foot.castShadow=true;
  foot.receiveShadow=true;
  scene.add(foot);
  parts[leg+'foot']=foot;
  const hj=new THREE.Mesh(jointGeo,matEklem);
  hj.position.y=.16;
  hj.castShadow=true;
  thigh.add(hj);
  const kj=new THREE.Mesh(new THREE.SphereGeometry(.046,14,10),matEklem);
  kj.position.y=.17;
  kj.castShadow=true;
  shin.add(kj);
 }
 const dn=140,dpos=new Float32Array(dn*3);
 for(let i=0;i<dn;i++){dpos[i*3]=Math.random()*14-3;dpos[i*3+1]=.2+Math.random()*3.4;dpos[i*3+2]=Math.random()*8-4;}
 const dustGeo=new THREE.BufferGeometry();
 dustGeo.setAttribute('position',new THREE.BufferAttribute(dpos,3));
 const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xcdbb92,size:.035,transparent:true,opacity:.5,depthWrite:false}));
 scene.add(dust);
 const trailGeo=new THREE.BufferGeometry();
 const trailPos=new Float32Array(80*3);
 trailGeo.setAttribute('position',new THREE.BufferAttribute(trailPos,3));
 const trail=new THREE.Line(trailGeo,new THREE.LineBasicMaterial({color:0x8a5a1e,transparent:true,opacity:.75}));
 trail.frustumCulled=false;
 scene.add(trail);
 scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=.6;});
 const t0=performance.now();
 function sync(sim){
  const t=(performance.now()-t0)/1000;
  parts.torso.position.copy(sim.torso.translation());
  parts.torso.quaternion.copy(sim.torso.rotation());
  parts.gyro.rotation.x+=.32;
  parts.hedef.position.set(sim.targetX??TARGET_R,0,sim.targetZ??0);
  bayrak.rotation.y=Math.sin(t*4.5)*.32;
  bayrak.rotation.x=Math.sin(t*3.1)*.1;
  ring.scale.setScalar(1+Math.sin(t*3)*.06);
  beam.material.opacity=.055+Math.sin(t*2)*.022;
  dust.rotation.y=t*.03;
  ledMat.emissiveIntensity=1+Math.sin(t*7)*.55;
  antMat.emissiveIntensity=Math.sin(t*5)>0?1.7:.2;
  const path=sim.metrics?.path||[],n=Math.min(path.length,80);
  for(let i=0;i<n;i++){trailPos[i*3]=path[i][0];trailPos[i*3+1]=.015;trailPos[i*3+2]=path[i][1];}
  trailGeo.setDrawRange(0,n);
  trailGeo.attributes.position.needsUpdate=true;
  for(const leg of sim.legs){
   parts[leg.name+'thigh'].position.copy(leg.thigh.translation());
   parts[leg.name+'thigh'].quaternion.copy(leg.thigh.rotation());
   parts[leg.name+'shin'].position.copy(leg.shin.translation());
   parts[leg.name+'shin'].quaternion.copy(leg.shin.rotation());
   parts[leg.name+'foot'].position.copy(leg.foot.translation());
   parts[leg.name+'foot'].quaternion.copy(leg.foot.rotation());
  }
 }
 function resize(){
  const box=canvas.getBoundingClientRect(),w=Math.max(1,box.width),h=Math.max(1,box.height);
  renderer.setSize(w,h,false);
  camera.aspect=w/h;
  if(!resize.ilk){
   camera.position.set(4.8,2.7,camera.aspect<1?9.0:6.6);
   resize.ilk=true;
  }
  camera.updateProjectionMatrix();
 }
 addEventListener('resize',resize);
 resize();
 return{renderer,scene,camera,controls,parts,sync,resize};
}

const trainer={
 mean:Array(7).fill(.5),
 sigma:Array(7).fill(.13),
 batch:[],
 batchTarget:null,
 waiting:false,
 episode:0,
 best:null,
 bestProgress:0,
 history:[],
 running:false,
 mode:'idle',
 sim:null,
 lastU:null,
 resetLearning(){
  this.mean=Array(7).fill(.5);
  this.batch=[];
  this.batchTarget=null;
  this.waiting=false;
  this.episode=0;
  this.best=null;
  this.bestProgress=0;
  this.history=[];
  this.running=false;
  this.mode='idle';
  updateParamUI();
  setManualUI(this.mean);
  drawChart();
  updateMetrics(null);
  setDurum('Öğrenme sıfırlandı. Politika yeniden acemi hâline döndü.','');
 },
 sample(){return this.mean.map((m,i)=>clamp(m+this.sigma[i]*randn(),0,1))},
 hedefSecim(){
  if(!this.hedefTorba||!this.hedefTorba.length){
   this.hedefTorba=TARGETS.slice().sort(()=>Math.random()-.5);
  }
  return this.hedefTorba.pop();
 },
 targetFor(mode){
  return this.hedefSecim();
 },
 startEpisode(u,mode){
  this.waiting=false;
  this.mode=mode;
  this.lastU=u.slice();
  const target=this.targetFor(mode);
  this.target=target;
  this.sim.reset(mapGenes(u),rewardWeights(),target);
  if(mode==='train')setDurum(`Deneme ${this.episode+1}: hedef ${hedefAd(target)}. Politika bir yürüyüş seçti, fizik motoru sınıyor.`,'');
  else if(mode==='manual')setDurum('Senin seçtiğin ayarlar deneniyor. Robot bunları öğrenmedi; yalnızca bir kez uyguluyor.','');
  else setDurum('Şu ana kadarki en iyi yürüyüş gösteriliyor.','iyi');
  updateParamUI();
 },
 finishEpisode(){
  const res=this.sim.result();
  this.bestProgress=Math.max(this.bestProgress,res.distance);
  if(this.mode==='train'){
   this.episode++;
   this.batch.push({u:this.lastU.slice(),res});
   if(!this.best||res.reward>this.best.res.reward)this.best={u:this.lastU.slice(),res};
   this.history.push(res.reward);
   if(this.batch.length>=BATCH_SIZE)this.updatePolicy();
   drawChart();
   const neden=res.reached?'hedefe ulaştı':res.fallen?'dengesini kaybedip düştü':`hedefe ${res.remaining.toFixed(2)} m kala bölümü tamamladı`;
   setDurum(`Deneme bitti: hedef ${hedefAd(res.target)} idi; robot ${res.distance.toFixed(2)} m yaklaştı, ${neden}. Ödül ${res.reward.toFixed(1)}.`,res.reached?'iyi':res.fallen?'kotu':'');
   if(this.running){
    this.mode='mola';
    this.waiting=true;
    setTimeout(()=>{
     if(this.running&&this.waiting)this.startEpisode(this.sample(),'train');
    },260);
   }else this.mode='idle';
  }else{
   if(this.mode!=='manual'&&(!this.best||res.reward>this.best.res.reward))this.best={u:this.lastU.slice(),res};
   drawChart();
   const sonuc=res.reached?'hedefe ulaştı':res.fallen?'dengesini kaybedip düştü':`hedefe ${res.remaining.toFixed(2)} m kaldı`;
   setDurum(`${this.mode==='manual'?'Elle deneme':'En iyi gösteri'} bitti: hedef ${hedefAd(res.target)} idi, robot ${res.distance.toFixed(2)} m yaklaştı; ${sonuc}. Ödül ${res.reward.toFixed(1)}.`,res.reached?'iyi':res.fallen?'kotu':'');
   this.mode='idle';
  }
  updateMetrics(res);
 },
 updatePolicy(){
  const rs=this.batch.map(x=>x.res.reward);
  const ortalama=rs.reduce((a,b)=>a+b,0)/rs.length;
  const sd=Math.sqrt(rs.reduce((a,b)=>a+(b-ortalama)*(b-ortalama),0)/rs.length)+1e-6;
  const grad=Array(paramInfo.length).fill(0);
  for(const item of this.batch){
   const adv=(item.res.reward-ortalama)/sd;
   for(let i=0;i<paramInfo.length;i++)grad[i]+=adv*(item.u[i]-this.mean[i])/(this.sigma[i]*this.sigma[i])/BATCH_SIZE;
  }
  for(let i=0;i<paramInfo.length;i++)this.mean[i]=clamp(this.mean[i]+.05*clamp(grad[i],-3,3),0,1);
  this.batch=[];
  updateParamUI();
 }
};

function drawMini(sim){
 const c=ui.mini;if(!c||!sim?.torso)return;
 const ctx=c.getContext('2d'),w=c.width,h=c.height,pad=18;
 ctx.clearRect(0,0,w,h);
 ctx.fillStyle='rgba(255,253,246,.92)';ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#b9b09b';ctx.strokeRect(.5,.5,w-1,h-1);
 const sx=x=>pad+clamp((x+4)/8,0,1)*(w-2*pad);
 const sz=z=>h/2-clamp(z/4.2,-1,1)*(h/2-22);
 ctx.strokeStyle='#d7ccb0';ctx.beginPath();ctx.moveTo(pad,h/2);ctx.lineTo(w-pad,h/2);ctx.stroke();
 ctx.beginPath();ctx.moveTo(w/2,20);ctx.lineTo(w/2,h-14);ctx.stroke();
 ctx.fillStyle='#6b6154';ctx.font='700 9px Trebuchet MS';
 ctx.fillText('üstten bakış',pad,11);ctx.fillText('SOL',4,31);ctx.fillText('SAĞ',4,h-8);
 ctx.fillText('ARKA',4,h/2+3);ctx.fillText('ÖN',w-15,h/2+3);
 const tx=sim.targetX??0,tz=sim.targetZ??0,m=sim.metrics;
 ctx.fillStyle='rgba(46,125,82,.18)';ctx.beginPath();ctx.arc(sx(tx),sz(tz),13,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#2e7d52';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(tx),sz(tz),8,0,Math.PI*2);ctx.stroke();
 if(m?.path?.length){
  ctx.strokeStyle='#a5732a';ctx.lineWidth=2;ctx.beginPath();
  m.path.forEach(([x,z],i)=>{const px=sx(x),pz=sz(z);if(i)ctx.lineTo(px,pz);else ctx.moveTo(px,pz)});
  ctx.stroke();
 }
 const p=sim.torso.translation();
 ctx.fillStyle='#b5372c';ctx.beginPath();ctx.arc(sx(p.x),sz(p.z),4,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#2b2118';ctx.beginPath();ctx.arc(sx(0),sz(0),2.5,0,Math.PI*2);ctx.fill();
}
function setDurum(text,cls){
 ui.durum.textContent=text;
 ui.durum.className='durum '+(cls||'');
}
function updateMetrics(res){
 const m=trainer.sim?.metrics;
 const mesafe=res?res.distance:m?.distance||0;
 const kalan=res?res.remaining:m?.remaining??TARGET_R;
 const ulasti=res?res.reached:m?.reached;
 ui.bolum.textContent=trainer.episode;
 ui.mesafe.textContent=mesafe.toFixed(2)+' m';
 ui.enIyi.textContent=trainer.bestProgress.toFixed(2)+' m';
 ui.grup.textContent=ulasti?'ulaştı':kalan.toFixed(2)+' m';
}
function fmtGene(i,u){
 const info=paramInfo[i];
 const deger=info.min+clamp(u,0,1)*(info.max-info.min);
 return info.fmt(deger)+info.birim;
}
function initParamUI(){
 for(const info of paramInfo){
  const row=document.createElement('div');
  row.className='param';
  row.innerHTML=`<span>${info.ad}</span><div class="bar"><i id="bar-${info.key}"></i></div><output id="out-${info.key}"></output>`;
  ui.parametreler.appendChild(row);
 }
 for(let i=0;i<paramInfo.length;i++){
  const info=paramInfo[i],row=document.createElement('label');
  row.className='ayar';
  row.innerHTML=`<span>${info.ad}</span><input data-manual="${i}" type="range" min="0" max="100" value="${Math.round(trainer.mean[i]*100)}"><output>${fmtGene(i,trainer.mean[i])}</output>`;
  ui.manuel.appendChild(row);
  const input=row.querySelector('input'),out=row.querySelector('output');
  input.addEventListener('input',()=>out.textContent=fmtGene(i,input.value/100));
 }
 updateParamUI();
}
function updateParamUI(){
 const g=mapGenes(trainer.mean);
 for(let i=0;i<paramInfo.length;i++){
  const info=paramInfo[i],bar=$('bar-'+info.key),out=$('out-'+info.key);
  if(bar)bar.style.width=(trainer.mean[i]*100).toFixed(0)+'%';
  if(out)out.textContent=info.fmt(g[info.key])+info.birim;
 }
}
function drawChart(){
 const c=ui.grafik,ctx=c.getContext('2d'),w=c.width,h=c.height;
 ctx.clearRect(0,0,w,h);
 ctx.fillStyle='#fffdf6';
 ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#b9b09b';
 ctx.lineWidth=1;
 ctx.beginPath();
 ctx.moveTo(34,10);
 ctx.lineTo(34,h-24);
 ctx.lineTo(w-8,h-24);
 ctx.stroke();
 const vals=trainer.history.slice(-80);
 ctx.fillStyle='#6b6154';
 ctx.font='20px Trebuchet MS';
 if(!vals.length){
  ctx.fillText('Henüz deneme yok',38,44);
  return;
 }
 const min=Math.min(...vals,0),max=Math.max(...vals,1),span=Math.max(1e-6,max-min);
 ctx.strokeStyle='#2e7d52';
 ctx.lineWidth=3;
 ctx.beginPath();
 vals.forEach((v,i)=>{
  const x=34+(w-48)*(i/Math.max(1,vals.length-1));
  const y=12+(h-42)*(1-(v-min)/span);
  if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
 });
 ctx.stroke();
 const son=vals[vals.length-1],en=Math.max(...vals);
 ctx.fillStyle='#2b2118';
 ctx.font='18px Trebuchet MS';
 ctx.fillText('son '+son.toFixed(1),w-105,25);
 ctx.fillText('en iyi '+en.toFixed(1),38,25);
}
function manualGenes(){return [...document.querySelectorAll('[data-manual]')].map(x=>+x.value/100)}
function setManualUI(u){
 document.querySelectorAll('[data-manual]').forEach((inp,i)=>{
  inp.value=Math.round(clamp(u[i],0,1)*100);
  inp.parentElement.querySelector('output').textContent=fmtGene(i,u[i]);
 });
}
function stopTraining(){
 trainer.running=false;
 trainer.waiting=false;
 ui.egit.textContent='Öğrenmeyi başlat';
 if(trainer.mode==='mola')trainer.mode='idle';
 if(trainer.mode==='train')setDurum('Eğitim duraklatıldı. Robot son bölümü bitirince bekleyecek.','');
}

ui.egit.addEventListener('click',()=>{
 if(trainer.running){
  stopTraining();
  return;
 }
 trainer.running=true;
 ui.egit.textContent='Eğitimi duraklat';
 trainer.startEpisode(trainer.sample(),'train');
});
ui.izle.addEventListener('click',()=>{
 stopTraining();
 const u=trainer.best?trainer.best.u:trainer.mean;
 trainer.startEpisode(u.slice(),'demo');
});
ui.dene.addEventListener('click',()=>{
 stopTraining();
 trainer.startEpisode(manualGenes(),'manual');
});
ui.sifirla.addEventListener('click',()=>{
 stopTraining();
 trainer.resetLearning();
 trainer.startEpisode(trainer.mean.slice(),'demo');
});
for(const id of ['wHiz','wDenge','wEnerji']){
 $(id).addEventListener('input',()=>$(id+'O').textContent=(+$(id).value).toFixed(2));
}

async function boot(){
 try{
  ui.yuklemeMesaj.textContent='Fizik motoru açılıyor…';
  await RAPIER.init();
  ui.yuklemeMesaj.textContent='Robot ve 3D sahne hazırlanıyor…';
  const sim=new RobotSimulation();
  trainer.sim=sim;
  window.__robotAtolye={trainer,mapGenes};
  sim.reset(mapGenes(trainer.mean),rewardWeights());
  const visual=makeVisuals($('uzay'));
  initParamUI();
  drawChart();
  updateMetrics(null);
  ui.yukleme.hidden=true;
  let last=performance.now(),acc=0;
  function frame(now){
   requestAnimationFrame(frame);
   const elapsed=Math.min(.05,(now-last)/1000);
   last=now;
   if(trainer.mode!=='idle'&&!trainer.waiting){
    acc+=elapsed*(+ui.hiz.value);
    let steps=Math.floor(acc/DT);
    acc-=steps*DT;
    steps=Math.min(steps,90);
    for(let i=0;i<steps;i++){
     sim.step();
     if(sim.time>=EPISODE_SECONDS||sim.metrics.fallen||sim.metrics.reached){
      trainer.finishEpisode();
      acc=0;
      break;
     }
    }
   }
   if(sim.torso){
    visual.sync(sim);
    drawMini(sim);
    const p=sim.torso.translation();
    const bakis=visual.camera.aspect<1?1.7:1.9;
    const hedef=new THREE.Vector3(p.x+bakis,p.y+.12,p.z);
    const fark=visual.camera.position.clone().sub(visual.controls.target);
    visual.controls.target.lerp(hedef,.08);
    visual.camera.position.copy(visual.controls.target).add(fark);
    visual.controls.update();
   }
   visual.renderer.render(visual.scene,visual.camera);
  }
  requestAnimationFrame(frame);
 }catch(err){
  console.error(err);
  ui.yuklemeMesaj.textContent='3D motor yüklenemedi. Tarayıcı konsolundaki hatayı kontrol edin; yerel Three.js ve Rapier dosyalarının bulunduğundan emin olun.';
 }
}
boot();
