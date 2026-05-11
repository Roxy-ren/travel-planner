from .base import BaseAgent


class PlannerAgent(BaseAgent):
    name = "Planner"

    async def execute(self, input_data: dict) -> dict:
        return {
            "destination_type": input_data.get("destination_type", "city"),
            "days": input_data.get("days", 7),
            "budget": input_data.get("budget", "mid"),
            "interests": input_data.get("interests", ["culture"]),
            "people": input_data.get("people", 1),
            "origin": input_data.get("origin", ""),
            "start_date": input_data.get("start_date", ""),
        }
