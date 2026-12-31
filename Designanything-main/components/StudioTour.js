import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'

const stops=[
  {key:'ci3', image:'/gallery/ci3/profile.webp', mark:'CI3', name:'KikoBot CI3', field:'Robotics', link:'kikobot-ci3',
   title:['Articulated','robot arm'], text:'The CI3 reaches down, lifts and turns on its base. Offset links let the wrist fold alongside the upper arm.'},
  {key:'hm170', mark:'HM170', name:'Temptech HM170', field:'Product design', link:'temptech/hm170',
   title:['Handheld','thermometer'], text:'Two moulded shells hold the display, four keys and a Type K connector. A rear door gives access to the batteries.'},
  {key:'moulds', mark:'HM170', name:'Temptech moulds', field:'Injection moulding', link:'temptech/injection-moulds',
   title:['Injection','moulds'], text:'See how the HM170 front shell takes shape between the core and cavity, then lifts free on the ejector pins.'},
  {key:'p03', mark:'J03-A', name:'Temptech J03-A', field:'Workholding', link:'temptech/assembly-fixture',
   title:['Assembly','fixture'], text:'Swing clamps hold the rear shell open side up. Brass supports beneath the screw bosses limit movement during assembly.'}
]

const tourImage=item=>item.image || '/tour/'+item.key+'.webp'

export default function StudioTour(){
  const {basePath}=useRouter()
  const [index,setIndex]=useState(0)
  const [guided,setGuided]=useState(false)
  const [playing,setPlaying]=useState(false)
  const [visible,setVisible]=useState(true)
  const [run,setRun]=useState(0)
  const ref=useRef(null)
  const item=stops[index]
  const link='/portfolio/'+item.link+'/'
  const rolling=playing && visible
  function go(i){
    setIndex((i+stops.length)%stops.length)
    setRun(n=>n+1)
  }
  function start(){
    setGuided(true)
    setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    go(index)
  }
  function close(){
    setPlaying(false)
    setGuided(false)
    go(0)
  }
  useEffect(()=>{
    let onScreen=true
    const sync=()=>setVisible(onScreen && !document.hidden)
    const observer=new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;sync()},{threshold:.25})
    observer.observe(ref.current)
    document.addEventListener('visibilitychange',sync)
    return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync)}
  },[])
  useEffect(()=>{
    if(!rolling) return
    if(index+1<stops.length && !navigator.connection?.saveData){
      const next=new Image()
      next.src=basePath+tourImage(stops[index+1])
    }
    const timer=setTimeout(()=>{
      if(index===stops.length-1) setPlaying(false)
      else go(index+1)
    },8000)
    return ()=>clearTimeout(timer)
  },[index,run,rolling,basePath])
  return <section className="tour" ref={ref} aria-label="Studio tour" onKeyDown={e=>{
    if(e.key==='Escape' && guided) close()
    if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
      e.preventDefault()
      go(index+(e.key==='ArrowRight'?1:-1))
    }
  }}>
    <div className="wrap">
      <div className="tour-stage">
        <div className="pitch">
          <div key={guided?item.key:'home'} className="tour-copy">
            <div className="mono kicker"><i/>{guided?<>{item.field} <b>/</b> 0{index+1}</>:<>Sangmeshwar Kanade <b>/</b> Pune, India</>}</div>
            <h1>{guided?item.title[0]:'Mechanical'}<br/>{guided?item.title[1]:'design studio'}<span>.</span></h1>
            <p>{guided?item.text:'I design robots, products and tooling, from the first CAD model to drawings for the shop floor.'}</p>
          </div>
          <div className="actions">
            <button className="action dark" onClick={()=>{
              if(!guided) start()
              else if(playing) setPlaying(false)
              else {if(index===stops.length-1) go(0);setPlaying(true)}
            }}>{playing?<Pause size={16} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}
              {!guided?'Take the tour':playing?'Pause tour':index===stops.length-1?'Replay tour':'Play tour'}
            </button>
            {guided?<Link className="action secondary-action" href={link}>View project <ArrowUpRight size={17}/></Link>:
              <a className="action secondary-action" href="#work">Explore work <ArrowDown size={17}/></a>}
          </div>
        </div>
        <div className="tour-scene" data-product={item.key}>
          <div className="dial" aria-hidden="true"><i/><i/></div>
          <span key={item.key} aria-hidden="true" className="tour-stamp">{item.mark}</span>
          <Link href={link} className={'tour-product'+(rolling?' travelling':'')} aria-label={'Open '+item.name}>
            <span key={run} className="lens">
              <img src={basePath+tourImage(item)} width="1508" height="1300" alt={item.name} fetchpriority="high"/>
            </span>
          </Link>
        </div>
      </div>
      <div className="tour-controls">
        <div className="steppers">
          <button className="round" onClick={()=>go(index-1)} aria-label="Previous tour stop"><ArrowLeft size={18}/></button>
          <button className="round" onClick={()=>go(index+1)} aria-label="Next tour stop"><ArrowRight size={18}/></button>
        </div>
        <Link className="current" href={link} aria-live={playing?'off':'polite'}>{item.name} <ArrowUpRight size={16}/></Link>
        <div className="timeline mono">
          0{index+1}
          <div>{stops.map((p,i)=><button key={p.key} aria-label={'Show '+p.name} aria-current={i===index?'step':undefined} onClick={()=>go(i)}>
            <i key={run} className={rolling && index===i?'running':''}/>
          </button>)}</div>
          <span>04</span>
        </div>
        {guided?<button onClick={close} className="plain-link"><X size={16}/> Exit tour</button>:
        <Link className="plain-link" href="/portfolio/">All projects <ArrowUpRight size={16}/></Link>}
      </div>
    </div>
  </section>
}
