import { useState } from 'react'
import { footerLinks } from '../data'
import MyCafeLogo from '../assets/MyCafe_Logo.png'

const socialIcons = {
  Instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  ),
  Facebook: (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  YouTube: (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
      <path d="m10 15 5-3-5-3z"/>
    </svg>
  ),
}

// Real destinations for the footer's off-site links
const linkUrls = {
  'App Download': 'https://play.google.com/store/search?q=mycafe&c=apps',
  Instagram: 'https://www.instagram.com/kenjirohatashi/?hl=en',
  Facebook: 'https://www.facebook.com/edison.estrabela.395/',
  YouTube: 'https://www.youtube.com/@EdisonEstrabela',
}

export function Footer() {
  const [open, setOpen] = useState(null) // 'privacy' | 'terms' | null
  const [accepted, setAccepted] = useState({ privacy: false, terms: false })

  return (
    <footer style={{ background:'var(--dark-roast)' }}>

      {/* Top hairline */}
      <div style={{ height:1, background:'rgba(200,168,130,0.15)' }} />

      {/* 4-column links */}
      <div style={{ maxWidth:960, margin:'0 auto', padding:'52px 24px 44px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 32,
        }} className="footer-grid">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontFamily:"'Josefin Sans',sans-serif",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#f5e6d8',
                margin: '0 0 18px',
              }}>{heading}</h4>
              <ul style={{ listStyle:'none', margin:0, padding:0, display:'flex', flexDirection:'column', gap:10 }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href={linkUrls[link] || '#'}
                      target={linkUrls[link] ? '_blank' : undefined}
                      rel={linkUrls[link] ? 'noopener noreferrer' : undefined}
                      style={{
                      fontFamily:"'Lora',serif",
                      fontSize: 13,
                      color: 'rgba(224,200,176,0.58)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity='0.85'}
                    onMouseLeave={e => e.currentTarget.style.opacity='1'}
                    >
                      {heading === 'Follow us' && (
                        <span style={{ display:'flex', alignItems:'center', color:'rgba(224,200,176,0.7)' }}>
                          {socialIcons[link]}
                        </span>
                      )}
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand logo in footer */}
        <div style={{ display:'flex', alignItems:'center', marginTop:36, paddingTop:24, borderTop:'1px solid rgba(200,168,130,0.12)' }}>
          <img
            src={MyCafeLogo}
            alt="MyCafe Logo"
            style={{ height: 36, width: 'auto', objectFit: 'contain' }}
          />
        </div>
      </div>

      {/* Bottom legal bar */}
      <div style={{ borderTop:'1px solid rgba(200,168,130,0.10)' }}>
        <div style={{
          maxWidth:960, margin:'0 auto', padding:'12px 24px',
          display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'6px 20px',
        }}>
          {[
            { label: 'Privacy Policy', key: 'privacy' },
            { label: 'Terms And Conditions', key: 'terms' },
          ].map(item => (
            <button
              key={item.key}
              onClick={() => setOpen(item.key)}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontFamily:"'Josefin Sans',sans-serif",
                fontSize: 10,
                letterSpacing: '0.08em',
                color: 'rgba(224,200,176,0.38)',
                textDecoration: 'none',
                transition: 'opacity 0.2s, transform 0.15s',
                padding: 4,
              }}
              onMouseEnter={e => e.currentTarget.style.opacity='0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity='1'}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modal / Popup overlays for Privacy & Terms */}
      {open && (
        <div
          className={`modal-overlay ${open ? 'open' : ''}`}
          onClick={() => setOpen(null)}
          style={{
            position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(2,2,2,0.55)', zIndex: 60,
            padding: 20,
          }}
        >
          <div
            className={`modal ${open ? 'open' : ''}`}
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(920px, 96%)', maxHeight: '86vh', overflowY: 'auto',
              background: 'linear-gradient(180deg, #1b1b1b, #0f0f0f)', color:'#f5e6d8',
              borderRadius: 12, padding: 22, boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
              transform: 'scale(1)', opacity:1, transition: 'opacity 180ms ease, transform 200ms ease',
            }}
          >
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, marginBottom:12 }}>
              <h3 style={{ margin:0, fontFamily:"'Josefin Sans',sans-serif", letterSpacing:'0.06em' }}>
                {open === 'privacy' ? 'Privacy Policy' : 'Terms And Conditions'}
              </h3>
              <button onClick={() => setOpen(null)} style={{ background:'transparent', border:'none', color:'rgba(224,200,176,0.6)', cursor:'pointer' }}>Close</button>
            </div>

            <div style={{ lineHeight:1.6, color:'rgba(224,200,176,0.92)', marginBottom:18 }}>
              {open === 'privacy' ? (
                <>
                  <p><strong>My Cafe — Privacy</strong></p>
                  <p>We collect minimal information necessary to provide and improve the My Cafe app experience. This includes basic device identifiers, analytics to understand feature usage, and optionally any profile information you provide. We do not sell your personal information. Data is stored securely and retained only as long as needed to support app functionality and legal obligations.</p>
                  <p>By accepting, you consent to the collection and use described above. You can contact support to request data deletion or access.</p>
                </>
              ) : (
                <>
                  <p><strong>My Cafe — Terms and Conditions</strong></p>
                  <p>These terms govern your use of the My Cafe application. You agree to use the app lawfully, not to attempt to disrupt services, and to respect intellectual property rights. The app is provided as-is without warranties. My Cafe may suspend or terminate access for violations.</p>
                  <p>By accepting, you agree to these terms. For disputes, please refer to the jurisdiction specified in our full legal notice.</p>
                </>
              )}
            </div>

            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
              <label style={{ display:'flex', alignItems:'center', gap:8, color:'rgba(224,200,176,0.9)', fontSize:13 }}>
                <input type="checkbox" checked={accepted[open]} onChange={e => setAccepted(prev => ({ ...prev, [open]: e.target.checked }))} />
                I have read and accept
              </label>
              <div style={{ display:'flex', gap:8 }}>
                <button onClick={() => setOpen(null)} style={{ padding:'8px 12px', background:'transparent', border:'1px solid rgba(224,200,176,0.14)', color:'rgba(224,200,176,0.9)', borderRadius:8 }}>Cancel</button>
                <button
                  onClick={() => { /* mark accepted and close */ setOpen(null) }}
                  disabled={!accepted[open]}
                  style={{ padding:'8px 14px', borderRadius:8, border:'none', cursor: accepted[open] ? 'pointer' : 'not-allowed', background: accepted[open] ? 'linear-gradient(90deg,#c99f6c,#e0b889)' : 'rgba(200,168,130,0.18)', color: accepted[open] ? '#2b210f' : 'rgba(224,200,176,0.6)' }}
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .footer-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        .modal-overlay { animation: fadeIn 160ms ease; }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </footer>
  )
}