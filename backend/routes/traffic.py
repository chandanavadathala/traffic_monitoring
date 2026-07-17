from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import random

router = APIRouter()

class TrafficStats(BaseModel):
    total_vehicles: int
    congested_roads: int
    avg_waiting_time: int
    green_signals_active: int

class IntersectionData(BaseModel):
    id: int
    name: str
    north: dict
    south: dict
    east: dict
    west: dict

@router.get("/stats", response_model=TrafficStats)
async def get_traffic_stats():
    """Get current traffic statistics"""
    return TrafficStats(
        total_vehicles=random.randint(1000, 2000),
        congested_roads=random.randint(5, 15),
        avg_waiting_time=random.randint(30, 60),
        green_signals_active=random.randint(20, 30)
    )

@router.get("/intersections", response_model=List[IntersectionData])
async def get_intersections():
    """Get all intersection data"""
    intersections = [
        {
            "id": 1,
            "name": "Main Street & 5th Ave",
            "north": {"count": 15, "density": 45, "signal": "red", "time": 30},
            "south": {"count": 22, "density": 65, "signal": "green", "time": 45},
            "east": {"count": 8, "density": 25, "signal": "red", "time": 60},
            "west": {"count": 12, "density": 35, "signal": "red", "time": 45}
        },
        {
            "id": 2,
            "name": "Oak Avenue & Park Road",
            "north": {"count": 18, "density": 55, "signal": "green", "time": 40},
            "south": {"count": 10, "density": 30, "signal": "red", "time": 50},
            "east": {"count": 25, "density": 70, "signal": "red", "time": 35},
            "west": {"count": 14, "density": 40, "signal": "red", "time": 55}
        },
        {
            "id": 3,
            "name": "Central Blvd & Market St",
            "north": {"count": 20, "density": 60, "signal": "red", "time": 25},
            "south": {"count": 16, "density": 48, "signal": "red", "time": 40},
            "east": {"count": 30, "density": 85, "signal": "green", "time": 55},
            "west": {"count": 11, "density": 32, "signal": "red", "time": 60}
        },
        {
            "id": 4,
            "name": "River Road & Bridge Ave",
            "north": {"count": 8, "density": 24, "signal": "red", "time": 45},
            "south": {"count": 12, "density": 36, "signal": "red", "time": 50},
            "east": {"count": 15, "density": 45, "signal": "red", "time": 35},
            "west": {"count": 19, "density": 56, "signal": "green", "time": 40}
        }
    ]
    return intersections

@router.post("/signal/optimize")
async def optimize_signal(intersection_id: int):
    """Optimize signal timing for an intersection"""
    return {
        "intersection_id": intersection_id,
        "status": "optimized",
        "new_green_time": random.randint(30, 60),
        "improvement": f"{random.randint(10, 40)}%"
    }

@router.get("/emergency/status")
async def get_emergency_status():
    """Get emergency vehicle status"""
    return {
        "active": random.choice([True, False]),
        "vehicle_type": "ambulance",
        "route": "Main St → Hospital",
        "eta": random.randint(30, 60)
    }
