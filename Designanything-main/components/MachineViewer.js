import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useAssets } from './Study'

export default function MachineViewer({ project, onError }) {
  const host = useRef(null)
  const api = useRef(null)
  const slider = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const root = useAssets(project)
  useEffect(() => {
    const el = host.current
    const abort = new AbortController()
    const disposables = new Set()
    let frame, resize, visible
    const fail = () => {
      if (!abort.signal.aborted) onError()
    }
    async function load() {
      const res = await fetch(root + 'cycle.glb', { signal: abort.signal })
      if (!res.ok) throw Error('Motion file unavailable')
      const { scene, animations } = await new GLTFLoader().parseAsync(await res.arrayBuffer(), root)
      if (abort.signal.aborted) return
      scene.traverse((o) => {
        if (o.isMesh) {
          disposables.add(o.geometry)
          disposables.add(o.material)
        }
      })
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      disposables.add(renderer)
      const canvas = renderer.domElement
      canvas.addEventListener('webglcontextlost', fail, { signal: abort.signal })
      el.appendChild(canvas)
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.12
      const room = new RoomEnvironment()
      const pmrem = new THREE.PMREMGenerator(renderer)
      const environment = pmrem.fromScene(room, 0.04)
      scene.environment = environment.texture
      ;[room, pmrem, environment].forEach((obj) => disposables.add(obj))
      const key = new THREE.DirectionalLight(0xfff4ec, 1.7)
      key.position.set(1, 3, 2)
      scene.add(key, new THREE.HemisphereLight(0xffffff, 0x8291a6, 0.8))
      const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 40)
      const controls = new OrbitControls(camera, canvas)
      disposables.add(controls)
      controls.enablePan = false
      controls.minDistance = 0.32
      controls.maxDistance = 11
      const mixer = new THREE.AnimationMixer(scene)
      const clip = animations[0]
      mixer.clipAction(clip).play()
      const bounds = new THREE.Box3()
      for (let i = 0; i < 12; i++) {
        mixer.setTime((i * clip.duration) / 12)
        bounds.union(new THREE.Box3().setFromObject(scene, true))
      }
      const center = bounds.getCenter(new THREE.Vector3())
      const size = bounds.getSize(new THREE.Vector3())
      const az = (project.azimuth * Math.PI) / 180
      const initial = new THREE.Vector3(Math.sin(az), 0.4, Math.cos(az)).normalize()
      function fit() {
        const w = el.clientWidth,
          h = el.clientHeight
        if (!w || !h) return
        renderer.setSize(w, h)
        camera.aspect = w / h
        const span = Math.max(
          size.y + 0.28 * Math.hypot(size.x, size.z),
          Math.hypot(size.x, size.z) / camera.aspect,
        )
        controls.target.copy(center)
        camera.position.copy(center).addScaledVector(initial, span * 2.04)
        camera.updateProjectionMatrix()
        controls.update()
        render()
      }
      const render = () => renderer.render(scene, camera)
      controls.addEventListener('change', render)
      let last = 0,
        speed = 1,
        running = !matchMedia('(prefers-reduced-motion: reduce)').matches,
        inView = true
      function seek(fraction) {
        mixer.setTime(Math.min(0.999999, fraction) * clip.duration)
        render()
      }
      function tick(now) {
        if (!running || !inView) return
        if (last) mixer.update(Math.min(0.1, (now - last) / 1000) * speed)
        last = now
        if (slider.current) slider.current.value = (mixer.time % clip.duration) / clip.duration
        render()
        frame = requestAnimationFrame(tick)
      }
      function refresh() {
        cancelAnimationFrame(frame)
        last = 0
        if (running && inView) frame = requestAnimationFrame(tick)
      }
      function play(value) {
        running = value
        setPlaying(value)
        refresh()
      }
      api.current = {
        play,
        seek,
        fit,
        openCover: (hidden) => {
          scene.traverse((o) => {
            if (o.name.startsWith('cover_')) o.visible = !hidden
          })
          render()
        },
        setSpeed: (value) => {
          speed = value
        },
      }
      mixer.setTime(0)
      fit()
      resize = new ResizeObserver(fit)
      resize.observe(el)
      visible = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting
        refresh()
      })
      visible.observe(el)
      setReady(true)
      play(running)
    }
    load().catch(fail)
    return () => {
      abort.abort()
      resize?.disconnect()
      visible?.disconnect()
      cancelAnimationFrame(frame)
      api.current = null
      el.replaceChildren()
      for (const obj of Array.from(disposables).reverse()) obj.dispose?.()
    }
  }, [root, onError, project.azimuth])
  return (
    <div className="viewer motion-view">
      <div className="canvas-wrap" ref={host} aria-label={project.title + ' interactive motion study'} />
      {project.machine === 'gear' && ready && (
        <button
          className="cover-control"
          aria-pressed={open}
          onClick={() => {
            api.current.openCover(!open)
            setOpen(!open)
          }}
        >
          {open ? 'Refit cover' : 'Open housing'}
        </button>
      )}
      {!ready ? (
        <span className="loading" role="status">
          Loading motion…
        </span>
      ) : (
        <div className="motion-controls">
          <button
            className="round"
            aria-label={playing ? 'Pause motion' : 'Play motion'}
            onClick={() => api.current.play(!playing)}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step=".001"
            ref={slider}
            defaultValue="0"
            aria-label="Cycle position"
            onPointerDown={() => api.current.play(false)}
            onInput={(e) => {
              api.current.play(false)
              api.current.seek(Number(e.target.value))
            }}
          />
          <select
            aria-label="Playback speed"
            defaultValue="1"
            onChange={(e) => api.current.setSpeed(Number(e.target.value))}
          >
            {[0.25, 0.5, 1, 2].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
          <button
            className="round"
            aria-label="Reset 3D view"
            onClick={() => {
              api.current.fit()
              api.current.seek(0)
              slider.current.value = 0
            }}
          >
            <RotateCcw size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
