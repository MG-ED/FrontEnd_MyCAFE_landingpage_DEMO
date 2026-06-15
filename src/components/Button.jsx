import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-gradient-to-r from-[#d6a47f] to-[#dbae7c] text-[#2c170f] shadow-[0_18px_50px_rgba(218,156,108,0.22)] hover:from-[#e9c59b] hover:to-[#d7a873]',
  secondary: 'border border-white/15 bg-white/5 text-white/90 hover:bg-white/10',
}

export function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${variants[variant]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2dfc7] ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
