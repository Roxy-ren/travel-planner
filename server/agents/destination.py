from .base import BaseAgent


class DestinationAgent(BaseAgent):
    name = "Destination"

    def __init__(self, cache, kb):
        super().__init__(cache)
        self.kb = kb

    async def execute(self, input_data: dict) -> dict:
        region = input_data.get("destination_type", "")
        interests = input_data.get("interests", [])
        raw = self.kb.search_cities(region, interests)
        cities = [{"city": c["city"], "country": c["country"],
                    "reason": f"Great for {', '.join(interests)}", "score": 9.0,
                    "best_season": c["best_season"]} for c in raw]
        return {"cities": cities[:3]}
