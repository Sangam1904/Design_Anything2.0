import machines from '../utils/machines.json'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Layout from '../components/Layout'
import { Pack, route } from '../components/Study'
import studies from '../utils/studies.json'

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
          Each ZIP includes the PDF guide, STEP assembly, custom part files, CAD source, bill of materials,
          renders and 3D model. These are prototype studies awaiting physical testing.
        </p>
        <div className="downloads">
          {studies.map((p) => (
            <section key={p.machine || p.id}>
              <Link href={route(p) + (p.machine === 'sweep' ? '?study=sweep' : '')}>
                <img
                  src={basePath + '/studies/' + p.code.toLowerCase() + '/studio.webp'}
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
              <Pack project={p} />
            </section>
          ))}
        </div>
        <div className="downloads">
          <div className="section-line">
            <h2>Motion films</h2>
            <a
              className="plain-link"
              href={basePath + '/motion/reel/showreel.mp4'}
              download="Machines-in-Motion.mp4"
            >
              Full reel ↓
            </a>
          </div>
          {[
            machines[0],
            {
              ...machines[0],
              machine: 'sweep',
              id: machines[0].id,
              code: 'M01B',
              title: 'C2 station sweep',
            },
            ...machines.slice(1),
          ].map((p) => (
            <section key={p.machine || p.id}>
              <Link href={route(p) + (p.machine === 'sweep' ? '?study=sweep' : '')}>
                <img
                  src={basePath + '/motion/' + p.machine + '/hero.webp'}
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
              <div className="pack">
                <a
                  className="action dark"
                  href={basePath + '/motion/' + p.machine + '/film.mp4'}
                  download={(p.machine === 'sweep' ? 'c2-station-sweep' : p.id) + '.mp4'}
                >
                  Download film <small>MP4 · 12 s</small>
                </a>
                <Link
                  className="action secondary-action"
                  href={route(p) + '?view=3d' + (p.machine === 'sweep' ? '&study=sweep' : '')}
                >
                  3D motion
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </Layout>
  )
}
