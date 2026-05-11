from .base import BaseAgent


class BudgetAgent(BaseAgent):
    name = "Budget"

    def __init__(self, cache, kb):
        super().__init__(cache)
        self.kb = kb

    async def execute(self, input_data: dict) -> dict:
        budget_tier = input_data.get("budget", "mid")
        raw_days = input_data.get("days", 7)
        days = len(raw_days) if isinstance(raw_days, list) else raw_days
        people = input_data.get("people", 1)
        prices = self.kb.get_prices(budget_tier)

        hotel = prices["hotel_per_night"] * days
        food = prices["food_per_day"] * days * people
        transport = prices["transport_per_day"] * days * people
        flights = int(prices["flight_percent"] * (hotel + food + transport) / (1 - prices["flight_percent"]))
        tickets = 50 * days * people
        total = flights + hotel + food + transport + tickets

        return {"breakdown": {
            "total": total, "currency": "USD", "flights": flights,
            "hotel": hotel, "food": food, "tickets": tickets,
            "transport": transport, "other": int(total * 0.1),
        }}
