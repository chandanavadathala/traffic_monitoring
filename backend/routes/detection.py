from fastapi import APIRouter, UploadFile, File
from pydantic import BaseModel
from typing import List
import random

router = APIRouter()

class DetectionResult(BaseModel):
    cars: int
    bikes: int
    buses: int
    trucks: int
    fps: int
    confidence: float
    emergency_detected: bool

class DetectionTimeline(BaseModel):
    time: str
    event: str
    type: str

@router.post("/start")
async def start_detection():
    """Start vehicle detection"""
    return {"status": "started", "message": "Detection started successfully"}

@router.post("/stop")
async def stop_detection():
    """Stop vehicle detection"""
    return {"status": "stopped", "message": "Detection stopped"}

@router.post("/upload", response_model=DetectionResult)
async def upload_video(file: UploadFile = File(...)):
    """Upload video for detection"""
    # Simulate processing
    return DetectionResult(
        cars=random.randint(10, 30),
        bikes=random.randint(5, 15),
        buses=random.randint(1, 5),
        trucks=random.randint(2, 8),
        fps=random.randint(25, 35),
        confidence=round(random.uniform(85, 95), 1),
        emergency_detected=random.choice([True, False])
    )

@router.get("/results", response_model=DetectionResult)
async def get_detection_results():
    """Get current detection results"""
    return DetectionResult(
        cars=random.randint(10, 30),
        bikes=random.randint(5, 15),
        buses=random.randint(1, 5),
        trucks=random.randint(2, 8),
        fps=random.randint(25, 35),
        confidence=round(random.uniform(85, 95), 1),
        emergency_detected=random.choice([True, False])
    )

@router.get("/timeline", response_model=List[DetectionTimeline])
async def get_detection_timeline():
    """Get detection timeline"""
    return [
        {"time": "10:00", "event": "High traffic detected", "type": "warning"},
        {"time": "10:05", "event": "Emergency vehicle cleared", "type": "success"},
        {"time": "10:10", "event": "Signal optimized", "type": "info"},
        {"time": "10:15", "event": "Congestion reduced", "type": "success"}
    ]

@router.get("/emergency")
async def check_emergency():
    """Check for emergency vehicles"""
    return {
        "detected": random.choice([True, False]),
        "vehicle_type": "ambulance",
        "confidence": round(random.uniform(90, 99), 1),
        "location": "Main Street & 5th Ave"
    }
