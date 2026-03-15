import React, { useRef, useEffect } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

/**
 * CognitiveGraph component using WebGL-accelerated 2D ForceGraph
 * Calibration targets Intel Iris Xe stability using slow settle decays.
 * Skill Trigger: 03-tactical-rendering.md
 */
export const CognitiveGraph = ({ graphData, onNodeClick }) => {
  const fgRef = useRef();

  useEffect(() => {
    if (fgRef.current) {
      // Setup slow organic settle forces
      fgRef.current.d3Force('charge').strength(-120);
      fgRef.current.d3Force('link').distance(65);
    }
  }, []);

  // Particle simulation / marching ants acceleration
  const linkDirectionalParticles = (link) => 2;
  const linkDirectionalParticleSpeed = (link) => 0.006;

  return (
    <div className="w-full h-full bg-[#050505] relative overflow-hidden">
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        cooldownTicks={120}
        d3AlphaDecay={0.02} // Fast visual settle
        d3VelocityDecay={0.3} // Dampen integrated GPU jitters
        nodeLabel="label"
        
        // Glow Node Canvas Customization
        nodeCanvasObject={(node, ctx, globalScale) => {
          const size = 5;
          const label = node.label || 'Node';
          const color = node.color || '#00F0FF';

          // 1. Setup shadow for Radial Radial Glow effect
          ctx.save();
          ctx.shadowColor = color;
          ctx.shadowBlur = 12;

          // 2. Node Circle Solid Core
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = color;
          ctx.fill();

          // Reset Glow
          ctx.restore();

          // 3. Dynamic Text Labels (Only display text legible or non-culling bounds)
          const fontSize = 12 / globalScale;
          if (fontSize > 1.2) {
            ctx.font = `${fontSize}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#E0E0E0';
            ctx.fillText(label, node.x, node.y + size + 7 / globalScale);
          }
        }}
        
        // Link Flow physics
        linkDirectionalParticles={linkDirectionalParticles}
        linkDirectionalParticleSpeed={linkDirectionalParticleSpeed}
        linkWidth={1.2}
        linkColor={() => 'rgba(255, 255, 255, 0.12)'}
        linkDirectionalParticleColor={() => '#00F0FF'}
        onNodeClick={onNodeClick}
      />
    </div>
  );
};
