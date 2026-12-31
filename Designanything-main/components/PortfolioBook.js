import { useRef, useState } from 'react'
import Link from 'next/link'
import { BookOpen, X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import studies from '../utils/studies.json'
import { route, useAssets } from './Study'

export default function PortfolioBook() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const study = studies[index]
  const assets = useAssets(study).replace('/studies/', '/showcase/')
  const [leaf,setLeaf]=useState(null)
  function turn(delta) {
    setLeaf({delta,src:assets+(index%2?'apart.webp':'hero.webp'),code:study.code})
    setIndex(i => (i + delta + studies.length) % studies.length)
  }

  return <>
    <button className="action book-open" onClick={() => dialog.current.showModal()}>
      Portfolio book <BookOpen size={18} />
    </button>
    <dialog className="folio" ref={dialog} aria-label="Portfolio book" onClose={()=>setLeaf(null)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') turn(-1)
        if (e.key === 'ArrowRight') turn(1)
      }}>
      <div>
        <header>
          <span className="mono">Design Anything / Portfolio</span>
          <button aria-label="Close book" className="round" onClick={() => dialog.current.close()}><X size={18}/></button>
        </header>
        <div className="book-stage">
        <div key={index} className="spread" aria-live="polite">
          <div>
            <span className="mono chapter">{study.code} / {study.sector}</span>
            <h2>{study.title}</h2>
            <p>{study.description}</p>
            <h3>{study.metric}</h3>
            <p>{study.metricLabel}</p>
            <Link className="plain-link" href={route(study)}>Read case study <ArrowUpRight size={17}/></Link>
          </div>
          <img src={assets+(index%2?'apart.webp':'hero.webp')} width="1800" height="1260" alt={study.title}/>
        </div>
        {leaf && <div key={'turn-'+index} aria-hidden="true" className={'leaf'+(leaf.delta<0?' reverse':'')} onAnimationEnd={()=>setLeaf(null)}>
          <div><img alt="" src={leaf.src}/></div><div>{study.code}</div>
        </div>}
        </div>
        <footer>
          <button aria-label="Previous spread" className="round" onClick={() => turn(-1)}><ArrowLeft size={17}/></button>
          <span className="mono">0{index+1} / 0{studies.length}</span>
          <button aria-label="Next spread" className="round" onClick={() => turn(1)}><ArrowRight size={17}/></button>
        </footer>
      </div>
    </dialog>
  </>
}
