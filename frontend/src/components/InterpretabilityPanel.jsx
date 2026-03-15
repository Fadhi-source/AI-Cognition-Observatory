import React from 'react';

/**
 * InterpretabilityPanel sidebar slide-out container
 * Displays raw tracer node state flows logging metrics & labels mapping metadata correctly.
 */
export const InterpretabilityPanel = ({ selectedNode, onClose }) => {
  if (!selectedNode) return null;

  return (
    <div className="absolute top-0 right-0 w-80 h-full bg-[#080808] border-l border-[#141414] p-5 text-[#E0E0E0] shadow-md z-30 font-mono flex flex-col backdrop-blur-md opacity-95 transition-all duration-300">
      <div className="flex justify-between items-center border-b border-[#1A1A1A] pb-3 mb-4">
        <h2 className="text-sm font-semibold tracking-wider text-[#00F0FF] uppercase">
          {selectedNode.type} Node Info
        </h2>
        <button
          onClick={onClose}
          className="text-[#666] hover:text-[#fff] text-xs font-bold px-1 py-1 rounded-sm border border-[#1a1a1a] transition-colors"
        >
          ✖
        </button>
      </div>

      <div className="mb-5">
        <label className="text-xs text-[#555] tracking-wide">Label</label>
        <p className="text-sm text-white font-semibold mt-1">{selectedNode.label}</p>
      </div>

      <div className="mb-5">
        <label className="text-xs text-[#555] tracking-wide">Confidence Trace</label>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 bg-[#121212] h-2 rounded-full border border-[#1A1A1A] overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${selectedNode.confidence * 100}%`,
                backgroundColor: selectedNode.color || '#00F0FF',
                boxShadow: `0 0 6px ${selectedNode.color}`
              }}
            />
          </div>
          <span className="text-xs text-white">{(selectedNode.confidence * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <label className="text-xs text-[#555] tracking-wide">Metadata Trace</label>
        <pre className="text-xs bg-[#050505] p-3 rounded-md mt-1 border border-[#121212] overflow-auto flex-1 text-[#00F0FF]">
          {JSON.stringify(selectedNode.metadata || {}, null, 2)}
        </pre>
      </div>
    </div>
  );
};
