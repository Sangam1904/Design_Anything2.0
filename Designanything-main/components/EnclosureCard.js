import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight } from 'lucide-react'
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
