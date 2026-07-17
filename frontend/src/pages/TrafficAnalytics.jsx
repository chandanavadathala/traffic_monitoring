import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer
} from 'recharts'
import { 
  TrendingUp, 
  Clock, 
  Car, 
  Download,
  Calendar,
  Filter,
  BarChart3
} from 'lucide-react'
import GlassCard from '../components/GlassCard'

const TrafficAnalytics = () => {
  const [timeRange, setTimeRange] = useState('daily')

  const trafficByHour = [
    { hour: '6AM', cars: 120, bikes: 45, buses: 15, trucks: 8 },
    { hour: '8AM', cars: 450, bikes: 120, buses: 45, trucks: 25 },
    { hour: '10AM', cars: 380, bikes: 95, buses: 35, trucks: 20 },
    { hour: '12PM', cars: 320, bikes: 80, buses: 30, trucks: 18 },
    { hour: '2PM', cars: 350, bikes: 90, buses: 38, trucks: 22 },
    { hour: '4PM', cars: 420, bikes: 110, buses: 42, trucks: 24 },
    { hour: '6PM', cars: 480, bikes: 130, buses: 48, trucks: 28 },
    { hour: '8PM', cars: 280, bikes: 70, buses: 25, trucks: 15 },
    { hour: '10PM', cars: 150, bikes: 40, buses: 12, trucks: 8 },
  ]

  const peakTimeData = [
    { name: 'Mon', peak: 8, value: 520 },
    { name: 'Tue', peak: 8, value: 480 },
    { name: 'Wed', peak: 9, value: 490 },
    { name: 'Thu', peak: 8, value: 510 },
    { name: 'Fri', peak: 6, value: 550 },
    { name: 'Sat', peak: 2, value: 320 },
    { name: 'Sun', peak: 3, value: 280 },
  ]

  const vehicleDistribution = [
    { name: 'Cars', value: 65, color: '#0ea5e9' },
    { name: 'Bikes', value: 20, color: '#10b981' },
    { name: 'Buses', value: 10, color: '#f59e0b' },
    { name: 'Trucks', value: 5, color: '#8b5cf6' },
  ]

  const congestionData = [
    { time: '6AM', level: 20 },
    { time: '8AM', level: 85 },
    { time: '10AM', level: 65 },
    { time: '12PM', level: 55 },
    { time: '2PM', level: 60 },
    { time: '4PM', level: 75 },
    { time: '6PM', level: 90 },
    { time: '8PM', level: 45 },
    { time: '10PM', level: 25 },
  ]

  const signalUtilization = [
    { name: 'Main St', utilization: 92 },
    { name: 'Oak Ave', utilization: 78 },
    { name: 'Central Blvd', utilization: 85 },
    { name: 'River Rd', utilization: 70 },
    { name: 'Highway 101', utilization: 88 },
  ]

  const waitingTimeData = [
    { name: 'Mon', avg: 35, max: 65 },
    { name: 'Tue', avg: 32, max: 58 },
    { name: 'Wed', avg: 38, max: 70 },
    { name: 'Thu', avg: 34, max: 62 },
    { name: 'Fri', avg: 42, max: 75 },
    { name: 'Sat', avg: 25, max: 45 },
    { name: 'Sun', avg: 22, max: 40 },
  ]

  return (
    <div className="page-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Traffic Analytics</h1>
          <p className="text-gray-600">Comprehensive traffic data analysis and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-gray-200">
            {['daily', 'weekly', 'monthly'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                  timeRange === range ? 'bg-sky-500 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Export</span>
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Traffic by Hour */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Traffic by Hour</h3>
            <BarChart3 className="w-5 h-5 text-sky-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficByHour}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hour" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Bar dataKey="cars" fill="#0ea5e9" name="Cars" />
              <Bar dataKey="bikes" fill="#10b981" name="Bikes" />
              <Bar dataKey="buses" fill="#f59e0b" name="Buses" />
              <Bar dataKey="trucks" fill="#8b5cf6" name="Trucks" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Peak Time Analysis */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Peak Time Analysis</h3>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={peakTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} name="Vehicle Count" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Vehicle Distribution */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Vehicle Distribution</h3>
            <Car className="w-5 h-5 text-sky-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={vehicleDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {vehicleDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Congestion Heatmap */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Congestion Level</h3>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={congestionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="level" stroke="#f59e0b" strokeWidth={3} name="Congestion %" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Average Waiting Time */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Average Waiting Time</h3>
            <Clock className="w-5 h-5 text-sky-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={waitingTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="avg" stroke="#10b981" name="Avg (s)" />
              <Line type="monotone" dataKey="max" stroke="#ef4444" name="Max (s)" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Signal Utilization */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Signal Utilization</h3>
            <BarChart3 className="w-5 h-5 text-purple-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={signalUtilization} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis dataKey="name" type="category" stroke="#64748b" width={80} />
              <Tooltip />
              <Bar dataKey="utilization" fill="#8b5cf6" name="Utilization %" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="text-center">
          <div className="text-3xl font-bold text-sky-600 mb-1">2,847</div>
          <div className="text-sm text-gray-600">Daily Vehicles</div>
        </GlassCard>
        <GlassCard className="text-center">
          <div className="text-3xl font-bold text-emerald-600 mb-1">32s</div>
          <div className="text-sm text-gray-600">Avg Wait Time</div>
        </GlassCard>
        <GlassCard className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-1">85%</div>
          <div className="text-sm text-gray-600">Peak Efficiency</div>
        </GlassCard>
        <GlassCard className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-1">92%</div>
          <div className="text-sm text-gray-600">Signal Accuracy</div>
        </GlassCard>
      </div>
    </div>
  )
}

export default TrafficAnalytics
