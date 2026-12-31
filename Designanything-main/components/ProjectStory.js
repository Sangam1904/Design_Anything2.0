import {useRef, useState} from 'react'
import {useRouter} from 'next/router'
import {ArrowUpRight, ChevronLeft, ChevronRight, Download} from 'lucide-react'
import TemptechTools from './TemptechTools'
import TemptechStudio from './TemptechStudio'
import Production from './Production'
import {showcase} from '../utils/showcase'

const two = n => String(n).padStart(2, '0')

export function StoryLinks({p}) {
  const info = showcase(p)
  if (!info) return null
  return <nav className="ic-jumps story-links" aria-label="Project sections">
    <a href="#films">Watch films ↓</a>
    <a href="#exploded">{p.asset==='holder' ? 'Section map' : 'Exploded map'} ↓</a>
    {info.key==='temptech' && <>
      <a href="#solidworks">SOLIDWORKS screenshots ↓</a>
      <a href="#tooling">Mould cycles ↓</a>
    </>}
    <a href="#drawings">{info.reference ? 'Reference drawings' : 'Manufacturing drawings'} ↓</a>
    {(p.code || info.key==='stick' || info.key==='temptech') && <a href="#production">DFM &amp; tooling ↓</a>}
  </nav>
}

function DrawingSheets({p, info}) {
  const {basePath} = useRouter()
  const [index, select] = useState(0)
  const {sheets, skip, reference, concept} = info
  const count = sheets.length
  const file = basePath + info.pdf
  const page = file + '#page=' + (index + skip + 1)
  const title = reference ? (concept ? 'Concept drawing' : count>1 ? 'Reference drawings' : 'Reference drawing') : 'Manufacturing drawings'
  const description = p.exploded
    ? 'Six sheets cover the chassis, panel interfaces, lid, seal and internal equipment. P03 is for prototype review. Panel cutouts remain on hold.'
    : p.code ? 'The SOLIDWORKS set includes ' + count + ' part drawings on the Design Anything A3 template. Reference dimensions and machining notes are for prototype review. Physical testing is pending.'
    : p.sheetNote || (concept ? 'The original manufacturing drawings are unavailable. These four illustrative views are for discussion only.'
    : 'Front, side, plan and oblique views from the 3D model. The original manufacturing drawings are unavailable. This sheet has no verified dimensions or tolerances and cannot be used for fabrication.')
  return <section id="drawings" className="ic-block ic-map story-sheets">
    <div>
      <span className="eyebrow">{reference?'Reference only':p.exploded?'P03 · Prototype review':'SOLIDWORKS · A3'}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      {p.dfm && <><h3>Design for manufacture</h3><p>{p.dfm}</p></>}
      <div className="ic-jumps">
        <a className="plain-link" href={file} download><Download size={17}/> {p.code?'Download drawings PDF':reference?'Download reference PDF':'Download drawings PDF'}</a>
        {p.stepUrl && <a href={basePath+p.stepUrl} download><Download size={16}/> Assembly STEP{p.showcaseKey?' · ZIP':''}</a>}
        {!p.code && !p.exploded && info.key!=='stick' && info.key!=='temptech' && <a href={basePath+info.root+info.key+'-manufacturing.zip'} download><Download size={16}/> SOLIDWORKS · ZIP</a>}
        {p.code && <a href={basePath+p.documentationUrl} download><Download size={16}/> STEP files &amp; build pack</a>}
      </div>
    </div>
    <figure>
      <a href={page} target="_blank" rel="noreferrer" title="Open sheet in PDF">
        <img loading="lazy" src={basePath+info.root+'sheet-'+(index+1)+'.webp'}
          alt={info.name+' · '+sheets[index]} width="1190" height="842"/>
      </a>
      <figcaption>
        {count>1 && <button className="round" aria-label="Previous sheet" onClick={()=>select((index+count-1)%count)}><ChevronLeft size={17}/></button>}
        {count>1 ? <select aria-label="Select drawing sheet" value={index} onChange={e=>select(Number(e.target.value))}>
          {sheets.map((title,i)=><option key={title} value={i}>{two(i+1)} / {two(count)} · {title}</option>)}
        </select> : <span>{sheets[0]}</span>}
        {count>1 && <button className="round" aria-label="Next sheet" onClick={()=>select((index+1)%count)}><ChevronRight size={17}/></button>}
        <a className="plain-link" href={page} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={15}/></a>
      </figcaption>
    </figure>
  </section>
}

export default function ProjectStory({p}) {
  const {basePath} = useRouter()
  const players = useRef([])
  const info = showcase(p)
  if (!info) return null
  const {name, film, split, concept, title, seconds=9} = info
  const section = info.key==='holder'
  const root = basePath + (p.exploded ? '/ic360/' : info.root)
  const map = root + (p.exploded ? 'exploded-map.jpg' : 'map.webp')
  const films = [
    [p.exploded?'product':'film',concept?'Concept film':'Product film',root+(p.exploded?'cover':'film')+'.webp',seconds,film],
    [p.exploded?'assembly':'map',section?'Section study':concept?'Exploded schematic':'Exploded assembly',map,p.exploded?19:(info.mapSeconds || 8),split],
  ]
  return <>
    <section className="ic-block" id="films">
      <span className="eyebrow">{concept?'Animation · Concept schematics':'Animation'}</span>
      <h2>{name} in motion</h2>
      {concept && <p className="story-disclaimer">These illustrations explain the project brief. The original CAD model is unavailable.</p>}
      <div className="ic-films">
        {films.map(([key,label,poster,duration,caption],i)=><figure key={key}>
          <video ref={el=>players.current[i]=el} playsInline controls preload="none" aria-label={label}
            onPlay={()=>players.current[1-i]?.pause()} poster={poster} src={root+key+'.mp4'}>
            <a href={root+key+'.mp4'}>Open {label}</a>
          </video>
          <figcaption><h3>{label}</h3><span className="mono">00:{two(duration)}</span></figcaption>
          <p>{caption}</p>
        </figure>)}
      </div>
    </section>
    <section className="ic-block ic-map" id="exploded">
      <div>
        <span className="eyebrow">{section?'Section view':concept?'Exploded schematic':'Exploded view'}</span>
        <h2>{title}</h2>
        {(info.body || [info.intro,p.dfa]).map(line=><p key={line}>{line}</p>)}
        <a href={map} target="_blank" rel="noreferrer" className="plain-link">Open labelled {section?'section':'drawing'} <ArrowUpRight size={17}/></a>
      </div>
      <a href={map} target="_blank" rel="noreferrer">
        <img loading="lazy" width="1280" height="720" src={map} alt={name+' · '+split}/>
      </a>
    </section>
    {info.key==='temptech' && <><TemptechStudio/><TemptechTools/></>}
    <DrawingSheets p={p} info={info}/>
    <Production id={info.key}/>
  </>
}
