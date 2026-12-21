import * as T from 'three'
import {RoomEnvironment} from './assets/lib/RoomEnvironment.js'
const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.05,95)
const hero=document.querySelector('.dimension'),glass=document.querySelector('.glass')
const pm=new T.PMREMGenerator(renderer)
scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture
scene.environmentIntensity=1.6
pm.dispose()
const chrome=new T.MeshStandardMaterial({color:0xbad7ff,metalness:.94,roughness:.17})
const gold=new T.MeshStandardMaterial({color:0xffbc28,metalness:.8,roughness:.21})
const lavender=new T.MeshStandardMaterial({color:0x9956ff,metalness:.63,roughness:.17})
const tunnel=new T.Group(),caseGroup=new T.Group()
scene.add(tunnel,caseGroup)
function mesh(group,geometry,mat){const o=new T.Mesh(geometry,mat);group.add(o);return o}
const ring=mesh(tunnel,new T.TorusGeometry(2.24,.163,24,150),chrome)
const ring2=mesh(tunnel,new T.TorusGeometry(2.54,.038,16,150),gold)
const depth=new T.Group();tunnel.add(depth)
const spiral=Array.from({length:22},(_,i)=>{
 const n=mesh(depth,new T.TorusGeometry(2.5,i%4?.023:.13,12,100),[chrome,lavender,gold][i%3])
 n.position.z=-i*1.3-3
 return n
})
const sphere=new T.SphereGeometry(1,20,16)
for(let i=0;i<110;i++){
 const n=mesh(depth,sphere,[gold,chrome,lavender][i%3]),d=2+i%8*.38
 n.position.set(d*Math.sin(i*21),d*Math.cos(i*21),-3-i*.25)
 n.scale.setScalar(.03+(i%9)**2*.003)
}
const sculpture=mesh(caseGroup,new T.TorusKnotGeometry(1.43,.245,260,32,2,3),gold)
const cube=new T.BoxGeometry(4.7,4.7,4.7)
caseGroup.add(new T.LineSegments(new T.EdgesGeometry(cube),new T.LineBasicMaterial({color:0xffeed9})))
const plate=mesh(caseGroup,new T.CylinderGeometry(2.1,2.2,.22,90),chrome)
plate.position.y=-2.2
const spot=new T.DirectionalLight(0xfff0d7,2)
spot.position.set(-2,4,5);scene.add(spot)
let w,h,last
export function paint(p,v,where){
 if(!where)return
 let isHero=where===1,host=isHero?hero:glass
 if(canvas.parentElement!==host)host.append(canvas)
 if(w!==host.clientWidth||h!==host.clientHeight){
  w=host.clientWidth;h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,w<761?1:1.45));renderer.setSize(w,h,false)
 }
 const key=[p,v,where,w,h].join()
 if(key===last)return
 last=key
 tunnel.visible=isHero;caseGroup.visible=!isHero
 const mob=w<761
 camera.position.z=8
 if(isHero){
 const k=Math.min(1,p*4),flight=Math.max(0,(p-.43)/.57)
 tunnel.position.set(mob?0:k*camera.aspect*1.36,mob?-k*.8:0,flight*(mob?22:32))
 tunnel.scale.setScalar(mob?.56:1)
 depth.position.z=-48*(1-Math.min(1,p*3))**3
 depth.visible=p>.075
 ring.rotation.set(1.12-k*.72,.25,k*3.14-.42)
 ring2.rotation.set(-1.17+k*.8,.15,k*4+.26)
 spiral.forEach((n,i)=>{n.rotation.set(.34,.24,i*.26+flight*4)})
 tunnel.position.x*=1-Math.min(1,flight*4)
 canvas.style.opacity=String(Math.min(1,(1-p)*6))
 }else{
 const approach=Math.max(0,(v-.7)/.3)
 caseGroup.position.set(mob?0:camera.aspect*1.05,mob?-.9:0,-9*(1-Math.min(1,v*3))+approach*7)
 caseGroup.scale.setScalar(mob?.41:.79)
 caseGroup.rotation.set(.14,1.1+v*3.6,.02)
 sculpture.rotation.set(v*3,-v*6,v*4)
 canvas.style.opacity=String(Math.min(1,(1-v)*6))
 }
 renderer.render(scene,camera)
}
