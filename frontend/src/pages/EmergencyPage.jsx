import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Ambulance, 
  Truck, 
  Shield, 
  AlertTriangle, 
  MapPin, 
  Clock, 
  Zap,
  Activity,
  TrendingUp,
  Bell,
  Play,
  Pause,
  RotateCcw,
  Navigation,
  ChevronRight,
  CheckCircle,
  XCircle
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import ProgressRing from '../components/ProgressRing'
import { useNotification } from '../context/NotificationContext'

const EmergencyPage = () => {
  const { addNotification } = useNotification()
  const [emergencyActive, setEmergencyActive] = useState(false)
  const [simulationMode, setSimulationMode] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState('ambulance')
  const [emergencyData, setEmergencyData] = useState({
    vehicleType: 'Ambulance',
    confidence: 0,
    speed: 0,
    eta: 0,
    currentLocation: '',
    destination: '',
    signalsActivated: 0,
    totalSignals: 0,
    distanceRemaining: 0,
    timeSaved: 0,
  })

  const [signalTimeline, setSignalTimeline] = useState([])
  const [notifications, setNotifications] = useState([])

  const vehicleTypes = [
    { id: 'ambulance', name: 'Ambulance', icon: Ambulance, color: 'red' },
    { id: 'fire', name: 'Fire Truck', icon: Truck, color: 'orange' },
    { id: 'police', name: 'Police Vehicle', icon: Shield, color: 'blue' },
  ]

  useEffect(() => {
    if (emergencyActive) {
      const interval = setInterval(() => {
        setEmergencyData(prev => ({
          ...prev,
          confidence: Math.min(99, prev.confidence + Math.random() * 5),
          speed: Math.floor(Math.random() * 30) + 50,
          eta: Math.max(0, prev.eta - 1),
          distanceRemaining: Math.max(0, prev.distanceRemaining - 0.1),
          timeSaved: prev.timeSaved + 0.1,
        }))
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [emergencyActive])

  const startSimulation = () => {
    setSimulationMode(true)
    setEmergencyActive(true)
    setEmergencyData({
      vehicleType: vehicleTypes.find(v => v.id === selectedVehicle).name,
      confidence: 85,
      speed: 65,
      eta: 300,
      currentLocation: 'Anna Salai, Chennai',
      destination: 'Government Hospital, Chennai',
      signalsActivated: 0,
      totalSignals: 12,
      distanceRemaining: 4.8,
      timeSaved: 0,
    })

    setSignalTimeline([
      { id: 1, name: 'Anna Salai Junction', status: 'activated', remaining: 10, eta: 18 },
      { id: 2, name: 'Gemini Flyover', status: 'activated', remaining: 15, eta: 35 },
      { id: 3, name: 'Teynampet Junction', status: 'preparing', remaining: 0, eta: 52 },
      { id: 4, name: 'Saidapet Signal', status: 'waiting', remaining: 0, eta: 68 },
      { id: 5, name: 'Kodambakkam Junction', status: 'waiting', remaining: 0, eta: 85 },
    ])

    addNotification(`🚑 ${vehicleTypes.find(v => v.id === selectedVehicle).name} detected`, 'warning')
    setTimeout(() => addNotification('🟢 Green Corridor Activated', 'success'), 1000)
    setTimeout(() => addNotification('📍 Route Optimized', 'info'), 2000)
    setTimeout(() => addNotification('🟢 12 Signals Activated', 'success'), 3000)
  }

  const stopSimulation = () => {
    setEmergencyActive(false)
    setSimulationMode(false)
    addNotification('✅ Emergency Vehicle Passed - Traffic Restored', 'success')
  }

  const resetSimulation = () => {
    setEmergencyActive(false)
    setSimulationMode(false)
    setEmergencyData({
      vehicleType: 'Ambulance',
      confidence: 0,
      speed: 0,
      eta: 0,
      currentLocation: '',
      destination: '',
      signalsActivated: 0,
      totalSignals: 0,
      distanceRemaining: 0,
      timeSaved: 0,
    })
    setSignalTimeline([])
  }

  const getSignalStatusIcon = (status) => {
    switch (status) {
      case 'activated': return <CheckCircle className="w-5 h-5 text-emerald-500" />
      case 'preparing': return <Clock className="w-5 h-5 text-orange-500" />
      case 'waiting': return <XCircle className="w-5 h-5 text-red-500" />
      default: return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getSignalStatusColor = (status) => {
    switch (status) {
      case 'activated': return 'bg-emerald-50 border-emerald-200'
      case 'preparing': return 'bg-orange-50 border-orange-200'
      case 'waiting': return 'bg-red-50 border-red-200'
      default: return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="page-container">
      {/* Emergency Banner */}
      <AnimatePresence>
        {emergencyActive && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-gradient-to-r from-red-600 to-orange-500 text-white p-4 rounded-2xl mb-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <AlertTriangle className="w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold">🚨 EMERGENCY MODE ACTIVE</h3>
                  <p className="opacity-90">Green Corridor System - Priority Signal Routing</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{Math.floor(emergencyData.eta / 60)}:{(emergencyData.eta % 60).toString().padStart(2, '0')}</div>
                <p className="text-sm opacity-90">ETA to Destination</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Vehicle Green Corridor</h1>
        <p className="text-gray-600">AI-powered emergency vehicle detection and priority signal routing</p>
      </div>

      {/* Simulation Controls */}
      {!simulationMode && (
        <GlassCard className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Simulation Mode</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {vehicleTypes.map((vehicle) => (
              <button
                key={vehicle.id}
                onClick={() => setSelectedVehicle(vehicle.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedVehicle === vehicle.id
                    ? `border-${vehicle.color}-500 bg-${vehicle.color}-50`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <vehicle.icon className={`w-8 h-8 mx-auto mb-2 text-${vehicle.color}-500`} />
                <p className="font-semibold text-gray-800">{vehicle.name}</p>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={startSimulation}
              className="flex-1 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Emergency Simulation
            </button>
          </div>
        </GlassCard>
      )}

      {simulationMode && (
        <div className="flex gap-3 mb-6">
          <button
            onClick={stopSimulation}
            className="flex-1 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Complete Emergency
          </button>
          <button
            onClick={resetSimulation}
            className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset Simulation
          </button>
        </div>
      )}

      {/* Emergency Operations Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* AI Detection Panel */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-gray-800">AI Detection</h3>
          </div>
          {emergencyActive ? (
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-xl border-2 border-red-200">
                <div className="flex items-center gap-3 mb-3">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    {vehicleTypes.find(v => v.id === selectedVehicle)?.icon && (
                      <vehicleTypes.find(v => v.id === selectedVehicle).icon className="w-6 h-6 text-white" />
                    )}
                  </motion.div>
                  <div>
                    <p className="font-bold text-gray-800">{emergencyData.vehicleType}</p>
                    <p className="text-sm text-gray-600">Detected via AI</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-2 bg-white rounded-lg">
                    <p className="text-xl font-bold text-red-600">{emergencyData.confidence.toFixed(1)}%</p>
                    <p className="text-xs text-gray-500">Confidence</p>
                  </div>
                  <div className="text-center p-2 bg-white rounded-lg">
                    <p className="text-xl font-bold text-sky-600">{emergencyData.speed} km/h</p>
                    <p className="text-xs text-gray-500">Speed</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Location</span>
                  <span className="font-medium text-gray-800">{emergencyData.currentLocation}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Destination</span>
                  <span className="font-medium text-gray-800">{emergencyData.destination}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Camera ID</span>
                  <span className="font-medium text-gray-800">CAM-001</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No emergency vehicle detected</p>
            </div>
          )}
        </GlassCard>

        {/* Green Corridor Status */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-gray-800">Green Corridor Status</h3>
          </div>
          {emergencyActive ? (
            <div className="space-y-4">
              <div className="flex flex-col items-center">
                <ProgressRing progress={(emergencyData.signalsActivated / emergencyData.totalSignals) * 100} size={120} color="emerald">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-emerald-600">{emergencyData.signalsActivated}/{emergencyData.totalSignals}</p>
                    <p className="text-xs text-gray-500">Signals Activated</p>
                  </div>
                </ProgressRing>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Distance Remaining</span>
                  <span className="font-medium text-gray-800">{emergencyData.distanceRemaining.toFixed(1)} km</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Time Saved</span>
                  <span className="font-medium text-emerald-600">{Math.floor(emergencyData.timeSaved / 60)}m {Math.floor(emergencyData.timeSaved % 60)}s</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Avg Delay Saved</span>
                  <span className="font-medium text-sky-600">45 sec/signal</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Green corridor not active</p>
            </div>
          )}
        </GlassCard>

        {/* Emergency Metrics */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-gray-800">Emergency Metrics</h3>
          </div>
          {emergencyActive ? (
            <div className="space-y-3">
              <div className="p-3 bg-sky-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Response Time</p>
                <p className="text-2xl font-bold text-sky-600">2.3s</p>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Vehicles Cleared</p>
                <p className="text-2xl font-bold text-emerald-600">156</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Priority Level</p>
                <p className="text-2xl font-bold text-orange-600">HIGH</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Lives Impacted</p>
                <p className="text-2xl font-bold text-purple-600">~50</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No active emergency</p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Traffic Signal Timeline */}
      <GlassCard className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Navigation className="w-5 h-5 text-sky-600" />
          <h3 className="font-bold text-gray-800">Traffic Signal Timeline</h3>
        </div>
        {emergencyActive && signalTimeline.length > 0 ? (
          <div className="space-y-4">
            {signalTimeline.map((signal, index) => (
              <motion.div
                key={signal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border-2 ${getSignalStatusColor(signal.status)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {getSignalStatusIcon(signal.status)}
                    <div>
                      <p className="font-semibold text-gray-800">{signal.name}</p>
                      <p className="text-sm text-gray-600">
                        {signal.status === 'activated' && `🟢 Activated • Remaining: ${signal.remaining}s`}
                        {signal.status === 'preparing' && `🟡 Preparing • ETA: ${signal.eta}s`}
                        {signal.status === 'waiting' && `🔴 Waiting • ETA: ${signal.eta}s`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">{signal.eta}s</p>
                    <p className="text-xs text-gray-500">ETA</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Navigation className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No active route</p>
          </div>
        )}
      </GlassCard>

      {/* AI Decision Card */}
      {emergencyActive && (
        <GlassCard className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-gray-800">AI Decision Analysis</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-purple-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Vehicle Type</p>
              <p className="font-bold text-gray-800">{emergencyData.vehicleType}</p>
            </div>
            <div className="p-4 bg-sky-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Confidence</p>
              <p className="font-bold text-sky-600">{emergencyData.confidence.toFixed(1)}%</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Predicted Arrival</p>
              <p className="font-bold text-emerald-600">{Math.floor(emergencyData.eta / 60)} min</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-1">Time Saved</p>
              <p className="font-bold text-orange-600">{Math.floor(emergencyData.timeSaved / 60)}m {Math.floor(emergencyData.timeSaved % 60)}s</p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Reason for Activation</p>
            <p className="text-gray-800">
              Emergency vehicle detected with {emergencyData.confidence.toFixed(1)}% confidence. 
              Current speed of {emergencyData.speed} km/h on route to {emergencyData.destination}. 
              {emergencyData.totalSignals} traffic signals identified on route. 
              Estimated time savings of {Math.floor(emergencyData.timeSaved / 60)} minutes {Math.floor(emergencyData.timeSaved % 60)} seconds.
            </p>
          </div>
        </GlassCard>
      )}

      {/* Emergency Analytics */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-sky-600" />
          <h3 className="font-bold text-gray-800">Monthly Emergency Statistics</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-red-50 rounded-xl">
            <p className="text-3xl font-bold text-red-600">127</p>
            <p className="text-sm text-gray-600">Total Emergencies</p>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-xl">
            <p className="text-3xl font-bold text-emerald-600">98.4%</p>
            <p className="text-sm text-gray-600">Success Rate</p>
          </div>
          <div className="text-center p-4 bg-sky-50 rounded-xl">
            <p className="text-3xl font-bold text-sky-600">4m 32s</p>
            <p className="text-sm text-gray-600">Avg Response</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-xl">
            <p className="text-3xl font-bold text-orange-600">18m</p>
            <p className="text-sm text-gray-600">Avg Time Saved</p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}

export default EmergencyPage
