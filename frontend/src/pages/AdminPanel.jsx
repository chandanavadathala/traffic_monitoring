import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  Users, 
  MapPin, 
  Camera, 
  Clock, 
  Sliders,
  FileText,
  Bell,
  Shield,
  Database,
  Save,
  Plus,
  Trash2,
  Edit
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import GradientButton from '../components/GradientButton'

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('intersections')

  const tabs = [
    { id: 'intersections', label: 'Intersections', icon: MapPin },
    { id: 'cameras', label: 'Cameras', icon: Camera },
    { id: 'signals', label: 'Signal Timing', icon: Clock },
    { id: 'thresholds', label: 'AI Thresholds', icon: Sliders },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const intersections = [
    { id: 1, name: 'Main Street & 5th Ave', status: 'Active', cameras: 4, lastUpdate: '2 min ago' },
    { id: 2, name: 'Oak Avenue & Park Road', status: 'Active', cameras: 3, lastUpdate: '5 min ago' },
    { id: 3, name: 'Central Blvd & Market St', status: 'Maintenance', cameras: 4, lastUpdate: '1 hour ago' },
    { id: 4, name: 'River Road & Bridge Ave', status: 'Active', cameras: 2, lastUpdate: '3 min ago' },
  ]

  const cameras = [
    { id: 1, name: 'Camera-001', location: 'Main St North', status: 'Online', fps: 30 },
    { id: 2, name: 'Camera-002', location: 'Main St South', status: 'Online', fps: 28 },
    { id: 3, name: 'Camera-003', location: 'Oak Ave East', status: 'Offline', fps: 0 },
    { id: 4, name: 'Camera-004', location: 'Central Blvd', status: 'Online', fps: 32 },
  ]

  const users = [
    { id: 1, name: 'Admin User', email: 'admin@visionai.com', role: 'Admin', lastActive: 'Now' },
    { id: 2, name: 'Operator 1', email: 'operator1@visionai.com', role: 'Operator', lastActive: '5 min ago' },
    { id: 3, name: 'Operator 2', email: 'operator2@visionai.com', role: 'Operator', lastActive: '1 hour ago' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'intersections':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Manage Intersections</h3>
              <GradientButton className="text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Intersection
              </GradientButton>
            </div>
            {intersections.map((intersection) => (
              <motion.div
                key={intersection.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-dark p-4 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{intersection.name}</p>
                    <p className="text-sm text-gray-500">{intersection.cameras} cameras • {intersection.lastUpdate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    intersection.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {intersection.status}
                  </span>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )

      case 'cameras':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Camera Status</h3>
              <GradientButton className="text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Camera
              </GradientButton>
            </div>
            {cameras.map((camera) => (
              <motion.div
                key={camera.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-dark p-4 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center">
                    <Camera className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{camera.name}</p>
                    <p className="text-sm text-gray-500">{camera.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    camera.status === 'Online' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {camera.status}
                  </span>
                  <span className="text-sm text-gray-500">{camera.fps} FPS</span>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )

      case 'signals':
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-gray-800">Signal Timing Configuration</h3>
            {[
              { name: 'Main Street', green: 30, yellow: 5, red: 45 },
              { name: 'Oak Avenue', green: 35, yellow: 5, red: 40 },
              { name: 'Central Blvd', green: 40, yellow: 5, red: 35 },
            ].map((signal, index) => (
              <GlassCard key={index}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">{signal.name}</h4>
                  <button className="text-sky-600 text-sm font-medium hover:text-sky-700">Edit</button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <p className="text-2xl font-bold text-emerald-600">{signal.green}s</p>
                    <p className="text-xs text-gray-500">Green</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <p className="text-2xl font-bold text-yellow-600">{signal.yellow}s</p>
                    <p className="text-xs text-gray-500">Yellow</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <p className="text-2xl font-bold text-red-600">{signal.red}s</p>
                    <p className="text-xs text-gray-500">Red</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        )

      case 'thresholds':
        return (
          <div className="space-y-6">
            <h3 className="font-bold text-gray-800">AI Detection Thresholds</h3>
            {[
              { name: 'Vehicle Detection Confidence', value: 85, unit: '%' },
              { name: 'Congestion Alert Level', value: 70, unit: '%' },
              { name: 'Emergency Detection Sensitivity', value: 90, unit: '%' },
              { name: 'Signal Optimization Threshold', value: 60, unit: '%' },
            ].map((threshold, index) => (
              <GlassCard key={index}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-800">{threshold.name}</span>
                  <span className="text-lg font-bold text-sky-600">{threshold.value}{threshold.unit}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={threshold.value}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                />
              </GlassCard>
            ))}
            <GradientButton className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Save Thresholds
            </GradientButton>
          </div>
        )

      case 'users':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800">User Management</h3>
              <GradientButton className="text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add User
              </GradientButton>
            </div>
            {users.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-dark p-4 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'Admin' ? 'bg-purple-100 text-purple-600' : 'bg-sky-100 text-sky-600'
                  }`}>
                    {user.role}
                  </span>
                  <span className="text-sm text-gray-500">{user.lastActive}</span>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )

      default:
        return (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Select a tab to manage settings</p>
          </div>
        )
    }
  }

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">System configuration and management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <GlassCard>
            <div className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-sky-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <GlassCard>
            {renderContent()}
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
