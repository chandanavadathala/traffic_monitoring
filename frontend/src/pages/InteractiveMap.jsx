import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { 
  MapPin, 
  Car, 
  Clock, 
  AlertTriangle,
  Activity,
  Search,
  Filter,
  Layers,
  Maximize2,
  X,
  Navigation
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import IntersectionMonitoringModal from '../components/IntersectionMonitoringModal'
import L from 'leaflet'

const createIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  })
}

const greenIcon = createIcon('#10b981')
const yellowIcon = createIcon('#f59e0b')
const redIcon = createIcon('#ef4444')

const intersections = [
  { id: 1, name: 'Main Street & 5th Ave', position: [40.7128, -74.0060], status: 'green', vehicles: 45, congestion: 'Low', signal: 'Green', waitingTime: 12, emergency: false, roadHealth: 95 },
  { id: 2, name: 'Oak Avenue & Park Road', position: [40.7138, -74.0070], status: 'yellow', vehicles: 78, congestion: 'Medium', signal: 'Yellow', waitingTime: 35, emergency: false, roadHealth: 88 },
  { id: 3, name: 'Central Blvd & Market St', position: [40.7148, -74.0080], status: 'red', vehicles: 120, congestion: 'High', signal: 'Red', waitingTime: 58, emergency: true, roadHealth: 72 },
  { id: 4, name: 'River Road & Bridge Ave', position: [40.7158, -74.0090], status: 'green', vehicles: 32, congestion: 'Low', signal: 'Green', waitingTime: 8, emergency: false, roadHealth: 92 },
  { id: 5, name: 'Highway 101 & Exit 5', position: [40.7168, -74.0100], status: 'yellow', vehicles: 65, congestion: 'Medium', signal: 'Yellow', waitingTime: 28, emergency: false, roadHealth: 85 },
  { id: 6, name: 'Downtown & City Hall', position: [40.7178, -74.0110], status: 'red', vehicles: 145, congestion: 'High', signal: 'Red', waitingTime: 72, emergency: false, roadHealth: 68 },
]

const MapController = ({ center, zoom }) => {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

const InteractiveMap = () => {
  const [selectedIntersection, setSelectedIntersection] = useState(null)
  const [showMonitoringModal, setShowMonitoringModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [mapCenter, setMapCenter] = useState([40.7158, -74.0080])
  const [mapZoom, setMapZoom] = useState(13)
  const [isSearching, setIsSearching] = useState(false)

  const filteredIntersections = intersections.filter(intersection => {
    if (filter === 'all') return true
    return intersection.status === filter
  })

  const getIcon = (status) => {
    switch (status) {
      case 'green': return greenIcon
      case 'yellow': return yellowIcon
      case 'red': return redIcon
      default: return greenIcon
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'green': return 'text-emerald-600 bg-emerald-50'
      case 'yellow': return 'text-orange-600 bg-orange-50'
      case 'red': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getCongestionColor = (congestion) => {
    switch (congestion) {
      case 'Low': return 'text-emerald-600'
      case 'Medium': return 'text-orange-600'
      case 'High': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }
    
    setIsSearching(true)
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
      )
      const data = await response.json()
      setSearchResults(data)
      console.log('Search results:', data)
    } catch (error) {
      console.error('Search error:', error)
      setSearchResults([])
    }
    setIsSearching(false)
  }

  const handleSelectLocation = (location) => {
    const lat = parseFloat(location.lat)
    const lon = parseFloat(location.lon)
    console.log('Selected location:', { lat, lon, name: location.display_name })
    setMapCenter([lat, lon])
    setMapZoom(16)
    setSearchQuery(location.display_name.split(',')[0]) // Show shorter name
    setSearchResults([])
  }

  const handleMarkerClick = (intersection) => {
    setSelectedIntersection(intersection)
    setShowMonitoringModal(true)
  }

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      handleSearch(searchQuery)
    }, 300)
    return () => clearTimeout(debounceTimer)
  }, [searchQuery])

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Interactive Traffic Map</h1>
        <p className="text-gray-600">Real-time intersection monitoring and traffic status</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <GlassCard className="p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search city, road, or junction..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-10 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery('')
                        setSearchResults([])
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button className="p-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors">
                  <Navigation className="w-4 h-4" />
                </button>
              </div>

              {/* Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-200 mt-1 z-50 max-h-64 overflow-y-auto">
                  {searchResults.map((result, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectLocation(result)}
                      className="w-full text-left px-4 py-3 hover:bg-sky-50 transition-colors border-b border-gray-100 last:border-0"
                    >
                      <p className="text-sm font-medium text-gray-800">{result.display_name.split(',')[0]}</p>
                      <p className="text-xs text-gray-500 truncate">{result.display_name}</p>
                    </button>
                  ))}
                </div>
              )}

              {/* No Results Message */}
              {searchQuery && searchResults.length === 0 && !isSearching && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-200 mt-1 z-50 p-4">
                  <p className="text-sm text-gray-500">No results found for "{searchQuery}"</p>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button onClick={() => setFilter('all')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-sky-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>All</button>
                <button onClick={() => setFilter('green')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === 'green' ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Green</button>
                <button onClick={() => setFilter('yellow')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === 'yellow' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Yellow</button>
                <button onClick={() => setFilter('red')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === 'red' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Red</button>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors"><Layers className="w-4 h-4 text-gray-600" /></button>
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors"><Maximize2 className="w-4 h-4 text-gray-600" /></button>
              </div>
            </div>

            <div style={{ height: '600px' }}>
              <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '100%', width: '100%' }}>
                <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <MapController center={mapCenter} zoom={mapZoom} />
                {filteredIntersections.map((intersection) => (
                  <Marker 
                    key={intersection.id} 
                    position={intersection.position} 
                    icon={getIcon(intersection.status)} 
                    eventHandlers={{ click: () => handleMarkerClick(intersection) }}
                  >
                    <Popup>
                      <div className="p-2 min-w-48">
                        <h4 className="font-bold text-gray-800 mb-2">{intersection.name}</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between"><span className="text-gray-600">Status:</span><span className={`font-medium ${getStatusColor(intersection.status)}`}>{intersection.signal}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600">Vehicles:</span><span className="font-medium">{intersection.vehicles}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600">Congestion:</span><span className={`font-medium ${getCongestionColor(intersection.congestion)}`}>{intersection.congestion}</span></div>
                        </div>
                        <button
                          onClick={() => handleMarkerClick(intersection)}
                          className="w-full mt-3 py-2 bg-sky-500 text-white rounded-lg text-sm font-medium hover:bg-sky-600 transition-colors"
                        >
                          Open AI Dashboard
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-sky-600" />
              <h3 className="font-bold text-gray-800">Quick Stats</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Total Intersections</span>
                <span className="font-semibold text-gray-800">6</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                <span className="text-sm text-gray-600">Active Signals</span>
                <span className="font-semibold text-emerald-600">4</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <span className="text-sm text-gray-600">Congested</span>
                <span className="font-semibold text-orange-600">2</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <span className="text-sm text-gray-600">Emergency Active</span>
                <span className="font-semibold text-red-600">1</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">Legend</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-emerald-500" />
                <span className="text-sm text-gray-600">Low Traffic</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-600">Medium Traffic</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600">High Traffic</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* AI Monitoring Modal */}
      <IntersectionMonitoringModal 
        intersection={selectedIntersection} 
        onClose={() => {
          setShowMonitoringModal(false)
          setSelectedIntersection(null)
        }} 
      />
    </div>
  )
}

export default InteractiveMap
