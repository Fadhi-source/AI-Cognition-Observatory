---
name: telemetry-streaming
description: Use when working on WebSockets, FastAPI routes, or the connection manager.
---

# 📡 Telemetry Streaming Rules

## WebSocket Protocol
- **Event-Driven:** Do not stream raw text. Only stream structured events: `NODE_CREATED`, `EDGE_CREATED`, `STREAM_COMPLETE`.
- **Latency Control:** Use `asyncio.sleep(0)` to yield control to the event loop and ensure messages are flushed to the client immediately.

## Data Schema
- Always wrap the payload in a standard envelope:
  ```json
  { "type": "EVENT_NAME", "payload": { ... }, "timestamp": 123456789 }