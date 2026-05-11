from __future__ import annotations

import hashlib
import json
import time
from typing import Optional


class SemanticCache:
    """L2 cache: stores agent results keyed by input hash. In production, use Redis."""

    def __init__(self):
        self._store: dict[str, dict] = {}
        self._hits = 0
        self._misses = 0
        self._tokens_saved = 0
        self._by_level = {"L1": {"hits": 0, "misses": 0}, "L2": {"hits": 0, "misses": 0},
                          "L3": {"hits": 0, "misses": 0}, "L4": {"hits": 0, "misses": 0}}

    def _make_key(self, agent: str, input_data: dict) -> str:
        raw = json.dumps({"agent": agent, "input": input_data}, sort_keys=True)
        return hashlib.sha256(raw.encode()).hexdigest()[:16]

    def get(self, agent: str, input_data: dict) -> Optional[dict]:
        key = self._make_key(agent, input_data)
        if key in self._store:
            self._hits += 1
            self._by_level["L2"]["hits"] += 1
            entry = self._store[key]
            self._tokens_saved += entry.get("tokens", 0)
            return entry["data"]
        self._misses += 1
        self._by_level["L2"]["misses"] += 1
        return None

    def set(self, agent: str, input_data: dict, output_data: dict, tokens: int = 0):
        key = self._make_key(agent, input_data)
        self._store[key] = {"data": output_data, "tokens": tokens, "ts": time.time()}

    @property
    def stats(self) -> dict:
        total = self._hits + self._misses
        return {
            "hits": self._hits, "misses": self._misses,
            "hit_rate": self._hits / total if total > 0 else 0,
            "tokens_saved_total": self._tokens_saved,
            "by_level": self._by_level,
        }

    def record_l4_hit(self):
        self._by_level["L4"]["hits"] += 1
        self._hits += 1

    def record_l4_miss(self):
        self._by_level["L4"]["misses"] += 1
        self._misses += 1
