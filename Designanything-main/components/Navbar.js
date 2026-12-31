import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export const email = 'sangmeshwarkanade1904@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/sangmeshwarkanade/'
export const links = [
  ['Home', '/'],
  ['Portfolio', '/portfolio'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
]

export function Brand() {
  const { basePath } = useRouter()
  return (
    <Link className="da-brand" href="/">
      <img src={basePath + '/mark.svg'} alt="" width="34" height="36" />
      Design Anything
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const { pathname } = useRouter()
  useEffect(() => {
    function escape(e) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open])
  return (
    <header className="da-header">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap da-nav">
        <Brand />
        <nav aria-label="Main" id="navigation" className={open ? 'is-open' : ''}>
          {links.map(([name, href]) => (
            <Link
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link className="action dark start" href="/contact" onClick={()=>setOpen(false)}>
          Start a project <ArrowUpRight size={17} />
        </Link>
        <button
          ref={toggle}
          aria-controls="navigation"
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
