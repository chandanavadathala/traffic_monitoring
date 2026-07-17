import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

const GradientButton = ({ children, className, variant = 'primary', ...props }) => {
  const variants = {
    primary: 'gradient-primary',
    secondary: 'bg-white text-sky-600 border-2 border-sky-200',
    danger: 'bg-gradient-to-r from-red-400 to-orange-400',
    success: 'bg-gradient-to-r from-emerald-400 to-green-400',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default GradientButton
