import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, Box, Download, FileText } from 'lucide-react'

export const route = (p) => '/portfolio/' + p.id
export function useAssets(p) {
  return (
    useRouter().basePath + (p.machine ? '/motion/' + p.machine : '/studies/' + p.code.toLowerCase()) + '/'
  )
}
export function Card({ project: p }) {
  const root = useAssets(p)
  return (
    <Link className="study-card" href={route(p)}>
      <div className={'float-image' + (p.machine ? ' machine-art' : '')}>
        <img
          width="1600"
          height="1200"
          loading="lazy"
          alt=""
          src={root + (p.machine ? 'hero.webp' : 'studio.webp')}
        />
        <span className="mono">
          {p.code} / {p.sector}
        </span>
        <Box size={19} aria-label="3D model" />
      </div>
      <div className="card-heading">
        <h3>{p.title}</h3>
        <ArrowUpRight />
      </div>
      <p>{p.process}</p>
    </Link>
  )
}
export function Pack({ project: p }) {
  const root = useAssets(p)
  return (
    <div className="pack">
      <a className="action dark" download href={root + p.code.toLowerCase() + '-rev-a.zip'}>
        <Download size={17} /> Build pack <small>ZIP · {p.packMB.toFixed(1)} MB</small>
      </a>
      <a className="action secondary-action" href={root + 'guide.pdf'} target="_blank" rel="noreferrer">
        <FileText size={17} /> Build guide <small>PDF · {p.sheets} pages</small>
      </a>
    </div>
  )
}
