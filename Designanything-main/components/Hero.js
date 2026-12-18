import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useRef } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Box, PlayCircle, X } from 'lucide-react'
import { route, useAssets } from './Study'
import studies from '../utils/machines.json'

export default function Hero() {
  const reel = useRef(null)
  const player = useRef(null)
  const { basePath } = useRouter()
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
            I design robots, mechanisms and tooling, from the first sketch through CAD, motion studies and
            manufacturing drawings.
          </p>
          <div className="actions">
            <Link className="action dark" href="/portfolio">
              Explore portfolio <ArrowDownRight size={19} />
            </Link>
            <button
              className="plain-link"
              onClick={() => {
                reel.current.showModal()
                player.current.play().catch(() => {})
              }}
            >
              <PlayCircle size={19} />
              Watch reel
            </button>
            <dialog
              ref={reel}
              className="showreel"
              aria-label="Machines in motion"
              onClose={() => {
                player.current.pause()
                player.current.currentTime = 0
              }}
              onClick={(e) => {
                if (e.target === reel.current) reel.current.close()
              }}
            >
              <div>
                <span className="mono">Machines in motion · 01:00</span>
                <button className="round" aria-label="Close reel" onClick={() => reel.current.close()}>
                  <X size={19} />
                </button>
              </div>
              <video
                ref={player}
                playsInline
                controls
                muted
                preload="none"
                aria-label="One-minute silent film of ten mechanical assemblies"
                src={basePath + '/motion/reel/showreel.mp4'}
              />
            </dialog>
          </div>
        </div>
        <div className="showpiece" role="region" aria-label="Featured projects">
          <Link
            className="show-art machine-art"
            href={route(p) + '?view=3d'}
            aria-label={'View ' + p.title + ' in 3D'}
          >
            <img
              key={p.code}
              src={root + 'hero.webp'}
              width="1600"
              height="1200"
              alt={p.title}
              loading="eager"
              fetchpriority="high"
            />
            <span className="view-button">
              <Box size={17} /> 3D motion
            </span>
          </Link>
          <div className="carousel-bar">
            <span className="mono">
              {String(index + 1).padStart(2, '0')} <i>/ {studies.length}</i>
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
