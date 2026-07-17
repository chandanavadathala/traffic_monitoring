import { motion } from 'framer-motion'
import CountUp from 'react-countup'

const StatCard = ({ title, value, icon: Icon, color = 'sky', trend, suffix = '' }) => {
  const colors = {
    sky: { bg: 'bg-sky-100', text: 'text-sky-600', gradient: 'from-sky-400 to-sky-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', gradient: 'from-emerald-400 to-emerald-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600', gradient: 'from-orange-400 to-orange-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600', gradient: 'from-red-400 to-red-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', gradient: 'from-purple-400 to-purple-600' },
  }

  const colorSet = colors[color] || colors.sky

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="stat-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${colorSet.bg} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${colorSet.text}`} />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
      <p className={`text-3xl font-bold ${colorSet.text}`}>
        <CountUp end={value} duration={2} suffix={suffix} />
      </p>
    </motion.div>
  )
}

export default StatCard
