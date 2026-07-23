import { useState } from 'react'
import { motion } from 'framer-motion'
import { blogs } from '../data'
import AshlyImg from '../assets/Ashly.png'
import EmanImg from '../assets/Eman.png'
import JordanImg from '../assets/Jordan.png'
import { cardHover, slidePopUp, staggerContainer, viewportOptions } from '../utils/animations'

const photoMap = {
  Ashly: AshlyImg,
  Eman: EmanImg,
  Jordan: JordanImg,
}

const blogBgs = [
  'linear-gradient(145deg,#3d2810,#7a4e32)',
  'linear-gradient(145deg,#2a2018,#5c3a28)',
  'linear-gradient(145deg,#1c2614,#3d5030)',
]

export function Blogs() {
  const [expanded, setExpanded] = useState({})
  return (
    <motion.section
      id="blog"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerContainer}
      style={{ background:'#f5e6d8', paddingBottom: 52 }}
    >
      <div style={{ maxWidth: 960, margin:'0 auto', padding:'0 24px' }}>

        {/* Heading */}
        <motion.div variants={slidePopUp} className="will-change-transform transition-all duration-700 ease-out" style={{ textAlign:'center', paddingTop:40, paddingBottom:28 }}>
          <h2 style={{
            fontFamily: "'Josefin Sans',sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(18px,2.8vw,26px)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--text-dark)',
            margin: 0,
          }}>CUSTOMER REVIEWS</h2>
          <p style={{
            fontFamily: "'Lora',serif",
            fontSize: 13,
            fontStyle: 'italic',
            color: 'var(--text-soft)',
            marginTop: 8,
          }}>What Our Regulars Are Saying This Week</p>
        </motion.div>

        {/* 3-column grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          alignItems: 'start',
        }} className="blogs-grid">
          {blogs.map((b, i) => (
            <motion.article key={b.id}
              variants={slidePopUp}
              custom={i * 0.09}
              whileHover={cardHover}
              className="will-change-transform transition-all duration-300 ease-out"
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                background: '#fdf8f4',
                boxShadow: '0 2px 14px rgba(92,61,46,0.09)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
              }}>

              {/* Photo area */}
              <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/10',
                background: blogBgs[i],
                overflow: 'hidden',
                flexShrink: 0,
              }}>
                <img
                  src={photoMap[b.photo]}
                  alt={b.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                />
                {/* White dot accent */}
                <div style={{
                  position:'absolute', top:12, right:12,
                  width:14, height:14,
                  borderRadius:'50%',
                  background:'rgba(255,255,255,0.65)',
                }} />
                <div style={{
                  position:'absolute', inset:0,
                  background:'linear-gradient(to top,rgba(0,0,0,0.28),transparent)',
                }} />
                {/* Name overlay */}
                <div style={{
                  position:'absolute', bottom:10, left:14,
                  fontFamily: "'Josefin Sans',sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.06em',
                  color: '#fff',
                  textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                }}>{b.name}</div>
              </div>

              {/* Card text */}
              <div style={{ padding:'14px 16px 16px', flex:1, display:'flex', flexDirection:'column' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8 }}>
                  <p style={{
                    fontFamily: "'Josefin Sans',sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--caramel)',
                    margin: 0,
                  }}>{b.category}</p>
                  {/* Star rating */}
                  <div style={{ display:'flex', gap: 2 }}>
                    {Array.from({ length: b.rating }).map((_, si) => (
                      <span key={si} style={{ color:'#e8a820', fontSize: 11 }}>★</span>
                    ))}
                  </div>
                </div>
                <p style={{
                  fontFamily: "'Lora',serif",
                  fontSize: 12,
                  lineHeight: 1.65,
                  color: 'var(--text-mid)',
                  margin: '0 0 12px',
                  flex: 1,
                  display: expanded[b.id] ? 'block' : '-webkit-box',
                  WebkitLineClamp: expanded[b.id] ? 'unset' : 4,
                  WebkitBoxOrient: 'vertical',
                  overflow: expanded[b.id] ? 'visible' : 'hidden',
                }}>{b.excerpt}</p>
                <button
                  className="btn-read-more"
                  style={{ alignSelf:'flex-start' }}
                  onClick={(e) => {
                    e.stopPropagation()
                    setExpanded(prev => ({ ...prev, [b.id]: !prev[b.id] }))
                  }}
                >
                  {expanded[b.id] ? 'READ LESS' : 'READ MORE'}
                </button>
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .blogs-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.section>
  )
}