import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Camera, Car, Activity, Clock, AlertTriangle, Brain, TrendingUp, Zap, Signal, MapPin } from 'lucide-react'
import GlassCard from './GlassCard'
import ProgressRing from './ProgressRing'
import { useNotification } from '../context/NotificationContext'

const IntersectionMonitoringModal = ({ intersection, onClose }) => {
  const { addNotification } = useNotification()
  const [isDetecting, setIsDetecting] = useState(true)
  const [detectionData, setDetectionData] = useState({
    cars: 0,
    bikes: 0,
    buses: 0,
    trucks: 0,
    fps: 0,
    confidence: 0,
  })

  useEffect(() => {
    let interval
    if (isDetecting) {
      interval = setInterval(() => {
        setDetectionData(prev => ({
          cars: Math.floor(Math.random() * 20) + 10,
          bikes: Math.floor(Math.random() * 15) + 5,
          buses: Math.floor(Math.random() * 5) + 1,
          trucks: Math.floor(Math.random() * 8) + 2,
          fps: Math.floor(Math.random() * 10) + 25,
          confidence: (Math.random() * 10 + 85).toFixed(1),
        }))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isDetecting])

  if (!intersection) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="gradient-primary p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Signal className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{intersection.name}</h2>
                  <p className="opacity-90">AI-Powered Traffic Monitoring</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Camera Feed */}
              <div className="lg:col-span-2 space-y-6">
                {/* Live Camera Feed */}
                <GlassCard>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Camera className="w-5 h-5 text-sky-600" />
                      <h3 className="font-bold text-gray-800">Live Camera Feed</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Camera 1</span>
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                  </div>

                  <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden mb-4">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white text-lg">Processing Video Feed...</p>
                      </div>
                    </div>

                    {/* Simulated Bounding Boxes */}
                    <motion.div
                      className="absolute top-1/4 left-1/4 w-24 h-16 border-2 border-emerald-400 rounded"
                      animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="absolute -top-6 left-0 bg-emerald-500 text-white text-xs px-2 py-1 rounded">
                        Car 95%
                      </span>
                    </motion.div>

                    <motion.div
                      className="absolute top-1/2 right-1/4 w-20 h-12 border-2 border-sky-400 rounded"
                      animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <span className="absolute -top-6 left-0 bg-sky-500 text-white text-xs px-2 py-1 rounded">
                        Bike 88%
                      </span>
                    </motion.div>

                    {/* Overlay Stats */}
                    <div className="absolute top-4 left-4 space-y-2">
                      <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                        FPS: {detectionData.fps}
                      </div>
                      <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                        Confidence: {detectionData.confidence}%
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition-colors">
                      Start Detection
                    </button>
                    <button className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                      Pause
                    </button>
                    <button className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                      Reset
                    </button>
                  </div>
                </GlassCard>

                {/* Vehicle Detection Stats */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Car className="w-5 h-5 text-sky-600" />
                    <h3 className="font-bold text-gray-800">Vehicle Detection</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { name: 'Cars', count: detectionData.cars, color: 'sky' },
                      { name: 'Bikes', count: detectionData.bikes, color: 'emerald' },
                      { name: 'Buses', count: detectionData.buses, color: 'orange' },
                      { name: 'Trucks', count: detectionData.trucks, color: 'purple' },
                    ].map((vehicle) => (
                      <div key={vehicle.name} className="text-center p-4 bg-gray-50 rounded-xl">
                        <p className="text-3xl font-bold text-gray-800">{vehicle.count}</p>
                        <p className="text-sm text-gray-600">{vehicle.name}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Historical Analytics */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-800">Historical Analytics</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Average Daily Traffic</span>
                      <span className="font-semibold text-gray-800">2,450 vehicles</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Peak Hour</span>
                      <span className="font-semibold text-gray-800">8:00 AM - 9:00 AM</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Avg Waiting Time</span>
                      <span className="font-semibold text-gray-800">32 seconds</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">Signal Efficiency</span>
                      <span className="font-semibold text-emerald-600">94%</span>
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* Right Column - Stats & Controls */}
              <div className="space-y-6">
                {/* Traffic Density */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-5 h-5 text-sky-600" />
                    <h3 className="font-bold text-gray-800">Traffic Density</h3>
                  </div>
                  <div className="flex flex-col items-center">
                    <ProgressRing progress={intersection.congestion === 'High' ? 85 : intersection.congestion === 'Medium' ? 55 : 25} size={120} color={intersection.congestion === 'High' ? 'red' : intersection.congestion === 'Medium' ? 'orange' : 'emerald'} />
                    <p className="text-2xl font-bold text-gray-800 mt-4">{intersection.congestion}</p>
                    <p className="text-sm text-gray-500">Current Congestion</p>
                  </div>
                </GlassCard>

                {/* Signal Status */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Signal className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-800">Signal Status</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                      <span className="text-sm text-gray-600">Current Signal</span>
                      <span className="font-semibold text-emerald-600">{intersection.signal}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-sky-50 rounded-lg">
                      <span className="text-sm text-gray-600">Recommended Green</span>
                      <span className="font-semibold text-sky-600">{intersection.waitingTime + 15}s</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <span className="text-sm text-gray-600">AI Confidence</span>
                      <span className="font-semibold text-orange-600">92%</span>
                    </div>
                  </div>
                </GlassCard>

                {/* Emergency Detection */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="w-5 h-5 text-red-600" />
                    <h3 className="font-bold text-gray-800">Emergency Detection</h3>
                  </div>
                  {intersection.emergency ? (
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">Ambulance Detected</p>
                          <p className="text-sm text-gray-600">Priority signal activated</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-red-600">
                        <Clock className="w-4 h-4" />
                        <span>ETA: 45 seconds</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No emergency vehicles detected</p>
                    </div>
                  )}
                </GlassCard>

                {/* AI Recommendations */}
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Brain className="w-5 h-5 text-purple-600" />
                    <h3 className="font-bold text-gray-800">AI Recommendations</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                      <p className="text-sm font-medium text-gray-800">Increase green time by 15s</p>
                      <p className="text-xs text-gray-500">Based on current density</p>
                    </div>
                    <div className="p-3 bg-sky-50 rounded-lg border-l-4 border-sky-500">
                      <p className="text-sm font-medium text-gray-800">Optimize signal cycle</p>
                      <p className="text-xs text-gray-500">Reduce waiting time by 20%</p>
                    </div>
                  </div>
                </GlassCard>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <button className="w-full py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors">
                    Apply AI Recommendations
                  </button>
                  <button className="w-full py-3 bg-sky-500 text-white rounded-xl font-medium hover:bg-sky-600 transition-colors">
                    View Full Analytics
                  </button>
                  <button className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors">
                    Export Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default IntersectionMonitoringModal
