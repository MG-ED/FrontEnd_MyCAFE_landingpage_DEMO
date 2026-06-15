import { motion } from 'framer-motion'
import { testimonials } from '../data'

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

const QuoteIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.18 }}>
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
  </svg>
)

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{
        background: 'linear-gradient(145deg, rgba(255,249,243,0.97) 0%, rgba(250,244,238,0.93) 100%)',
        borderRadius: 20,
        padding: '28px 26px',
        boxShadow: '0 4px 24px rgba(92,61,46,0.10), 0 1px 4px rgba(92,61,46,0.06)',
        border: '1px solid rgba(160,114,74,0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        backdropFilter: 'blur(8px)',
        cursor: 'default',
        transition: 'box-shadow 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="testimonial-card"
    >
      {/* Subtle gradient accent top */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 3,
        background: 'linear-gradient(90deg, var(--caramel), var(--warm-tan), transparent)',
        borderRadius: '20px 20px 0 0',
      }} />

      {/* Quote icon */}
      <div style={{ color: 'var(--caramel)', marginBottom: 14 }}>
        <QuoteIcon />
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: 3, marginBottom: 14, color: '#c8873a' }}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>

      {/* Review text */}
      <p style={{
        fontFamily: "'Lora', serif",
        fontSize: 13.5,
        lineHeight: 1.78,
        color: 'var(--text-mid)',
        margin: '0 0 22px',
        flex: 1,
      }}>
        "{testimonial.content}"
      </p>

      {/* Divider */}
      <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(160,114,74,0.2), transparent)', marginBottom: 18 }} />

      {/* Author row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
        {/* Profile image */}
        <div style={{
          width: 46,
          height: 46,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '2.5px solid rgba(160,114,74,0.3)',
          boxShadow: '0 4px 12px rgba(92,61,46,0.18)',
          flexShrink: 0,
          background: 'var(--latte)',
        }}>
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.style.display = 'flex'
              e.target.parentElement.style.alignItems = 'center'
              e.target.parentElement.style.justifyContent = 'center'
              e.target.parentElement.innerHTML = `<span style="font-family:'Josefin Sans',sans-serif;font-size:13px;font-weight:700;color:var(--espresso)">${testimonial.initials}</span>`
            }}
          />
        </div>

        <div>
          <p style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: '0.04em',
            color: 'var(--text-dark)',
            margin: '0 0 2px',
          }}>{testimonial.name}</p>
          <p style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: 11,
            color: 'var(--caramel)',
            fontWeight: 600,
            letterSpacing: '0.06em',
            margin: '0 0 1px',
          }}>{testimonial.role}</p>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: 10.5,
            color: 'var(--text-soft)',
            margin: 0,
            fontStyle: 'italic',
          }}>{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" style={{ background: 'var(--surface)', padding: '72px 0 80px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: 52 }}
        >
          <p style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--caramel)',
            margin: '0 0 12px',
          }}>Customer Reviews</p>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 'clamp(26px, 3.8vw, 38px)',
            color: 'var(--text-dark)',
            margin: '0 0 14px',
            lineHeight: 1.25,
          }}>
            Trusted by Café Owners<br />
            <span style={{ color: 'var(--caramel)' }}>Across the Philippines</span>
          </h2>

          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: 14,
            color: 'var(--text-mid)',
            maxWidth: 500,
            margin: '0 auto',
            lineHeight: 1.7,
            fontStyle: 'italic',
          }}>
            Real stories from real café owners who transformed their operations with MyCAFE.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }} className="testimonials-grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Bottom tag strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 40, justifyContent: 'center' }}
        >
          {['Café Management', 'Order Tracking', 'Sales Analytics', 'Inventory Control', 'Staff Scheduling', 'AI Assistant', 'Philippines'].map((tag, i) => (
            <span key={i} style={{
              padding: '6px 16px',
              borderRadius: 999,
              fontSize: 11,
              fontFamily: "'Josefin Sans', sans-serif",
              fontWeight: i === 0 || i === 6 ? 700 : 600,
              letterSpacing: '0.06em',
              background: i === 0 || i === 6 ? 'var(--espresso)' : 'transparent',
              color: i === 0 || i === 6 ? 'var(--cream)' : 'var(--text-soft)',
              border: i === 0 || i === 6 ? '1px solid var(--espresso)' : '1px solid rgba(160,114,74,0.25)',
            }}>
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      <style>{`
        .testimonial-card:hover {
          box-shadow: 0 12px 40px rgba(92,61,46,0.16), 0 2px 8px rgba(92,61,46,0.08) !important;
        }
        @media (max-width: 900px) {
          .testimonials-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
