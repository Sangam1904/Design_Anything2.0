import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Pause, Play, RotateCcw, Plus, Minus } from 'lucide-react'

function free(model) {
  model?.traverse(obj => {
    obj.geometry?.dispose()
    for(const material of [obj.material].flat()) {
      if(!material) continue
      for(const item of Object.values(material)) if(item?.isTexture) item.dispose()
      material.dispose()
    }
    obj.skeleton?.dispose()
  })
}

// Large studio panels give the curved housings continuous highlights.
function studioEnvironment(renderer, angle) {
  const studio = new THREE.Scene()
  studio.background = new THREE.Color(.23,.25,.29)
  const panels = [
    [-3, 3, 3, 4, 3.7, 5.8, 0xfff7ef],
    [3, 2,-3, 4, 1.3, 7.5, 0xc8dbff],
    [-3,-1,-3, 1.4, 4, 5.4, 0xd6e4ff],
    [3, 0, 3, 1.4, 4.4, 3.5, 0xfff4e8],
    [0, 5, 0, 5, 4, 3.5, 0xeaf1ff],
  ]
  for (const [x,y,z,w,h,power,color] of panels) {
    const light = new THREE.Mesh(
      new THREE.PlaneGeometry(w,h),
      new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(power)}),
    )
    light.position.set(x,y,z).applyAxisAngle(new THREE.Vector3(0,1,0), THREE.MathUtils.degToRad(angle))
    light.lookAt(0,0,0)
    studio.add(light)
  }
  const generator = new THREE.PMREMGenerator(renderer)
  const map = generator.fromScene(studio, .04)
  generator.dispose()
  free(studio)
  return map
}

export default function ModelViewer({p,basePath,onFailure}) {
  const mount = useRef(null), api = useRef({}), slider = useRef(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const host=mount.current
    let dead=false, renderer, controls, environment, model, observer, request, mixer
    const draco = new DRACOLoader().setDecoderPath(basePath+'/gallery/draco/').setWorkerLimit(2)
    async function start() {
      renderer=new THREE.WebGLRenderer({alpha:true, antialias:true})
      renderer.setPixelRatio(Math.min(2, Math.max(devicePixelRatio,1.5)))
      renderer.toneMapping=THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure=p.asset==='drone' ? .75 : 1.03
      host.appendChild(renderer.domElement)
      const gltf=await new GLTFLoader().setDRACOLoader(draco).loadAsync(basePath+(p.modelUrl || '/gallery/'+p.asset+'/model.glb'))
      if(dead) {free(gltf.scene); draco.dispose(); return}
      model=gltf.scene
      const world=new THREE.Scene()
      environment=studioEnvironment(renderer, p.angle[0])
      world.environment=environment.texture
      world.add(new THREE.HemisphereLight(0xf1f5ff,0x555a60,.33))
      const duration=gltf.animations[0]?.duration || 0
      if(duration) {
        mixer=new THREE.AnimationMixer(model)
        // We handle both wrap and reverse playback below. Keep the action
        // enabled for absolute seeks, including seeks across the loop boundary.
        mixer.clipAction(gltf.animations[0]).play()
      }
      // Sample the full sweep so that the camera stays fixed while the arm moves.
      const [az,el]=p.angle.map(THREE.MathUtils.degToRad)
      const dir=new THREE.Vector3(Math.sin(az)*Math.cos(el), Math.sin(el), Math.cos(az)*Math.cos(el))
      // Measure in camera space to avoid counting depth as visible width.
      const basis = new THREE.Matrix4().lookAt(dir, new THREE.Vector3(), new THREE.Vector3(0,1,0))
      const projected = new THREE.Group()
      projected.quaternion.setFromRotationMatrix(basis).invert()
      projected.add(model)
      projected.updateMatrixWorld()
      const bounds=new THREE.Box3()
      const samples=p.exploded ? 2 : duration ? 36 : 1
      const closed=new THREE.Box3()
      function pose(t) {
        mixer?.setTime(THREE.MathUtils.clamp(t, 0, duration-0.00001))
        model.updateMatrixWorld(true)
      }
      for(let i=0;i<samples;i++) {
        pose(duration*i/Math.max(1,samples-1))
        bounds.expandByObject(model, !p.modelUrl?.startsWith('/showcase/temptech/'))
        if(i===0) closed.copy(bounds)
      }
      world.add(model)
      pose(0)
      const target=bounds.getCenter(new THREE.Vector3()).applyMatrix4(basis)
      const size=bounds.getSize(new THREE.Vector3())
      const span=size.length()
      const closedTarget=closed.getCenter(new THREE.Vector3()).applyMatrix4(basis)
      const closedSize=closed.getSize(new THREE.Vector3())
      const focus=target.clone()
      const visible=size.clone()
      let fraction=0
      const camera=new THREE.OrthographicCamera(-1,1,1,-1,span*.01,span*12)
      camera.position.copy(target).addScaledVector(dir,span*4)
      controls=new OrbitControls(camera,renderer.domElement)
      controls.target.copy(target)
      controls.enablePan=false
      controls.minZoom=.5
      controls.maxZoom=6
      controls.update()
      controls.saveState()
      function render(){renderer.render(world,camera)}
      function resize(){
        const {clientWidth:w,clientHeight:h}=host
        if(!w || !h) return
        const ratio=w/h
        if(p.exploded) {
          visible.lerpVectors(closedSize,size,fraction)
          focus.lerpVectors(closedTarget,target,fraction)
          camera.position.sub(controls.target).add(focus)
          controls.target.copy(focus)
        }
        const half=Math.max(visible.y,visible.x/ratio)*.565
        Object.assign(camera,{left:-half*ratio,right:half*ratio,top:half,bottom:-half})
        camera.updateProjectionMatrix()
        if(renderer.domElement.clientWidth!==w || renderer.domElement.clientHeight!==h) renderer.setSize(w,h)
        render()
      }
      observer=new ResizeObserver(resize)
      observer.observe(host)
      controls.addEventListener('change',render)
      let running=false, last, time=0, direction=1
      function draw(t) {
        time=t
        pose(time)
        fraction=time/duration
        if(slider.current) slider.current.value=1000*fraction
        if(p.exploded) resize()
        else render()
      }
      function frame(now){
        // The first rAF timestamp can predate the play event.
        const step=THREE.MathUtils.clamp((now-last)/1000,0,.1)
        last=now
        if(p.loop) {
          draw((time+step)%duration)
          request=requestAnimationFrame(frame)
          return
        }
        const t=time+step*direction
        if(t>=duration || t<=0) direction=t>=duration?-1:1
        draw(THREE.MathUtils.clamp(t,0,duration))
        request=requestAnimationFrame(frame)
      }
      function play(value){
        running=value
        setPlaying(value)
        cancelAnimationFrame(request)
        if(value) {last=performance.now();request=requestAnimationFrame(frame)}
      }
      api.current={
        toggle:()=>play(!running),
        seek:value=>{play(false);draw(value*duration/1000);direction=value===1000?-1:1},
        reset:()=>{controls.reset();resize()},
        zoom:k=>{camera.zoom=THREE.MathUtils.clamp(camera.zoom*k,.5,6);camera.updateProjectionMatrix();render()}
      }
      resize()
      setReady(true)
      if(duration && !matchMedia('(prefers-reduced-motion: reduce)').matches) play(true)
    }
    start().catch(error=>{if(!dead){console.error(error);onFailure()}})
    return ()=>{
      dead=true
      cancelAnimationFrame(request)
      observer?.disconnect()
      controls?.dispose()
      mixer?.stopAllAction()
      free(model)
      environment?.dispose()
      draco.dispose()
      renderer?.domElement.remove()
      renderer?.dispose()
    }
  },[p,basePath,onFailure])
  return <div className="model-view">
    <div ref={mount} className="model-canvas" role="img" aria-label={p.title+' interactive model'}/>
    {!ready && <span className="loading">Loading 3D model…</span>}
    {ready && <div className="model-controls">
      {p.animated && <>
        <button aria-label={playing?'Pause':'Play'} onClick={()=>api.current.toggle()}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
        {p.exploded && <span className="ic-slider">Explode</span>}
        <input type="range" ref={slider} aria-label={p.exploded?'Exploded view':'Animation position'} min="0" max="1000" defaultValue="0" onInput={e=>api.current.seek(Number(e.target.value))} />
      </>}
      <button aria-label="Zoom out" onClick={()=>api.current.zoom(1/1.25)}><Minus size={17}/></button>
      <button aria-label="Zoom in" onClick={()=>api.current.zoom(1.25)}><Plus size={17}/></button>
      <button aria-label="Reset view" onClick={()=>api.current.reset()}><RotateCcw size={16}/></button>
    </div>}
  </div>
}
