import { useState } from 'react'
import Brand from './Brand.jsx'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#your-stack' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')

  function selectLink(label) {
    setActive(label)
    setMenuOpen(false)
  }

  const linkClass = (label) =>
    `relative py-1 font-semibold tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-brand after:transition-all after:duration-300 ${active === label ? 'text-brand after:w-full' : 'text-slate-500 after:w-0 hover:text-ink hover:after:w-full'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto grid h-16 max-w-[1248px] grid-cols-[1fr_auto_1fr] items-center gap-1 px-3 sm:px-4 lg:flex lg:h-20 lg:justify-between">
        <button
          type="button"
          className="justify-self-start p-1 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <Brand />

        <ul className="hidden gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={linkClass(link.label)} onClick={() => selectLink(link.label)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 justify-self-end sm:gap-4">
          <button type="button" className="cursor-pointer text-xs font-semibold whitespace-nowrap max-[359px]:text-[11px] sm:text-base">
            Sign In
          </button>
          <button
            type="button"
            className="bg-brand cursor-pointer rounded-full px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white hover:opacity-90 max-[359px]:px-2 max-[359px]:text-[11px] sm:px-5 sm:py-2 sm:text-base"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="space-y-3 border-t border-slate-100 px-4 py-4 lg:hidden">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={`block w-fit ${linkClass(link.label)}`} onClick={() => selectLink(link.label)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}