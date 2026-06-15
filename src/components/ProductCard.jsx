import { motion } from 'framer-motion'

export function ProductCard({ product }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl"
    >
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#f1d5b9] via-[#d39f72] to-[#603927] opacity-70" />
      <div className="relative z-10 flex flex-col gap-5">
        <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#f1dfc9]">
          {product.label}
        </span>

        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-[#fff2e6]">{product.name}</h3>
          <p className="text-sm leading-6 text-[#d9c2ad]">{product.tagline}</p>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-[#1b0f0a]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="mb-4 flex items-center justify-between text-sm text-[#f3e6d0]">
            <span>{product.flavor}</span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#f7ecd8]">{product.price}</span>
          </div>
          <div className="h-44 overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#5f3e2e] via-[#a97f5b] to-[#dcc4a5] p-3">
            <div className="relative h-full rounded-[1.25rem] bg-[#2d1a13] shadow-[inset_0_0_40px_rgba(0,0,0,0.25)]">
              <div className="absolute -right-6 top-8 h-24 w-24 rounded-full bg-[#f5d2b1]/30 blur-3xl" />
              <div className="absolute left-6 top-10 h-24 w-24 rounded-full border border-[#f5e0ce]/15 bg-[#fff4e7]/10 blur-2xl" />
              <div className="absolute bottom-6 left-6 h-24 w-24 rounded-full bg-[#fff4e7]/10 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
