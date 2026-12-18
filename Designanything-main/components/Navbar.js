import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export const email = 'sangmeshwarkanade1904@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/sangmeshwarkanade/'
export const links = [
  ['Home', '/'],
  ['Portfolio', '/portfolio'],
  ['About', '/about'],
  ['Blog', '/blog'],
  ['Downloads', '/downloads'],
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
  const [copied, setCopied] = useState(false)
  const dialog = useRef(null)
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
        <button
          className="action dark start"
          onClick={() => {
            setCopied(false)
            setOpen(false)
            dialog.current.showModal()
          }}
        >
          Start a project <ArrowUpRight size={17} />
        </button>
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
      <dialog
        ref={dialog}
        aria-labelledby="contact-heading"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="contact">
          <button aria-label="Close" className="round" onClick={() => dialog.current.close()}>
            <X size={18} />
          </button>
          <span className="eyebrow">Pune, India</span>
          <h2 id="contact-heading">Start a project</h2>
          <p>
            Send Sangmeshwar a sketch or a short brief. Include the intended use, target quantity and
            timeline if you know them.
          </p>
          <a href={'mailto:' + email + '?subject=Design%20project%20enquiry'}>{email}</a>
          <div className="actions">
            <button
              className="action dark"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email)
                  setCopied(true)
                } catch {
                  window.location.href = 'mailto:' + email
                }
              }}
            >
              {copied ? 'Email copied' : 'Copy email'}
            </button>
            <a className="action" href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </dialog>
    </header>
  )
}
