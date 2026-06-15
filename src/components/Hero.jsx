import { motion } from 'framer-motion'
import image1 from '../assets/image1.png'
import { heroReveal, smoothEase } from '../utils/animations'

const beans = [
  { top: '10%', left: '50%', size: 22, rot: 25 },
  { top: '6%', left: '62%', size: 30, rot: -15 },
  { top: '4%', left: '74%', size: 18, rot: 50 },
  { top: '20%', left: '80%', size: 28, rot: -35 },
  { top: '34%', left: '88%', size: 20, rot: 10 },
  { top: '50%', left: '84%', size: 24, rot: -55 },
  { top: '60%', left: '73%', size: 30, rot: 30 },
  { top: '70%', left: '82%', size: 18, rot: -20 },
  { top: '24%', left: '56%', size: 16, rot: 65 },
  { top: '42%', left: '70%', size: 22, rot: -8 },
  { top: '16%', left: '91%', size: 14, rot: 42 },
  { top: '74%', left: '90%', size: 20, rot: -48 },
  { top: '56%', left: '95%', size: 16, rot: 18 },
  { top: '82%', left: '76%', size: 26, rot: -30 },
]

function CoffeeBean({ bean, index }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10, scale: 0.88 }}
      animate={{ opacity: 0.74, y: 0, scale: 1 }}
      transition={{ delay: 0.25 + index * 0.035, duration: 0.55, ease: smoothEase }}
      className="will-change-transform"
      style={{
        position: 'absolute',
        top: bean.top,
        left: bean.left,
        width: bean.size,
        height: bean.size * 1.45,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8f5f38 0%, #3a2114 100%)',
        transform: `rotate(${bean.rot}deg)`,
        boxShadow: 'inset -3px -4px 6px rgba(0,0,0,0.28), 0 6px 14px rgba(0,0,0,0.16)',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          position: 'absolute',
          inset: '14% 44%',
          borderRadius: 999,
          background: 'rgba(245,230,216,0.22)',
        }}
      />
    </motion.span>
  )
}

export function Hero() {
  return (
    <section id="home" style={{ paddingTop: 60 }}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroReveal}
        className="will-change-transform"
        style={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: 280,
          background: 'linear-gradient(135deg,#1a0f0a 0%,#2b1a10 45%,#3d2418 100%)',
        }}
      >
        {beans.map((bean, index) => (
          <CoffeeBean key={`${bean.top}-${bean.left}`} bean={bean} index={index} />
        ))}

        <motion.img
          src={image1}
          alt="Coffee"
          initial={{ opacity: 0, x: 56, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 0.92, x: 0, scale: 1, rotate: 0 }}
          transition={{ delay: 0.28, duration: 0.9, ease: smoothEase }}
          className="will-change-transform"
          style={{
            position: 'absolute',
            bottom: '-30%',
            right: '4%',
            width: 'clamp(320px,52vw,480px)',
            height: 'auto',
            userSelect: 'none',
            pointerEvents: 'none',
            objectFit: 'contain',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg,rgba(20,10,5,0.88) 0%,rgba(20,10,5,0.6) 38%,transparent 72%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 10, padding: '52px 48px 60px', maxWidth: 520 }}>
          <motion.p
            variants={heroReveal}
            custom={0.12}
            className="will-change-transform"
            style={{
              fontFamily: "'Josefin Sans',sans-serif",
              fontSize: 11,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(220,190,160,0.88)',
              marginBottom: 8,
            }}
          >
            Make your cafe manageable with
          </motion.p>

          <motion.h1
            variants={heroReveal}
            custom={0.22}
            className="will-change-transform"
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 900,
              fontSize: 'clamp(56px,9vw,92px)',
              lineHeight: 0.95,
              color: '#f5e6d8',
              margin: '0 0 28px',
              letterSpacing: 0,
            }}
          >
            MyCAFE
          </motion.h1>

          <motion.div variants={heroReveal} custom={0.36} className="will-change-transform">
            <a href="#download" className="btn-shop-light transition-all duration-300 ease-out">
              download now
            </a>
          </motion.div>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%', height: 50 }}
          >
            <path d="M0,42 C200,10 400,62 720,38 C1020,14 1260,58 1440,42 L1440,64 L0,64 Z" fill="#f5e6d8" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
