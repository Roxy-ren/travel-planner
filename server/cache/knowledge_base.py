from __future__ import annotations

import json
import hashlib
from typing import Optional


CITIES_DATA = {
    "tokyo": {"city": "Tokyo", "country": "Japan", "best_season": "Mar-May, Oct-Nov",
              "info": {"language": "Japanese", "currency": "JPY", "timezone": "UTC+9",
                       "visa": "Visa-free for many countries"}},
    "kyoto": {"city": "Kyoto", "country": "Japan", "best_season": "Mar-Apr, Oct-Nov",
              "info": {"language": "Japanese", "currency": "JPY", "timezone": "UTC+9"}},
    "paris": {"city": "Paris", "country": "France", "best_season": "Apr-Jun, Sep-Oct",
              "info": {"language": "French", "currency": "EUR", "timezone": "UTC+1"}},
    "bangkok": {"city": "Bangkok", "country": "Thailand", "best_season": "Nov-Feb",
               "info": {"language": "Thai", "currency": "THB", "timezone": "UTC+7"}},
    "barcelona": {"city": "Barcelona", "country": "Spain", "best_season": "May-Jun, Sep",
                  "info": {"language": "Spanish", "currency": "EUR", "timezone": "UTC+1"}},
    "new_york": {"city": "New York", "country": "USA", "best_season": "Apr-Jun, Sep-Nov",
                 "info": {"language": "English", "currency": "USD", "timezone": "UTC-5"}},
}

PRICE_REFERENCES = {
    "budget": {"flight_percent": 0.30, "hotel_per_night": 50, "food_per_day": 20, "transport_per_day": 10},
    "mid": {"flight_percent": 0.25, "hotel_per_night": 120, "food_per_day": 50, "transport_per_day": 25},
    "luxury": {"flight_percent": 0.20, "hotel_per_night": 350, "food_per_day": 150, "transport_per_day": 80},
}


class KnowledgeBase:
    def get_city(self, name: str) -> Optional[dict]:
        key = name.lower().replace(" ", "_")
        return CITIES_DATA.get(key)

    def search_cities(self, region: str, interests: list[str]) -> list[dict]:
        results = []
        region_lower = region.lower()
        for city_data in CITIES_DATA.values():
            country = city_data["country"].lower()
            if region_lower in country or region_lower in city_data["city"].lower():
                results.append(city_data)
        return results if results else list(CITIES_DATA.values())[:3]

    def get_prices(self, tier: str) -> dict:
        return PRICE_REFERENCES.get(tier, PRICE_REFERENCES["mid"])

    def get_cache_key(self, prefix: str, data: dict) -> str:
        raw = json.dumps(data, sort_keys=True)
        return f"{prefix}:{hashlib.md5(raw.encode()).hexdigest()[:12]}"
