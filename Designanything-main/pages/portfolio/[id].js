import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowLeft, ArrowUpRight, Box, Link2, Maximize2, Minimize2 } from 'lucide-react'
import Layout from '../../components/Layout'
import { Pack, route, useAssets } from '../../components/Study'
import { getProjectById, getAllProjects } from '../../utils/projectData'

const Viewer = dynamic(() => import('../../components/AssemblyViewer'), { ssr: false })
const modes = [
  ['hero', 'Assembly'],
  ['reverse', 'Rear'],
  ['exploded', 'Exploded'],
  ['3d', '3D view'],
]

export function getStaticPaths() {
  return { paths: getAllProjects().map((p) => ({ params: { id: p.id } })), fallback: false }
}
export function getStaticProps({ params }) {
  const list = getAllProjects()
  const project = getProjectById(params.id)
  const { title, id } = list[(list.indexOf(project) + 1) % list.length]
  return { props: { project, next: { title, id } } }
}

function Gallery({ p }) {
  const root = useAssets(p)
  const { query } = useRouter()
  const [view, setView] = useState('hero')
  const [error, setError] = useState(false)
  const [big, setBig] = useState(false)
  useEffect(() => {
    setView(query.view === '3d' ? '3d' : 'hero')
  }, [query.view])
  useEffect(() => {
    if (!big) return
    const close = (e) => {
      if (e.key === 'Escape') setBig(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [big])
  const failed = useCallback(() => {
    setView('hero')
    setError(true)
  }, [])
  return (
    <div className={'project-gallery' + (big ? ' expanded' : '')}>
      <div className="stage">
        {view === '3d' ? (
          <Viewer project={p} onError={failed} />
        ) : (
          <img
            key={view}
            src={root + view + '.webp'}
            width="1600"
            height="1200"
            alt={p.title + ' · ' + modes.find((m) => m[0] === view)[1]}
          />
        )}
        <button
          className="round enlarge"
          aria-label={big ? 'Exit full screen' : 'Full screen'}
          onClick={() => setBig(!big)}
        >
          {big ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      </div>
      <div className="switcher">
        {modes.map(([mode, name]) => (
          <button
            key={mode}
            aria-pressed={view === mode}
            onClick={() => {
              setError(false)
              setView(mode)
            }}
          >
            {mode === '3d' && <Box size={16} />}
            {name}
          </button>
        ))}
      </div>
      {view === '3d' && (
        <p className="hint">Drag to rotate · Scroll or pinch to zoom · Select a part to highlight it</p>
      )}
      {error && (
        <p role="status" className="hint">
          3D is unavailable. Use the renders or{' '}
          <a href={root + 'model.glb'} download>
            download the GLB
          </a>
          .
        </p>
      )}
    </div>
  )
}

function Project({ p }) {
  const [shared, setShared] = useState('')
  const root = useAssets(p)
  async function share() {
    const url = location.href.split('?')[0]
    try {
      await navigator.clipboard.writeText(url)
      setShared('Link copied')
    } catch {
      setShared(url)
    }
  }
  return (
    <>
      <div className="detail-grid">
        <Gallery p={p} />
        <div className="project-copy">
          <span className="eyebrow">
            {p.code} / {p.sector} · Prototype
          </span>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <dl>
            {[
              ['Envelope', p.envelope],
              ['Assembly', p.pieces + ' pieces'],
              ['Process', p.process],
              ['Software', p.software],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Pack project={p} />
          <p className="hint">
            Includes STEP, STL, CAD source, GLB, drawings and parts list. Physical testing is pending.
          </p>
          <button className="plain-link" onClick={share}>
            <Link2 size={17} />
            {shared || 'Copy project link'}
          </button>
        </div>
      </div>
      <div className="engineering">
        <div>
          <h2>Design brief</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <h2>{p.metric}</h2>
          <span className="mono">{p.metricLabel}</span>
          <p>{p.calc}</p>
        </div>
      </div>
      <div className="engineering">
        <img
          src={root + 'exploded.webp'}
          width="1600"
          height="1200"
          alt={'Exploded view of ' + p.title}
          loading="lazy"
        />
        <div>
          <h3>Design for manufacture</h3>
          <p>{p.dfm}</p>
          <h3>Design for assembly</h3>
          <p>{p.dfa}</p>
        </div>
      </div>
      <div className="technical">
        <h2>Build notes</h2>
        <details open>
          <summary>Bill of materials</summary>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Part</th>
                <th>Material</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {p.bom.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <details>
          <summary>Tools and assembly</summary>
          <p>{p.tools}</p>
          <ol>
            {p.assembly.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </details>
        <details>
          <summary>First-article checks</summary>
          <ol>
            {p.checks.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </details>
      </div>
    </>
  )
}

export default function Detail({ project: p, next }) {
  return (
    <Layout
      title={p.title}
      description={p.description}
      canonicalPath={route(p)}
      ogImage={p.heroImage || undefined}
    >
      <div className="wrap project-page">
        <Link href="/portfolio" className="plain-link">
          <ArrowLeft size={17} /> All projects
        </Link>
        {p.code ? (
          <Project key={p.id} p={p} />
        ) : (
          <div className="legacy">
            <span className="eyebrow">
              {p.category} · {p.year}
            </span>
            <h1>{p.title}</h1>
            <p className="lead">{p.description}</p>
            <h3>Scope of work</h3>
            <ul>
              {p.technicalDetails.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              {p.client} · {p.software} · {p.timeline.duration}
            </p>
          </div>
        )}
        <Link href={route(next)} className="next-project">
          <span className="mono">Next project</span>
          <h3>{next.title}</h3>
          <ArrowUpRight />
        </Link>
      </div>
    </Layout>
  )
}
