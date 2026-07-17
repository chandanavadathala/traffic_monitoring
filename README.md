# VisionAI Traffic - Smart Traffic Signal Management System

A modern, production-quality AI-powered traffic signal management web application with real-time monitoring, analytics, and predictive capabilities.

## 🚀 Features

### Frontend
- **Modern Glassmorphism UI** - Beautiful, sleek dashboard inspired by Tesla Dashboard and Apple design
- **Real-time Dashboard** - Traffic status cards, intersection grid, and live statistics
- **Live Camera Feed** - Professional surveillance interface with vehicle detection UI
- **Interactive Map** - Google Maps-style interface with intersection markers and details
- **Traffic Analytics** - Comprehensive charts using Recharts for traffic patterns
- **AI Prediction Engine** - Machine learning powered traffic forecasting
- **Emergency Vehicle Priority** - Automatic green corridor activation
- **Admin Panel** - Complete system management interface
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### Backend (FastAPI)
- **RESTful APIs** - Complete API endpoints for all features
- **Mock Data** - Sample data for testing and development
- **CORS Enabled** - Ready for frontend integration
- **Modular Architecture** - Clean separation of concerns

## 🎨 Tech Stack

### Frontend
- **React 18** - Latest React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Recharts** - Beautiful data visualization
- **Leaflet & React-Leaflet** - Interactive maps
- **Lucide React** - Modern icon library
- **React CountUp** - Animated number counters
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern, fast Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **SQLAlchemy** - ORM (ready for PostgreSQL)

### AI/ML (Ready for Integration)
- **YOLOv11** - Vehicle detection (via Ultralytics)
- **OpenCV** - Computer vision processing
- **PostgreSQL** - Database (ready for production)

## 📁 Project Structure

```
vision_of_traffic/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── GlassCard.jsx
│   │   │   ├── GradientButton.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── ProgressRing.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── LiveCamera.jsx
│   │   │   ├── InteractiveMap.jsx
│   │   │   ├── TrafficAnalytics.jsx
│   │   │   ├── AIPrediction.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── context/          # React Context
│   │   │   └── NotificationContext.jsx
│   │   ├── utils/            # Utility functions
│   │   │   └── cn.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/
│   ├── routes/               # API routes
│   │   ├── traffic.py
│   │   ├── detection.py
│   │   ├── analytics.py
│   │   ├── prediction.py
│   │   ├── intersections.py
│   │   ├── cameras.py
│   │   └── admin.py
│   ├── main.py
│   └── requirements.txt
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- Git

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the FastAPI server:
```bash
python main.py
```

The backend API will be available at `http://localhost:8000`

API documentation: `http://localhost:8000/docs`

## 🌐 API Endpoints

### Traffic
- `GET /api/traffic/stats` - Get traffic statistics
- `GET /api/traffic/intersections` - Get all intersections
- `POST /api/traffic/signal/optimize` - Optimize signal timing
- `GET /api/traffic/emergency/status` - Get emergency status

### Detection
- `POST /api/detection/start` - Start detection
- `POST /api/detection/stop` - Stop detection
- `POST /api/detection/upload` - Upload video for detection
- `GET /api/detection/results` - Get detection results
- `GET /api/detection/timeline` - Get detection timeline

### Analytics
- `GET /api/analytics/traffic-by-hour` - Traffic by hour
- `GET /api/analytics/peak-time` - Peak time analysis
- `GET /api/analytics/vehicle-distribution` - Vehicle distribution
- `GET /api/analytics/congestion` - Congestion data
- `GET /api/analytics/waiting-time` - Waiting time data
- `GET /api/analytics/signal-utilization` - Signal utilization

### Prediction
- `GET /api/prediction/current` - Get current predictions
- `GET /api/prediction/timeline` - Prediction timeline
- `GET /api/prediction/emergency-priority` - Emergency priority
- `POST /api/prediction/optimize` - Optimize signals

### Intersections
- `GET /api/intersections/` - Get all intersections
- `GET /api/intersections/{id}` - Get specific intersection
- `POST /api/intersections/{id}/signal` - Update signal

### Cameras
- `GET /api/cameras/` - Get all cameras
- `GET /api/cameras/{id}` - Get specific camera
- `POST /api/cameras/{id}/toggle` - Toggle camera

### Admin
- `GET /api/admin/users` - Get users
- `GET /api/admin/signal-timing` - Get signal timing
- `POST /api/admin/signal-timing` - Update signal timing
- `GET /api/admin/thresholds` - Get AI thresholds
- `POST /api/admin/thresholds` - Update thresholds
- `GET /api/admin/system-health` - Get system health

## 🎨 Design System

### Colors
- **Primary**: Sky Blue (#0ea5e9)
- **Secondary**: Emerald Green (#10b981)
- **Success**: Green
- **Warning**: Orange
- **Danger**: Red
- **Background**: Very Light Gray gradient

### Components
- **Glass Cards** - Frosted glass effect with backdrop blur
- **Gradient Buttons** - Modern gradient buttons with hover effects
- **Stat Cards** - Animated statistics cards with icons
- **Progress Rings** - Circular progress indicators
- **Navigation** - Sticky navbar with glass effect

## 🚀 Future Enhancements

- [ ] Real YOLOv11 integration for vehicle detection
- [ ] Live CCTV feed integration
- [ ] PostgreSQL database implementation
- [ ] WebSocket support for real-time updates
- [ ] Docker containerization
- [ ] User authentication and authorization
- [ ] Advanced AI/ML models
- [ ] Mobile app (React Native)
- [ ] Voice notifications
- [ ] AI Assistant chatbot

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://user:password@localhost/visionai_traffic
API_KEY=your_api_key
SECRET_KEY=your_secret_key
```

## 🤝 Contributing

This is a demonstration project. For production use, consider:
1. Adding proper error handling
2. Implementing authentication
3. Adding unit and integration tests
4. Setting up CI/CD pipeline
5. Configuring production database
6. Implementing real AI/ML models

## 📄 License

This project is for demonstration purposes.

## 🙏 Acknowledgments

- Design inspiration from Tesla Dashboard, Google Maps, Apple Dashboard
- Icons by Lucide React
- Maps by Leaflet/OpenStreetMap
- Charts by Recharts

---

**Built with ❤️ for smart cities**
