import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { appScreens } from '../data'
import { fadeInUp, viewportOptions } from '../utils/animations'
import { RiArrowRightLine } from 'react-icons/ri'

const screenIcons = ['📊', '📈', '🛒', '📦']

function ScreenPlaceholder({ label, description, index }) {
  const bgs = ['#0d1a0d', '#0d0d1a', '#1a0d0d', '#0d1a1a']
  return (
    <div className="w-full h-full rounded-[2.2rem] flex flex-col items-center justify-center p-6" style={{ background: bgs[index] }}>
      <div className="text-5xl mb-4">{screenIcons[index]}</div>
      <p className="text-white font-semibold text-sm">{label}</p>
      <p className="text-white/40 text-xs mt-1">{description}</p>
    </div>
  )
}

export function AppShowcase() {
  const [active, setActive] = useState(0)

  return (
    <section id="showcase" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-lime/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeInUp}
          className="mb-14"
        >
          <span className="section-label block mb-5">App Preview</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Beautifully Designed<br />
            <span className="text-gradient-lime">Mobile Experience</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Phone */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeInUp}
            className="flex justify-center order-2 lg:order-1"
          >
            <div className="relative">
              <div className="w-[240px] sm:w-[280px] aspect-[9/19.5] rounded-[3rem] border-2 border-white/12 bg-ink-2 shadow-[0_40px_100px_rgba(0,0,0,0.8),0_0_50px_rgba(200,241,53,0.1)] overflow-hidden animate-float-slow">
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 bg-ink rounded-full z-10" />
                <div className="absolute inset-2 rounded-[2.5rem] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full"
                    >
                      <img
                        src={appScreens[active].src}
                        alt={appScreens[active].label}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none' }}
                      />
                      <ScreenPlaceholder
                        label={appScreens[active].label}
                        description={appScreens[active].description}
                        index={active}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="absolute inset-x-8 -bottom-4 h-16 bg-lime/15 blur-3xl rounded-full" />
            </div>
          </motion.div>

          {/* Screen selector */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions}
            variants={fadeInUp} custom={0.15}
            className="space-y-3 order-1 lg:order-2"
          >
            <p className="section-label mb-5 block">App Screens</p>
            {appScreens.map((screen, i) => (
              <button
                key={screen.id}
                onClick={() => setActive(i)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-250 ${
                  active === i
                    ? 'border-lime/40 bg-lime/8'
                    : 'border-white/8 card-dark hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all shrink-0 ${
                    active === i ? 'bg-lime text-ink' : 'bg-white/5 text-white'
                  }`}>
                    {screenIcons[i]}
                  </div>
                  <div className="min-w-0">
                    <p className={`font-semibold text-sm ${active === i ? 'text-lime' : 'text-chalk/75'}`}>
                      {screen.label}
                    </p>
                    <p className="text-chalk/35 text-xs mt-0.5 truncate">{screen.description}</p>
                  </div>
                  {active === i && (
                    <div className="ml-auto shrink-0">
                      <RiArrowRightLine className="text-lime" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}