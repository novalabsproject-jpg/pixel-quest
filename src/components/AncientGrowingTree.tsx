import React, { useState } from 'react';
import { Sparkles, Sprout, Heart, Flame, Shield, HelpCircle, Trees } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AncientGrowingTreeProps {
  crystals: number;
}

export default function AncientGrowingTree({ crystals }: AncientGrowingTreeProps) {
  const [showBlessingEffect, setShowBlessingEffect] = useState(false);
  const [blessingMessage, setBlessingMessage] = useState('');

  // Define the growth stages
  const getGrowthStage = (crystalCount: number) => {
    if (crystalCount <= 25) {
      return {
        stageNum: 1,
        name: "Habit Seedling Of Hope",
        emoji: "🌱",
        description: "A fragile, glowing sprout has emerged. It grows with your initial study habits and requires more crystals to expand its first roots.",
        min: 0,
        max: 25,
        color: "text-[#4caf50]",
        borderColor: "border-[#4caf50]/40",
        flavor: "The infant shoot glows with daily study routines.",
        scale: "scale-75",
        glowColor: "rgba(76, 175, 80, 0.4)",
        ascii: [
          "       .---.       ",
          "      /     \\      ",
          "      \\  🌱  /      ",
          "       `---'       ",
          "         |         ",
          "       _ | _       ",
          "      \\_____/      "
        ],
        unlockedBlessing: "Seedling's Warmth: Study sessions are filled with positive momentum."
      };
    } else if (crystalCount <= 60) {
      return {
        stageNum: 2,
        name: "Luminous Study Sapling",
        emoji: "🌿",
        description: "The sapling's trunk is solidifying. Small buds are appearing on its branches, radiating your growing study dedication.",
        min: 26,
        max: 60,
        color: "text-emerald-400",
        borderColor: "border-emerald-400/40",
        flavor: "A subtle light hums as you continue to develop your goals.",
        scale: "scale-90",
        glowColor: "rgba(52, 211, 153, 0.5)",
        ascii: [
          "      \\  |  /      ",
          "       \\   /       ",
          "    .---🌿---.     ",
          "    |   |/   |     ",
          "    '---||---'     ",
          "        ||         ",
          "      _ || _       ",
          "     \\______/      "
        ],
        unlockedBlessing: "Sapling's Focus: Keep on task with fewer distractions."
      };
    } else if (crystalCount <= 120) {
      return {
        stageNum: 3,
        name: "Scholar's Habit Oak",
        emoji: "🌳",
        description: "The tree has grown multiple powerful branches. Green leaves and glowing blue crystals coat its twigs. Constant study habits protect your daily target schedule.",
        min: 61,
        max: 120,
        color: "text-[#00bcd4]",
        borderColor: "border-[#00bcd4]/40",
        flavor: "Its roots extend deep, supporting your long-term study memory.",
        scale: "scale-100",
        glowColor: "rgba(0, 188, 212, 0.6)",
        ascii: [
          "     .---------.   ",
          "    /   _   _   \\  ",
          "   /   (🌸) (🌸)  \\ ",
          "   |  _   |   _   |",
          "   \\ (💎) || (💎) /",
          "    `----|||----'  ",
          "         |||       ",
          "       _|||||_     "
        ],
        unlockedBlessing: "Oak's Resilience: Provides deep focus energy to finish hard tasks."
      };
    } else if (crystalCount <= 200) {
      return {
        stageNum: 4,
        name: "Elder Study Tree",
        emoji: "🎄",
        description: "A wonderful milestone! The golden elder tree possesses crystalline leaves representing high study consistency. Completed tasks orbit like planetary bodies.",
        min: 121,
        max: 200,
        color: "text-purple-400",
        borderColor: "border-purple-400/40",
        flavor: "The branches sway, moved entirely by your consistent study habits.",
        scale: "scale-110",
        glowColor: "rgba(192, 132, 252, 0.7)",
        ascii: [
          "    .----⭐----.   ",
          "   /  💎   💎  \\  ",
          "  /  *   🎄   *  \\ ",
          "  | (✨) ||| (✨) |",
          "  \\   _ _|||_ _  /",
          "   `----|||||---'  ",
          "        |||||      ",
          "      _|||||||_    "
        ],
        unlockedBlessing: "Elder Momentum: Boosts study productivity on your daily schedules."
      };
    } else {
      return {
        stageNum: 5,
        name: "World Study Tree",
        emoji: "🔱",
        description: "Your study dedication has fully grown the World Tree! Floating interactive cubes surround its glowing canopy, promising infinite wisdom.",
        min: 201,
        max: 500,
        color: "text-amber-400",
        borderColor: "border-amber-400/40",
        flavor: "You have achieved complete alignment of your plans, progress, and goals.",
        scale: "scale-125",
        glowColor: "rgba(245, 158, 11, 0.8)",
        ascii: [
          "    👑 -WORLD- TREE  ",
          "    .----🔱-----.   ",
          "   /  💎 ✨  💎  \\  ",
          "  /  ✨ ⭐ 🎄 ⭐ ✨ \\ ",
          "  | (💎) ||||| (💎) |",
          "  \\  _ _|||||||_ _  /",
          "   `----|||||||----' ",
          "       _|||||||_     "
        ],
        unlockedBlessing: "Consistent Habit: Your profile is fully aligned with daily study routines."
      };
    }
  };

  const stage = getGrowthStage(crystals);

  // Calculate percentage within the current stage's range
  const rangeLength = Math.max(1, stage.max - stage.min);
  const offsetValue = Math.min(crystals, stage.max) - stage.min;
  const progressPercent = Math.min(100, Math.max(0, (offsetValue / rangeLength) * 100));

  const triggerBlessing = () => {
    if (showBlessingEffect) return;
    
    // Choose a custom focus booster blessing message
    const blessings = [
      "✨ This interactive blessing gives you +15 study motivation!",
      "🌟 A golden branch emerges, signaling positive study consistency!",
      "🍀 Growth roots resonate with your current level, granting lucky learning focus.",
      "💎 Glowing crystals shine on the twigs, augmenting your focus streak!",
      "🌸 Fresh leaves grow on the branches, clearing any study mental blocks."
    ];
    const chosen = blessings[Math.floor(Math.random() * blessings.length)];
    
    setBlessingMessage(chosen);
    setShowBlessingEffect(true);
    setTimeout(() => {
      setShowBlessingEffect(false);
    }, 4000);
  };

  return (
    <div className="bg-[#1a1a2e] border-4 border-black text-[#d7c09d] p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative select-none animate-fade-in" id="growing-sacred-tree">
      {/* Decorative corners */}
      <div className="absolute top-1 left-1 text-[8px] text-[#ff9800]/40">✦</div>
      <div className="absolute top-1 right-1 text-[8px] text-[#ff9800]/40">✦</div>
      <div className="absolute bottom-1 left-1 text-[8px] text-[#ff9800]/40">✦</div>
      <div className="absolute bottom-1 right-1 text-[8px] text-[#ff9800]/40">✦</div>

      {/* Header section */}
      <div className="flex items-center gap-2 border-b-2 border-black/30 pb-2 mb-3.5">
        <Trees className="w-5 h-5 text-[#ff9800]" />
        <div>
          <h3 className="text-sm font-mono font-bold text-[#ff9800] uppercase tracking-wider">
            Interactive Study Tree
          </h3>
          <p className="text-xs font-mono text-gray-400 font-bold uppercase tracking-tight">
            Nurtured & Powered by Completing Tasks
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        
        {/* Visual tree simulator stage */}
        <div className="bg-black/50 border-2 border-[#3e2731] p-3 rounded-none relative flex flex-col items-center justify-center min-h-[190px] overflow-hidden">
          {/* Growth glowing backdrop circle */}
          <div 
            className="absolute w-24 h-24 rounded-full filter blur-xl opacity-30 animate-pulse transition-all duration-700" 
            style={{ backgroundColor: stage.glowColor }}
          />

          {/* Interactive Sparkles Floating */}
          <div className="absolute top-2 left-3 text-xs animate-bounce text-[#ff9800]/60">✨</div>
          <div className="absolute bottom-4 right-3 text-xs animate-pulse text-[#00bcd4]/60">✨</div>
          
          {/* The ASCII / emoji pixelated visual rendering of the stage */}
          <div className={`font-mono text-[11px] font-extrabold whitespace-pre leading-tight mb-2 select-text ${stage.color} ${stage.scale} transition-transform duration-500`}>
            {stage.ascii.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>

          <div className="text-center relative z-10">
            <span className="inline-block px-2.5 py-1 bg-black/80 text-xs font-mono uppercase tracking-widest text-[#ff9800] border border-[#ff9800]/30 font-extrabold">
              Stage {stage.stageNum}: {stage.emoji}
            </span>
          </div>

          {/* Micro Animation Sparkles on Request */}
          <AnimatePresence>
            {showBlessingEffect && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#3e2731]/95 text-white flex flex-col items-center justify-center p-3 text-center border-2 border-[#ff9800]"
              >
                <Sparkles className="w-6 h-6 text-[#ff9800] mb-1.5 animate-spin-slow" />
                <p className="text-xs font-mono font-bold leading-relaxed text-[#d7c09d]">
                  {blessingMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tree growth state detail panel */}
        <div className="space-y-3 text-left">
          <div>
            <p className="text-xs text-[#ff9800] font-bold uppercase leading-none">ACTIVE OUTCOME</p>
            <h4 className="text-sm font-sans font-bold text-[#d7c09d] uppercase tracking-wide mt-1">
              {stage.name}
            </h4>
          </div>

          <p className="text-xs text-[#d7c09d]/85 leading-relaxed font-semibold">
            {stage.description}
          </p>

          {/* Interactive progress track bar */}
          <div className="space-y-1 bg-black/30 p-2.5 border border-black/45">
            <div className="flex justify-between items-center text-xs font-mono font-extrabold uppercase mb-0.5">
              <span className="text-gray-400">Growth Progress</span>
              <span className="text-[#00bcd4]">{crystals} / {stage.max} Crystals</span>
            </div>
            
            <div className="w-full h-4 bg-black border border-black/60 relative overflow-hidden flex items-center">
              {/* Colored growing progress */}
              <div 
                className="h-full bg-gradient-to-r from-[#202758] via-[#00bcd4] to-[#4caf50] transition-all duration-700" 
                style={{ width: `${progressPercent}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-white font-extrabold drop-shadow-[1px_1px_0px_#000]">
                {Math.round(progressPercent)}% MATURED
              </span>
            </div>
            
            <p className="text-xs italic text-[#d7c09d]/60 font-semibold leading-none mt-1.5">
              * {stage.flavor}
            </p>
          </div>

          <div className="pt-1.5 flex gap-2">
            <button
              onClick={triggerBlessing}
              className="flex-1 pixel-button bg-[#3e2731] hover:bg-[#2d1b33] text-[#ff9800] font-bold text-xs uppercase py-2 border-2 border-black tracking-wide"
            >
              ⭐ CLAIM SPECIAL TREE BLESSING
            </button>
            <div 
              className="px-2.5 border-2 border-black bg-black/40 flex items-center justify-center" 
              title={stage.unlockedBlessing}
            >
              <HelpCircle className="w-4 h-4 text-[#d7c09d]/70 hover:text-[#ff9800] cursor-help" />
            </div>
          </div>

        </div>

      </div>

      {/* Sovereign Bonus indicators */}
      <div className="mt-3 bg-black/40 p-2 border border-black/30 text-xs font-mono text-gray-400 leading-normal font-semibold">
        🛡️ <span className="text-white font-bold">Passive Aura:</span> {stage.unlockedBlessing}
      </div>

    </div>
  );
}
