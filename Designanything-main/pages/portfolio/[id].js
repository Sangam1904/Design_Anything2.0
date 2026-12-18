import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowLeft, ArrowUpRight, Box, Link2, Maximize2, Minimize2 } from 'lucide-react'
import Layout from '../../components/Layout'
import { Pack, route, useAssets } from '../../components/Study'
import { getProjectById, getAllProjects } from '../../utils/projectData'

const MachineViewer = dynamic(() => import('../../components/MachineViewer'), {
  ssr: false,
  loading: () => <span className="loading">Loading motion…</span>,
})
const Viewer = dynamic(() => import('../../components/AssemblyViewer'), { ssr: false })
const studyModes = [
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
  const modes = p.machine
    ? [
        ['hero', 'Studio'],
        ['detail', 'Detail'],
        ['cad', 'CAD'],
        ...(p.machine === 'lift' ? [['fea', 'ANSYS']] : []),
        ['3d', '3D motion'],
        ['film', 'Film'],
      ]
    : studyModes

  const root = useAssets(p)
  const { query } = useRouter()
  const [view, setView] = useState('hero')
  const [error, setError] = useState(false)
  const [big, setBig] = useState(false)
  useEffect(() => {
    setView(query.view === '3d' ? '3d' : query.view === 'film' && p.machine ? 'film' : 'hero')
  }, [query.view, p.machine])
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
        {view === 'film' ? (
          <video
            className="study-film"
            autoPlay
            muted
            playsInline
            loop
            controls
            preload="metadata"
            poster={root + 'hero.webp'}
            aria-label={p.title + ' motion study'}
            src={root + 'film.mp4'}
          />
        ) : view === '3d' ? (
          p.machine ? (
            <MachineViewer project={p} onError={failed} />
          ) : (
            <Viewer project={p} onError={failed} />
          )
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
      <div className={'switcher' + (p.machine ? ' motion-switch' : '')}>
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
      {p.machine && (
        <p className="hint">
          {
            {
              hero: 'Blender Cycles · Assembly render',
              detail: 'Blender Cycles · Detail render',
              cad: ['delta', 'test', 'gantry'].includes(p.machine)
                ? 'Technical view from simplified SOLIDWORKS geometry'
                : 'SOLIDWORKS · Original assembly view',
              fea: 'ANSYS · Total displacement on the undeformed surface',
              film: '12-second motion study · Silent',
              '3d': 'Drag to orbit · Pinch or scroll to zoom · Scrub to inspect a position',
            }[view]
          }
        </p>
      )}
      {view === '3d' && !p.machine && (
        <p className="hint">Drag to rotate · Scroll or pinch to zoom · Select a part to highlight it</p>
      )}
      {error && p.machine && (
        <p className="hint" role="status">
          Interactive 3D is unavailable.{' '}
          <button
            className="plain-link"
            onClick={() => {
              setError(false)
              setView('film')
            }}
          >
            Watch the film
          </button>
        </p>
      )}
      {error && !p.machine && (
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

function Machine({ p }) {
  const root = useAssets(p)
  return (
    <>
      <div className="detail-grid">
        <Gallery p={p} />
        <div className="project-copy">
          <span className="eyebrow">
            {p.code} / {p.sector}
          </span>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <dl>
            {[
              ['CAD reference', p.envelope],
              ['Mechanism', p.process],
              ['Software', p.software],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="pack">
            <a className="action dark" download={p.id + '.mp4'} href={root + 'film.mp4'}>
              Download film <small>MP4 · 12 s</small>
              <ArrowUpRight size={16} />
            </a>
            <a
              className="action secondary-action"
              target="_blank"
              rel="noreferrer"
              href={root + 'hero.webp'}
            >
              Full render <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="hint">
            Simplified presentation assembly. Motion and finishes are illustrative. Dimensions refer to the
            CAD model.
          </p>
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
      {p.machine === 'lift' && (
        <div className="engineering">
          <a target="_blank" rel="noreferrer" href={root + 'fea.webp'}>
            <img
              src={root + 'fea.webp'}
              alt="Displacement increases from the sleeve to the free tip"
              width="1600"
              height="1200"
              loading="lazy"
            />
          </a>
          <div>
            <span className="eyebrow">ANSYS · Static structural</span>
            <h2>0.163 µm</h2>
            <span className="mono">Peak total displacement</span>
            <p>
              The free end shows the largest displacement in the saved load case. The contour maps nodal
              displacement onto the original surface at the seventh and final substep. The axial motion
              above is a separate study.
            </p>
            <p>
              Post-processed from an archived solution with 2,515,549 nodes and 1,912,909 elements. The
              solver reported an ignored shape-check command, inactive shape checking and missing material
              data for material 29. Review the mesh, loads and material assignments before drawing
              conclusions about performance.
            </p>
          </div>
        </div>
      )}
      <div className="engineering">
        <img
          src={root + 'detail.webp'}
          width="1600"
          height="1200"
          alt={p.title + ' assembly detail'}
          loading="lazy"
        />
        <div>
          <h3>Design for manufacture</h3>
          <p>{p.dfm}</p>
          <h3>Assembly and verification</h3>
          <p>{p.dfa}</p>
        </div>
      </div>
    </>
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
        {p.machine ? (
          <Machine key={p.id} p={p} />
        ) : p.code ? (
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
