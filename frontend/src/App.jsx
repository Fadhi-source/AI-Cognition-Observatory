import React, { useState } from 'react';
import { useCognitiveGraph } from './hooks/useCognitiveGraph';
import { CognitiveGraph } from './components/CognitiveGraph';
import { InterpretabilityPanel } from './components/InterpretabilityPanel';

/**
 * App Coordinate View Layout framing Canvas components and Sidebar panels seamlessly 
 * inside absolute telemetry streams.
 */
export default function App() {
  // Use local API WebSocket stream hook setup earlier
  const { graphData, isLoading } = useCognitiveGraph("ws://localhost:8000/ws");
  const [selectedNode, setSelectedNode] = useState(null);

  const handleNodeClick = (node) => {
    // Triggers interpretation metadata trace
    setSelectedNode(node);
  };

  return (
    <div className="w-screen h-screen bg-[#050505] text-[#E0E0E0] font-sans relative flex flex-col overflow-hidden">
      {/* absolute header framing layout bar dashboard title framing updates canvas dashboard layout headers */}
      <header className="absolute top-0 left-0 w-full bg-[#090909] bg-opacity-80 border-b border-[#141414] py-3 px-5 flex justify-between items-center z-20 backdrop-blur-md">
         <h1 className="text-xs font-bold tracking-widest text-[#FFF] uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-glow animate-pulse"></span>
            AI Cognition Observatory
         </h1>
         {isLoading ? (
            <span className="text-xs text-[#00F0FF] animate-pulse tracking-wide font-mono">
              [Telemetry Streaming...]
            </span>
         ) : (
            <span className="text-xs text-[#FFB800] tracking-wide font-mono">
              [Stream Paused]
            </span>
         )}
      </header>

      {/* Primary WebGL Canvas view framing panel layout dynamic sidebar layouts components framing panel dashboards sidebar */}
      <div className="flex-1 w-full h-full relative">
         <CognitiveGraph 
           graphData={graphData} 
           onNodeClick={handleNodeClick} 
         />
         <InterpretabilityPanel 
           selectedNode={selectedNode} 
           onClose={() => setSelectedNode(null)} 
         />
      </div>
    </div>
  );
}
