import React, { useState, useMemo } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Share2, Layers, HelpCircle, User, DollarSign, Activity } from 'lucide-react';
import { StartupPreset } from '../../data/startups';

interface EcosystemMapProps {
  activeStartup: StartupPreset;
  allStartups: StartupPreset[];
}

export default function EcosystemMap({ activeStartup, allStartups }: EcosystemMapProps) {
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Nodes generator based on chosen startup to make it extremely dynamic and specific!
  const nodes = useMemo(() => {
    const startupId = activeStartup.id;
    const startupName = activeStartup.name;
    const categoryName = activeStartup.category;
    
    const competitorList = activeStartup.competitors || [];
    
    // Nodes defined in virtual coordinate space
    const centerNode = { id: startupId, label: startupName, type: 'startup', x: 250, y: 150, emoji: activeStartup.logo, desc: 'Selected Investment Target' };
    const sectorNode = { id: 'sector-node', label: categoryName, type: 'sector', x: 250, y: 50, emoji: '📁', desc: 'Core Sector Segment' };
    const roundNode = { id: 'round-node', label: 'Series A Round', type: 'round', x: 100, y: 150, emoji: '💰', desc: `Target Round $${activeStartup.fundingRaised}M` };
    const founderNode = { id: 'founder-node', label: 'Executive Team', type: 'founder', x: 400, y: 150, emoji: '👥', desc: 'Founding General Partners' };
    
    const childNodes = [centerNode, sectorNode, roundNode, founderNode];

    // Competitors nodes structured dynamically
    competitorList.forEach((comp, idx) => {
      const angle = (idx / competitorList.length) * Math.PI + Math.PI; // bottom half circle
      const radius = 100;
      const x = 250 + Math.cos(angle) * radius;
      const y = 150 + Math.sin(angle) * (radius * 0.75) + 30;
      
      childNodes.push({
        id: `comp-${idx}`,
        label: comp.name,
        type: 'competitor',
        x: Math.round(x),
        y: Math.round(y),
        emoji: '🏢',
        desc: `${comp.position} • Valuation $${comp.valuation}M`
      });
    });

    return childNodes;
  }, [activeStartup]);

  // Edges connecting nodes
  const edges = useMemo(() => {
    const lines: { from: string; to: string; type: string }[] = [];
    const startupId = activeStartup.id;

    // Connect core nodes to central startup
    lines.push({ from: startupId, to: 'sector-node', type: 'categorization' });
    lines.push({ from: startupId, to: 'round-node', type: 'funding' });
    lines.push({ from: startupId, to: 'founder-node', type: 'governance' });

    // Connect competitors to sector
    nodes.forEach((node) => {
      if (node.type === 'competitor') {
        lines.push({ from: node.id, to: 'sector-node', type: 'competition' });
        lines.push({ from: startupId, to: node.id, type: 'direct-threat' });
      }
    });

    return lines;
  }, [activeStartup, nodes]);

  // Active details panel computed
  const selectedNodeDetails = useMemo(() => {
    if (!selectedNodeId) {
      return { label: activeStartup.name, type: 'Target Startup', desc: 'Main diagnostic vector selected.', emoji: activeStartup.logo };
    }
    const match = nodes.find((n) => n.id === selectedNodeId);
    return match || { label: 'Unknown', type: 'N/A', desc: 'No active telemetry coordinates.', emoji: '❓' };
  }, [selectedNodeId, nodes, activeStartup]);

  const handleResetZoom = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };

  return (
    <div id="interactive-ecosystem-map" className="bg-white rounded-3xl p-6 shadow-sm text-left space-y-6">
      
      {/* Menu / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg font-bold tracking-widest uppercase inline-block">
            Section 4 // Telemetry Connections
          </span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            <Layers className="w-5 h-5 text-blue-600" /> Interactive Startup Ecosystem Map
          </h3>
          <p className="text-xs text-slate-505 font-medium">
            Zoomable spatial representation modeling venture threats, syndicate partners and competitive clusters.
          </p>
        </div>

        {/* Toolbar, no outer boarder style */}
        <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 p-1.5 rounded-2xl">
          <button 
            onClick={() => setZoom((prev) => Math.min(2.0, prev + 0.15))}
            className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setZoom((prev) => Math.max(0.6, prev - 0.15))}
            className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button 
            onClick={handleResetZoom}
            className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none text-xs font-bold"
            title="Reset Graph"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <span className="w-[1px] h-4 bg-slate-200" />
          <button className="p-1.5 hover:bg-white rounded-lg transition-all text-slate-650 cursor-pointer outline-none">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Graph Area, Multi-Column without border lines */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* SVG Graph Port - NO BORDERS */}
        <div className="lg:col-span-3 bg-slate-50/50 rounded-2xl relative overflow-hidden h-96 flex items-center justify-center">
          
          {/* Zoom & Navigation Help info */}
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-3xs p-3 rounded-2xl shadow-3xs space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Canvas Coordinates</span>
            <span className="text-xs font-bold text-slate-800 font-mono">Zoom: {(zoom * 100).toFixed(0)}% • Pan: {panX}x,{panY}y</span>
          </div>

          <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 bg-white/90 text-slate-500 rounded text-[9px] font-bold shadow-3xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Target
            </span>
            <span className="px-2 py-0.5 bg-white/90 text-slate-500 rounded text-[9px] font-bold shadow-3xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full" /> Competitors
            </span>
            <span className="px-2 py-0.5 bg-white/90 text-slate-500 rounded text-[9px] font-bold shadow-3xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Founders
            </span>
          </div>

          {/* Draggable/Interactive SVG Canvas */}
          <svg 
            viewBox="0 0 500 300"
            className="w-full h-full select-none cursor-grab active:cursor-grabbing overflow-visible"
          >
            <g transform={`translate(${panX}, ${panY}) scale(${zoom})`} className="transition-transform duration-200">
              
              {/* Draw Edge Path connections */}
              {edges.map((edge, i) => {
                const source = nodes.find((n) => n.id === edge.from);
                const target = nodes.find((n) => n.id === edge.to);

                if (!source || !target) return null;

                const isHighlighted = selectedNodeId === source.id || selectedNodeId === target.id;

                return (
                  <g key={i}>
                    {/* Animated Pulse Link on Highlight */}
                    <line 
                      x1={source.x} 
                      y1={source.y} 
                      x2={target.x} 
                      y2={target.y} 
                      stroke={isHighlighted ? '#2563EB' : '#cbd5e1'} 
                      strokeWidth={isHighlighted ? '1.8' : '0.8'}
                      strokeDasharray={edge.type === 'direct-threat' ? '3 3' : 'none'}
                      className="transition-colors duration-300"
                    />
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id || (node.id === activeStartup.id && !selectedNodeId);
                let ringColor = 'stroke-slate-200';
                let bgColor = 'fill-white';
                
                if (node.id === activeStartup.id) {
                  ringColor = 'stroke-blue-600';
                  bgColor = 'fill-blue-50';
                } else if (node.type === 'competitor') {
                  ringColor = 'stroke-[#10b981]';
                  bgColor = 'fill-emerald-50';
                } else if (node.type === 'founder') {
                  ringColor = 'stroke-indigo-500';
                  bgColor = 'fill-indigo-50';
                }

                return (
                  <g 
                    key={node.id} 
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNodeId(node.id)}
                  >
                    {/* Outer Glow Ring on selected */}
                    {isSelected && (
                      <circle cx="0" cy="0" r="18" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 2" className="animate-spin" style={{ animationDuration: '8s' }} />
                    )}

                    <circle 
                      cx="0" 
                      cy="0" 
                      r="14" 
                      className={`${bgColor} ${ringColor} transition-all duration-300`} 
                      strokeWidth={isSelected ? '2.5' : '1.5'} 
                    />
                    
                    {/* Node Emoji */}
                    <text x="0" y="4" textAnchor="middle" className="text-xs pointer-events-none">{node.emoji}</text>

                    {/* Text block helper */}
                    <rect 
                      x="-35" 
                      y="18" 
                      width="70" 
                      height="12" 
                      rx="3" 
                      fill="#1e293b" 
                      fillOpacity={isSelected ? '0.9' : '0.75'}
                      className="group-hover:fill-slate-900 transition-colors pointer-events-none"
                    />
                    <text 
                      x="0" 
                      y="26" 
                      textAnchor="middle" 
                      fill="#ffffff" 
                      fontSize="6" 
                      fontWeight="bold"
                      className="font-sans pointer-events-none truncate"
                    >
                      {node.label.length > 14 ? node.label.substring(0, 12) + '..' : node.label}
                    </text>
                  </g>
                );
              })}

            </g>
          </svg>

          {/* Quick pan helper anchors */}
          <div className="absolute right-4 bottom-4 flex flex-col gap-1 z-20">
            <button 
              onClick={() => setPanY((prev) => prev - 25)}
              className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100"
            >
              ▲
            </button>
            <div className="flex gap-1">
              <button 
                onClick={() => setPanX((prev) => prev - 25)}
                className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100"
              >
                ◀
              </button>
              <button 
                onClick={() => setPanX((prev) => prev + 25)}
                className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100"
              >
                ▶
              </button>
            </div>
            <button 
              onClick={() => setPanY((prev) => prev + 25)}
              className="p-1 px-2.5 bg-white text-slate-700 text-xs font-black rounded-lg shadow-3xs outline-none hover:bg-slate-100"
            >
              ▼
            </button>
          </div>

        </div>

        {/* Selected connection details sidebar - NO BORDERS */}
        <div className="bg-slate-50/50 p-5 rounded-2xl text-left border-none flex flex-col justify-between h-96">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl shrink-0">{selectedNodeDetails.emoji}</span>
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">{selectedNodeDetails.type}</span>
                <h4 className="text-sm font-black text-slate-900 leading-none truncate max-w-[150px]">{selectedNodeDetails.label}</h4>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-455 block uppercase tracking-wide">Diagnostic Memo</span>
              <p className="text-xs text-slate-600 leading-normal font-medium">
                {selectedNodeDetails.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/50 space-y-2">
              <span className="text-[9px] uppercase font-bold text-slate-400 block">Sovereign Interlock logs</span>
              <div className="space-y-1 font-mono text-[9px] text-slate-500 leading-normal">
                <div className="flex justify-between">
                  <span>EDGE_RATIO:</span>
                  <span className="font-bold text-slate-700">1.45 Index</span>
                </div>
                <div className="flex justify-between">
                  <span>LATENCY:</span>
                  <span className="font-bold text-slate-700">45ms</span>
                </div>
                <div className="flex justify-between">
                  <span>INTEGRITY_SIGN:</span>
                  <span className="font-bold text-[#2563EB]">PASS_A1</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/50">
            <button 
              onClick={() => setSelectedNodeId(null)}
              className="w-full py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-[10px] font-bold transition shadow-3xs cursor-pointer"
            >
              Reset view to core
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
