import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navigation, profile } from './content'

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = navigation.map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(el => el.getBoundingClientRect().top <= header.current.offsetHeight + 60)
      setActive(atEnd ? 'contact' : current?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header ref={header} className="site-header">
      <a className="skip" href="#home">Skip to content</a>
      <div className="wrap flex items-center justify-between">
        <a className="brand inline-flex items-center gap-2.5" href="#home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="35" height="34" />
          {profile.name}
        </a>
        <a className="nav-cv button" href={profile.resume} download onClick={() => setOpen(false)}>
          <Download size={16} /> Resume PDF
        </a>
        <button type="button" ref={toggle} className="menu-toggle" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="navigation" data-open={open}>
          {navigation.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}
              aria-current={active === name.toLowerCase() ? 'location' : undefined}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
