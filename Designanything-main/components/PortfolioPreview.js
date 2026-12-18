import machines from '../utils/machines.json'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import studies from '../utils/studies.json'
import { Card } from './Study'

export default function PortfolioPreview() {
  return (
    <div className="wrap">
      <section className="section-space">
        <div className="section-line">
          <h2>Machines in motion</h2>
          <Link className="plain-link" href="/portfolio">
            All projects <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="study-grid">
          {machines.slice(0, 6).map((p) => (
            <Card key={p.id} project={p} />
          ))}
        </div>
      </section>
      <section className="section-space">
        <div className="section-line">
          <h2>Prototype library</h2>
          <Link className="plain-link" href="/portfolio#prototypes">
            Build packs <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="study-grid">
          {[1, 2, 3].map((i) => (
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
    </div>
  )
}
