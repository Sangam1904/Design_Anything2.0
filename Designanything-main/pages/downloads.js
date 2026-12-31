import {ReviewFiles} from '../components/Production'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Layout from '../components/Layout'
import { Pack, route } from '../components/Study'
import { EnclosureDownload } from '../components/EnclosureCard'
import {getAllProjects} from '../utils/projectData'
import {showcase} from '../utils/showcase'
import studies from '../utils/studies.json'
import {collections,collectionDetail} from '../utils/collections'

export default function Downloads() {
  const { basePath } = useRouter()
  return (
    <Layout
      title="Downloads"
      description="Prototype CAD assemblies, part drawings, build instructions and inspection checklists."
    >
      <div className="wrap section-space">
        <span className="eyebrow">Studio library</span>
        <h1>Downloads</h1>
        <p className="lead">
          Browse the IC360 drawings, prototype build packs and visual reference sheets. These designs are for review and await physical testing.
        </p>
        <a className="action dark book-link" href={basePath+'/Design-Anything.pdf'} download>Download portfolio PDF</a>
        <div className="downloads">
          <EnclosureDownload/>
          {collections.map(item=>{
            const p=collectionDetail(item)
            return <section key={p.id}>
              <Link href={route(p)+'#drawings'}>
                <img src={basePath+p.cardImage} width="140" height="105" alt="" loading="lazy"/>
                <div><span className="mono">{p.family}</span><h3>{p.title}</h3></div>
              </Link>
              <div className="pack">
                {p.files.map(([src,label])=><a key={src} className="plain-link" href={basePath+src} download>{label}</a>)}
              </div>
            </section>
          })}
          {studies.map((p) => (
            <section key={p.id}>
              <Link href={route(p)}>
                <img
                  src={basePath + '/showcase/' + p.code.toLowerCase() + '/hero.webp'}
                  alt=""
                  loading="lazy"
                  width="140"
                  height="105"
                />
                <div>
                  <span className="mono">
                    {p.code} · {p.sector}
                  </span>
                  <h3>{p.title}</h3>
                </div>
              </Link>
              <div><Pack project={p} /><a className="plain-link" href={basePath+showcase(p).pdf} download>Part drawings · PDF</a></div>
            </section>
          ))}
          <h2 className="ref-heading">Reference sheets</h2>
          <p>For design review only. Check the drawing notes and revision before using any dimensions.</p>
          {getAllProjects().filter(p=>showcase(p)?.reference).map(p=>{
            const info = showcase(p)
            return <section key={p.id}>
              <Link href={route(p)+'#drawings'}>
                <img loading="lazy" src={basePath+info.root+'film.webp'} width="140" height="79" alt=""/>
                <div>
                  <span className="mono">{info.concept?'Concept schematic':'Model reference'}</span>
                  <h3>{p.title}</h3>
                </div>
              </Link>
              <div className="pack"><a className="action secondary-action" download href={basePath+info.pdf}>
                Reference PDF <small>{info.sheets.length} {info.sheets.length===1?"sheet":"sheets"}</small>
              </a>{p.stepUrl && <a className="action dark" download href={basePath+p.stepUrl}>Assembly STEP <small>ZIP</small></a>}<ReviewFiles compact id={info.key}/></div>
            </section>
          })}
        </div>
      </div>
    </Layout>
  )
}
