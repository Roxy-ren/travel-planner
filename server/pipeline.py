import asyncio
import time
from typing import AsyncGenerator
from server.cache import SemanticCache, KnowledgeBase
from server.agents import PlannerAgent, DestinationAgent, ItineraryAgent, BudgetAgent, WeatherAgent, MergerAgent
from server.models.events import PipelineEvent


class AgentPipeline:
    def __init__(self, cache: SemanticCache, kb: KnowledgeBase):
        self.cache = cache
        self.kb = kb
        self.agents = [
            PlannerAgent(cache),
            DestinationAgent(cache, kb),
            ItineraryAgent(cache),
            BudgetAgent(cache, kb),
            WeatherAgent(cache),
            MergerAgent(cache),
        ]

    async def run(self, user_input: dict) -> AsyncGenerator[PipelineEvent, None]:
        context: dict = {**user_input}

        for agent in self.agents:
            try:
                result, events = await asyncio.wait_for(
                    agent.run(context), timeout=30.0
                )
                for ev in events:
                    yield ev
                context.update(result)
            except asyncio.TimeoutError:
                yield PipelineEvent(type="agent_error", agent=agent.name,
                                     message=f"{agent.name} timed out", timestamp=time.time())
                # Retry once
                try:
                    result, events = await asyncio.wait_for(
                        agent.run(context), timeout=30.0
                    )
                    for ev in events:
                        yield ev
                    context.update(result)
                except Exception as e:
                    yield PipelineEvent(type="agent_error", agent=agent.name,
                                         message=f"{agent.name} failed after retry: {str(e)}",
                                         timestamp=time.time())
                    break
            except Exception as e:
                yield PipelineEvent(type="agent_error", agent=agent.name,
                                     message=str(e), timestamp=time.time())
                break

        yield PipelineEvent(type="pipeline_complete", data=context,
                             message="Travel plan ready", timestamp=time.time())
