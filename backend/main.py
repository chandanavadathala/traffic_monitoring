from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import uvicorn

from routes import (
    traffic,
    detection,
    analytics,
    prediction,
    intersections,
    cameras,
    admin
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 VisionAI Traffic Backend Starting...")
    yield
    # Shutdown
    print("🛑 VisionAI Traffic Backend Shutting Down...")

app = FastAPI(
    title="VisionAI Traffic API",
    description="AI-Powered Smart Traffic Signal Management System",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(traffic.router, prefix="/api/traffic", tags=["Traffic"])
app.include_router(detection.router, prefix="/api/detection", tags=["Detection"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(prediction.router, prefix="/api/prediction", tags=["Prediction"])
app.include_router(intersections.router, prefix="/api/intersections", tags=["Intersections"])
app.include_router(cameras.router, prefix="/api/cameras", tags=["Cameras"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])

@app.get("/")
async def root():
    return {
        "message": "VisionAI Traffic API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
