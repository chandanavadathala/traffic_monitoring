import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Car, 
  AlertTriangle, 
  Clock, 
  Signal,
  ArrowUp,
  ArrowDown,
  Activity,
  MapPin,
  Bell,
  Search,
  Filter,
  Download,
  Maximize2,
  Settings
} from 'lucide-react'
import StatCard from '../components/StatCard'
import GlassCard from '../components/GlassCard'
import ProgressRing from '../components/ProgressRing'
import { useNotification } from '../context/NotificationContext'

const Dashboard = () => {
  const { addNotification } = useNotification()
  const [emergencyMode, setEmergencyMode] = useState(false)
  const [selectedIntersection, setSelectedIntersection] = useState(null)

  const stats = [
    { title: 'Total Vehicles', value: 1247, icon: Car, color: 'sky', trend: 12 },
    { title: 'Congested Roads', value: 8, icon: AlertTriangle, color: 'orange', trend: -5 },
    { title: 'Avg Waiting Time', value: 45, icon: Clock, color: 'emerald', trend: -15, suffix: 's' },
    { title: 'Green Signals Active', value: 23, icon: Signal, color: 'emerald', trend: 8 },
  ]

  const intersections = [
    { id: 1, name: 'Main Street & 5th Ave', north: { count: 15, density: 45, signal: 'red', time: 30 }, south: { count: 22, density: 65, signal: 'green', time: 45 }, east: { count: 8, density: 25, signal: 'red', time: 60 }, west: { count: 12, density: 35, signal: 'red', time: 45 } },
    { id: 2, name: 'Oak Avenue & Park Road', north: { count: 18, density: 55, signal: 'green', time: 40 }, south: { count: 10, density: 30, signal: 'red', time: 50 }, east: { count: 25, density: 70, signal: 'red', time: 35 }, west: { count: 14, density: 40, signal: 'red', time: 55 } },
    { id: 3, name: 'Central Blvd & Market St', north: { count: 20, density: 60, signal: 'red', time: 25 }, south: { count: 16, density: 48, signal: 'red', time: 40 }, east: { count: 30, density: 85, signal: 'green', time: 55 }, west: { count: 11, density: 32, signal: 'red', time: 60 } },
    { id: 4, name: 'River Road & Bridge Ave', north: { count: 8, density: 24, signal: 'red', time: 45 }, south: { count: 12, density: 36, signal: 'red', time: 50 }, east: { count: 15, density: 45, signal: 'red', time: 35 }, west: { count: 19, density: 56, signal: 'green', time: 40 } },
  ]

  const signalColors = {
    green: 'bg-emerald-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  }

  const getSignalColor = (signal) => signalColors[signal] || signalColors.red

  useEffect(() => {
    // Simulate emergency detection
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setEmergencyMode(true)
        addNotification('Emergency vehicle detected at Main Street & 5th Ave', 'warning')
        setTimeout(() => setEmergencyMode(false), 10000)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [addNotification])

  return (
    <div className="page-container">
      {/* Emergency Banner */}
      <AnimatePresence>
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-2xl mb-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">EMERGENCY VEHICLE DETECTED</h3>
                  <p className="opacity-90">Green corridor activated - Priority signal routing</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">00:30</div>
                <p className="text-sm opacity-90">ETA to intersection</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Traffic Control Dashboard</h1>
          <p className="text-gray-600">Real-time traffic monitoring and signal management</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search intersections..."
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white/80 backdrop-blur"
            />
          </div>
          <button className="p-2 rounded-xl bg-white/80 backdrop-blur border border-gray-200 hover:bg-sky-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-xl bg-white/80 backdrop-blur border border-gray-200 hover:bg-sky-50 transition-colors">
            <Download className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-xl bg-white/80 backdrop-blur border border-gray-200 hover:bg-sky-50 transition-colors">
            <Maximize2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="card-grid mb-8">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Intersection Grid */}
        <div className="lg:col-span-2">
          <GlassCard className="mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title mb-0">Smart Intersection Grid</h2>
              <button className="flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-medium">
                <Settings className="w-4 h-4" />
                Configure
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {intersections.map((intersection) => (
                <motion.div
                  key={intersection.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card-dark p-4 rounded-xl cursor-pointer"
                  onClick={() => setSelectedIntersection(intersection)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-sky-600" />
                      <span className="font-semibold text-gray-800 text-sm">{intersection.name}</span>
                    </div>
                    <Activity className="w-4 h-4 text-emerald-500" />
                  </div>
                  
                  {/* 4-way intersection visualization */}
                  <div className="relative w-full aspect-square max-w-48 mx-auto">
                    {/* Center */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                      <Signal className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* North */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${getSignalColor(intersection.north.signal)} mb-1`} />
                      <span className="text-xs font-medium text-gray-600">{intersection.north.count}</span>
                      <ProgressRing progress={intersection.north.density} size={40} strokeWidth={3} color="sky" />
                    </div>
                    
                    {/* South */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                      <ProgressRing progress={intersection.south.density} size={40} strokeWidth={3} color="emerald" />
                      <span className="text-xs font-medium text-gray-600">{intersection.south.count}</span>
                      <div className={`w-3 h-3 rounded-full ${getSignalColor(intersection.south.signal)} mt-1`} />
                    </div>
                    
                    {/* East */}
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 flex flex-row items-center">
                      <ProgressRing progress={intersection.east.density} size={40} strokeWidth={3} color="orange" />
                      <span className="text-xs font-medium text-gray-600 ml-1">{intersection.east.count}</span>
                      <div className={`w-3 h-3 rounded-full ${getSignalColor(intersection.east.signal)} ml-1`} />
                    </div>
                    
                    {/* West */}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 flex flex-row items-center">
                      <div className={`w-3 h-3 rounded-full ${getSignalColor(intersection.west.signal)} mr-1`} />
                      <span className="text-xs font-medium text-gray-600 mr-1">{intersection.west.count}</span>
                      <ProgressRing progress={intersection.west.density} size={40} strokeWidth={3} color="purple" />
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">AI Recommendation</span>
                      <span className="text-emerald-600 font-medium">Optimize Signal</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Alerts */}
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Emergency Alerts</h3>
              <Bell className="w-5 h-5 text-orange-500" />
            </div>
            <div className="space-y-3">
              {[
                { type: 'warning', message: 'High congestion at Oak Ave', time: '2m ago' },
                { type: 'info', message: 'Signal maintenance scheduled', time: '15m ago' },
                { type: 'success', message: 'Traffic normalized at Main St', time: '30m ago' },
              ].map((alert, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border-l-4 ${
                    alert.type === 'warning' ? 'border-orange-400 bg-orange-50' :
                    alert.type === 'info' ? 'border-sky-400 bg-sky-50' :
                    'border-emerald-400 bg-emerald-50'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-800">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* System Health */}
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">System Health</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Camera Status</span>
                  <span className="text-emerald-600 font-medium">98%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '98%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">AI Processing</span>
                  <span className="text-sky-600 font-medium">95%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-500 rounded-full" style={{ width: '95%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Network</span>
                  <span className="text-emerald-600 font-medium">99%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '99%' }} />
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-left flex items-center gap-3 transition-colors">
                <Activity className="w-5 h-5 text-sky-600" />
                <span className="text-sm font-medium text-gray-700">View All Intersections</span>
              </button>
              <button className="w-full p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-left flex items-center gap-3 transition-colors">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">Open Map View</span>
              </button>
              <button className="w-full p-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-left flex items-center gap-3 transition-colors">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-700">Emergency Override</span>
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
