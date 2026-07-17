from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter()

class User(BaseModel):
    id: int
    name: str
    email: str
    role: str
    last_active: str

class SignalTiming(BaseModel):
    name: str
    green: int
    yellow: int
    red: int

class Threshold(BaseModel):
    name: str
    value: int
    unit: str

@router.get("/users", response_model=List[User])
async def get_users():
    """Get all users"""
    return [
        {
            "id": 1,
            "name": "Admin User",
            "email": "admin@visionai.com",
            "role": "Admin",
            "last_active": "Now"
        },
        {
            "id": 2,
            "name": "Operator 1",
            "email": "operator1@visionai.com",
            "role": "Operator",
            "last_active": "5 min ago"
        },
        {
            "id": 3,
            "name": "Operator 2",
            "email": "operator2@visionai.com",
            "role": "Operator",
            "last_active": "1 hour ago"
        },
    ]

@router.get("/signal-timing", response_model=List[SignalTiming])
async def get_signal_timing():
    """Get signal timing configuration"""
    return [
        {"name": "Main Street", "green": 30, "yellow": 5, "red": 45},
        {"name": "Oak Avenue", "green": 35, "yellow": 5, "red": 40},
        {"name": "Central Blvd", "green": 40, "yellow": 5, "red": 35},
    ]

@router.post("/signal-timing")
async def update_signal_timing(timing: SignalTiming):
    """Update signal timing"""
    return {"status": "updated", "timing": timing}

@router.get("/thresholds", response_model=List[Threshold])
async def get_thresholds():
    """Get AI detection thresholds"""
    return [
        {"name": "Vehicle Detection Confidence", "value": 85, "unit": "%"},
        {"name": "Congestion Alert Level", "value": 70, "unit": "%"},
        {"name": "Emergency Detection Sensitivity", "value": 90, "unit": "%"},
        {"name": "Signal Optimization Threshold", "value": 60, "unit": "%"},
    ]

@router.post("/thresholds")
async def update_thresholds(thresholds: List[Threshold]):
    """Update AI thresholds"""
    return {"status": "updated", "thresholds": thresholds}

@router.get("/system-health")
async def get_system_health():
    """Get system health metrics"""
    return {
        "camera_status": 98,
        "ai_processing": 95,
        "network": 99,
        "database": 100
    }
