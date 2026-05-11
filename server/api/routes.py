from __future__ import annotations

import json
import time
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from server.models.trip import TripRequest
from server.cache import SemanticCache, KnowledgeBase
from server.pipeline import AgentPipeline

router = APIRouter(prefix="/api")
cache = SemanticCache()
kb = KnowledgeBase()

# In-memory plan storage for history
_plans: dict[str, dict] = {}


@router.post("/plan")
async def create_plan(request: TripRequest):
    pipeline = AgentPipeline(cache, kb)

    async def event_stream():
        user_input = request.model_dump()
        async for event in pipeline.run(user_input):
            yield f"data: {event.model_dump_json()}\n\n"
            if event.type == "pipeline_complete" and event.data:
                plan_id = event.data.get("id", str(int(time.time())))
                _plans[plan_id] = event.data
        yield "data: [DONE]\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")


@router.get("/plan/{plan_id}")
async def get_plan(plan_id: str):
    if plan_id in _plans:
        return _plans[plan_id]
    raise HTTPException(status_code=404, detail="Plan not found")


@router.get("/history")
async def get_history():
    return [
        {"id": pid, "destination_type": p.get("planner", {}).get("destination_type", ""),
         "days": p.get("planner", {}).get("days", 0),
         "budget": p.get("planner", {}).get("budget", ""),
         "created_at": p.get("created_at", ""), "cached": True}
        for pid, p in _plans.items()
    ]


@router.get("/cache/stats")
async def get_cache_stats():
    return cache.stats
