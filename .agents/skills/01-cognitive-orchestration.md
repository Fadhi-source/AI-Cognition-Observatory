---
name: cognitive-orchestration
description: Use when modifying backend/graph_engine.py or defining how the LLM "thinks."
---

# 🧠 Cognitive Orchestration Rules

## Graph Structure
- Every thought MUST be a discrete node in a Directed Acyclic Graph (DAG).
- Use **LangGraph** to manage state transitions.
- **Node Types:** `ANALYSIS`, `HYPOTHESIS`, `EVIDENCE`, `SYNTHESIS`.

## Creative Logic
- **Self-Correction:** If the model detects a logic loop, it must spawn a "Reflection" node (Color: Pulse Purple) to explain why it is changing course.
- **Node Labels:** Limit to 3 words. Detailed reasoning belongs in the `metadata` field, not the graph label.

## Performance
- Keep the `NetworkX` graph in-memory. 
- Do not perform heavy computations inside the LangGraph nodes; offload to utility functions to keep the event loop fast.