import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState('top')

  useEffect(() => {
    let last = window.scrollY
    function scroll() {
      const y = Math.max(0, window.scrollY)
      if (y <= 24) setPosition('top')
      else if (y < last - 8 || (last <= 24 && y <= 96)) setPosition('shown')
      else if (y > last + 8 && y > 96) setPosition('away')
      else return
      last = y
    }
    if (last > 24) setPosition('shown')
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])

  return (
    <nav className={`topbar ${open ? 'expanded' : position}`} onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <a href="#hero" className="brand" aria-label="Christian Blankenback home" onClick={() => setOpen(false)}>CB<span>.</span></a>
      <div className="socials">
        <a href="https://www.linkedin.com/in/christianblankenback" aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
        <a href="https://github.com/cblankenback" aria-label="GitHub" title="GitHub"><Github /></a>
        <a href="mailto:blan0218@algonquinlive.com" aria-label="Email" title="Email"><Mail /></a>
      </div>
      <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <div id="navigation" className={open ? 'links open' : 'links'} onClick={() => setOpen(false)}>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#timeline">Experience</a>
        <a href="#skills">Skills</a>
      </div>
    </nav>
  )
}
