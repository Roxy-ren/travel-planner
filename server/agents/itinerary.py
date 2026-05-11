from datetime import datetime, timedelta
from .base import BaseAgent


class ItineraryAgent(BaseAgent):
    name = "Itinerary"

    async def execute(self, input_data: dict) -> dict:
        cities = input_data.get("cities", [{"city": "Tokyo", "country": "Japan"}])
        days_count = input_data.get("days", 7)
        interests = input_data.get("interests", ["culture"])
        start_str = input_data.get("start_date", "2026-06-01")
        start = datetime.strptime(start_str, "%Y-%m-%d")

        attraction_pool = {
            "culture": ["Museum", "Temple", "Historical Site", "Art Gallery"],
            "food": ["Local Market", "Famous Restaurant", "Food Tour", "Cooking Class"],
            "nature": ["National Park", "Botanical Garden", "Hiking Trail", "Beach"],
            "shopping": ["Shopping District", "Boutique Street", "Night Market", "Mall"],
        }

        days = []
        for i in range(days_count):
            date = start + timedelta(days=i)
            picks = []
            for interest in interests[:2]:
                pool = attraction_pool.get(interest, attraction_pool["culture"])
                picks.append(f"{pool[i % len(pool)]} in {cities[0]['city']}")

            days.append({
                "day": i + 1, "date": date.strftime("%Y-%m-%d"),
                "attractions": picks,
                "meals": ["Local breakfast", "Casual lunch", "Dinner at recommended spot"],
                "transport": "Public transit",
                "notes": f"Day {i+1} highlights",
            })
        return {"days": days}
