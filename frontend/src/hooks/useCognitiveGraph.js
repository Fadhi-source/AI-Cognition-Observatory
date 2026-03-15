import { useState, useEffect, useRef } from 'react';

/**
 * useCognitiveGraph React Hook
 * Connects to FastAPI WebSockets and buffers DAG node updates for WebGL Canvas rendering.
 * 
 * Safeguard B: The "Orphan Queue" Safeguard
 * Targets crash loops where edge definitions connect nodes not yet appended to the active canvas.
 * Parked elements get flushed iteratively each time a valid node renders.
 */
export const useCognitiveGraph = (wsUrl = "ws://localhost:8000/ws") => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [isLoading, setIsLoading] = useState(true);

  // Safeguard B element queues
  const orphanEdgesRef = useRef([]); // holds { source, target }
  const nodesMapRef = useRef(new Set()); // fast contains checks

  useEffect(() => {
    const ws = new WebSocket(wsUrl);

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        const { type, payload } = message;

        setGraphData((prevData) => {
          let updatedNodes = [...prevData.nodes];
          let updatedLinks = [...prevData.links];

          if (type === "NODE_CREATED") {
            const newNode = {
              id: payload.id,
              label: payload.label,
              type: payload.type,
              confidence: payload.confidence || 1.0,
              color: payload.color,
              metadata: payload.metadata || {}
            };

            updatedNodes.push(newNode);
            nodesMapRef.current.add(payload.id);

            // Safeguard B queue flush: Check if any parked orphan edges resolve
            const remainingOrphans = [];
            orphanEdgesRef.current.forEach((edge) => {
              const sourceExists = nodesMapRef.current.has(edge.source);
              const targetExists = nodesMapRef.current.has(edge.target);

              if (sourceExists && targetExists) {
                 updatedLinks.push(edge);
              } else {
                 remainingOrphans.push(edge);
              }
            });

            // Update parked buffers
            orphanEdgesRef.current = remainingOrphans;
          }

          if (type === "EDGE_CREATED") {
            const edge = {
                source: payload.source,
                target: payload.target
            };

            const sourceExists = nodesMapRef.current.has(edge.source);
            const targetExists = nodesMapRef.current.has(edge.target);

            // Safeguard B: Validate element or queue
            if (sourceExists && targetExists) {
                updatedLinks.push(edge);
            } else {
                orphanEdgesRef.current.push(edge);
            }
          }

          return { nodes: updatedNodes, links: updatedLinks };
        });

        if (type === "STREAM_COMPLETE") {
           setIsLoading(false);
        }

      } catch (err) {
         console.error("Telemetry parsing fail:", err);
      }
    };

    ws.onopen = () => setIsLoading(true);
    ws.onclose = () => setIsLoading(false);

    return () => {
       ws.close();
    };
  }, [wsUrl]);

  return { graphData, isLoading };
};
