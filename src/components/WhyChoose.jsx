import { motion } from 'framer-motion'
import { whyChoose } from '../data'
import { fadeInUp, staggerContainer, viewportOptions } from '../utils/animations'
import {
  RiTimeLine, RiSpeedLine, RiPieChartLine,
  RiSmartphoneLine, RiBrainLine
} from 'react-icons/ri'

const iconMap = {
  time:         RiTimeLine,
  productivity: RiSpeedLine,
  decisions:    RiPieChartLine,
  anywhere:     RiSmartphoneLine,
  ai:           RiBrainLine,
}

/* ── Marquee banner ── */
const marqueeItems = ['Innovate', 'Inspire', 'Create', 'Grow', 'Manage', 'Optimize']

function MarqueeBanner() {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems]
  return (
    <div className="overflow-hidden border-y border-white/8 py-5 bg-ink-3">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-6">
            <span className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight whitespace-nowrap">
              {item}
            </span>
            <span className="text-lime text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function WhyChoose() {
  return (
    <section className="py-0 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-lime/20 to-transparent" />

      {/* Marquee */}
      <MarqueeBanner />

      <div className="py-20 sm:py-28">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-8 items-end mb-14">
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeInUp}
            >
              <span className="section-label block mb-5">Why MyCAFE</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                Meet Our <span className="text-lime">Team</span>
              </h2>
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewportOptions}
              variants={fadeInUp} custom={0.1}
            >
              <p className="text-chalk/50 text-base sm:text-lg leading-relaxed">
                We may be a compact team, but every feature is crafted with one goal — making your café more profitable and easier to manage.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {whyChoose.map((item, i) => {
              const Icon = iconMap[item.id]
              return (
                <motion.div
                  key={item.id}
                  variants={fadeInUp}
                  custom={i * 0.07}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="card-dark rounded-2xl p-7 border border-white/6 hover:border-lime/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center">
                      <Icon className="text-lime text-xl" />
                    </div>
                    <div className="text-right">
                      <p className="font-display text-3xl font-bold text-lime">{item.stat}</p>
                      <p className="text-chalk/35 text-xs mt-0.5">{item.statLabel}</p>
                    </div>
                  </div>
                  <h3 className="text-white font-display font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-chalk/50 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}