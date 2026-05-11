from pydantic import BaseModel
from typing import Optional, Any
import time


class PipelineEvent(BaseModel):
    type: str
    agent: Optional[str] = None
    data: Optional[dict] = None
    message: str = ""
    cache_level: Optional[str] = None
    tokens_saved: int = 0
    timestamp: float = time.time()
