import { useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home" onClick={close}>
          <span className="brand-mark">K<span>.</span></span>
          <span>KEVAL TAKODARA</span>
        </a>
        <button 
          className="menu-toggle" 
          onClick={() => setMenuOpen((previous) => !previous)} 
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <Menu size={20} />
        </button>
        <div
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'open' : ''}`}
        >
          <a href="#about" onClick={close}>About</a>
          <a href="#expertise" onClick={close}>Expertise</a>
          <a href="#work" onClick={close}>Work</a>
          <a href="#experience" onClick={close}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={close}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        </div>
      </nav>
    </header>
  );
}
