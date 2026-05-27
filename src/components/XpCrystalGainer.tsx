import React, { useState } from 'react';
import { MonarchStats } from '../types';
import { Award, Gem, Flame, ShieldAlert, Sparkles, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface XpCrystalGainerProps {
  stats: MonarchStats;
  onClaimReward?: (xp: number, crystals: number) => void;
}

export default function XpCrystalGainer({ stats, onClaimReward }: XpCrystalGainerProps) {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);
  const [clickFeedbacks, setClickFeedbacks] = useState<{ id: number; text: string; x: number; y: number }[]>([]);
  const xpPercent = Math.min(100, Math.floor((stats.xp / stats.xpNeeded) * 100));

  // Small satisfyer tool: clicking elements generates mystical text feedback particle
  const spawnFeedback = (e: React.MouseEvent, text: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setClickFeedbacks(prev => [...prev, { id, text, x, y }]);
    setTimeout(() => {
      setClickFeedbacks(prev => prev.filter(f => f.id !== id));
    }, 1200);
  };

  return (
    <div 
      className="bg-[#2d1b33] border-4 border-black text-[#e0e0e0] p-5 rounded-none relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
      id="xp-crystal-panel"
    >
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[#1a1a2e]/30 pointer-events-none pixel-bg-grid" />

      {/* Floating feedback particles */}
      <AnimatePresence>
        {clickFeedbacks.map(f => (
          <motion.div
            key={f.id}
            initial={{ opacity: 1, y: f.y - 10, x: f.x, scale: 0.8 }}
            animate={{ opacity: 0, y: f.y - 80, scale: 1.2, rotate: (Math.random() - 0.5) * 30 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute pointer-events-none text-[#ff9800] font-pixel text-lg z-50 font-bold drop-shadow-[0_2px_0_rgba(0,0,0,1)]"
          >
            {f.text}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="relative z-10">
        {/* Upper Header */}
        <div className="flex items-center justify-between border-b-2 border-black/40 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 bg-black border-4 border-[#5d4037] flex items-center justify-center relative cursor-pointer group shrink-0"
              onClick={(e) => spawnFeedback(e, "✨ Focus Power ✨")}
            >
              <div className="absolute inset-0 bg-radial from-[#00bcd4]/30 to-transparent group-hover:scale-125 transition-transform" />
              <Trophy className="w-6 h-6 text-[#00bcd4] group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-silkscreen text-[#00bcd4] uppercase tracking-wider">User Profile</p>
              <h2 className="text-lg font-mono font-bold text-white leading-tight">{stats.monarchTitle}</h2>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-xs font-mono text-gray-400 uppercase font-bold">House</p>
            <p className="font-pixel text-xl text-[#ff9800] tracking-wide">{stats.dynastyName}</p>
          </div>
        </div>

        {/* Level and XP Meter */}
        <div className="mb-5 bg-black/40 p-3 border-2 border-black/80">
          <div className="flex items-end justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs bg-[#3e2731] text-[#d7c09d] px-2 py-0.5 border border-black font-bold">LVL</span>
              <span className="font-pixel text-3xl text-white leading-none">{stats.level}</span>
            </div>
            <div className="text-right font-pixel text-sm text-gray-300">
              XP: <span className="text-[#4caf50] font-bold">{stats.xp}</span> / {stats.xpNeeded}
            </div>
          </div>

          {/* Retro XP progress bar */}
          <div className="w-full bg-black h-5 border-2 border-[#5d4037] relative p-0.5 overflow-hidden">
            <div 
              className="bg-[#4caf50] h-full relative duration-300 transition-all shadow-[inset_0_2px_0_rgba(255,255,255,0.3)]"
              style={{ width: `${xpPercent}%` }}
            >
              <div className="absolute inset-y-0 right-0 w-1 bg-white/40 animate-pulse" />
            </div>
            
            {/* Split segments to look pixelated */}
            <div className="absolute inset-0 flex justify-between pointer-events-none">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-[1px] h-full bg-black/45" />
              ))}
            </div>
          </div>
          <p className="text-xs font-pixel text-gray-400 mt-1.5 text-center leading-relaxed">READ NOTES & FINISH ROADMAP TASKS TO ACCUMULATE XP</p>
        </div>

        {/* Currency Stats & Items */}
        <div className="grid grid-cols-1 gap-2">
          {/* Crystals harvested */}
          <div 
            onClick={(e) => {
              if (onClaimReward) onClaimReward(0, 1);
              spawnFeedback(e, "+1 Study Crystal 💎");
            }}
            className="flex items-center justify-between p-2.5 bg-black/30 border-2 border-black cursor-pointer hover:bg-black/50 group"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black border-2 border-[#00bcd4] flex items-center justify-center shrink-0">
                <div className="w-3.5 h-3.5 bg-[#00bcd4] rotate-45 group-hover:scale-110 duration-200" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#00bcd4] uppercase font-bold leading-none">Study Crystals</p>
                <p className="text-xs font-pixel text-gray-400 mt-0.5">Total Harvested</p>
              </div>
            </div>
            <div className="text-right font-pixel text-2xl text-[#00bcd4] font-bold">
              {stats.crystals}
            </div>
          </div>
        </div>

        {/* Small unlock achievements list */}
        <div className="mt-4 border-t-2 border-black/30 pt-3">
          <p className="text-xs font-mono text-[#00bcd4] uppercase tracking-widest mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Milestones Achieved
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'focus', name: 'Dedicated Mind', desc: 'Granted for reaching Level 3', active: stats.level >= 3 },
              { id: 'alchemist', name: 'Crystal Collector', desc: 'Unlocked after collecting 10 Crystals', active: stats.crystals >= 10 },
              { id: 'scholar', name: 'Advanced Graduate', desc: 'Ready for level 4 readers', active: stats.level >= 4 },
            ].map(b => (
              <div
                key={b.id}
                onMouseEnter={() => setHoveredBadge(b.id)}
                onMouseLeave={() => setHoveredBadge(null)}
                className={`relative px-2 py-1 text-xs font-pixel border-2 cursor-help select-none ${
                  b.active 
                    ? 'bg-[#3e2731] border-[#ff9800] text-[#ff9800]' 
                    : 'bg-black/40 border-black text-gray-500'
                }`}
              >
                {b.name}
                
                {hoveredBadge === b.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-30 w-44 p-2 bg-black border-2 border-black text-xs font-pixel shadow-xl">
                    <p className="text-[#ff9800] font-bold">{b.name}</p>
                    <p className="text-gray-400 mt-0.5">{b.desc}</p>
                    <p className={`mt-1 font-bold ${b.active ? 'text-[#4caf50]' : 'text-[#f44336]'}`}>
                      {b.active ? '✓ Achieved' : '✗ Locked'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
