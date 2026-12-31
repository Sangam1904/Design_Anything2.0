import Link from 'next/link'
import {useRouter} from 'next/router'
import {useRef,useState} from 'react'
import {ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Download} from 'lucide-react'
import Layout from '../../../components/Layout'
import ProjectGallery from '../../../components/ProjectGallery'
import TemptechTools from '../../../components/TemptechTools'
import {collections,collectionDetail} from '../../../utils/collections'

export function getStaticPaths(){
  return {paths:collections.map(p=>({params:{id:p.group,item:p.slug}})),fallback:false}
}

export function getStaticProps({params}){
  const current=collections.find(p=>p.group===params.id && p.slug===params.item)
  if(!current) return {notFound:true}
  const siblings=collections.filter(p=>p.family===current.family).map(({id,title})=>({id,title}))
  return {props:{p:collectionDetail(current),siblings}}
}

const href=id=>'/portfolio/'+id+'/'
const two=n=>String(n).padStart(2,'0')

function Drawings({p,basePath}){
  const [index,setIndex]=useState(0)
  const {page,preview}=p.sheets[index]
  const count=p.sheets.length
  const doc=basePath+p.drawings+'#page='+page
  const tool=p.key==='moulds'
  return <section id="drawings" className="ic-block ic-map story-sheets">
    <div>
      <span className="eyebrow">Design review · {two(count)} sheets</span>
      <h2>{tool?'Tool sections':p.animated?'Reference drawings':'Manufacturing drawings'}</h2>
      <p>{tool?'Pages 14–19 of the tooling report show the cross sections of the four housing tools, battery door and key blank.':
        p.animated?'The gallery shows the two shell halves for this meter, the shared battery door and four keys. The full PDF covers both meters.':
        'Review the sheet set alongside the STEP geometry and bill of materials. Dimensions and fits need confirmation before manufacture.'}</p>
      <div className="collection-files">
        {p.files.map(([url,label])=><a key={url} href={basePath+url} download><Download size={16}/>{label}</a>)}
      </div>
    </div>
    <figure>
      <a href={doc} target="_blank" rel="noreferrer">
        <img className="collection-image" src={basePath+preview} loading="lazy" alt={p.title+' drawing · PDF page '+page}/>
      </a>
      <figcaption>
        <button className="round" aria-label="Previous sheet" onClick={()=>setIndex((index+count-1)%count)}><ChevronLeft size={17}/></button>
        <select aria-label="Select drawing sheet" value={index} onChange={e=>setIndex(Number(e.target.value))}>
          {p.sheets.map((s,i)=><option key={s.page} value={i}>Sheet {two(i+1)} · PDF {two(s.page)}</option>)}
        </select>
        <button className="round" aria-label="Next sheet" onClick={()=>setIndex((index+1)%count)}><ChevronRight size={17}/></button>
        <a className="plain-link" href={doc} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={15}/></a>
      </figcaption>
    </figure>
  </section>
}

export default function CollectionItem({p,siblings}){
  const {basePath}=useRouter()
  const video=useRef([])
  const map=basePath+p.galleryViews.studio[p.animated?5:3].src
  const tool=p.key==='moulds'
  const next=siblings[(siblings.findIndex(s=>s.id===p.id)+1)%siblings.length]
  const anchor=p.family.toLowerCase().replaceAll(' ','-')
  const films=[
    ['film',tool?'Mould cycle':'Product film',basePath+p.galleryViews.studio[0].src],
    ['explosion','Exploded assembly',map],
  ]
  return <Layout title={p.title} description={p.description} canonicalPath={href(p.id)} ogImage={p.cardImage}>
    <div className="wrap project-page">
      <Link href={'/portfolio/#'+anchor} className="plain-link"><ArrowLeft size={17}/> {p.family}</Link>
      <div className="detail-grid">
        <ProjectGallery p={p} key={p.id}/>
        <div className="project-copy">
          <span className="eyebrow">{p.family} · {p.category}</span>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <dl>
            <div><dt>Design</dt><dd>{p.focus}</dd></div>
            <div><dt>Specification</dt><dd>{p.spec}</dd></div>
          </dl>
          <nav className="ic-jumps story-links" aria-label="Project sections">
            <a href="#films">Watch films ↓</a>
            <a href="#exploded">Exploded view ↓</a>
            {tool && <a href="#tooling">Mould cycles ↓</a>}
            <a href="#drawings">Drawings &amp; files ↓</a>
          </nav>
          <div className="model-note">
            <h3>{p.family} collection</h3>
            <nav className="collection-nav" aria-label="Related projects">
              {siblings.map(s=><Link key={s.id} href={href(s.id)} aria-current={s.id===p.id?'page':undefined}>{s.title}</Link>)}
            </nav>
          </div>
        </div>
      </div>
      <section id="films" className="ic-block">
        <span className="eyebrow">Animation</span>
        <h2>{p.title} in motion</h2>
        <div className="ic-films">
          {films.map(([name,title,poster],i)=><figure key={p.id+name}>
            <video ref={el=>video.current[i]=el} aria-label={title} playsInline controls preload="none" poster={poster}
              onPlay={()=>video.current[1-i]?.pause()} src={basePath+p.prefix+name+'.mp4'}/>
            <figcaption><h3>{title}</h3><span className="mono">00:{two(p[name])}</span></figcaption>
          </figure>)}
        </div>
      </section>
      <section id="exploded" className="ic-block ic-map collection-exploded">
        <div>
          <span className="eyebrow">Exploded view</span>
          <h2>{p.inside}</h2>
          <p>{p.detail}</p>
          <a className="plain-link" href={map} target="_blank" rel="noreferrer">Open exploded view <ArrowUpRight size={16}/></a>
        </div>
        <a href={map} target="_blank" rel="noreferrer"><img className="collection-image" src={map} loading="lazy" alt={p.title+' separated components'}/></a>
      </section>
      {tool && <TemptechTools/>}
      <Drawings key={p.id} p={p} basePath={basePath}/>
      <Link className="next-project" href={href(next.id)}><span className="mono">Next project</span><h3>{next.title}</h3><ArrowUpRight/></Link>
    </div>
  </Layout>
}
