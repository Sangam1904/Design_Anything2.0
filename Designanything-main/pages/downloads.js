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
        <span className="eyebrow">Workshop library · Rev A</span>
        <h1>Downloads</h1>
        <p className="lead">
          Each ZIP includes the PDF guide, STEP assembly, custom part files, CAD source, bill of materials,
          renders and 3D model. These are prototype studies awaiting physical testing.
        </p>
        <div className="downloads">
          {studies.map((p) => (
            <section key={p.id}>
              <Link href={route(p)}>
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
      </div>
    </Layout>
  )
}
