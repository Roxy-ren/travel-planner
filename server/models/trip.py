from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class TripRequest(BaseModel):
    destination_type: str
    origin: str
    start_date: str
    days: int
    budget: str
    interests: List[str]
    people: int = 1


class TripPlan(BaseModel):
    id: str
    planner: dict
    destination: dict
    itinerary: dict
    budget: dict
    weather: dict
    created_at: str
