import { motion } from 'framer-motion'
import { features } from '../data'
import { cardHover, slidePopUp, staggerContainer, viewportOptions } from '../utils/animations'

const iconMap = {
  orders: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
  ),
  inventory: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
  ),
  analytics: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  ),
  customers: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  ),
  employees: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
    </svg>
  ),
  ai: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
    </svg>
  ),
}

export function Features() {
  return (
    <motion.section
      id="features"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerContainer}
      style={{ background:'#f5e6d8', padding:'48px 0' }}
    >
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 24px' }}>

        {/* Heading */}
        <motion.div variants={slidePopUp} className="will-change-transform transition-all duration-700 ease-out" style={{ textAlign:'center', marginBottom: 36 }}>
          <p style={{
            fontFamily: "'Josefin Sans',sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--text-soft)',
            margin: '0 0 10px',
          }}>App Features</p>
          <h2 style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 'clamp(22px,3.2vw,32px)',
            color: 'var(--text-dark)',
            margin: 0,
          }}>Everything Your Café Needs</h2>
        </motion.div>

        {/* 3-col grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }} className="features-grid">

          {/* Regular feature cards */}
          {features.map((f, i) => (
            <motion.div key={f.id}
              variants={slidePopUp}
              custom={i * 0.07}
              className="will-change-transform transition-all duration-300 ease-out"
              style={{
                borderRadius: 16,
                padding: '22px 20px',
                background: '#fdf8f4',
                boxShadow: '0 2px 14px rgba(92,61,46,0.08)',
                cursor: 'pointer',
              }}
              whileHover={cardHover}>
              {/* Icon */}
              <div style={{
                width: 44, height: 44,
                borderRadius: 12,
                background: 'rgba(92,61,46,0.09)',
                display: 'flex', alignItems:'center', justifyContent:'center',
                marginBottom: 14,
                color: 'var(--espresso)',
              }}>{iconMap[f.icon]}</div>
              <h3 style={{
                fontFamily: "'Josefin Sans',sans-serif",
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: '0.06em',
                color: 'var(--text-dark)',
                margin: '0 0 8px',
              }}>{f.title}</h3>
              <p style={{
                fontFamily: "'Lora',serif",
                fontSize: 12,
                lineHeight: 1.65,
                color: 'var(--text-mid)',
                margin: 0,
              }}>{f.description}</p>
            </motion.div>
          ))}

          {/* Coming Soon card — sits right after the AI card (7th slot) */}
          <motion.div
            variants={slidePopUp}
            custom={0.48}
            whileHover={cardHover}
            className="will-change-transform transition-all duration-300 ease-out"
            style={{
              borderRadius: 16,
              padding: '22px 20px',
              background: 'linear-gradient(145deg,#2e1c12,#5c3d2e)',
              boxShadow: '0 2px 18px rgba(92,61,46,0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              minHeight: 160,
            }}>

            {/* Decorative blurred orbs */}
            <div style={{
              position:'absolute', top:-28, right:-28,
              width:100, height:100,
              borderRadius:'50%',
              background:'rgba(255,255,255,0.05)',
              filter:'blur(12px)',
              pointerEvents:'none',
            }} />
            <div style={{
              position:'absolute', bottom:-20, right:20,
              width:60, height:60,
              borderRadius:'50%',
              background:'rgba(255,200,120,0.08)',
              filter:'blur(8px)',
              pointerEvents:'none',
            }} />

            {/* Badge */}
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 20,
              padding: '4px 10px',
              fontFamily: "'Josefin Sans',sans-serif",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.75)',
              marginBottom: 16,
            }}>
              <span style={{
                width:6, height:6, borderRadius:'50%',
                background:'#e8c97a',
                boxShadow:'0 0 6px #e8c97a',
                display:'inline-block',
              }} />
              Coming Soon
            </span>

            {/* Headline */}
            <h3 style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 700,
              fontStyle: 'italic',
              fontSize: 17,
              color: '#fff',
              margin: '0 0 8px',
              lineHeight: 1.3,
            }}>More Features<br/>On The Way</h3>

            <p style={{
              fontFamily: "'Lora',serif",
              fontSize: 11.5,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.55)',
              margin: '0 0 18px',
            }}>We're brewing exciting new tools to supercharge your café management.</p>

            {/* Notify me button */}
            <button style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: 8,
              padding: '7px 14px',
              fontFamily: "'Josefin Sans',sans-serif",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.85)',
              cursor: 'pointer',
              transition: 'background 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => { e.target.style.background='rgba(255,255,255,0.20)'; e.target.style.borderColor='rgba(255,255,255,0.45)' }}
            onMouseLeave={e => { e.target.style.background='rgba(255,255,255,0.12)'; e.target.style.borderColor='rgba(255,255,255,0.25)' }}
            >Notify Me</button>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .features-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .features-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.section>
  )
}
