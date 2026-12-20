import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <header className="site-header">
    <div className="nav-inner">
      <a className="brand brand-image" href="#home" aria-label="MARUT home"><img src="/marut-logo.png" alt="MARUT" /></a>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
        <a href="#produce" onClick={closeMenu}>Our produce</a>
        <a href="#story" onClick={closeMenu}>Our story</a><a href="#process" onClick={closeMenu}>Our process</a>
        <a href="#business" onClick={closeMenu}>For businesses</a><a href="#home-customer" onClick={closeMenu}>For home</a>
      </nav>
      <a className="nav-cta" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
  </header>
}
