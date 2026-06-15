import { motion } from 'framer-motion'
import { fadeInUp, scaleIn, viewportOptions } from '../utils/animations'
import { RiCheckboxCircleFill, RiArrowRightLine } from 'react-icons/ri'

const highlights = [
  'All-in-one café management platform',
  'Designed for modern coffee businesses',
  'Real-time data & intelligent analytics',
  'Works on any mobile device, anywhere',
]

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Label */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeInUp}
          className="mb-14"
        >
          <span className="section-label">About MyCAFE</span>
        </motion.div>

        {/* Bento grid */}
        <div className="grid lg:grid-cols-12 gap-4">

          {/* Main card */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions}
            variants={scaleIn} custom={0}
            className="lg:col-span-7 card-dark rounded-3xl p-8 sm:p-10 overflow-hidden relative"
          >
            {/* BG detail */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime/6 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-block tag-lime mb-6">Our Story</div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                Built for Modern<br />
                <span className="text-gradient-lime">Café Owners</span>
              </h2>
              <p className="text-chalk/55 leading-relaxed text-base sm:text-lg max-w-xl">
                MyCAFE is an all-in-one café management platform designed to simplify operations, increase efficiency, and help businesses grow through smart technology.
              </p>
              <div className="mt-8 space-y-3">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <RiCheckboxCircleFill className="text-lime text-lg shrink-0" />
                    <span className="text-chalk/70 text-sm">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* Image placeholder */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewportOptions}
              variants={scaleIn} custom={0.1}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] card-dark"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-lime flex items-center justify-center text-2xl mb-3">☕</div>
                <p className="text-chalk/40 text-xs text-center px-4">coffee-owner.jpg</p>
              </div>
              <img
                src="/assets/coffee-owner.jpg" alt="Café owner"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              {/* Label overlay */}
              <div className="absolute bottom-4 left-4">
                <span className="tag-lime text-[0.65rem]">A Creative Design Agency</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2 to-transparent" />
            </motion.div>

            {/* Stats pair */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial="hidden" whileInView="visible" viewport={viewportOptions}
                variants={fadeInUp} custom={0.15}
                className="card-dark rounded-2xl p-6 text-center"
              >
                <p className="font-display text-4xl font-bold text-lime">5yr</p>
                <p className="text-chalk/45 text-xs mt-1 font-medium uppercase tracking-wide">In Development</p>
              </motion.div>
              <motion.div
                initial="hidden" whileInView="visible" viewport={viewportOptions}
                variants={fadeInUp} custom={0.2}
                className="card-dark rounded-2xl p-6 text-center"
              >
                <p className="font-display text-4xl font-bold text-lime">PH</p>
                <p className="text-chalk/45 text-xs mt-1 font-medium uppercase tracking-wide">Made Locally</p>
              </motion.div>
            </div>
          </div>

          {/* Bottom full-width CTA band */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions}
            variants={fadeInUp} custom={0.1}
            className="lg:col-span-12 card-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-lime flex items-center justify-center text-xl shrink-0">🚀</div>
              <div>
                <p className="text-white font-semibold text-base sm:text-lg">Ready to transform your café?</p>
                <p className="text-chalk/45 text-sm mt-0.5">Join hundreds of café owners already growing with MyCAFE</p>
              </div>
            </div>
            <a href="#download" className="btn-lime px-7 py-3.5 rounded-xl text-sm whitespace-nowrap shrink-0 flex items-center gap-2">
              Get Started Free
              <RiArrowRightLine />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}