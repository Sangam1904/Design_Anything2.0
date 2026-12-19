import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight } from 'lucide-react'
import studies from '../utils/studies.json'
import { getTeamMember } from '../utils/teamData'
import { Card } from './Study'

export default function PortfolioPreview() {
  const { basePath } = useRouter()
  const founder = getTeamMember('sangmeshwar-kanade')
  return (
    <div className="wrap">
      <section className="section-space">
        <div className="section-line">
          <h2>Selected work</h2>
          <Link className="plain-link" href="/portfolio">
            All projects <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="study-grid">
          {[1, 2, 3, 0, 4, 5].map((i) => (
            <Card key={i} project={studies[i]} />
          ))}
        </div>
      </section>
      <section className="service-list section-space">
        <div>
          <span className="eyebrow">Studio services</span>
          <h2>What I deliver</h2>
        </div>
        <div>
          {[
            [
              'Product development',
              'Concept sketches, packaging studies and detailed CAD for a first prototype.',
            ],
            [
              'Mechanical engineering',
              'Part and assembly design, material selection and simulation for defined load cases.',
            ],
            [
              'Manufacturing support',
              'DFM and DFA reviews, dimensioned drawings, parts lists and supplier handoff.',
            ],
          ].map(([name, copy]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="founder-intro" aria-label="Studio founder">
        <img loading="lazy" width="112" height="112" src={basePath + founder.image} alt="" />
        <div>
          <span className="eyebrow">Who you work with</span>
          <h3>{founder.name}</h3>
          <p>Mechanical design engineer · Certified SOLIDWORKS Professional</p>
        </div>
        <Link className="plain-link" href="/about">
          My background <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  )
}
