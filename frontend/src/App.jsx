import React, { useState } from 'react';
import { useCognitiveGraph } from './hooks/useCognitiveGraph';
import { CognitiveGraph } from './components/CognitiveGraph';
import { InterpretabilityPanel } from './components/InterpretabilityPanel';

export default function App() {
  const { graphData, isLoading, sendQuery } = useCognitiveGraph("ws://localhost:8000/ws");
  const [selectedNode, setSelectedNode] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendQuery(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="w-screen h-screen bg-[#050505] text-[#E0E0E0] font-sans relative flex flex-col overflow-hidden">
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

      {/* NEW: Tactical Command Input */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#000000] to-transparent z-20 pointer-events-none">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative pointer-events-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00F0FF] font-mono text-sm font-bold">
            &gt;
          </span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isLoading ? "Engine is thinking..." : "Enter query to initialize cognition..."}
            disabled={isLoading}
            className="w-full bg-[#0A0A0B] bg-opacity-90 border border-[#1A1A1A] rounded-sm py-4 pl-10 pr-4 text-sm font-mono text-[#E0E0E0] placeholder-[#444] focus:outline-none focus:border-[#00F0FF] focus:shadow-glow transition-all backdrop-blur-sm disabled:opacity-50"
          />
        </form>
      </div>
    </div>
  );
}
