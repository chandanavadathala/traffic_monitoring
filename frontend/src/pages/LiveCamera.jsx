import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Camera, 
  Upload, 
  Play, 
  Pause, 
  RotateCcw,
  Car,
  Bike,
  Bus,
  Truck,
  AlertTriangle,
  Activity,
  Clock,
  Zap,
  Download
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import GradientButton from '../components/GradientButton'
import { useNotification } from '../context/NotificationContext'

const LiveCamera = () => {
  const { addNotification } = useNotification()
  const [isDetecting, setIsDetecting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [detectionData, setDetectionData] = useState({
    cars: 0,
    bikes: 0,
    buses: 0,
    trucks: 0,
    fps: 0,
    confidence: 0,
  })

  const vehicleTypes = [
    { name: 'Cars', count: detectionData.cars, icon: Car, color: 'sky' },
    { name: 'Bikes', count: detectionData.bikes, icon: Bike, color: 'emerald' },
    { name: 'Buses', count: detectionData.buses, icon: Bus, color: 'orange' },
    { name: 'Trucks', count: detectionData.trucks, icon: Truck, color: 'purple' },
  ]

  const detectionTimeline = [
    { time: '10:00', event: 'High traffic detected', type: 'warning' },
    { time: '10:05', event: 'Emergency vehicle cleared', type: 'success' },
    { time: '10:10', event: 'Signal optimized', type: 'info' },
    { time: '10:15', event: 'Congestion reduced', type: 'success' },
  ]

  useEffect(() => {
    let interval
    if (isDetecting && !isPaused) {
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
  }, [isDetecting, isPaused])

  const handleStartDetection = () => {
    setIsDetecting(true)
    setIsPaused(false)
    addNotification('Detection started', 'success')
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
    addNotification(isPaused ? 'Detection resumed' : 'Detection paused', 'info')
  }

  const handleReset = () => {
    setIsDetecting(false)
    setIsPaused(false)
    setDetectionData({
      cars: 0,
      bikes: 0,
      buses: 0,
      trucks: 0,
      fps: 0,
      confidence: 0,
    })
    addNotification('Detection reset', 'info')
  }

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Camera Feed</h1>
        <p className="text-gray-600">Real-time vehicle detection with AI-powered analytics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Feed Section */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-gray-800">Video Feed</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Camera 1</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>

            {/* Video Placeholder */}
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden mb-4">
              {isDetecting ? (
                <>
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
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">Upload a video or start detection</p>
                  </div>
                </div>
              )}

              {/* Overlay Stats */}
              {isDetecting && (
                <div className="absolute top-4 left-4 space-y-2">
                  <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                    FPS: {detectionData.fps}
                  </div>
                  <div className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                    Confidence: {detectionData.confidence}%
                  </div>
                </div>
              )}
            </div>

            {/* Control Buttons */}
            <div className="flex flex-wrap gap-3">
              <GradientButton onClick={handleStartDetection} disabled={isDetecting}>
                <Play className="w-4 h-4 mr-2" />
                Start Detection
              </GradientButton>
              <GradientButton variant="secondary" onClick={handlePause} disabled={!isDetecting}>
                {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                {isPaused ? 'Resume' : 'Pause'}
              </GradientButton>
              <GradientButton variant="secondary" onClick={handleReset}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </GradientButton>
              <GradientButton variant="secondary">
                <Upload className="w-4 h-4 mr-2" />
                Upload Video
              </GradientButton>
              <GradientButton variant="secondary">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </GradientButton>
            </div>
          </GlassCard>

          {/* Detection Timeline */}
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">Detection Timeline</h3>
            <div className="space-y-3">
              {detectionTimeline.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-sky-500" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-800">{item.event}</span>
                      <span className="text-xs text-gray-500">{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Statistics Panel */}
        <div className="space-y-6">
          {/* Vehicle Counts */}
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">Vehicle Detection</h3>
            <div className="space-y-4">
              {vehicleTypes.map((vehicle) => (
                <div key={vehicle.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-${vehicle.color}-100 flex items-center justify-center`}>
                      <vehicle.icon className={`w-5 h-5 text-${vehicle.color}-600`} />
                    </div>
                    <span className="font-medium text-gray-700">{vehicle.name}</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{vehicle.count}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Emergency Detection */}
          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <h3 className="font-bold text-gray-800">Emergency Detection</h3>
            </div>
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Ambulance Detected</p>
                  <p className="text-sm text-gray-600">Priority signal activated</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-orange-600">
                <Clock className="w-4 h-4" />
                <span>ETA: 45 seconds</span>
              </div>
            </div>
          </GlassCard>

          {/* Performance Metrics */}
          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-sky-500" />
              <h3 className="font-bold text-gray-800">Performance</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Processing Speed</span>
                  <span className="text-sky-600 font-medium">{detectionData.fps} FPS</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-500 rounded-full transition-all" style={{ width: `${(detectionData.fps / 35) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Detection Accuracy</span>
                  <span className="text-emerald-600 font-medium">{detectionData.confidence}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${detectionData.confidence}%` }} />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default LiveCamera
