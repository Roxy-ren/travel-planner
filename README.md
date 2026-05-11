# AI Travel Planner

Multi-agent AI travel planning app with intelligent caching. Built to demonstrate Agent/AI-driven development capabilities.

## Features

- **6-Agent Pipeline:** Planner → Destination → Itinerary → Budget → Weather → Merger
- **4-Level Caching:** PWA Service Worker (L1) → Semantic Cache (L2) → LLM Prompt Cache (L3) → Knowledge Base (L4)
- **Real-time SSE Streaming:** Live agent progress with cache hit indicators
- **Multi-Platform:** PWA (Web + Mobile) + Tauri Desktop Shell

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| State | Zustand |
| Backend | Python FastAPI |
| Desktop | Tauri 2.x |
| Caching | Service Worker + Semantic Cache + Knowledge Base |

## Quick Start

```bash
# Backend
pip install -r server/requirements.txt
python -m uvicorn server.main:app --port 8000

# Frontend (new terminal)
npm install
npx vite --port 3000
```

Open http://localhost:3000

## Project Structure

```
├── web/src/
│   ├── pages/          Home, Planning, Result, History
│   ├── components/     Reusable UI components
│   ├── stores/         Zustand state management
│   ├── hooks/          useAgentPipeline (SSE)
│   └── sw/             Service Worker (L1 cache)
├── server/
│   ├── agents/         6 AI agents
│   ├── pipeline.py     Orchestration engine
│   ├── cache/          SemanticCache + KnowledgeBase
│   ├── api/            FastAPI routes (SSE)
│   └── models/         Pydantic models
├── shared/             Shared TypeScript types
├── desktop/            Tauri desktop shell
└── public/             Static assets + SW
```

## License

MIT
