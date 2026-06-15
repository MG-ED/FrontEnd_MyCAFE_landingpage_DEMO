import { motion } from 'framer-motion'
import Step1 from '../assets/Step1.png'
import Step2 from '../assets/Step2.png'
import Step3 from '../assets/Step3.png'
import Login from '../assets/DownloadTheApp.png'
import { cardHover, slidePopUp, staggerContainer, viewportOptions } from '../utils/animations'

const steps = [
  {
    id: 1,
    image: Login,
    title: 'Download the App',
    description: 'Get the MyCAFE app from the App Store or Google Play and open it on your device.',
  },
  {
    id: 2,
    image: Step1,
    title: 'Create an Account',
    description: 'Tap "Sign Up", enter your name, email address, and create a secure password.',
  },
  {
    id: 3,
    image: Step2,
    title: 'Set Up Your Café',
    description: 'Fill in your café details — name, location, and menu items to get started.',
  },
  {
    id: 4,
    image: Step3,
    title: 'Start Managing',
    description: 'You\'re all set! Begin tracking orders, inventory, and sales from your dashboard.',
  },
]

const stepBg = ['#dde0d2', '#ddd2dc', '#e0d5cb', '#d2ddd5']

function StepCard({ step, index }) {
  return (
    <motion.div
      variants={slidePopUp}
      custom={index * 0.09}
      whileHover={cardHover}
      className="will-change-transform transition-all duration-300 ease-out"
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        background: '#fdf8f4',
        boxShadow: '0 2px 16px rgba(92,61,46,0.10)',
        width: '100%',
        cursor: 'pointer',
      }}>

      {/* Image area */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1/1',
        background: stepBg[index % stepBg.length],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Step number badge */}
        <div style={{
          position: 'absolute',
          top: 10, left: 10,
          width: 28, height: 28,
          borderRadius: '50%',
          background: 'var(--espresso)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2,
        }}>
          <span style={{
            fontFamily: "'Josefin Sans',sans-serif",
            fontWeight: 700,
            fontSize: 12,
            color: '#f5e6d8',
          }}>{step.id}</span>
        </div>

        <img
          src={step.image}
          alt={step.title}
          style={{
            width: '80%',
            height: '80%',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* Card info */}
      <div style={{ padding: '14px 16px' }}>
        <p style={{
          fontFamily: "'Josefin Sans',sans-serif",
          fontWeight: 700,
          fontSize: 13,
          color: 'var(--text-dark)',
          margin: '0 0 6px',
          letterSpacing: '0.04em',
        }}>{step.title}</p>
        <p style={{
          fontFamily: "'Lora',serif",
          fontSize: 12,
          color: 'var(--text-soft)',
          margin: 0,
          lineHeight: 1.6,
        }}>{step.description}</p>
      </div>
    </motion.div>
  )
}

export function MilkShakes() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerContainer}
      style={{ background: '#f5e6d8', paddingTop: 4, paddingBottom: 52 }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px' }}>

        {/* Heading */}
        <motion.div variants={slidePopUp} className="will-change-transform transition-all duration-700 ease-out" style={{ textAlign: 'center', paddingTop: 40, paddingBottom: 28 }}>
          <h2 style={{
            fontFamily: "'Josefin Sans',sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(18px,2.8vw,26px)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--text-dark)',
            margin: 0,
          }}>HOW TO GET STARTED</h2>
          <p style={{
            fontFamily: "'Lora',serif",
            fontSize: 13,
            fontStyle: 'italic',
            color: 'var(--text-soft)',
            marginTop: 8,
          }}>Create Your MyCAFE Account in 4 Easy Steps</p>
        </motion.div>

        {/* 4-column grid */}
        <div className="steps-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}>
          {steps.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} />
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 400px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.section>
  )
}
