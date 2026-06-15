import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MyCafeLogo from '../assets/MyCafe_Logo.png'

const navLinks = [
  { label: 'Home',     href: '#home'     },
  { label: 'Blog',     href: '#blog'     },
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const linkStyle = {
    fontFamily: "'Josefin Sans',sans-serif",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.08em',
    color: 'var(--text-dark)',
    textDecoration: 'none',
    transition: 'color 0.2s',
  }

  return (
    <>
      <style>{`
        .nav-desktop { display: flex; }
        .nav-mobile-btn { display: none; }
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
        .nav-link:hover { color: var(--caramel) !important; }
      `}</style>

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(245,230,216,0.97)' : '#f5e6d8',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        boxShadow: scrolled ? '0 1px 12px rgba(92,61,46,0.10)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{
          maxWidth: 960, margin: '0 auto', padding: '0 24px', height: 60,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>

          {/* Logo */}
          <a href="#home" style={{ display:'flex', alignItems:'center', textDecoration:'none', flexShrink:0 }}>
            <img
              src={MyCafeLogo}
              alt="MyCafe Logo"
              style={{ height: 40, width: 'auto', objectFit: 'contain' }}
            />
            <p style={{ color: 'var(--espresso)', fontFamily: "'Josefin Sans',sans-serif", fontSize: 18, fontWeight: 700, marginLeft: 8 }}>MyCAFE</p>
          </a>

          {/* Desktop links */}
          <div className="nav-desktop" style={{ alignItems:'center', gap:28 }}>
            {navLinks.map(l => (
              <a key={l.label} href={l.href} className="nav-link" style={linkStyle}>{l.label}</a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="nav-mobile-btn" style={{
            width:34, height:34, border:'none', background:'transparent',
            cursor:'pointer', fontSize:20, color:'var(--espresso)',
            alignItems:'center', justifyContent:'center',
          }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:0.2}}
              style={{ background:'#f5e6d8', borderTop:'1px solid rgba(200,160,130,0.25)', padding:'8px 24px 12px' }}>
              {navLinks.map(l => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} style={{
                  display:'block', fontFamily:"'Josefin Sans',sans-serif",
                  fontSize:13, fontWeight:600, color:'var(--text-dark)',
                  textDecoration:'none', padding:'10px 0',
                  borderBottom:'1px solid rgba(200,160,130,0.18)',
                }}>{l.label}</a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}