import os

AI_MODE = os.getenv("AI_MODE", "mock")
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
CACHE_ENABLED = os.getenv("CACHE_ENABLED", "true").lower() == "true"
