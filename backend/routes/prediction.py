from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
import random

router = APIRouter()

class PredictionData(BaseModel):
    current_density: int
    predicted_density: int
    recommended_green_time: int
    confidence: int
    risk_level: str

class PredictionTimeline(BaseModel):
    time: str
    density: int
    prediction: str

@router.get("/current", response_model=PredictionData)
async def get_current_prediction():
    """Get current AI predictions"""
    return PredictionData(
        current_density=random.randint(50, 80),
        predicted_density=random.randint(60, 90),
        recommended_green_time=random.randint(35, 55),
        confidence=random.randint(85, 98),
        risk_level=random.choice(["Low", "Medium", "High"])
    )

@router.get("/timeline", response_model=List[PredictionTimeline])
async def get_prediction_timeline():
    """Get prediction timeline"""
    return [
        {"time": "Now", "density": 65, "prediction": "Current traffic flow"},
        {"time": "+5 min", "density": 72, "prediction": "Increasing due to rush hour"},
        {"time": "+10 min", "density": 78, "prediction": "Peak congestion expected"},
        {"time": "+15 min", "density": 70, "prediction": "Gradual decrease"},
        {"time": "+20 min", "density": 55, "prediction": "Traffic normalization"},
        {"time": "+30 min", "density": 45, "prediction": "Low traffic period"},
    ]

@router.get("/emergency-priority")
async def get_emergency_priority():
    """Get emergency vehicle priority data"""
    return {
        "detected": True,
        "vehicle_type": "ambulance",
        "route": "Main St → Hospital",
        "eta": 45,
        "green_corridor": [
            {"intersection": "Main Street", "signal": "green"},
            {"intersection": "5th Avenue", "signal": "green"},
            {"intersection": "Oak Avenue", "signal": "yellow"},
        ]
    }

@router.post("/optimize")
async def optimize_signals():
    """Optimize signals based on AI predictions"""
    return {
        "status": "optimized",
        "intersections_updated": 4,
        "improvement": "35%",
        "estimated_time_saved": "12 minutes"
    }
