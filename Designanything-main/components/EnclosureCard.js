import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, Download, FileText } from 'lucide-react'
import project from '../utils/ic360.json'
import { route } from './Study'

export function EnclosureCard({list = false}) {
  const {basePath} = useRouter()
  return <Link href={route(project)} className={'ic-feature' + (list ? ' compact' : '')}>
    <img src={basePath+project.heroImage} alt="" loading="lazy" width="1200" height="900"/>
    <div>
      <span className="eyebrow">Sheet metal · P03</span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <span className="ic-discover">Explore the enclosure <ArrowUpRight size={18}/></span>
    </div>
  </Link>
}

export function EnclosureFiles() {
  const {basePath} = useRouter()
  return <div className="pack ic-files">
    <a className="action dark" href={basePath+project.drawingUrl} download>
      <FileText size={17}/> Drawings <small>PDF · 6 sheets</small>
    </a>
    <a className="action secondary-action" href={basePath+project.stepUrl} download>
      <Download size={17}/> Assembly <small>STEP · 9.8 MB</small>
    </a>
  </div>
}

export function EnclosureDownload() {
  const {basePath} = useRouter()
  return <section id="ic360">
    <Link href={route(project)}>
      <img src={basePath+'/ic360/studio1-tn.webp'} width="140" height="105" alt="" />
      <div>
        <span className="mono">P03 · Electronic enclosures</span>
        <h3>{project.title}</h3>
        <p className="ic-status">Unpowered prototype · Panel cutouts on hold</p>
      </div>
    </Link>
    <EnclosureFiles/>
  </section>
}
