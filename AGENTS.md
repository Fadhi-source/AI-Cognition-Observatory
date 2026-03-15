# AGENTS.md: The AI Cognition Observatory Constitution

## 1. Executive Vision
The **AI Cognition Observatory** is a high-fidelity, real-time telemetry system for AI reasoning. It transforms opaque, black-box LLM outputs into a "Live MRI" of cognition using a Directed Acyclic Graph (DAG). 
- **The Core Aesthetic:** Tactical, subterranean, "Batcave" dark mode. 
- **Strict Prohibition:** Absolutely NO Streamlit, Gradio, or basic dashboard templates. We build bespoke, WebGL-accelerated interfaces that feel like a living organism.

## 2. Hardware Profile (Local Environment)
All code generation, optimization, and physics tuning MUST be calibrated for this specific hardware profile:
- **Processor:** Intel Core i5 (Optimize for asynchronous event-loop efficiency).
- **Memory:** 16GB RAM (Implement strict memory cleanup and prevent leaks in both Python and React).
- **Graphics:** Intel Iris Xe Integrated GPU (WebGL optimization is mandatory; maintain 60 FPS through particle culling and physics throttling).
- **Workspace:** VS Code Integrated Terminal (PowerShell/Bash compatible scripts).

## 3. The Technical Stack
- **Backend Orchestration:** Python 3.10+, FastAPI (Asynchronous), LangGraph, NetworkX, Pydantic (Strict typing).
- **Frontend Visualization:** React (Functional Hooks), Tailwind CSS, `react-force-graph` (WebGL), Three.js.
- **Communication Layer:** Bi-directional WebSockets for sub-millisecond telemetry streaming.

## 4. Progressive Disclosure: Skill Routing
When performing the following tasks, you **MUST** equip and reference the corresponding skill from `.agents/skills/`.

| Task Category | Relevant Skill File |
| :--- | :--- |
| **Logic & Reasoning:** LangGraph state, Pydantic schemas, node logic. | `01-cognitive-orchestration.md` |
| **Data Pipeline:** WebSocket events, FastAPI routes, connection state. | `02-telemetry-streaming.md` |
| **Visual Architecture:** WebGL, React state, d3-force physics, glow effects. | `03-tactical-rendering.md` |
| **System Health:** Debugging, lag mitigation, error handling protocol. | `04-observability-debug.md` |
| **Showcase/Demo:** Scripting cinematic reasoning paths and demo modes. | `05-cinematic-narrative.md` |

## 5. Global Architectural Safeguards (The Three Traps)
You must adhere to these three patterns at all times to prevent system failure.

### A. The "Broken Brain" Safeguard (Backend Parsing)
Never attempt to parse raw LLM strings using standard `json.loads`. Always use a Pydantic-guarded `safe_parse` function. If parsing fails, emit a "Cognitive Parsing Error" node instead of crashing the server.

### B. The "Orphan Queue" Safeguard (Frontend State)
To prevent WebGL canvas crashes, the React state manager must maintain a queue for "Orphaned Nodes." If a child node arrives before its parent, it must be parked in a queue until the parent is rendered.

### C. The "Broken Pipe" Safeguard (WebSocket Resilience)
Always wrap WebSocket broadcast calls in a `try/except` block targeting `WebSocketDisconnect`. Ensure the `ConnectionManager` silently removes dead connections without interrupting the reasoning loop.

## 6. Project Structure
```
ai-cognition-observatory/
├── .agents/skills/        # AI Playbooks (01-05)
├── backend/               # Python Engine (FastAPI/LangGraph)
│   ├── engine/            # Graph logic
│   ├── main.py            # FastAPI entrypoint
│   └── schemas.py         # Pydantic models
├── frontend/src/          # React/WebGL Tactical UI
│   └── hooks/             # Custom React hooks
├── requirements.txt       # Python Dependencies
└── package.json           # Node dependencies
```

## 7. Command Reference

### Python Backend
```bash
# Install dependencies
pip install -r requirements.txt

# Run development server
uvicorn backend.main:app --reload --port 8000

# Run single test (example with pytest)
pytest tests/test_schemas.py::TestSchema::test_validate_node -v

# Run all tests
pytest

# Lint with ruff
ruff check backend/

# Type check with mypy
mypy backend/
```

### React Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run single test
npm test -- --testPathPattern="CognitiveGraph.test" --watchAll=false

# Run tests in watch mode
npm test

# Lint
npm run lint

# Build for production
npm run build
```

## 8. Code Style Guidelines

### Python (PEP 8 + Project Standards)
- **Type Hints:** Mandatory for all function signatures and return types.
- **Naming:** `snake_case` for functions/variables, `PascalCase` for classes/types.
- **Imports:** Group in order: stdlib, third-party, local. Use absolute imports.
- **Error Handling:** Use custom exception classes inheriting from `Exception`. Always log errors before re-raising.
- **Async:** Use `async/await` for all I/O operations; never block the event loop.

### React/TypeScript
- **Hooks:** All component logic in functional hooks; no class components.
- **State:** Use `useReducer` for complex state, `useState` for simple state.
- **Naming:** `camelCase` for variables/functions, `PascalCase` for components.
- **WebGL Separation:** Keep WebSocket data layer strictly separate from rendering layer.

### General
- **Line Length:** Max 100 characters.
- **Comments:** Avoid unless explaining complex logic; never comment obvious code.
- **Formatting:** Use automated formatters (ruff for Python, Prettier for JS/TS).

## 9. Graphics & Visual Standards

### Color Palette (Tactical Dark Mode)
| Purpose | Color |
|---------|-------|
| Background | `#050505` (Deep Obsidian) |
| High Confidence | `#00F0FF` (Electric Cyan) |
| Low Confidence | `#FFB800` (Tactical Amber) |
| Reflection/Self-Correction | `#BF00FF` (Deep Purple) |
| Text/UI | `#E0E0E0` (Light Gray) |

### WebGL Performance Rules
- Use `react-force-graph-2d` or `3d` with `canvas` renderer (never SVG/DOM).
- Physics: `alphaDecay: 0.02`, `velocityDecay: 0.3` for integrated graphics.
- Culling: If nodes > 100, disable labels for non-hovered nodes.
- Target: 60 FPS on Intel Iris Xe.

## 10. Testing Strategy
- **Unit Tests:** Test Pydantic schemas, individual functions, and hooks in isolation.
- **Integration Tests:** Test WebSocket message flow, FastAPI endpoints.
- **E2E Tests:** Test full user flows (node creation, graph rendering).
- **Coverage Target:** Minimum 80% for core graph logic.

## 11. Git Conventions
- Branch naming: `feature/description` or `fix/description`
- Commit messages: Imperative mood, 50 chars max
- Never commit secrets; use `.env` files excluded from version control.