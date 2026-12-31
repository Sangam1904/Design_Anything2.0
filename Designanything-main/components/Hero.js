import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Box, Layers, X } from 'lucide-react'
import PortfolioBook from './PortfolioBook'
import { route, useAssets } from './Study'
import dynamic from 'next/dynamic'
import studies from '../utils/studies.json'

const Viewer = dynamic(() => import('./AssemblyViewer'), { ssr: false, loading: () => <span className="loading">Loading assembly…</span> })

function Bench({ p, close }) {
  const ref = useRef(null)
  const root = useAssets(p)
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={ref} className="bench" aria-label={p.title} onCancel={close}
    onClick={e => { if(e.target === ref.current) close() }}>
    <div>
      <header><span className="mono">{p.code}</span><h3>{p.title}</h3>
        <button autoFocus aria-label="Close viewer" className="round" onClick={close}><X size={18}/></button>
      </header>
      <div className="stage">
        {failed ? <Fallback p={p} root={root}/> : <Viewer project={p} onError={fail}/>}
      </div>
      <footer>
        <p>{failed ? '3D is unavailable on this device. Browse the rendered views.' : 'Drag to orbit · Pinch or scroll to zoom'}</p>
        <Link className="plain-link" href={route(p)}>Case study <ArrowUpRight size={17}/></Link>
      </footer>
    </div>
  </dialog>
}
function Fallback({p,root}) {
  const [exploded,setExploded]=useState(false)
  return <><img src={root+(exploded?'stage20.webp':'stage0.webp')} alt={p.title}/>
    <button className="tools" onClick={()=>setExploded(!exploded)}>{exploded?'Assemble':'Explode'}</button></>
}

// Each image is a separate physical pose rendered from the CAD assembly.
function Plate({p,root,frame}) {
  return <div className="plate">
    <img src={root+'stage'+frame+'.webp'} width="1800" height="1260" alt={p.title+(frame?' · exploded assembly':' · assembled')} loading="eager" fetchpriority="high"/>
    {p.code==='G2' && frame===20 && <svg viewBox="0 0 1000 700" className="leaders" aria-hidden="true">
      <path d="M407 160 L516 51 H591 M912 439 L912 241 L866 195 H805 M229 507 L151 585 H50"/>
      {[[407,160],[912,439],[229,507]].map(([x,y])=><g key={x} transform={'translate('+x+','+y+')'}><circle r="12"/><circle r="5"/></g>)}
      <text x="605" y="57">Travelling jaw</text>
      <text x="790" y="201" textAnchor="end">Handwheel</text>
      <text x="50" y="617">Mounting deck</text>
    </svg>}
  </div>
}
export default function Hero() {
  const [index,setIndex] = useState(0)
  const [frame,setFrame] = useState(20)
  const [bench,setBench] = useState(false)
  const [manual,setManual] = useState(false)
  const p = studies[index]
  const root = useAssets(p)
  const hero = useRef(null)
  const trigger = useRef(null)
  const animation = useRef(0)
  const stop = () => cancelAnimationFrame(animation.current)
  useEffect(() => () => cancelAnimationFrame(animation.current), [])
  useEffect(()=>{
    if (index || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    let mounted=true
    const warm = async () => {
      const frames = Array.from({length:20}, (_,n)=>19-n)
      while(mounted && frames.length) {
        await Promise.all(frames.splice(0,4).map(n=>{
          const image = new Image()
          image.src = root+'stage'+n+'.webp'
          return image.decode().catch(()=>{})
        }))
      }
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){observer.disconnect();warm()}
    },{rootMargin:'180px'})
    observer.observe(hero.current)
    return ()=>{mounted=false;observer.disconnect()}
  },[index,root])
  useEffect(()=>{
    if(manual || index || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    const scroll=()=>{
      const rect=hero.current.getBoundingClientRect()
      const progress=Math.max(0,Math.min(1,(-rect.top+30)/(rect.height*.5)))
      setFrame(Math.round(20*(1-progress)))
    }
    window.addEventListener('scroll',scroll,{passive:true})
    return ()=>window.removeEventListener('scroll',scroll)
  },[manual,index])
  function change(delta) {
    stop()
    setIndex((index+studies.length+delta)%studies.length)
    setFrame(20)
    setManual(true)
  }
  function toggle() {
    stop()
    setManual(true)
    const target = frame>=10 ? 0 : 20
    if(index || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) {
      setFrame(target)
      return
    }
    const start=performance.now()
    function step(t){
      const ratio=Math.max(0,Math.min(1,(t-start)/820))
      setFrame(Math.round(frame+(target-frame)*(1-Math.cos(Math.PI*ratio))/2))
      if(ratio<1) animation.current=requestAnimationFrame(step)
    }
    animation.current=requestAnimationFrame(step)
  }
  return <section ref={hero} className="exhibit">
    <div className="wrap">
      <div className="lead-grid">
        <div className="pitch">
          <div className="mono kicker"><i/> Interactive workbench</div>
          <h2>Inside the assembly</h2>
          <p>Separate the parts, spin the assembly in 3D or flip through six prototype studies in the portfolio book.</p>
          <div className="actions">
            <PortfolioBook/>
            <a className="plain-link" href="#work">Selected work <ArrowDown size={18}/></a>
          </div>
        </div>
        <div className="instrument">
          <Plate p={p} root={root} frame={frame}/>
        </div>
      </div>
      <div className="rail" role="region" aria-label="Featured assemblies">
        <div className="steppers">
          <button className="round" onClick={()=>change(-1)} aria-label="Previous project"><ArrowLeft size={19}/></button>
          <button className="round" onClick={()=>change(1)} aria-label="Next project"><ArrowRight size={19}/></button>
        </div>
        <div className="mono position">0{index+1}<b>/</b>0{studies.length}</div>
        <Link href={route(p)} className="current" aria-live="polite">{p.title}<ArrowUpRight size={16}/></Link>
        <div className="modes">
          <button onClick={toggle} aria-pressed={frame>=10}><Layers size={17}/>Exploded <span className="switch"/></button>
          <button ref={trigger} onClick={()=>setBench(true)}><Box size={18}/>View in 3D</button>
        </div>
      </div>
    </div>
    {bench&&<Bench p={p} close={()=>{setBench(false);trigger.current?.focus()}}/>}
  </section>
}
