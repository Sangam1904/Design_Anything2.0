import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, Search } from 'lucide-react'
import { EnclosureCard } from '../../components/EnclosureCard'
import ModelCards from '../../components/ModelCards'
import Layout from '../../components/Layout'
import { Card, route } from '../../components/Study'
import { getAllProjects } from '../../utils/projectData'
import {collections, families} from '../../utils/collections'

export default function Portfolio() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const projects = [...getAllProjects().filter(p => p.family !== 'Product models' && p.showcaseKey !== 'temptech'), ...collections]
  const categories = [...new Set(projects.flatMap((p) => p.exploded ? [p.category, p.family] : [p.category]))]
  const category = router.query.category || ''
  const tool = router.query.software || ''
  const shown = projects.filter(
    (p) =>
      [p.title, p.family, p.focus, p.sector, p.description, p.category, p.process, p.software, ...p.tags]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!category || p.category.toLowerCase().includes(category.toLowerCase()) || p.family === category) &&
      (!tool || p.software.includes(tool)),
  )
  const archive = shown.filter((p) => !p.code && !p.asset && !p.exploded && !p.showcaseKey && !p.group)
  const studies = shown.filter((p) => p.code && !p.machine)
  const machines = shown.filter((p) => p.machine)
  function filter(key, value) {
    const query = { ...router.query, [key]: value }
    if (!value) delete query[key]
    router.replace({ pathname: '/portfolio', query }, undefined, { shallow: true, scroll: false })
  }
  return (
    <Layout
      title="Portfolio"
      description="Explore mechanical design projects in 3D, inspect exploded assemblies and review engineering drawings."
    >
      <div className="wrap section-space">
        <span className="eyebrow">Project library</span>
        <h1>Portfolio</h1>
        <p className="lead">
          Explore working mechanisms, mould tooling, solar structures and furniture through 3D models, films and drawings.
        </p>
        <div className="filters">
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects or materials"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <select
            aria-label="Discipline"
            value={category}
            onChange={(e) => filter('category', e.target.value)}
          >
            <option value="">All disciplines</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select aria-label="Software" value={tool} onChange={(e) => filter('software', e.target.value)}>
            <option value="">All software</option>
            {['CadQuery', 'Blender', 'SolidWorks', 'AutoCAD', 'SketchUp', 'ANSYS', 'CFD']
              .filter((s) => projects.some((p) => p.software.includes(s)))
              .map((s) => (
                <option key={s}>{s}</option>
              ))}
          </select>
        </div>
        {['KikoBot Robotics',...families].map(family => {
          const group = shown.filter(p => p.family === family)
          return group.length ? (
            <section className="collection" key={family} id={family.toLowerCase().replaceAll(' ','-')}>
              <h2>{family} <small className="mono">{String(group.length).padStart(2, '0')}</small></h2>
              <ModelCards projects={group} />
            </section>
          ) : null
        })}
        {shown.some(p=>p.exploded) && (
          <section className="collection" id="electronic-enclosures">
            <h2>Electronic enclosures <small className="mono">01</small></h2>
            <EnclosureCard/>
          </section>
        )}
        {[...new Set(shown.filter(p => p.showcaseKey && !families.includes(p.family)).map(p => p.category))].map(discipline => {
          const entries = shown.filter(p => p.showcaseKey && !families.includes(p.family) && p.category === discipline)
          return <section className="collection" key={discipline} id={discipline.toLowerCase().replaceAll(' ', '-')}>
            <h2>{discipline} <small className="mono">{String(entries.length).padStart(2,'0')}</small></h2>
            {entries.map(p => <Link key={p.id} href={route(p)} className={'ic-feature portfolio-cad'+(p.coverImage?' temptech-cover':'')}>
              <img src={router.basePath+(p.coverImage || p.heroImage)} alt="" loading="lazy" width="1440" height="1080"/>
              <div>
                <span className="eyebrow">{p.status}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="ic-discover">Explore the project <ArrowUpRight size={18}/></span>
              </div>
            </Link>)}
          </section>
        })}
        {machines.length > 0 && (
          <section className="collection">
            <h2>
              Machines in motion <small className="mono">{String(machines.length).padStart(2, '0')}</small>
            </h2>
            <div className="study-grid">
              {machines.map((p) => (
                <Card key={p.id} project={p} />
              ))}
            </div>
          </section>
        )}
        {studies.length > 0 && (
          <section className="collection" id="prototypes">
            <h2>
              Prototype library <small className="mono">{String(studies.length).padStart(2, '0')}</small>
            </h2>
            <div className="study-grid">
              {studies.map((p) => (
                <Card key={p.id} project={p} />
              ))}
            </div>
          </section>
        )}
        {archive.length > 0 && (
          <div className="archive">
            <h2>Earlier work</h2>
            {archive.map((p) => (
              <Link key={p.id} href={route(p)}>
                <span className="mono">{p.year}</span>
                <h3>{p.title}</h3>
                <span>{p.category}</span>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        )}
        {!shown.length && (
          <div className="empty" role="status">
            No projects match these filters.{' '}
            <button
              className="plain-link"
              onClick={() => {
                setSearch('')
                router.replace('/portfolio', undefined, { scroll: false })
              }}
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </Layout>
  )
}
