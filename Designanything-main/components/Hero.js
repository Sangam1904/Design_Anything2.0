import Link from 'next/link'
import { useState } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Box } from 'lucide-react'
import { route, useAssets } from './Study'
import studies from '../utils/studies.json'

export default function Hero() {
  const [index, setIndex] = useState(0)
  const p = studies[index]
  const root = useAssets(p)
  const change = (delta) => setIndex((index + studies.length + delta) % studies.length)
  return (
    <section className="da-hero">
      <div className="wrap showcase">
        <div className="intro">
          <span className="eyebrow">Mechanical design studio · Pune, India</span>
          <h1>
            From concept
            <br />
            to production<span>.</span>
          </h1>
          <p>
            I help hardware startups and manufacturers turn sketches into working prototypes, from
            SOLIDWORKS assemblies and ANSYS studies to drawings for the shop floor.
          </p>
          <div className="actions">
            <Link className="action dark" href="/portfolio">
              Explore portfolio <ArrowDownRight size={19} />
            </Link>
            <Link className="plain-link" href="/about">
              About me <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="showpiece" role="region" aria-label="Featured projects">
          <Link className="show-art" href={route(p) + '?view=3d'} aria-label={'View ' + p.title + ' in 3D'}>
            <img
              key={p.code}
              src={root + 'studio.webp'}
              width="1600"
              height="1200"
              alt={p.title}
              loading="eager"
              fetchpriority="high"
            />
            <span className="view-button">
              <Box size={17} /> View in 3D
            </span>
          </Link>
          <div className="carousel-bar">
            <span className="mono">
              0{index + 1} <i>/ 0{studies.length}</i>
            </span>
            <Link href={route(p)} aria-live="polite">
              {p.title} <ArrowUpRight size={16} />
            </Link>
            <div className="rounds">
              <button className="round" onClick={() => change(-1)} aria-label="Previous project">
                <ArrowLeft size={19} />
              </button>
              <button className="round" onClick={() => change(1)} aria-label="Next project">
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
