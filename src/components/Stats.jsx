import { motion } from 'framer-motion'
import { stats } from '../data'
import { slidePopUp, staggerContainer, viewportOptions } from '../utils/animations'

export function Stats() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerContainer}
      style={{ background:'#fdf8f4', padding:'44px 0' }}
    >
      <div style={{ maxWidth:960, margin:'0 auto', padding:'0 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 24,
          textAlign: 'center',
        }} className="stats-grid">
          {stats.map((s, i) => (
            <motion.div key={i}
              variants={slidePopUp}
              custom={i * 0.08}
              className="will-change-transform">
              <p style={{
                fontFamily: "'Playfair Display',serif",
                fontWeight: 700,
                fontSize: 'clamp(26px,3.5vw,36px)',
                color: 'var(--espresso)',
                margin: 0,
              }}>{s.value}</p>
              <p style={{
                fontFamily: "'Josefin Sans',sans-serif",
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-soft)',
                marginTop: 6,
              }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </motion.section>
  )
}
