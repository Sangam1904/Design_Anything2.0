import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowLeft, ArrowUpRight, Box, Link2, Maximize2, Minimize2 } from 'lucide-react'
import ProjectStory, {StoryLinks} from '../../components/ProjectStory'
import EnclosureDetail from '../../components/EnclosureDetail'
import ProjectGallery from '../../components/ProjectGallery'
import { projectGallery } from '../../utils/projectGallery'
import ModelDetail from '../../components/ModelDetail'
import Layout from '../../components/Layout'
import DesignCheck from '../../components/DesignCheck'
import { Pack, route, useAssets } from '../../components/Study'
import { getProjectById, getAllProjects } from '../../utils/projectData'

const MachineViewer = dynamic(() => import('../../components/MachineViewer'), {
  ssr: false,
  loading: () => <span className="loading">Loading motion…</span>,
})

export function getStaticPaths() {
  return { paths: getAllProjects().map((p) => ({ params: { id: p.id } })), fallback: false }
}
export function getStaticProps({ params }) {
  const list = getAllProjects()
  const project = getProjectById(params.id)
  const { title, id } = list[(list.indexOf(project) + 1) % list.length]
  const page = project.machine ? project : { ...project, galleryViews: projectGallery(project) }
  return { props: { project:page, next: { title, id } } }
}

function MachineGallery({ p }) {
  const modes = [
        ['hero', 'Studio'],
        ['detail', 'Detail'],
        ['cad', 'CAD'],
        ...(p.machine === 'lift' ? [['fea', 'ANSYS']] : []),
        ...(p.analysis || []).map(({ key, label }) => [key, label]),
        ['3d', '3D motion'],
        ['film', 'Film'],
      ]

  const [alternate, setAlternate] = useState(false)
  const assets = useAssets(p)
  const picked = alternate && p.machine === 'robot' ? { ...p, machine: 'sweep', azimuth: 25 } : p
  const root = useAssets(picked)
  const { query } = useRouter()
  useEffect(() => {
    setAlternate(query.study === 'sweep')
  }, [query.study])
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
          <MachineViewer key={root} project={picked} onError={failed} />
        ) : (
          <img
            key={root + view}
            src={(view === 'cad' ? assets : root) + view + '.webp'}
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
      {p.machine === 'robot' && (
        <div className="switcher study-choice" role="group" aria-label="C2 motion study">
          {['01 · Folded reach', '02 · Station sweep'].map((name, i) => (
            <button
              key={name}
              aria-pressed={alternate === Boolean(i)}
              onClick={() => {
                setAlternate(Boolean(i))
                setError(false)
                if (view === 'cad') setView('3d')
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {p.machine && (
        <p className="hint">
          {
            {
              hero: 'Blender Cycles · Assembly render',
              detail: 'Blender Cycles · Detail render',
              flow: 'Computed relative air speed · Stationary 2D section',
              heat: 'Computed temperature · Assumed cold surfaces at 23 °C',
              cad: ['delta', 'gear', 'gantry', 'grip', 'c3', 'aero'].includes(p.machine)
                ? 'Technical view from simplified SOLIDWORKS geometry'
                : 'SOLIDWORKS · Source model',
              fea: 'ANSYS · Total displacement on the undeformed surface',
              film: '12-second motion study · Silent',
              '3d': 'Drag to orbit · Pinch or scroll to zoom · Scrub to inspect a position',
            }[view]
          }
        </p>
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
    </div>
  )
}

function Machine({ p }) {
  const root = useAssets(p)
  return (
    <>
      <div className="detail-grid">
        <MachineGallery p={p} />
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
              {p.machine === 'robot' ? 'Folded reach' : 'Download film'} <small>MP4 · 12 s</small>
              <ArrowUpRight size={16} />
            </a>
            {p.machine === 'robot' && (
              <a
                className="action dark"
                href={root.replace('/robot/', '/sweep/') + 'film.mp4'}
                download="c2-station-sweep.mp4"
              >
                Station sweep <small>MP4 · 12 s</small>
                <ArrowUpRight size={16} />
              </a>
            )}
            <div className="study-files">
              <a
                className="action secondary-action"
                target="_blank"
                rel="noreferrer"
                href={root + 'hero.webp'}
              >
                Full render <ArrowUpRight size={16} />
              </a>
              {p.machine !== 'headset' && (
                <a
                  className="action secondary-action"
                  href={root + 'arrangement.pdf'}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={p.title + ' first-angle A3 reference drawing'}
                >
                  First angle <small>A3 · PDF</small>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
          <p className="hint">
            Simplified presentation assembly. Motion and finishes are illustrative. Dimensions refer to the
            CAD model.
          </p>
        </div>
      </div>
      <div className="engineering">
        <div>
          <span className="mono chapter">01 / Requirements</span><h2>Design brief</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <span className="mono chapter">02 / Calculation</span><h2>{p.metric}</h2>
          <span className="mono">{p.metricLabel}</span>
          <p>{p.calc}</p>
        </div>
      </div>
      {p.analysis?.map(({ key, title, text }) => (
        <section className="engineering" key={key}>
          <a
            target="_blank"
            rel="noreferrer"
            href={root + key + '.webp'}
            aria-label={'Open full plot · ' + title}
          >
            <img src={root + key + '.webp'} alt={title} loading="lazy" />
          </a>
          <div>
            <span className="eyebrow">CFD / 2D section</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </section>
      ))}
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
          <span className="mono chapter">03 / Process</span><h3>Design for manufacture</h3>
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
        <ProjectGallery p={p} />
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
          <StoryLinks p={p}/>
          <p className="hint">
            Includes STEP, STL, CAD source, GLB, drawings and parts list. Physical testing is pending.
          </p>
          <button className="plain-link" onClick={share}>
            <Link2 size={17} />
            {shared || 'Copy project link'}
          </button>
        </div>
      </div>
      <ProjectStory p={p}/>
      <div className="engineering">
        <div>
          <span className="mono chapter">Requirements</span><h2>Design brief</h2>
          <p>{p.brief}</p>
        </div>
        <div>
          <span className="mono chapter">Calculation</span><h2>{p.metric}</h2>
          <span className="mono">{p.metricLabel}</span>
          <p>{p.calc}</p>
        </div>
      </div>
      <DesignCheck code={p.code} />
      <div className="technical">
        <span className="mono chapter">Documentation</span><h2>Build notes</h2>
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
        {p.exploded ? (
          <EnclosureDetail p={p}/>
        ) : p.asset || p.showcaseKey ? (
          <><ModelDetail key={p.id} p={p}/><ProjectStory key={p.id} p={p}/></>
        ) : p.machine ? (
          <Machine key={p.id} p={p} />
        ) : p.code ? (
          <Project key={p.id} p={p} />
        ) : (
          <>
          <div className="detail-grid">
          <ProjectGallery key={p.id} p={p}/>
          <div className="project-copy legacy">
            <span className="eyebrow">
              {p.category} · {p.year}
            </span>
            <h1>{p.title}</h1>
            <p className="lead">{p.description}</p>
            <StoryLinks p={p}/>
            <h3>Scope of work</h3>
            <ul>
              {p.technicalDetails.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <dl className="credentials">
              <div>
                <dt className="mono">Project</dt>
                <dd>{p.client}</dd>
              </div>
              <div>
                <dt className="mono">Timeline</dt>
                <dd>
                  {new Date(p.timeline.startDate).toLocaleDateString('en-GB', {
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}{' '}
                  –{' '}
                  {new Date(p.timeline.endDate).toLocaleDateString('en-GB', {
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}{' '}
                  · {p.timeline.duration}
                </dd>
              </div>
              <div>
                <dt className="mono">Software</dt>
                <dd>{p.software}</dd>
              </div>
              <div>
                <dt className="mono">Methods</dt>
                <dd>{p.skills.join(' · ')}</dd>
              </div>
              {p.specifications.materials.length > 0 && (
                <div>
                  <dt className="mono">Material</dt>
                  <dd>{p.specifications.materials.join(', ')}</dd>
                </div>
              )}
            </dl>
          </div>
          </div>
          <ProjectStory p={p} key={p.id}/>
          </>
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
