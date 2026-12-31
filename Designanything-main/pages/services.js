import { useRouter } from 'next/router'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Layout from '../components/Layout'
import { services } from '../utils/services'

export default function Services() {
  const { basePath } = useRouter()
  return <Layout title="Services" canonicalPath="/services/" ogImage="/showcase/p03/1.webp"
    description="Mechanical design services in Pune for robotics, special purpose machines, mould tooling, enclosures, solar structures and engineering analysis.">
    <div className="wrap section-space capabilities">
      <header>
        <div>
          <span className="eyebrow">Design Anything · Pune</span>
          <h1>Services</h1>
          <p className="lead">Bring a sketch, a CAD assembly or a problem from the shop floor. I can help with a single part or a complete machine.</p>
        </div>
        <Link href="/contact/" className="action dark">Start a project <ArrowUpRight size={17}/></Link>
      </header>
      <section className="service-examples" aria-label="Services and project examples">
        {services.map(({ name, text, project, slug, image },i)=>
          <article key={slug}>
            <Link href={'/portfolio/'+slug+'/'} className="example-link">
              <img src={basePath+image} alt="" loading={i<3?'eager':'lazy'} width="800" height="600"/>
              <span>{project} <ArrowUpRight size={16}/></span>
            </Link>
            <h2>{name}</h2>
            <p>{text}</p>
            <Link className="plain-link" href={'/contact/?service='+encodeURIComponent(slug)}>Discuss this service <ArrowUpRight size={15}/></Link>
          </article>)}
      </section>
    </div>
  </Layout>
}
