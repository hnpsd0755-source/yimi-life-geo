import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

function surface() {
  const c=document.createElement('canvas');
  c.width=768;c.height=1536;
  const ctx=c.getContext('2d');
  ctx.scale(24,24); ctx.translate(16,32);
  const map=new T.CanvasTexture(c);
  map.flipY=false; map.colorSpace=T.SRGBColorSpace; map.anisotropy=4;
  return {map,ctx};
}
function screen(g) {
  g.save();
  g.fillStyle='#05090d';
  g.beginPath();g.roundRect(-8.5,-14,17,26,1);g.fill();
  g.fillStyle='white';g.textAlign='left';
  g.font='bold 2.4px Arial';g.fillText('%SpO₂',-7.5,-11);
  g.fillRect(5.1,-13,1.2,.4);g.fillRect(4.7,-12.4,2,2.2);
  g.font='6.7px Arial';g.fillText('98',-7.6,-5.2);
  g.font='2px Arial';g.fillText('PR bpm',-7.5,-2.7);
  g.font='6.2px Arial';g.fillText('75',-7.5,2.8);
  g.font='2px Arial';g.fillText('PI %  12.5',-7.4,6);
  g.fillStyle='#fc354c';g.font='3.6px Arial';g.fillText('♥',4,-2.3);
  g.fillStyle='#aadc29';g.fillRect(5,-.8,1.6,7);
  for(let x=-7.6;x<7;x+=3.7){
    g.beginPath();g.moveTo(x,10.6);g.lineTo(x+.65,7.35);g.quadraticCurveTo(x+1.5,10,x+3.72,10.6);g.fill();
  }
  g.restore();
}
function decorate(g,state) {
  g.fillStyle=state.colors[2]; g.fillRect(-16,-32,32,64);
  screen(g);
  g.save();g.translate(0,-19.7);
  g.fillStyle=state.ink;
  if(state.logo){
    const {width:w,height:h}=state.logo;
    const k=Math.min(21/w,5.8/h)*state.scale;
    g.drawImage(state.logo,-k*w/2,-k*h/2,w*k,h*k);
  }else{
    g.textAlign='center';g.textBaseline='middle';g.font='bold 3.4px Arial';
    g.scale(state.scale,state.scale);
    g.fillText(state.text,0,0,22);
  }
  g.restore();
}
function power(g,color,hasMark){
  g.fillStyle=color;g.fillRect(-16,-32,32,64);
  const mark=new T.Color(color).getHSL({}).l>.32?'#1624389c':'#ffffffdf';
  if(hasMark){
    // Male's mark is part of the original surface, with its own texture sample.
    g.fillStyle=mark;g.fillRect(0,-32,16,64);return;
  }
  g.save();g.translate(0,20.25);
  g.strokeStyle=mark;
  g.lineCap='round';g.lineWidth=.68;
  g.beginPath();g.arc(0,0,2.7,-.95,Math.PI+.95);g.stroke();
  g.beginPath();g.moveTo(0,-3.1);g.lineTo(0,-.05);g.stroke();g.restore();
}
function shadow(){
  const c=document.createElement('canvas');c.width=c.height=256;
  const g=c.getContext('2d'),gradient=g.createRadialGradient(128,128,0,128,128,128);
  gradient.addColorStop(0,'#142c45aa');gradient.addColorStop(.54,'#29485e53');gradient.addColorStop(1,'#34506300');
  g.fillStyle=gradient;g.fillRect(0,0,256,256);
  const plane=new T.Mesh(new T.PlaneGeometry(57,92),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.54}));
  plane.rotation.x=-Math.PI/2;plane.position.set(-1,-19.2,0);
  return plane;
}
export async function start(container,onDrag,initialStyle){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-50,50,50,-50,.1,500);
  const studio=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
  scene.environment=pmrem.fromScene(studio,.055).texture;
  studio.dispose();pmrem.dispose();
  scene.environmentIntensity=.54;
  const light=new T.DirectionalLight(0xfff8ef,.76);
  light.position.set(-30,55,40);scene.add(light);
  const rim=new T.DirectionalLight(0xe4f1ff,.52);
  rim.position.set(25,24,-55);scene.add(rim);
  const shade=shadow();scene.add(shade);
  const lens=surface(),button=surface();
  const plastic=(roughness,metalness,map=null)=>new T.MeshStandardMaterial({roughness,metalness,map});
  const housing=plastic(.31,.15),frame=plastic(.38,.06),glass=plastic(.28,.045,lens.map),key=plastic(.28,.045,button.map);
  for(const surface of [glass,key]){
    surface.envMap=scene.environment;
    surface.envMapIntensity=.39;
  }
  const pad=plastic(.8,0);pad.color.set('#16191e');
  const materials={a:housing,b:frame,c:glass,d:key,e:pad};
  const canvas=renderer.domElement;container.appendChild(canvas);
  const objects=new Map();
  let active;
  async function showModel(style){
    if(!objects.has(style.model)){
      const object=(await new GLTFLoader().loadAsync(style.file)).scene;
      object.scale.setScalar(31);
      object.position.y=1.6;
      object.traverse(o=>{if(o.isMesh)o.material=materials[o.name]});
      objects.set(style.model,object);
    }
    if(active)scene.remove(objects.get(active.model));
    const darkTrim=style.model==='YM503';
    housing.roughness=darkTrim ? .27 : .31;
    glass.roughness=darkTrim ? .29 : .28;
    glass.envMapIntensity=darkTrim ? .32 : .39;
    pad.color.set(darkTrim ? '#08090a':'#16191e');
    pad.roughness=darkTrim ? 1 : .8;
    frame.roughness=darkTrim ? .55 : .38;
    light.intensity=darkTrim ? .54 : .76;
    rim.intensity=darkTrim ? .28 : .52;
    active=style;
    scene.add(objects.get(style.model));
    canvas.setAttribute('aria-label',style.name+' '+style.model+'. Drag to rotate or use the view buttons.');
  }
  await showModel(initialStyle);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;controls.minZoom=.7;controls.maxZoom=2.8;
  controls.rotateSpeed=.75; controls.zoomSpeed=.8;
  controls.addEventListener('change',render);
  controls.addEventListener('start',onDrag);
  function render(){
    shade.material.opacity=T.MathUtils.smoothstep(camera.position.y,1,48)*.8;
    renderer.render(scene,camera);
  }
  function resize(){
    const w=container.clientWidth,h=container.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(w,h,false);
    const margins=h<480?108:220;
    const size=Math.max(87,90*h/w,62*h/Math.max(100,h-margins));
    camera.top=size/2;camera.bottom=-camera.top;
    camera.right=size*w/h/2;camera.left=-camera.right;
    camera.updateProjectionMatrix();render();
  }
  function view(i){
    camera.position.set(...[[92,99,67],[0,150,.01],[150,0,0],[0,-150,.01]][i]);
    camera.zoom=1;camera.updateProjectionMatrix();controls.update();render();
  }
  view(0);resize();new ResizeObserver(resize).observe(container);
  function update(state){
    housing.color.set(state.colors[0]);frame.color.set(state.colors[1]);
    decorate(lens.ctx,state);power(button.ctx,state.colors[3],active.model==='YM503');
    lens.map.needsUpdate=button.map.needsUpdate=true;
    render();
  }
  function download(){
    const w=2048,h=1536;
    const out=document.createElement('canvas');out.width=w;out.height=h;
    const g=out.getContext('2d');
    const gradient=g.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,'#ffffff');gradient.addColorStop(1,'#e8f0f2');
    g.fillStyle=gradient;g.fillRect(0,0,w,h);
    const before=camera.clone();
    try {
      renderer.setPixelRatio(1);renderer.setSize(w,h,false);
      camera.zoom=Math.min(camera.zoom,1.13);
      camera.top=46;camera.bottom=-46;camera.right=46*w/h;camera.left=-camera.right;
      camera.updateProjectionMatrix();render();g.drawImage(canvas,0,0);
      const a=document.createElement('a');a.download=active.model+'-custom-preview.png';a.href=out.toDataURL();a.click();
    }finally{camera.copy(before);resize()}
  }
  return {view,update,showModel,download,zoom(factor){
    camera.zoom=T.MathUtils.clamp(camera.zoom*factor,controls.minZoom,controls.maxZoom);
    camera.updateProjectionMatrix();render();
  }};
}
