import {useState, useEffect, useRef, useCallback} from 'react'
import {useRouter} from 'next/router'
import dynamic from 'next/dynamic'
import {Box, ChevronLeft, ChevronRight, Maximize2, Minimize2, ArrowUpRight} from 'lucide-react'

const loading = () => <span className="loading">Loading model…</span>
const ModelViewer = dynamic(() => import('./ModelViewer'), {ssr:false, loading})
const AssemblyViewer = dynamic(() => import('./AssemblyViewer'), {ssr:false, loading})
const modes = [['studio','Studio'],['cad','SolidWorks'],['3d','3D model']]
const two = n => String(n).padStart(2,'0')

export default function ProjectGallery({p}) {
  const {basePath,query} = useRouter()
  const [mode,setMode] = useState('studio')
  const [positions,setPositions] = useState({studio:0,cad:0})
  const [variant,setVariant] = useState(0)
  const [expanded,expand] = useState(false)
  const [error,fail] = useState(false)
  const start = useRef(null)
  const panel = useRef(null)
  const strip = useRef(null)
  const live = mode === '3d'
  const hasCad = p.galleryViews.cad.length > 0
  const model = p.variants?.[variant] || p
  const images = p.galleryViews[mode] || []
  const count = images.length
  const index = positions[mode]
  const image = images[index]
  const failed = useCallback(()=>{fail(true);setMode('studio')},[])
  const select = i => {
    fail(false)
    setPositions(old=>({...old,[mode]:i}))
  }
  const move = useCallback(step=>{
    if (!count) return
    fail(false)
    setPositions(old=>({...old,[mode]:(old[mode]+step+count)%count}))
  },[mode,count])
  useEffect(()=>{
    setMode(query.view==='3d'?'3d':query.view==='cad' && hasCad?'cad':'studio')
  },[query.view,hasCad])
  useEffect(()=>{
    const row = strip.current
    if (!row || row.scrollWidth<=row.clientWidth) return
    const thumb = row.children[index]
    row.scrollLeft = thumb.offsetLeft - (row.clientWidth-thumb.offsetWidth)/2
  },[mode,index,expanded])
  useEffect(()=>{
    if(!expanded)return
    const old = document.body.style.overflow
    const outside = []
    // Keep keyboard focus in the enlarged gallery, including on the prototype pages.
    for(let el=panel.current;el && el!==document.body;el=el.parentElement) {
      for(const sibling of el.parentElement.children) {
        if(sibling!==el && !sibling.inert) {sibling.inert=true; outside.push(sibling)}
      }
    }
    document.body.style.overflow='hidden'
    return ()=>{
      document.body.style.overflow=old
      outside.forEach(el=>el.inert=false)
    }
  },[expanded])
  useEffect(()=>{
    const handle = e=>{
      if(e.key==='Escape')expand(false)
      if(live || e.target.matches('input,video,textarea,select,[contenteditable]') ||
        e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented)return
      if(!panel.current?.contains(e.target) && e.target!==document.body)return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        move(e.key==='ArrowRight'?1:-1)
      }
    }
    window.addEventListener('keydown',handle)
    return ()=>window.removeEventListener('keydown',handle)
  },[live,move])
  function swipe(e){
    const t=start.current
    start.current=null
    if(!t)return
    const dx=e.changedTouches[0].clientX-t.clientX
    const dy=e.changedTouches[0].clientY-t.clientY
    if(Math.abs(dx)>44 && Math.abs(dx)>1.5*Math.abs(dy))move(dx<0?1:-1)
  }
  const hint = p.exploded ? 'Move the slider to separate the assembly' :
    p.code ? 'Select a part to highlight it' :
    p.variants && !model.animated ? 'Choose a configuration above' :
    p.variants ? 'Move the slider to separate the parts' :
    p.animated ? 'Scrub to inspect the motion' : null
  const workspace = mode==='cad'
  return <div ref={panel} className={'project-gallery model-gallery ic-gallery'+(expanded?' expanded':'')}
    role={expanded?'dialog':'region'} aria-modal={expanded||undefined} aria-label={p.title+' gallery'}>
    <div className="ic-tabs" role="group" aria-label="Gallery view">
      {modes.filter(([key])=>key!=='cad'||hasCad).map(([key,name])=><button key={key} aria-pressed={mode===key}
        onClick={()=>{fail(false);setMode(key)}}>
        {key==='3d' && <Box size={16}/>} {key==='cad' && p.cadLabel ? p.cadLabel : name}
      </button>)}
    </div>
    <div className={'stage'+(workspace?' workspace-stage':p.asset && mode==='studio'?' model-stage':'')}>
      {live ? (p.code ? <AssemblyViewer project={p} onError={failed}/> :
        <ModelViewer key={model.modelUrl || p.id} p={model} basePath={basePath} onFailure={failed}/>) :
        <div className="product-shot" onTouchStart={e=>start.current=e.touches.length===1?e.touches[0]:null}
            onTouchCancel={()=>start.current=null} onTouchEnd={swipe}>
          <img key={image.src} src={basePath+image.src} draggable={false} alt={p.title+(workspace?' in '+(p.cadLabel || 'SOLIDWORKS'):'')+' — '+image.label}/>
        </div>}
      <button aria-label={expanded?'Exit full screen':'Full screen'} className="enlarge round" onClick={()=>expand(!expanded)}>
        {expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}
      </button>
    </div>
    {live ? <>
      {p.variants && <div className="tt-choices" role="group" aria-label={p.variantLabel || 'Meter assembly'}>
        {p.variants.map((v,i)=><button key={v.title} aria-pressed={variant===i} onClick={()=>setVariant(i)}>
          <Box size={15}/>{v.title}{!p.variantLabel && ' in 3D'}
        </button>)}
      </div>}
      <p className="hint">{p.modelUrl?.endsWith('/concept.glb') && 'Concept frame · '}Drag to orbit · Scroll or pinch to zoom{hint && ' · '+hint}</p>
    </> : <>
      <div ref={strip} className={'shot-row'+(workspace?' workspace-row':p.asset?' model-row':'')}
        style={{'--shots':Math.min(6,count)}}>
        {images.map(({label,src,thumb},i)=><button key={src} title={label} aria-label={label} className="shot-thumb"
          aria-pressed={index===i} onClick={()=>select(i)}>
          <img src={basePath+(thumb||src)} alt=""/>
        </button>)}
      </div>
      <div className="shot-caption">
        <div aria-live="polite" aria-atomic="true"><span className="mono">{two(index+1)} / {two(count)}</span>
          <a href={basePath+image.src} target="_blank" rel="noreferrer" title="Open full image">{image.label} <ArrowUpRight size={14}/></a>
        </div>
        <button className="round" aria-label="Previous image" onClick={()=>move(-1)}><ChevronLeft size={17}/></button>
        <button className="round" aria-label="Next image" onClick={()=>move(1)}><ChevronRight size={17}/></button>
      </div>
    </>}
    {error && <p className="hint" role="alert">The 3D model couldn’t load. You can still watch the films below.</p>}
  </div>
}
