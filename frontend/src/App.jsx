import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import LiveCamera from './pages/LiveCamera'
import InteractiveMap from './pages/InteractiveMap'
import TrafficAnalytics from './pages/TrafficAnalytics'
import AIPrediction from './pages/AIPrediction'
import AdminPanel from './pages/AdminPanel'
import { NotificationProvider } from './context/NotificationContext'

function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/live-camera" element={<LiveCamera />} />
              <Route path="/map" element={<InteractiveMap />} />
              <Route path="/analytics" element={<TrafficAnalytics />} />
              <Route path="/prediction" element={<AIPrediction />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </NotificationProvider>
  )
}

export default App
