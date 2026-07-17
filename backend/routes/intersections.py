from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class Intersection(BaseModel):
    id: int
    name: str
    position: List[float]
    status: str
    vehicles: int
    congestion: str
    signal: str
    waiting_time: int
    emergency: bool
    road_health: int

@router.get("/", response_model=List[Intersection])
async def get_intersections():
    """Get all intersections"""
    return [
        {
            "id": 1,
            "name": "Main Street & 5th Ave",
            "position": [40.7128, -74.0060],
            "status": "green",
            "vehicles": 45,
            "congestion": "Low",
            "signal": "Green",
            "waiting_time": 12,
            "emergency": False,
            "road_health": 95
        },
        {
            "id": 2,
            "name": "Oak Avenue & Park Road",
            "position": [40.7138, -74.0070],
            "status": "yellow",
            "vehicles": 78,
            "congestion": "Medium",
            "signal": "Yellow",
            "waiting_time": 35,
            "emergency": False,
            "road_health": 88
        },
        {
            "id": 3,
            "name": "Central Blvd & Market St",
            "position": [40.7148, -74.0080],
            "status": "red",
            "vehicles": 120,
            "congestion": "High",
            "signal": "Red",
            "waiting_time": 58,
            "emergency": True,
            "road_health": 72
        },
        {
            "id": 4,
            "name": "River Road & Bridge Ave",
            "position": [40.7158, -74.0090],
            "status": "green",
            "vehicles": 32,
            "congestion": "Low",
            "signal": "Green",
            "waiting_time": 8,
            "emergency": False,
            "road_health": 92
        },
        {
            "id": 5,
            "name": "Highway 101 & Exit 5",
            "position": [40.7168, -74.0100],
            "status": "yellow",
            "vehicles": 65,
            "congestion": "Medium",
            "signal": "Yellow",
            "waiting_time": 28,
            "emergency": False,
            "road_health": 85
        },
        {
            "id": 6,
            "name": "Downtown & City Hall",
            "position": [40.7178, -74.0110],
            "status": "red",
            "vehicles": 145,
            "congestion": "High",
            "signal": "Red",
            "waiting_time": 72,
            "emergency": False,
            "road_health": 68
        },
    ]

@router.get("/{intersection_id}", response_model=Intersection)
async def get_intersection(intersection_id: int):
    """Get specific intersection details"""
    intersections = await get_intersections()
    intersection = next((i for i in intersections if i["id"] == intersection_id), None)
    if not intersection:
        raise HTTPException(status_code=404, detail="Intersection not found")
    return intersection

@router.post("/{intersection_id}/signal")
async def update_signal(intersection_id: int, signal: str):
    """Update signal for an intersection"""
    return {
        "intersection_id": intersection_id,
        "signal": signal,
        "status": "updated"
    }
