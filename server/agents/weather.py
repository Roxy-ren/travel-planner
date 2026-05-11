from datetime import datetime, timedelta
from .base import BaseAgent


class WeatherAgent(BaseAgent):
    name = "Weather"

    async def execute(self, input_data: dict) -> dict:
        raw_days = input_data.get("days", 7)
        days_count = len(raw_days) if isinstance(raw_days, list) else raw_days
        start_str = input_data.get("start_date", "2026-06-01")
        start = datetime.strptime(start_str, "%Y-%m-%d")

        conditions = ["Sunny", "Partly Cloudy", "Light Rain", "Clear", "Cloudy", "Sunny", "Sunny"]
        weather = []
        for i in range(days_count):
            date = start + timedelta(days=i)
            weather.append({
                "date": date.strftime("%Y-%m-%d"),
                "temp_high": 22 + (i % 5),
                "temp_low": 14 + (i % 4),
                "condition": conditions[i % len(conditions)],
                "humidity": 55 + (i % 20),
                "clothing_tips": "Light jacket recommended" if i % 3 == 0 else "Comfortable walking shoes",
            })
        return {"weather": weather}
