import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, Box, Play } from 'lucide-react'
import { route } from './Study'

export default function ModelCards({ projects, list = false }) {
  const { basePath } = useRouter()
  const products = ['Product models','Product engineering','Furniture','Solar Structure Design'].includes(projects[0]?.family)
  return <div className={'model-cards' + (products ? ' products' : '') + (list ? ' rows' : '')}>
    {projects.map(p => (
      <Link key={p.id} href={route(p)} className="model-card">
        <div className={'model-cover'+(p.cardImage || (!p.asset && p.heroImage)?' collection-cover':'')}>
          <img loading="lazy" width="1320" height="990" src={basePath + (p.cardImage || p.heroImage || '/gallery/' + p.asset + '/studio.webp')} alt="" />
          <span className="mono">{p.animated ? <Play size={12} fill="currentColor" /> : <Box size={14} />} {p.animated ? '3D motion' : '3D'}</span>
        </div>
        <div className="model-label">
          <div><h3>{p.title}</h3><p>{p.focus}</p></div>
          <ArrowUpRight size={20} />
        </div>
      </Link>
    ))}
  </div>
}
