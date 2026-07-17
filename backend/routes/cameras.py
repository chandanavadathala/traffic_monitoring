from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter()

class Camera(BaseModel):
    id: int
    name: str
    location: str
    status: str
    fps: int

@router.get("/", response_model=List[Camera])
async def get_cameras():
    """Get all cameras"""
    return [
        {
            "id": 1,
            "name": "Camera-001",
            "location": "Main St North",
            "status": "Online",
            "fps": 30
        },
        {
            "id": 2,
            "name": "Camera-002",
            "location": "Main St South",
            "status": "Online",
            "fps": 28
        },
        {
            "id": 3,
            "name": "Camera-003",
            "location": "Oak Ave East",
            "status": "Offline",
            "fps": 0
        },
        {
            "id": 4,
            "name": "Camera-004",
            "location": "Central Blvd",
            "status": "Online",
            "fps": 32
        },
    ]

@router.get("/{camera_id}", response_model=Camera)
async def get_camera(camera_id: int):
    """Get specific camera details"""
    cameras = await get_cameras()
    camera = next((c for c in cameras if c["id"] == camera_id), None)
    if not camera:
        raise HTTPException(status_code=404, detail="Camera not found")
    return camera

@router.post("/{camera_id}/toggle")
async def toggle_camera(camera_id: int):
    """Toggle camera on/off"""
    return {
        "camera_id": camera_id,
        "status": "toggled"
    }
