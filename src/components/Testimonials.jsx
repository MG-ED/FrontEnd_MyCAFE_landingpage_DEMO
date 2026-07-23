import { useState } from 'react'
import { motion } from 'framer-motion'
import { testimonials } from '../data'
import { fadeInUp, staggerContainer, viewportOptions } from '../utils/animations'
import { RiStarFill, RiDoubleQuotesL, RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index * 0.1}
      className="card-dark rounded-2xl p-6 sm:p-7 border border-white/6 hover:border-lime/15 transition-all duration-300 flex flex-col"
    >
      <RiDoubleQuotesL className="text-lime/30 text-3xl mb-4" />

      <p className="text-chalk/65 text-sm leading-relaxed flex-1 mb-5">
        "{testimonial.content}"
      </p>

      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <RiStarFill key={i} className="text-lime text-xs" />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-5 border-t border-white/8">
        <div className="w-10 h-10 rounded-full bg-lime/20 flex items-center justify-center text-lime text-xs font-bold shrink-0 relative overflow-hidden">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="absolute inset-0 w-full h-full object-cover rounded-full"
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <span>{testimonial.initials}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-chalk/40 text-xs">{testimonial.role}</p>
          <p className="text-lime/50 text-xs">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions} variants={fadeInUp}
          >
            <span className="section-label block mb-5">Testimonials</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Loved by Café Owners<br />
              <span className="text-gradient-lime">Across the Philippines</span>
            </h2>
          </motion.div>

          {/* Nav arrows */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewportOptions}
            variants={fadeInUp} custom={0.1}
            className="flex items-center gap-3 shrink-0"
          >
            <button className="w-10 h-10 rounded-full card-dark border border-white/10 flex items-center justify-center text-chalk/60 hover:text-white hover:border-lime/30 transition-all">
              <RiArrowLeftLine />
            </button>
            <button className="w-10 h-10 rounded-full bg-lime flex items-center justify-center text-ink hover:bg-lime-soft transition-all">
              <RiArrowRightLine />
            </button>
          </motion.div>
        </div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportOptions}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </motion.div>

        {/* Bottom tag strip */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportOptions}
          variants={fadeInUp} custom={0.2}
          className="mt-10 overflow-hidden"
        >
          <div className="flex flex-wrap gap-2">
            {['Café Management','Order Tracking','Analytics','Inventory','Staff Management','Mobile POS','Philippines'].map((tag, i) => (
              <span key={i} className={`px-4 py-1.5 rounded-full text-xs font-medium border ${
                i % 3 === 0
                  ? 'bg-lime text-ink border-lime font-bold'
                  : 'border-white/10 text-chalk/50'
              }`}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}