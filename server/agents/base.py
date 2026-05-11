import time
from abc import ABC, abstractmethod
from typing import Optional


class BaseAgent(ABC):
    name: str = "base"

    def __init__(self, cache):
        # cache is SemanticCache instance
        self.cache = cache

    async def run(self, input_data: dict) -> tuple:
        from server.models.events import PipelineEvent

        events = []

        events.append(PipelineEvent(type="agent_start", agent=self.name,
                                     message=f"{self.name} starting...", timestamp=time.time()))

        # Check L2 cache
        cached = self.cache.get(self.name, input_data)
        if cached:
            events.append(PipelineEvent(type="cache_hit", agent=self.name,
                                         cache_level="L2", tokens_saved=500,
                                         message=f"{self.name}: cache hit (L2), saved 500 tokens",
                                         timestamp=time.time()))
            events.append(PipelineEvent(type="agent_complete", agent=self.name,
                                         data=cached, message=f"{self.name} complete (cached)",
                                         timestamp=time.time()))
            return cached, events

        # Execute
        result = await self.execute(input_data)

        # Store in L2 cache
        self.cache.set(self.name, input_data, result, tokens=500)

        events.append(PipelineEvent(type="agent_complete", agent=self.name, data=result,
                                     message=f"{self.name} complete", timestamp=time.time()))
        return result, events

    @abstractmethod
    async def execute(self, input_data: dict) -> dict:
        ...
