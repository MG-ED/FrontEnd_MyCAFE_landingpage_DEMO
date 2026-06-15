import { motion } from 'framer-motion'

export function FeatureCard({ feature }) {
  const Icon = feature.icon

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#d8b691]/15 text-[#f7e8d8] shadow-[0_16px_50px_rgba(206,151,95,0.18)]">
        <Icon className="h-6 w-6" />
      </div>
      <h4 className="text-xl font-semibold text-[#f6e9d8]">{feature.title}</h4>
      <p className="mt-3 text-sm leading-7 text-[#d7bfa9]">{feature.description}</p>
    </motion.article>
  )
}
