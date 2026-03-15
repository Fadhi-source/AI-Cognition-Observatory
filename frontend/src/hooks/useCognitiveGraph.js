import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useCognitiveGraph React Hook (Exposing sendQuery for dynamic prompt triggers)
 * Connects to FastAPI WebSockets and buffers DAG node updates for WebGL Canvas rendering.
 * 
 * Safeguard B: The "Orphan Queue" Safeguard
 * Targets crash loops where edge definitions connect nodes not yet appended to the active canvas.
 */
export const useCognitiveGraph = (wsUrl = "ws://localhost:8000/ws") => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [ws, setWs] = useState(null);

  // Safeguard B element queues
  const orphanEdgesRef = useRef([]); 
  const nodesMapRef = useRef(new Set()); 

  useEffect(() => {
    const websocket = new WebSocket(wsUrl);
    setWs(websocket);

    websocket.onmessage = (event) => {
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

            // Safeguard B queue flush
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
            orphanEdgesRef.current = remainingOrphans;
          }

          if (type === "EDGE_CREATED") {
            const edge = { source: payload.source, target: payload.target };
            const sourceExists = nodesMapRef.current.has(edge.source);
            const targetExists = nodesMapRef.current.has(edge.target);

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

    websocket.onopen = () => console.log("WebSocket Connected");
    websocket.onclose = () => setIsLoading(false);

    return () => websocket.close();
  }, [wsUrl]);

  // NEW: Function to send the prompt to the backend
  const sendQuery = useCallback((query) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(query);
      setIsLoading(true);
      
      // Wipe the canvas clean for the new thought process
      setGraphData({ nodes: [], links: [] });
      nodesMapRef.current.clear();
      orphanEdgesRef.current = [];
    }
  }, [ws]);

  return { graphData, isLoading, sendQuery };
};
