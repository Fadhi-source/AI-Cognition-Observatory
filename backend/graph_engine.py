import asyncio
import networkx as nx
from typing import Tuple
from backend.schemas import CognitiveNode, GraphEvent, NodeType
from backend.connection_manager import manager

class CognitiveGraphEngine:
    """
    Orchestrates the Directed Acyclic Graph (DAG) using in-memory NetworkX layers.
    Simulates LangGraph event updates leveraging throttled WebSockets.
    Skill Category: 01-cognitive-orchestration.md
    """
    def __init__(self):
        self._graph = nx.DiGraph()

    def add_thought(self, node: CognitiveNode) -> CognitiveNode:
        """Adds a discrete thought node into the NetworkX core state."""
        self._graph.add_node(
            node.id,
            label=node.label,
            type=node.type,
            confidence=node.confidence,
            metadata=node.metadata
        )
        return node

    def add_connection(self, source: str, target: str) -> Tuple[str, str]:
        """Connections nodes maintaining Directed Acyclic relationships."""
        self._graph.add_edge(source, target)
        return (source, target)

    async def execute_thought_stream(self):
        """
        Simulates node discrete triggers throttled at 800ms intervals.
        Yields flow sequence: Analysis -> Hypothesis -> Evidence -> Reflection -> Synthesis.
        """
        nodes = [
            CognitiveNode(
                id="n1", 
                label="Stream Ingest", 
                type=NodeType.ANALYSIS, 
                confidence=1.0, 
                metadata={"source": "Logs"}
            ),
            CognitiveNode(
                id="n2", 
                label="Isolate Spikes", 
                type=NodeType.HYPOTHESIS, 
                confidence=0.8, 
                metadata={"pattern": "Token spike"}
            ),
            CognitiveNode(
                id="n3", 
                label="Collect Nodes", 
                type=NodeType.EVIDENCE, 
                confidence=0.3, # Tactical Amber Low Confidence triggers automatically
                metadata={"reason": "Shard missing"}
            ),
            CognitiveNode(
                id="n4", 
                label="Pivot Core", 
                type=NodeType.REFLECTION, # Purple Pulse Self-Correction triggers automatically
                confidence=0.8, 
                metadata={"reason": "Weak evidence found, switching stream"}
            ),
            CognitiveNode(
                id="n5", 
                label="Alt Trigger", 
                type=NodeType.HYPOTHESIS, 
                confidence=0.9
            ),
            CognitiveNode(
                id="n6", 
                label="Verify Origin", 
                type=NodeType.EVIDENCE, 
                confidence=1.0
            ),
            CognitiveNode(
                id="n7", 
                label="Declare Anomaly", 
                type=NodeType.SYNTHESIS, 
                confidence=1.0
            )
        ]

        edges = [("n1", "n2"), ("n2", "n3"), ("n3", "n4"), ("n4", "n5"), ("n5", "n6"), ("n6", "n7")]

        for i, node in enumerate(nodes):
            self.add_thought(node)
            # Broadcast node creation
            await manager.broadcast(GraphEvent(type="NODE_CREATED", payload=node.model_dump()).model_dump())
            await asyncio.sleep(0.8)

            if i > 0:
                src, tgt = edges[i-1]
                self.add_connection(src, tgt)
                # Broadcast edge creation
                await manager.broadcast(GraphEvent(type="EDGE_CREATED", payload={"source": src, "target": tgt}).model_dump())
                await asyncio.sleep(0.8)

        # Complete Stream
        await manager.broadcast(GraphEvent(type="STREAM_COMPLETE", payload={"total_nodes": len(nodes)}).model_dump())
