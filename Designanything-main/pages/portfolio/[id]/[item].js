import Link from 'next/link'
import {useRouter} from 'next/router'
import {useRef,useState} from 'react'
import {ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react'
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
  if(current.group==='solar') siblings.push({id:'solar-tree',title:'Solar tree'})
  return {props:{p:collectionDetail(current),siblings}}
}

const href=id=>'/portfolio/'+id+'/'
const two=n=>String(n).padStart(2,'0')

function Drawings({p,basePath}){
  const [index,setIndex]=useState(0)
  const [group,setGroup]=useState('sheets')
  const pages=p[group]
  const {page,preview,label}=pages[index]
  const count=pages.length
  const doc=basePath+preview
  const tool=p.key==='moulds'
  return <section id="drawings" className="ic-block ic-map story-sheets">
    <div>
      <span className="eyebrow">Design review · {two(count)} {group==='drafting'?'views':group==='sop'?'pages':'sheets'}</span>
      <h2>{p.group==='solar'?'Solar layout drawings':p.sop?'Drawings and inspection':tool?'Tool sections':p.animated?'Reference drawings':'Manufacturing drawings'}</h2>
      {p.group==='solar' ? <><p>{p.sheetNote}</p><p>For design review only. Not for construction.</p></> : p.sop ? <>
        <div className="review-sets" role="group" aria-label="Review documents">
          {[['sheets','Drawings & BOM'],['drafting','SOLIDWORKS drawings'],['sop','Inspection plan']].map(([key,title])=>
            <button key={key} aria-pressed={group===key} onClick={()=>{setGroup(key);setIndex(0)}}>{title}<span className="mono">{two(p[key].length)}</span></button>)}
        </div>
        <p>{group==='sheets'?'Five assembly sheets, two bill of materials sheets and 31 component sheets. Dimensions are nominal and for engineering review only.':
          group==='drafting'?'The carrier and full assembly in the SOLIDWORKS drawing workspace. See the drawing set for dimensions.':
          'The proposed build sequence covers first-article preparation, assembly checks and a final inspection record.'}</p>
      </> : <p>{tool?'Six sections show the cross sections of the four housing tools, battery door and key blank.':
        p.animated?'The gallery shows the two shell halves for this meter, the shared battery door and four keys. The full PDF covers both meters.':
        'Review the sheet set alongside the STEP geometry and bill of materials. Dimensions and fits need confirmation before manufacture.'}</p>}

    </div>
    <figure>
      <a href={doc} target="_blank" rel="noreferrer">
        <img className="collection-image" src={doc} loading="lazy" alt={p.title+' · '+(label || 'Drawing sheet '+page)}/>
      </a>
      <figcaption>
        <button className="round" aria-label="Previous sheet" onClick={()=>setIndex((index+count-1)%count)}><ChevronLeft size={17}/></button>
        <select aria-label="Select drawing sheet" value={index} onChange={e=>setIndex(Number(e.target.value))}>
          {pages.map((s,i)=><option key={s.page} value={i}>{s.label?two(i+1)+' / '+s.label:'Sheet '+two(i+1)+' / '+two(count)}</option>)}
        </select>
        <button className="round" aria-label="Next sheet" onClick={()=>setIndex((index+1)%count)}><ChevronRight size={17}/></button>
        <a className="plain-link" href={doc} target="_blank" rel="noreferrer">Enlarge preview <ArrowUpRight size={15}/></a>
      </figcaption>
    </figure>
  </section>
}

export default function CollectionItem({p,siblings}){
  const {basePath}=useRouter()
  const video=useRef([])
  const furniture=p.group==='furniture'
  const solar=p.group==='solar'
  const singleFilm=furniture || solar
  const map=singleFilm ? null : basePath+p.galleryViews.studio[p.explodedIndex ?? (p.animated?5:3)].src
  const tool=p.key==='moulds'
  const next=siblings[(siblings.findIndex(s=>s.id===p.id)+1)%siblings.length]
  const anchor=p.family.toLowerCase().replaceAll(' ','-')
  const films=[
    ['film',tool?'Mould cycle':'Product film',basePath+p.galleryViews.studio[0].src],
    ['explosion','Exploded assembly',map],
  ]
  if(p.functions) films.push(['functions','Doors, steering and brakes',basePath+p.galleryViews.studio[1].src])
  return <Layout title={p.title} description={p.description} canonicalPath={href(p.id)} ogImage={p.cardImage}>
    <div className="wrap project-page" data-project={p.key}>
      <Link href={'/portfolio/#'+anchor} className="plain-link"><ArrowLeft size={17}/> {p.family}</Link>
      <div className="detail-grid">
        <ProjectGallery p={p} key={p.id}/>
        <div className="project-copy">
          <span className="eyebrow">{p.family} · {solar?p.status:furniture?p.key.toUpperCase():p.category}</span>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <dl>
            {(p.facts || [['Design',p.focus],[furniture?'Model size (W × D × H)':'Specification',p.spec]])
              .map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            {p.key==='p11' && <div><dt>Release</dt><dd>P11 · Rev C · Engineering review only</dd></div>}
          </dl>
          <nav className="ic-jumps story-links" aria-label="Project sections">
            <a href="#films">{singleFilm?'Watch film':'Watch films'} ↓</a>
            {solar && <a href="#drawings">Layout drawings ↓</a>}
            {!singleFilm && <>
            <a href="#exploded">Exploded view ↓</a>
            {tool && <a href="#tooling">Mould cycles ↓</a>}
            <a href="#drawings">{p.sop?'Drawings & BOM':'Drawings'} ↓</a>
            </>}
          </nav>
          <div className="model-note">
            <h3>{p.family} collection</h3>
            <nav className="collection-nav" aria-label="Related projects">
              {siblings.map(s=><Link key={s.id} href={href(s.id)} aria-current={s.id===p.id?'page':undefined}>{s.title}</Link>)}
            </nav>
          </div>
        </div>
      </div>
      {singleFilm ? (
        <section id="films" className="ic-block ic-map furniture-film">
          <div>
            <span className="eyebrow">{solar?'Roof orbit':'Product film'} · 00:{two(p.film)}</span>
            <h2>{p.inside}</h2>
            <p>{p.detail}</p>
          </div>
          <video key={p.id} aria-label={p.title+(solar?' roof orbit':' product film')} playsInline controls controlsList="nodownload"
            preload="none" poster={basePath+p.cardImage} src={basePath+p.root+'film.mp4'}/>
        </section>
      ) : <>
      <section id="films" className="ic-block">
        <span className="eyebrow">Animation</span>
        <h2>{p.title} in motion</h2>
        <div className="ic-films">
          {films.map(([name,title,poster],i)=><figure key={p.id+name}>
            <video ref={el=>video.current[i]=el} aria-label={title} playsInline controls controlsList="nodownload" preload="none" poster={poster}
              onPlay={e=>video.current.forEach(player=>{if(player!==e.currentTarget) player?.pause()})} src={basePath+p.prefix+name+'.mp4'}/>
            <figcaption><h3>{title}</h3><span className="mono">00:{two(p[name])}</span></figcaption>
          </figure>)}
        </div>
        {p.key==='p11' && <p className="galley-caption">The films use staged CAD motion and a concept cabin. Cabin fit and payload capacity have not been verified.</p>}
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
      {p.key==='p11' && <section className="ic-block ic-map collection-exploded">
        <div>
          <span className="eyebrow">SOLIDWORKS · Motion study</span>
          <h2>How the parking linkage moves</h2>
          <p>In the rolling configuration, the forks swivel and the wheels turn independently. In the parked configuration, the yoke drops 3 mm and the model locks all four forks and eight wheels.</p>
          <p>The CAD checks found no overlaps at the sampled positions. Brake holding force, axle retention and latch engagement still need physical validation. The trolley has no production or flight approval.</p>
        </div>
        <a href={basePath+p.galleryViews.studio[5].src} target="_blank" rel="noreferrer"><img className="collection-image" loading="lazy" src={basePath+p.galleryViews.studio[5].src} alt="Parking yoke, pedals and twin-wheel caster modules"/></a>
      </section>}
      </>}
      {!furniture && <Drawings key={p.id} p={p} basePath={basePath}/>}
      <Link className="next-project" href={href(next.id)}><span className="mono">Next project</span><h3>{next.title}</h3><ArrowUpRight/></Link>
    </div>
  </Layout>
}
