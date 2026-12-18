import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { email, links, linkedin } from './Navbar'

const socials = [
  ['LinkedIn', linkedin],
  ['YouTube', 'https://www.youtube.com/@design_anything'],
  ['Instagram', 'https://www.instagram.com/_designanything_/'],
  ['Pinterest', 'https://in.pinterest.com/Designanything1904/'],
]
export default function Footer() {
  return (
    <footer className="da-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="eyebrow">Design Anything · Pune, India</span>
            <h2>Have a project in mind?</h2>
            <a className="email" href={'mailto:' + email}>
              {email} <ArrowUpRight size={19} />
            </a>
          </div>
          <div>
            {links.map(([name, url]) => (
              <Link key={url} href={url}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            {socials.map(([name, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {name} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="foot-note">
          <span>© {new Date().getFullYear()} Sangmeshwar Kanade</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
