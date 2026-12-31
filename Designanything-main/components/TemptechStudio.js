import {useState} from 'react'
import {useRouter} from 'next/router'
import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react'

import {temptechViews as views} from '../utils/temptechViews'

export default function TemptechStudio() {
  const {basePath} = useRouter()
  const [index, setIndex] = useState(0)
  const [key, , title, text] = views[index]
  const src = id => basePath + '/showcase/temptech/' + id + '.webp'
  const move = delta => setIndex(i => (i + delta + views.length) % views.length)
  return <section id="solidworks" className="ic-block tt-studio" aria-labelledby="tt-studio-title">
    <span className="eyebrow">SOLIDWORKS 2025 · CAD review</span>
    <h2 id="tt-studio-title">Product and mould design</h2>
    <div className="tt-views" role="group" aria-label="SOLIDWORKS screenshots">
      {views.map(([id, label, name], i) =>
        <button type="button" key={id} aria-pressed={index===i} title={name} onClick={()=>setIndex(i)}>
          <img loading="lazy" src={src(id)} alt="" width="2048" height="1104"/>
          {label}
        </button>
      )}
    </div>
    <figure>
      <a className="tt-screenshot" href={src(key)} target="_blank" rel="noreferrer">
        <img src={src(key)} alt={title + ' in the SOLIDWORKS workspace'} loading="lazy" width="2048" height="1104"/>
      </a>
      <figcaption>
        <div className="tt-controls">
          <button className="round" aria-label="Previous SOLIDWORKS screenshot" onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
          <span className="mono">0{index+1} / 0{views.length}</span>
          <button className="round" aria-label="Next SOLIDWORKS screenshot" onClick={()=>move(1)}><ChevronRight size={18}/></button>
          <a className="plain-link" href={src(key)} target="_blank" rel="noreferrer">Full size <ArrowUpRight size={16}/></a>
        </div>
        <div aria-live="polite" aria-atomic="true"><h3>{title}</h3><p>{text}</p></div>
      </figcaption>
    </figure>
  </section>
}
