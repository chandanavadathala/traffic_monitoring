import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Signal, 
  Car, 
  MapPin, 
  Gauge, 
  Zap, 
  Shield,
  ArrowRight,
  Play,
  BarChart3,
  Brain,
  Camera,
  Users,
  Clock,
  Droplets
} from 'lucide-react'
import CountUp from 'react-countup'
import GradientButton from '../components/GradientButton'

const LandingPage = () => {
  const stats = [
    { value: 1500000, label: 'Vehicles Detected', icon: Car, color: 'sky' },
    { value: 250, label: 'Intersections Managed', icon: MapPin, color: 'emerald' },
    { value: 45, label: 'Fuel Saved (Liters)', suffix: 'K', icon: Droplets, color: 'sky' },
    { value: 98, label: 'Signals Optimized', suffix: '%', icon: Gauge, color: 'emerald' },
  ]

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Detection',
      description: 'Advanced YOLOv11 computer vision for real-time vehicle detection and classification',
    },
    {
      icon: Zap,
      title: 'Adaptive Signals',
      description: 'Dynamic traffic signal optimization based on real-time density analysis',
    },
    {
      icon: Shield,
      title: 'Emergency Priority',
      description: 'Automatic green corridor activation for emergency vehicles',
    },
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'Comprehensive traffic analytics with predictive insights and reporting',
    },
    {
      icon: Camera,
      title: 'Live Monitoring',
      description: 'Real-time surveillance with AI-powered detection and alerts',
    },
    {
      icon: Clock,
      title: 'Time Optimization',
      description: 'Reduce waiting times by up to 40% with intelligent signal timing',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
        </div>

        {/* Road Animation */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-200 to-transparent opacity-50">
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-400" />
          <div className="absolute bottom-8 left-0 right-0 flex justify-around">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-16 h-1 bg-white rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-lg px-4 py-2 rounded-full shadow-lg mb-8"
            >
              <Signal className="w-5 h-5 text-sky-600" />
              <span className="text-sm font-medium text-gray-700">AI-Powered Smart Traffic Management</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="gradient-text">AI Powered Adaptive</span>
              <br />
              Traffic Signal Management
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Optimizing urban traffic using Computer Vision, Artificial Intelligence and Real-Time Analytics
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/dashboard">
                <GradientButton className="text-lg px-8 py-4">
                  Start Monitoring
                  <ArrowRight className="w-5 h-5 ml-2" />
                </GradientButton>
              </Link>
              <Link to="/live-camera">
                <GradientButton variant="secondary" className="text-lg px-8 py-4">
                  <Play className="w-5 h-5 mr-2" />
                  View Live Demo
                </GradientButton>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Counter */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-3 text-${stat.color}-600`} />
                <div className={`text-3xl font-bold text-${stat.color}-600 mb-1`}>
                  <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Floating Traffic Lights */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute hidden md:flex flex-col gap-2 bg-gray-800 p-3 rounded-xl shadow-2xl"
            style={{
              top: `${20 + i * 25}%`,
              right: `${5 + i * 3}%`,
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
          >
            <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse" />
            <div className="w-4 h-4 rounded-full bg-yellow-500" />
            <div className="w-4 h-4 rounded-full bg-green-500" />
          </motion.div>
        ))}
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage urban traffic efficiently
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card p-8 rounded-2xl cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-primary rounded-3xl p-12 text-center text-white shadow-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Transform Your City?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join the future of smart traffic management with VisionAI Traffic
            </p>
            <Link to="/dashboard">
              <GradientButton variant="secondary" className="text-lg px-8 py-4">
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </GradientButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Signal className="w-8 h-8 text-sky-400" />
            <span className="text-2xl font-bold">VisionAI Traffic</span>
          </div>
          <p className="text-gray-400 mb-6">
            AI-Powered Smart Traffic Signal Management System
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 VisionAI Traffic. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
