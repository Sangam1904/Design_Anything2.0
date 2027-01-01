import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { EnclosureCard } from './EnclosureCard'
import ModelCards from './ModelCards'
import gallery from '../utils/gallery.json'
import {collections} from '../utils/collections'
import studies from '../utils/studies.json'
import { getTeamMember } from '../utils/teamData'
import { Card } from './Study'

export default function PortfolioPreview() {
  const { basePath } = useRouter()
  const [list,setList]=useState(false)
  const founder = getTeamMember('sangmeshwar-kanade')
  return (
    <div className="wrap">
      <section id="work" className="section-space">
        <div className="section-line">
          <h2>Selected work<span>.</span></h2>
          <div className="formats">
            <button aria-label="Grid view" aria-pressed={!list} onClick={()=>setList(false)}><LayoutGrid size={17}/></button>
            <button aria-label="List view" aria-pressed={list} onClick={()=>setList(true)}><List size={19}/></button>
          </div>
          <Link className="plain-link" href="/portfolio">
            All projects <ArrowUpRight size={18} />
          </Link>
        </div>
        <ModelCards projects={gallery.filter(p => p.family === 'KikoBot Robotics')} list={list} />
        <ModelCards projects={collections.filter(p=>p.group==='temptech')} list={list}/>
        <div className="furniture-preview">
          <div className="section-line">
            <h3>Furniture</h3>
            <Link className="plain-link" href="/portfolio/#furniture">All six designs <ArrowUpRight size={18}/></Link>
          </div>
          <ModelCards projects={collections.filter(p=>p.group==='furniture').slice(0,3)} list={list}/>
        </div>
        <EnclosureCard list={list}/>
        <div className={list?'study-grid as-list':'study-grid'}>
          {[1, 2, 3, 4, 0, 5].map((i) => (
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
