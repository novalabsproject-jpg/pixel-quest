import React, { useState } from 'react';
import { ForestMapPath, ForestNode } from '../types';
import { Compass, HelpCircle, Lock, Play, Sparkles, CheckCircle2, ChevronRight, Trees, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface AncientForestProps {
  paths: ForestMapPath[];
  onNodeComplete?: (pathId: string, nodeId: string) => void;
}

export default function AncientForest({ paths: initialPaths, onNodeComplete }: AncientForestProps) {
  const [forestPaths, setForestPaths] = useState<ForestMapPath[]>(initialPaths);
  const [selectedPathId, setSelectedPathId] = useState<string>(initialPaths[0]?.id || '');
  const [selectedNode, setSelectedNode] = useState<ForestNode | null>(null);

  // Form for creating new sequence node (structure support)
  const [nodeTitle, setNodeTitle] = useState('');
  const [nodeDesc, setNodeDesc] = useState('');
  const [nodeXp, setNodeXp] = useState(100);
  const [nodeCrystals, setNodeCrystals] = useState(5);
  const [showNodeForm, setShowNodeForm] = useState(false);

  const activePath = forestPaths.find(p => p.id === selectedPathId);

  // Triggering visual interaction for solving/completing node sequential maps
  const handleToggleNodeStatus = (nodeId: string) => {
    if (!activePath) return;

    const nodeIndex = activePath.nodes.findIndex(n => n.id === nodeId);
    if (nodeIndex === -1) return;

    // A node cannot be unlocked/completed if it is locked
    const node = activePath.nodes[nodeIndex];
    if (node.status === 'locked') return;

    const newNodes = activePath.nodes.map((n, i) => {
      // Toggle current node
      if (n.id === nodeId) {
        const nextStatus = n.status === 'completed' ? 'available' : 'completed';
        return { ...n, status: nextStatus };
      }
      return n;
    });

    // Automatically recalculate downstream nodes sequence
    // If previous completed -> next node gets available. If previous available/locked -> next stays locked.
    for (let i = 0; i < newNodes.length; i++) {
      if (i > 0) {
        const prev = newNodes[i - 1];
        if (prev.status === 'completed' && newNodes[i].status === 'locked') {
          newNodes[i].status = 'available';
        } else if (prev.status !== 'completed') {
          newNodes[i].status = 'locked';
        }
      }
    }

    setForestPaths(prev => prev.map(p => p.id === selectedPathId ? { ...p, nodes: newNodes as ForestNode[] } : p));
    
    // Update active visual panel
    const updatedNode = newNodes.find(n => n.id === nodeId);
    if (updatedNode) setSelectedNode(updatedNode as ForestNode);

    if (onNodeComplete) onNodeComplete(selectedPathId, nodeId);
  };

  const handleCreateNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePath || !nodeTitle.trim()) return;

    // Find the next order rank
    const nextOrder = activePath.nodes.length + 1;
    // Base status: if it is first node -> available immediately. Else -> locked behind the previous one.
    const baseStatus = nextOrder === 1 ? 'available' : 
                       activePath.nodes[nextOrder - 2]?.status === 'completed' ? 'available' : 'locked';

    const newNode: ForestNode = {
      id: `${activePath.id}-node-${Date.now()}`,
      title: nodeTitle,
      taskDescription: nodeDesc,
      order: nextOrder,
      status: baseStatus,
      xpReward: nodeXp,
      crystalReward: nodeCrystals
    };

    const updatedNodes = [...activePath.nodes, newNode];
    setForestPaths(prev => prev.map(p => p.id === selectedPathId ? { ...p, nodes: updatedNodes } : p));
    setSelectedNode(newNode);
    setNodeTitle('');
    setNodeDesc('');
    setShowNodeForm(false);
  };

  return (
    <div className="bg-[#2e7d32] border-4 border-black text-white p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]" id="forest-quests-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/30 pb-3 mb-4 gap-3">
        <div className="flex items-center gap-2">
          <Trees className="w-6 h-6 text-white" />
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-wider">Ancient Forest Quest Paths</h2>
            <p className="text-[10px] font-mono text-[#d7c09d] font-semibold">Sequence your study topics into structured, chronological step-by-step paths</p>
          </div>
        </div>

        {/* Path Selector tabs */}
        <div className="flex gap-2">
          {forestPaths.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelectedPathId(p.id); setSelectedNode(null); }}
              className={`px-3 py-1 font-mono text-xs font-bold border-2 select-none active:translate-y-0.5 ${
                selectedPathId === p.id
                  ? 'bg-[#5d4037] border-black text-[#d7c09d]'
                  : 'bg-black/40 border-black/80 text-white/50 hover:text-white'
              }`}
            >
              🌿 {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Visual Map Render Node Tree (SVG and Interactive Points) */}
        <div className="lg:col-span-8 bg-[#8d6e63] border-4 border-black relative min-h-[350px] p-6 flex flex-col justify-between overflow-hidden shadow-[4px_4px_0_0_rgba(0,0,0,0.3)]">
          {/* Pixel grid background decor */}
          <div className="absolute inset-0 bg-[#2e7d32]/10 pixel-bg-grid pointer-events-none" />

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-xs font-mono text-black uppercase font-bold tracking-widest block">Forest Map Blueprint</span>
                <h3 className="font-mono text-sm text-white font-bold">{activePath?.description}</h3>
              </div>
              <button
                onClick={() => setShowNodeForm(!showNodeForm)}
                className="px-2 py-1 font-mono text-xs font-bold bg-[#3e2731] border-2 border-black text-white hover:bg-[#1a1a2e] flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> New Pathway Step
              </button>
            </div>

            {showNodeForm && (
              <form onSubmit={handleCreateNode} className="bg-[#3e2731] p-4 border-4 border-black mb-4 text-sm max-w-md mx-auto text-[#d7c09d]">
                <h4 className="font-mono text-xs font-bold text-[#ff9800] mb-2 uppercase">Create Step Node</h4>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <label className="block text-[10px] text-gray-400 font-mono font-bold">Step Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Read chapter 3"
                      value={nodeTitle}
                      onChange={e => setNodeTitle(e.target.value)}
                      className="w-full bg-[#1a1a2e ] bg-[#1a1a2e] text-white p-1 font-mono text-xs border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-400 font-mono font-bold">Step order rank</label>
                    <input
                      disabled
                      type="text"
                      value={`Auto Rank: Step ${activePath ? activePath.nodes.length + 1 : 1}`}
                      className="w-full bg-black/40 p-1 font-mono text-xs border-2 border-black text-gray-400 cursor-not-allowed"
                    />
                  </div>
                </div>
                <div className="mb-2">
                  <label className="block text-[10px] text-gray-400 font-mono font-bold">Step goal / instruction</label>
                  <input
                    type="text"
                    placeholder="e.g. Read astronomy section for 15 minutes..."
                    value={nodeDesc}
                    onChange={e => setNodeDesc(e.target.value)}
                    className="w-full bg-[#1a1a2e] text-white p-1 font-mono text-xs border-2 border-black"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div>
                    <label className="block text-[10px] text-gray-400 font-mono font-bold">Reward XP</label>
                    <input
                      type="number"
                      value={nodeXp}
                      onChange={e => setNodeXp(Math.max(10, parseInt(e.target.value) || 10))}
                      className="w-full bg-[#1a1a2e] text-white p-1 font-mono text-xs border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-400 font-mono font-bold">Reward Crystals</label>
                    <input
                      type="number"
                      value={nodeCrystals}
                      onChange={e => setNodeCrystals(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-[#1a1a2e] text-white p-1 font-mono text-xs border-2 border-black"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setShowNodeForm(false)}
                    className="px-2 py-1 bg-black text-[#d7c09d] font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-[#ff9800] text-black font-bold border-2 border-black"
                  >
                    Add Step Node
                  </button>
                </div>
              </form>
            )}

            {/* Map Path visual layout render */}
            <div className="flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4 my-8 relative">
              {/* SVG Connecting Path Trail */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 bg-black/40 hidden md:block" />

              {activePath?.nodes.map((node, idx) => {
                const isSelected = selectedNode?.id === node.id;
                
                return (
                  <div key={node.id} className="flex flex-col items-center relative z-20 group">
                    {/* Visual Connector details */}
                    {idx > 0 && (
                      <div className="absolute md:hidden bottom-full h-8 w-1 bg-black" />
                    )}

                    <div
                      onClick={() => setSelectedNode(node)}
                      className={`w-14 h-14 border-4 flex flex-col items-center justify-center cursor-pointer transition relative group ${
                        node.status === 'completed'
                          ? 'bg-[#4caf50] border-black text-white hover:bg-emerald-400 shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                          : node.status === 'available'
                            ? 'bg-[#ff9800] border-black text-black hover:scale-105 shadow-[2px_2px_0_0_rgba(0,0,0,1)] font-bold'
                            : 'bg-black/60 border-black/80 text-[#8d6e63] cursor-not-allowed'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-bold leading-none mb-1 text-black/55">
                        STEP {node.order}
                      </span>
                      {node.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : node.status === 'locked' ? (
                        <Lock className="w-4 h-4 text-[#8d6e63]" />
                      ) : (
                        <Compass className="w-5 h-5 text-black animate-spin-slow" />
                      )}
                    </div>

                    <div className="text-center mt-2 max-w-[130px]">
                      <p className={`font-mono text-xs font-bold leading-tight ${isSelected ? 'text-[#ff9800]' : 'text-black'}`}>
                        {node.title}
                      </p>
                      <p className="text-xs font-mono text-black/70 font-semibold uppercase mt-0.5">
                        {node.status.toUpperCase()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-mono font-bold text-black border-t-2 border-black/25 pt-2 text-center leading-relaxed">
            ⚠️ TASKS MUST BE COMPLETED IN SEQUENCE: You must check off and complete preceding steps before downstream steps can be unlocked.
          </p>
        </div>

        {/* Selected Node Details & Activity Pane */}
        <div className="lg:col-span-4">
          {selectedNode ? (
            <div className="bg-[#3e2731] p-4 border-4 border-black text-white flex flex-col justify-between h-full min-h-[350px] shadow-[4px_4px_0_0_rgba(0,0,0,0.5)]">
              <div>
                <span className="text-xs font-mono bg-[#ff9800] text-black font-bold px-2 py-1 border-2 border-black">
                  Step {selectedNode.order} Path Goal
                </span>
                
                <h3 className="text-base font-mono font-bold text-[#ff9800] mt-3 mb-2 uppercase">
                  {selectedNode.title}
                </h3>

                <p className="font-mono text-gray-300 text-xs leading-relaxed mb-4 bg-black/40 p-3 border border-black">
                  {selectedNode.taskDescription || "Establish standard goals for your studies."}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="bg-black/30 p-2 border-2 border-black text-center">
                    <p className="text-[10px] font-mono text-[#ff9800] font-bold">Crystals</p>
                    <p className="font-pixel text-lg text-[#00bcd4]">💎 +{selectedNode.crystalReward}</p>
                  </div>
                  <div className="bg-black/30 p-2 border-2 border-black text-center">
                    <p className="text-[10px] font-mono text-[#ff9800] font-bold">XP Reward</p>
                    <p className="font-pixel text-lg text-[#4caf50]">👾 +{selectedNode.xpReward}</p>
                  </div>
                </div>
              </div>

              <div>
                {selectedNode.status === 'locked' ? (
                  <div className="p-3 bg-black/40 border-2 border-black text-center text-xs font-mono text-gray-500 flex items-center justify-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" />
                    Locked. Complete preceding steps to unlock this task!
                  </div>
                ) : (
                  <button
                    onClick={() => handleToggleNodeStatus(selectedNode.id)}
                    className={`w-full pixel-button py-2 font-mono text-xs font-bold border-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                      selectedNode.status === 'completed'
                        ? 'bg-[#1a1a2e] text-rose-400 border-black'
                        : 'bg-[#ff9800] text-black border-black hover:bg-white'
                    }`}
                  >
                    {selectedNode.status === 'completed' ? '✕ Mark Incomplete' : '✓ Complete Step'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-black/30 border-4 border-dashed border-white/20 h-full min-h-[350px] flex items-center justify-center text-center p-6">
              <div className="font-mono text-xs text-[#d7c09d]/70">
                <Compass className="w-8 h-8 text-[#d7c09d]/50 mx-auto mb-2 animate-pulse" />
                Select a path node on the map structure above to see its details and requirements.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
