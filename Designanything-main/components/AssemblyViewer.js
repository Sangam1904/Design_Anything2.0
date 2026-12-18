import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment'
import { RotateCcw } from 'lucide-react'
import { useAssets } from './Study'

export default function AssemblyViewer({ project, onError }) {
  const container = useRef(null)
  const api = useRef(null)
  const [ready, setReady] = useState(false)
  const [gap, setGap] = useState(0)
  const [part, setPart] = useState('')
  const root = useAssets(project)

  useEffect(() => {
    const host = container.current
    const abort = new AbortController()
    const resources = []
    const failed = () => {
      if (!abort.signal.aborted) onError()
    }
    async function load() {
      const request = async (file) => {
        const res = await fetch(root + file, { signal: abort.signal })
        if (!res.ok) throw Error(file)
        return file.endsWith('json') ? res.json() : res.arrayBuffer()
      }
      const [data, offsets] = await Promise.all([request('model.glb'), request('offsets.json')])
      const { scene } = await new GLTFLoader().parseAsync(data, root)
      if (abort.signal.aborted) return
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      resources.push(renderer)
      const canvas = renderer.domElement
      host.appendChild(canvas)
      canvas.addEventListener('webglcontextlost', failed, { signal: abort.signal })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.12
      const environment = new RoomEnvironment()
      const generator = new THREE.PMREMGenerator(renderer)
      const lighting = generator.fromScene(environment, 0.04)
      scene.environment = lighting.texture
      resources.push(lighting, generator, environment)
      const key = new THREE.DirectionalLight(0xfff5ef, 1.5)
      key.position.set(1, 3, 2)
      scene.add(key, new THREE.HemisphereLight(0xffffff, 0x8993a5, 0.8))
      const camera = new THREE.PerspectiveCamera(34, 1, 0.001, 20)
      const controls = new OrbitControls(camera, canvas)
      resources.push(controls)
      controls.enablePan = false
      controls.minDistance = 0.06
      controls.maxDistance = 3
      const render = () => renderer.render(scene, camera)
      const meshes = []
      scene.traverse((obj) => {
        if (!obj.isMesh) return
        const shift = offsets[obj.name]
        if (!shift) throw Error('Missing part offset')
        const material = obj.material.clone()
        resources.push(obj.geometry, obj.material, material)
        obj.material = material
        meshes.push({ obj, base: obj.position.clone(), shift: new THREE.Vector3(...shift) })
      })
      const bounds = new THREE.Box3().setFromObject(scene)
      const full = new THREE.Box3()
      for (const { obj, shift } of meshes) full.union(new THREE.Box3().setFromObject(obj).translate(shift))
      const size = new THREE.Vector3()
      let separation = 0
      function fit(reset = false) {
        const dir = reset
          ? new THREE.Vector3(0.85, 0.72, 1.3)
          : camera.position.clone().sub(controls.target)
        const box = bounds.clone()
        box.min.lerp(full.min, separation)
        box.max.lerp(full.max, separation)
        box.getCenter(controls.target)
        box.getSize(size)
        const range = Math.max(size.y * 1.15 + size.z * 0.48, size.length() / camera.aspect)
        camera.position.copy(controls.target).addScaledVector(dir.normalize(), range * 1.84)
        controls.update()
        render()
      }
      function resize() {
        const w = host.clientWidth,
          h = host.clientHeight
        if (!w || !h) return
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        fit()
      }
      controls.addEventListener('change', render)
      const observer = new ResizeObserver(resize)
      observer.observe(host)
      resources.push({ dispose: () => observer.disconnect() })
      api.current = {
        update(value, id, reset = false) {
          const adjusted = separation !== value
          separation = value
          for (const { obj, base, shift } of meshes) {
            obj.position.copy(base).addScaledVector(shift, value)
            const muted = !!id && !obj.name.startsWith(id + '_')
            obj.material.transparent = muted
            obj.material.depthWrite = !muted
            obj.material.opacity = muted ? 0.095 : 1
          }
          if (adjusted || reset) fit(reset)
          else render()
        },
      }
      resize()
      fit(true)
      setReady(true)
    }
    load().catch(failed)
    return () => {
      abort.abort()
      api.current = null
      host.replaceChildren()
      for (const resource of new Set(resources.reverse())) resource.dispose?.()
    }
  }, [root, onError])

  function update(value, id, reset = false) {
    setGap(value)
    setPart(id)
    api.current?.update(value / 100, id, reset)
  }
  return (
    <div className="viewer">
      <div className="canvas-wrap" ref={container} aria-label={project.title + ' interactive model'} />
      {!ready && (
        <span className="loading" role="status">
          Loading assembly…
        </span>
      )}
      {ready && (
        <div className="tools">
          <label>
            Explode{' '}
            <input
              type="range"
              min="0"
              max="100"
              value={gap}
              onChange={(e) => update(Number(e.target.value), part)}
            />
          </label>
          <select aria-label="Highlight part" value={part} onChange={(e) => update(gap, e.target.value)}>
            <option value="">All parts</option>
            {project.bom.map(([id, name]) => (
              <option key={id} value={id}>
                {id} · {name}
              </option>
            ))}
          </select>
          <button className="round" onClick={() => update(0, '', true)} aria-label="Reset 3D view">
            <RotateCcw size={17} />
          </button>
        </div>
      )}
    </div>
  )
}
