import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

const GlassCard = ({ children, className, hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ duration: 0.2 }}
      className={cn('glass-card p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
