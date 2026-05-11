from pydantic import BaseModel
from typing import List


class PlannerOutput(BaseModel):
    destination_type: str
    days: int
    budget: str
    interests: List[str]
    people: int
    origin: str
    start_date: str


class CityOption(BaseModel):
    city: str
    country: str
    reason: str
    score: float
    best_season: str


class DestinationOutput(BaseModel):
    cities: List[CityOption]


class DayPlan(BaseModel):
    day: int
    date: str
    attractions: List[str]
    meals: List[str]
    transport: str
    notes: str


class ItineraryOutput(BaseModel):
    days: List[DayPlan]


class BudgetBreakdown(BaseModel):
    total: int
    currency: str
    flights: int
    hotel: int
    food: int
    tickets: int
    transport: int
    other: int


class BudgetOutput(BaseModel):
    breakdown: BudgetBreakdown


class WeatherInfo(BaseModel):
    date: str
    temp_high: int
    temp_low: int
    condition: str
    humidity: int
    clothing_tips: str


class WeatherOutput(BaseModel):
    weather: List[WeatherInfo]
