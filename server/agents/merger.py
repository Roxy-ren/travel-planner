import uuid
from .base import BaseAgent


class MergerAgent(BaseAgent):
    name = "Merger"

    async def execute(self, input_data: dict) -> dict:
        cities = input_data.get("cities", [])
        city_name = "Unknown"
        if cities:
            city_name = cities[0]["city"]

        return {
            "id": str(uuid.uuid4())[:8],
            "planner": {"destination_type": input_data.get("destination_type", ""),
                         "days": input_data.get("days", 0), "budget": input_data.get("budget", ""),
                         "interests": input_data.get("interests", []), "people": input_data.get("people", 1),
                         "origin": input_data.get("origin", ""), "start_date": input_data.get("start_date", "")},
            "destination": {"cities": input_data.get("cities", [])},
            "itinerary": {"days": input_data.get("days_plan", [])},
            "budget": input_data.get("budget_data", {}),
            "weather": input_data.get("weather_data", {}),
            "created_at": input_data.get("start_date", ""),
        }
