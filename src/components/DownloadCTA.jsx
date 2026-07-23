import { motion } from 'framer-motion'
import { cardHover, slidePopUp, slideInLeft, slideInRight, viewportOptions } from '../utils/animations'

function PhoneMockup() {
  return (
    <div className="phone-mockup-wrap" style={{ position:'relative', flexShrink:0, width:110 }}>
      <div style={{
        borderRadius: 28,
        border: '2px solid rgba(200,160,130,0.28)',
        background: 'var(--dark-roast)',
        aspectRatio: '9/19',
        boxShadow: '0 20px 60px rgba(0,0,0,0.32)',
        padding: 6,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <div style={{
          borderRadius: 22,
          background: 'linear-gradient(160deg,var(--espresso),var(--dark-roast))',
          flex: 1,
          padding: 8,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          overflow: 'hidden',
        }}>
          {/* Top bar */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div style={{ height:6, width:36, borderRadius:4, background:'rgba(240,221,208,0.2)' }} />
            <div style={{ width:14, height:14, borderRadius:'50%', background:'var(--caramel)', opacity:0.5 }} />
          </div>
          {/* Chart card */}
          <div style={{ borderRadius:8, padding:8, background:'rgba(160,114,74,0.18)', border:'1px solid rgba(160,114,74,0.3)' }}>
            <div style={{ height:5, width:44, borderRadius:4, marginBottom:6, background:'rgba(240,221,208,0.18)' }} />
            <div style={{ display:'flex', gap:2, height:24, alignItems:'flex-end' }}>
              {[40,65,45,80,60,90,75,100].map((h,i) => (
                <div key={i} style={{
                  flex:1, borderRadius:2,
                  height:`${h}%`,
                  background: i===7 ? 'var(--caramel)' : 'rgba(160,114,74,0.3)',
                }} />
              ))}
            </div>
          </div>
          {/* List items */}
          {[1,2,3].map(n => (
            <div key={n} style={{
              display:'flex', alignItems:'center', gap:6,
              borderRadius:8, padding:6,
              background:'rgba(240,221,208,0.04)',
              border:'1px solid rgba(240,221,208,0.07)',
            }}>
              <div style={{ width:16, height:16, borderRadius:4, flexShrink:0, background:'rgba(160,114,74,0.4)' }} />
              <div style={{ flex:1 }}>
                <div style={{ height:4, borderRadius:4, background:'rgba(240,221,208,0.14)', width:'68%' }} />
                <div style={{ height:3, borderRadius:4, background:'rgba(240,221,208,0.07)', width:'42%', marginTop:4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DownloadCTA() {
  return (
    <motion.section
      id="download"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      style={{ background:'#fdf8f4', padding:'44px 0' }}
    >
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 24px' }}>

        {/* Card */}
        <motion.div variants={slidePopUp} whileHover={cardHover} className="download-card will-change-transform transition-all duration-300 ease-out" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 48,
          borderRadius: 24,
          padding: '40px 48px',
          background: '#f5e6d8',
          boxShadow: '0 4px 24px rgba(92,61,46,0.10)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Glow */}
          <div style={{
            position:'absolute', right:-60, top:-60,
            width:280, height:280,
            borderRadius:'50%',
            background:'radial-gradient(circle,rgba(160,114,74,0.12),transparent 70%)',
            pointerEvents:'none',
          }} />

          <motion.div variants={slideInLeft} custom={0.12} className="will-change-transform">
            <PhoneMockup />
          </motion.div>

          <motion.div variants={slideInRight} custom={0.18} className="will-change-transform" style={{ flex:1 }}>
            <p style={{
              fontFamily:"'Josefin Sans',sans-serif",
              fontSize:11, fontWeight:600, letterSpacing:'0.24em',
              textTransform:'uppercase', color:'var(--text-soft)',
              margin:'0 0 10px',
            }}>Get Started Today</p>
            <h2 style={{
              fontFamily:"'Playfair Display',serif",
              fontWeight:700, fontStyle:'italic',
              fontSize:'clamp(22px,2.8vw,34px)',
              lineHeight:1.2,
              color:'var(--text-dark)',
              margin:'0 0 14px',
            }}>
              Manage Your Café<br/>
              <span style={{ color:'var(--caramel)' }}>Smarter Today</span>
            </h2>
            <p style={{
              fontFamily:"'Lora',serif",
              fontSize:13, lineHeight:1.7,
              color:'var(--text-mid)',
              maxWidth:340,
              margin:'0 0 22px',
            }}>Join over 1,000 café owners already growing with MyCAFE. Download free and transform your business in minutes.</p>
            <div className="download-btns" style={{ display:'flex', gap:12 }}>
              <a
                href="https://play.google.com/store/search?q=mycafe&c=apps"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                display:'flex', alignItems:'center', gap:8,
                padding:'10px 20px', borderRadius:12,
                fontFamily:"'Josefin Sans',sans-serif",
                fontSize:12, fontWeight:700, letterSpacing:'0.06em',
                border:'2px solid var(--espresso)', color:'var(--espresso)',
                textDecoration:'none',
              }}>▶ Google Play</a>
            </div>
          </motion.div>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .download-card {
            flex-direction: column !important;
            align-items: center !important;
            padding: 32px 24px !important;
            gap: 24px !important;
            text-align: center;
          }
          .download-card h2 {
            font-size: clamp(22px,6vw,28px) !important;
          }
          .download-card p:last-of-type {
            max-width: 100% !important;
            margin-left: auto;
            margin-right: auto;
          }
          .download-btns {
            justify-content: center !important;
            flex-wrap: wrap;
          }
          .phone-mockup-wrap {
            width: 90px !important;
          }
        }
      `}</style>
    </motion.section>
  )
}