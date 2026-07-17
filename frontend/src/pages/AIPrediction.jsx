import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Activity,
  Gauge,
  Clock,
  Zap,
  Target,
  BarChart3
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import ProgressRing from '../components/ProgressRing'
import { useNotification } from '../context/NotificationContext'

const AIPrediction = () => {
  const { addNotification } = useNotification()
  const [predictions, setPredictions] = useState({
    currentDensity: 65,
    predictedDensity: 78,
    recommendedGreenTime: 45,
    confidence: 92,
    riskLevel: 'Medium',
  })

  const riskLevels = {
    Low: { color: 'emerald', value: 25 },
    Medium: { color: 'orange', value: 50 },
    High: { color: 'red', value: 75 },
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setPredictions(prev => ({
        ...prev,
        currentDensity: Math.floor(Math.random() * 30) + 50,
        predictedDensity: Math.floor(Math.random() * 30) + 60,
        confidence: Math.floor(Math.random() * 10) + 85,
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getRiskColor = (level) => {
    switch (level) {
      case 'Low': return 'text-emerald-600 bg-emerald-50'
      case 'Medium': return 'text-orange-600 bg-orange-50'
      case 'High': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Prediction Engine</h1>
        <p className="text-gray-600">Machine learning powered traffic forecasting and optimization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Current vs Predicted Density */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-gray-800">Traffic Density</h3>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">Current Density</p>
              <div className="flex items-center gap-4">
                <ProgressRing progress={predictions.currentDensity} size={100} color="sky" />
                <div>
                  <p className="text-3xl font-bold text-sky-600">{predictions.currentDensity}%</p>
                  <p className="text-sm text-gray-500">Real-time</p>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Predicted Density</p>
              <div className="flex items-center gap-4">
                <ProgressRing progress={predictions.predictedDensity} size={100} color="orange" />
                <div>
                  <p className="text-3xl font-bold text-orange-600">{predictions.predictedDensity}%</p>
                  <p className="text-sm text-gray-500">Next 15 min</p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* AI Confidence */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-gray-800">AI Confidence</h3>
          </div>
          <div className="flex flex-col items-center justify-center h-64">
            <ProgressRing progress={predictions.confidence} size={180} strokeWidth={12} color="purple">
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-600">{predictions.confidence}%</p>
                <p className="text-sm text-gray-500">Confidence</p>
              </div>
            </ProgressRing>
            <p className="text-sm text-gray-600 mt-4">Model accuracy based on historical data</p>
          </div>
        </GlassCard>

        {/* Risk Level */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <h3 className="font-bold text-gray-800">Risk Assessment</h3>
          </div>
          <div className="flex flex-col items-center justify-center h-64">
            <div className={`w-32 h-32 rounded-full ${getRiskColor(predictions.riskLevel)} flex items-center justify-center mb-4`}>
              <AlertTriangle className="w-16 h-16" />
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-2">{predictions.riskLevel} Risk</p>
            <p className="text-sm text-gray-500 text-center">Based on predicted congestion patterns</p>
          </div>
        </GlassCard>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Signal Timing Recommendation */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-gray-800">Recommended Green Time</h3>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-5xl font-bold text-emerald-600 mb-2">{predictions.recommendedGreenTime}s</p>
              <p className="text-gray-600">Optimal signal duration</p>
            </div>
            <div className="w-24 h-24">
              <ProgressRing progress={75} size={96} color="emerald" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
              <span className="text-sm text-gray-600">Current Green Time</span>
              <span className="font-semibold text-gray-800">30s</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-sky-50 rounded-lg">
              <span className="text-sm text-gray-600">AI Recommended</span>
              <span className="font-semibold text-sky-600">{predictions.recommendedGreenTime}s</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <span className="text-sm text-gray-600">Potential Improvement</span>
              <span className="font-semibold text-orange-600">+50%</span>
            </div>
          </div>
        </GlassCard>

        {/* Emergency Vehicle Priority */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-gray-800">Emergency Priority</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-xl border border-red-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Ambulance Detected</p>
                  <p className="text-sm text-gray-600">Route: Main St → Hospital</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-lg font-bold text-red-600">00:45</p>
                  <p className="text-xs text-gray-500">ETA</p>
                </div>
                <div className="text-center p-2 bg-white rounded-lg">
                  <p className="text-lg font-bold text-emerald-600">Active</p>
                  <p className="text-xs text-gray-500">Status</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-sky-50 rounded-xl border border-sky-200">
              <p className="font-semibold text-gray-800 mb-2">Green Corridor</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-gray-600">Main Street - Green</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-gray-600">5th Avenue - Green</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-sm text-gray-600">Oak Avenue - Yellow (upcoming)</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Prediction Timeline */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-sky-600" />
          <h3 className="font-bold text-gray-800">Prediction Timeline</h3>
        </div>
        <div className="space-y-4">
          {[
            { time: 'Now', density: 65, prediction: 'Current traffic flow' },
            { time: '+5 min', density: 72, prediction: 'Increasing due to rush hour' },
            { time: '+10 min', density: 78, prediction: 'Peak congestion expected' },
            { time: '+15 min', density: 70, prediction: 'Gradual decrease' },
            { time: '+20 min', density: 55, prediction: 'Traffic normalization' },
            { time: '+30 min', density: 45, prediction: 'Low traffic period' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-20 text-sm font-medium text-gray-600">{item.time}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-800">{item.density}% Density</span>
                  <span className="text-xs text-gray-500">{item.prediction}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.density}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      item.density > 70 ? 'bg-red-500' : item.density > 50 ? 'bg-orange-500' : 'bg-emerald-500'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}

export default AIPrediction
