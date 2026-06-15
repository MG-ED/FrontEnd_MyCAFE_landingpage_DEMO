import { motion } from 'framer-motion'
import { cardHover, slidePopUp, staggerContainer, viewportOptions } from '../utils/animations'

const aboutCards = [
  {
    id: 'management',
    badge: 'Easy Cafe Management',
    title: 'Smart & Easy Cafe Management',
    description:
      'MyCAFE App is an easy-to-use cafe management system designed to simplify everyday cafe operations. It helps cafe owners manage products, customer orders, and business activities in one modern and organized platform.',
    features: [],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="8" width="28" height="20" rx="4" stroke="currentColor" strokeWidth="2.2" fill="none"/>
        <path d="M4 14h28" stroke="currentColor" strokeWidth="2.2"/>
        <circle cx="10" cy="11" r="1.5" fill="currentColor"/>
        <circle cx="15" cy="11" r="1.5" fill="currentColor"/>
        <rect x="9" y="18" width="8" height="6" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        <path d="M21 19h6M21 22h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg,#3b1f0e 0%,#6b3a20 100%)',
    accent: '#d4956a',
  },
  {
    id: 'orders',
    badge: 'Order Management',
    title: 'Fast & Organized Order Management',
    description:
      'MyCAFE allows cafe owners and staff to manage multiple customer orders efficiently. The app helps track ongoing and completed orders, reduce mistakes, and improve customer service during busy hours.',
    features: [
      'Add and manage customer orders',
      'Track order status in real time',
      'Organize multiple orders easily',
      'Improve workflow and service speed',
    ],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="8" y="4" width="20" height="28" rx="3" stroke="currentColor" strokeWidth="2.2" fill="none"/>
        <path d="M13 12h10M13 17h10M13 22h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="11" cy="12" r="1.2" fill="currentColor"/>
        <circle cx="11" cy="17" r="1.2" fill="currentColor"/>
        <circle cx="11" cy="22" r="1.2" fill="currentColor"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg,#1a2e1a 0%,#2e5a2e 100%)',
    accent: '#6fcf6f',
  },
  {
    id: 'analytics',
    badge: 'Sales Analytics',
    title: 'Monitor Sales & Business Growth',
    description:
      'MyCAFE provides sales analytics and income monitoring tools to help cafe owners understand their daily business performance. Track revenue, analyze sales trends, and monitor business growth.',
    features: [
      'Daily income tracking',
      'Sales analytics and reports',
      'Monitor best-selling products',
      'View overall business performance',
    ],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 28V18l7-6 7 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="13" cy="18" r="2" fill="currentColor"/>
        <circle cx="20" cy="16" r="2" fill="currentColor"/>
        <path d="M6 28h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <rect x="7" y="22" width="4" height="6" rx="1" fill="currentColor" opacity="0.4"/>
        <rect x="16" y="20" width="4" height="8" rx="1" fill="currentColor" opacity="0.4"/>
        <rect x="25" y="16" width="4" height="12" rx="1" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg,#1a1230 0%,#2e2060 100%)',
    accent: '#a78bfa',
  },
]

export function Categories() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      variants={staggerContainer}
      style={{ background: '#f5e6d8', paddingBottom: 56 }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px' }}>

        {/* Heading */}
        <motion.div variants={slidePopUp} className="will-change-transform transition-all duration-700 ease-out" style={{ textAlign: 'center', paddingTop: 48, paddingBottom: 36 }}>
          <h2 style={{
            fontFamily: "'Josefin Sans', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(18px, 2.8vw, 26px)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--text-dark)',
            margin: 0,
          }}>
            About MyCAFE App
          </h2>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: 13,
            fontStyle: 'italic',
            color: 'var(--text-soft)',
            marginTop: 8,
          }}>
            Everything you need to run your cafe — in one powerful platform
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="about-cards-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
        }}>
          {aboutCards.map((card, i) => (
            <motion.div
              key={card.id}
              variants={slidePopUp}
              custom={i * 0.1}
              whileHover={cardHover}
              className="will-change-transform transition-all duration-300 ease-out"
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                background: card.gradient,
                display: 'flex',
                flexDirection: 'column',
                padding: '28px 24px 24px',
                minHeight: 340,
                boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
                cursor: 'pointer',
              }}
            >
              {/* Icon + Badge row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{
                  color: card.accent,
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {card.icon}
                </div>
                <span style={{
                  fontFamily: "'Josefin Sans', sans-serif",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: card.accent,
                  background: 'rgba(255,255,255,0.1)',
                  border: `1px solid ${card.accent}55`,
                  borderRadius: 20,
                  padding: '4px 10px',
                  whiteSpace: 'nowrap',
                }}>
                  {card.badge}
                </span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 17,
                fontWeight: 700,
                color: '#fff',
                margin: '0 0 12px',
                lineHeight: 1.35,
              }}>
                {card.title}
              </h3>

              {/* Description */}
              <p style={{
                fontFamily: "'Lora', serif",
                fontSize: 12.5,
                color: 'rgba(255,255,255,0.72)',
                lineHeight: 1.7,
                margin: '0 0 16px',
                flex: card.features.length === 0 ? 1 : 'none',
              }}>
                {card.description}
              </p>

              {/* Features list */}
              {card.features.length > 0 && (
                <ul style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  flex: 1,
                }}>
                  {card.features.map((feat, fi) => (
                    <li key={fi} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontFamily: "'Josefin Sans', sans-serif",
                      fontSize: 11.5,
                      color: 'rgba(255,255,255,0.82)',
                      lineHeight: 1.4,
                    }}>
                      <span style={{
                        flexShrink: 0,
                        marginTop: 3,
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: card.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1.5 4l2 2L6.5 2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .about-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
        @media (min-width: 768px) and (max-width: 960px) {
          .about-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .about-cards-grid > div:last-child:nth-child(odd) {
            grid-column: 1 / -1;
            max-width: 55%;
            margin: 0 auto;
            width: 100%;
          }
        }
      `}</style>
    </motion.section>
  )
}
