from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict
import random

router = APIRouter()

class TrafficByHour(BaseModel):
    hour: str
    cars: int
    bikes: int
    buses: int
    trucks: int

class PeakTimeData(BaseModel):
    name: str
    peak: int
    value: int

class VehicleDistribution(BaseModel):
    name: str
    value: int
    color: str

@router.get("/traffic-by-hour", response_model=List[TrafficByHour])
async def get_traffic_by_hour():
    """Get traffic data by hour"""
    data = [
        {"hour": "6AM", "cars": 120, "bikes": 45, "buses": 15, "trucks": 8},
        {"hour": "8AM", "cars": 450, "bikes": 120, "buses": 45, "trucks": 25},
        {"hour": "10AM", "cars": 380, "bikes": 95, "buses": 35, "trucks": 20},
        {"hour": "12PM", "cars": 320, "bikes": 80, "buses": 30, "trucks": 18},
        {"hour": "2PM", "cars": 350, "bikes": 90, "buses": 38, "trucks": 22},
        {"hour": "4PM", "cars": 420, "bikes": 110, "buses": 42, "trucks": 24},
        {"hour": "6PM", "cars": 480, "bikes": 130, "buses": 48, "trucks": 28},
        {"hour": "8PM", "cars": 280, "bikes": 70, "buses": 25, "trucks": 15},
        {"hour": "10PM", "cars": 150, "bikes": 40, "buses": 12, "trucks": 8},
    ]
    return data

@router.get("/peak-time", response_model=List[PeakTimeData])
async def get_peak_time_data():
    """Get peak time analysis"""
    return [
        {"name": "Mon", "peak": 8, "value": 520},
        {"name": "Tue", "peak": 8, "value": 480},
        {"name": "Wed", "peak": 9, "value": 490},
        {"name": "Thu", "peak": 8, "value": 510},
        {"name": "Fri", "peak": 6, "value": 550},
        {"name": "Sat", "peak": 2, "value": 320},
        {"name": "Sun", "peak": 3, "value": 280},
    ]

@router.get("/vehicle-distribution", response_model=List[VehicleDistribution])
async def get_vehicle_distribution():
    """Get vehicle type distribution"""
    return [
        {"name": "Cars", "value": 65, "color": "#0ea5e9"},
        {"name": "Bikes", "value": 20, "color": "#10b981"},
        {"name": "Buses", "value": 10, "color": "#f59e0b"},
        {"name": "Trucks", "value": 5, "color": "#8b5cf6"},
    ]

@router.get("/congestion")
async def get_congestion_data():
    """Get congestion level data"""
    return [
        {"time": "6AM", "level": 20},
        {"time": "8AM", "level": 85},
        {"time": "10AM", "level": 65},
        {"time": "12PM", "level": 55},
        {"time": "2PM", "level": 60},
        {"time": "4PM", "level": 75},
        {"time": "6PM", "level": 90},
        {"time": "8PM", "level": 45},
        {"time": "10PM", "level": 25},
    ]

@router.get("/waiting-time")
async def get_waiting_time_data():
    """Get average waiting time data"""
    return [
        {"name": "Mon", "avg": 35, "max": 65},
        {"name": "Tue", "avg": 32, "max": 58},
        {"name": "Wed", "avg": 38, "max": 70},
        {"name": "Thu", "avg": 34, "max": 62},
        {"name": "Fri", "avg": 42, "max": 75},
        {"name": "Sat", "avg": 25, "max": 45},
        {"name": "Sun", "avg": 22, "max": 40},
    ]

@router.get("/signal-utilization")
async def get_signal_utilization():
    """Get signal utilization data"""
    return [
        {"name": "Main St", "utilization": 92},
        {"name": "Oak Ave", "utilization": 78},
        {"name": "Central Blvd", "utilization": 85},
        {"name": "River Rd", "utilization": 70},
        {"name": "Highway 101", "utilization": 88},
    ]
