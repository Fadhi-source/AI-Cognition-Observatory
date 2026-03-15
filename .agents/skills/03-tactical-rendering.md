---
name: tactical-rendering
description: Trigger when editing React components, d3-force physics, or WebGL canvas logic.
---

# 🎨 Tactical Rendering & Visual Architecture

## Visual Language (The "Batcave" Aesthetic)
- **Background:** Deep Obsidian (`#050505`).
- **Nodes:** Use a "Radial Glow" effect.
  - **Blue/Cyan:** High confidence (>0.7).
  - **Amber/Orange:** Low confidence (<0.4).
  - **Purple Pulse:** Self-correction/Reflection nodes.
- **Edges:** Animate as "marching ants" or directional flows. Edge thickness = `influence_strength`.



## Performance Optimization (Iris Xe / 16GB RAM)
- **WebGL Only:** Never use SVG or DOM for nodes. Use `react-force-graph-2d` or `3d` with the `canvas` renderer.
- **Physics Tuning:** - `d3-force` alphaDecay should be `0.02` (slow, organic settling).
  - `velocityDecay` at `0.3` to prevent nodes from "jittering" on integrated graphics.
- **Culling:** If node count > 100, disable labels for non-hovered nodes to save GPU cycles.

## Component Structure
- **CognitiveGraph.jsx:** The main WebGL canvas.
- **InterpretabilityPanel.jsx:** A slide-out sidebar for node metadata (token heatmaps, RAG sources).