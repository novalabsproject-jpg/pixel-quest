import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Sword, 
  Shield, 
  Flame, 
  Coffee, 
  Gem, 
  Compass, 
  UserPlus, 
  Package, 
  Gift 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MarketItem {
  id: string;
  name: string;
  cost: number;
  icon: string;
  category: 'gear' | 'elixir' | 'decor';
  description: string;
  effect: string;
}

interface AppMarketProps {
  crystals: number;
  onSpendCrystals: (amount: number) => void;
}

export default function AppMarket({ crystals, onSpendCrystals }: AppMarketProps) {
  // Persistence for purchased items
  const [purchasedIds, setPurchasedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('pixel_quest_market_purchased');
    return saved ? JSON.parse(saved) : ['initial_map_scroll'];
  });

  const [activeTab, setActiveTab] = useState<'all' | 'gear' | 'elixir' | 'decor'>('all');
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);

  const marketItems: MarketItem[] = [
    {
      id: 'chrono_blade',
      name: 'Study Timer Sword',
      cost: 45,
      icon: '⚔️',
      category: 'gear',
      description: 'A classic desktop sword model. Helps you slice through long study essays.',
      effect: '+15% Study Momentum'
    },
    {
      id: 'sovereign_shield',
      name: 'Distraction Shield',
      cost: 40,
      icon: '🛡️',
      category: 'gear',
      description: 'Wards off social media alerts and other online distractions.',
      effect: '+10% Willpower Barrier'
    },
    {
      id: 'sorcerer_hat',
      name: 'Cozy Focus Cap',
      cost: 50,
      icon: '🧙‍♂️',
      category: 'gear',
      description: 'A comfortable desk cap that helps keep your study thoughts organized.',
      effect: '+20% Memory Retention'
    },
    {
      id: 'focus_potion',
      name: 'Concentrated Energy Dew',
      cost: 15,
      icon: '🧪',
      category: 'elixir',
      description: 'A delicious virtual energy potion to keep your workflow hydrated.',
      effect: 'Fills standard energy bar completely'
    },
    {
      id: 'dragon_brew',
      name: 'Dragon Fire Espresso',
      cost: 25,
      icon: '☕',
      category: 'elixir',
      description: 'A strong virtual brew. Instantly clears morning drowsiness.',
      effect: 'Prevents focus loss for 4 hours'
    },
    {
      id: 'royal_canopy',
      name: 'Study Camping Canopy',
      cost: 65,
      icon: '🎪',
      category: 'decor',
      description: 'A luxurious purple silk canopy to decorated your study desktop view.',
      effect: 'Unlocks ultimate desk camping view'
    },
    {
      id: 'alchemist_stove',
      name: 'Interactive Work Station',
      cost: 35,
      icon: '⚗️',
      category: 'decor',
      description: 'An interactive station to display in your study hub square.',
      effect: '+5% Crystal extraction bonuses'
    },
    {
      id: 'cozy_fireplace',
      name: 'Cozy Study Firepit',
      cost: 30,
      icon: '🔥',
      category: 'decor',
      description: 'Warm obsidian logs that emit deep crackling noises to soothe studying.',
      effect: '+10% Relaxation Aura'
    }
  ];

  useEffect(() => {
    localStorage.setItem('pixel_quest_market_purchased', JSON.stringify(purchasedIds));
  }, [purchasedIds]);

  const handleBuy = (item: MarketItem) => {
    if (crystals < item.cost) {
      setPurchaseMessage(`❌ You need ${item.cost - crystals} more crystals to acquire the ${item.name}!`);
      setTimeout(() => setPurchaseMessage(null), 3000);
      return;
    }

    if (purchasedIds.includes(item.id)) {
      setPurchaseMessage(`⚠ You already possess the ${item.name}!`);
      setTimeout(() => setPurchaseMessage(null), 3000);
      return;
    }

    // Spend
    onSpendCrystals(item.cost);
    setPurchasedIds(prev => [...prev, item.id]);
    setPurchaseMessage(`🎉 Success! You have successfully unlocked the ${item.name} with your crystals!`);
    setTimeout(() => setPurchaseMessage(null), 4000);
  };

  const filteredItems = activeTab === 'all' 
    ? marketItems 
    : marketItems.filter(item => item.category === activeTab);

  return (
    <div className="space-y-4 animate-fade-in" id="adventurer-market-hub">
      
      {/* Village Outpost Banner Header */}
      <div className="bg-[#2d1b33] border-4 border-black p-4 text-[#d7c09d] relative overflow-hidden shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full filter blur-xl pointer-events-none" />
        <ShoppingBag className="w-8 h-8 text-[#ff9800] absolute right-3 top-3 opacity-20 animate-pulse" />

        <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#ff9800] flex items-center gap-1.5">
          🎪 Solaria Redemption Store
        </h3>
        <p className="text-xs text-white/80 font-mono mt-1.5 leading-relaxed">
          Welcome to the redemption store! Trade your crystals with shopkeepers to build your collection and unlock passive focus buffs.
        </p>
      </div>

      {/* Visual Town Square Grid populated by bought elements (reminiscent of the uploaded image!) */}
      <div className="bg-[#3e2731] border-4 border-black p-3.5 relative shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
        <h4 className="text-xs font-bold text-[#ff9800] uppercase tracking-wider mb-2.5 flex justify-between items-center select-none">
          <span>🛡️ YOUR DEPLOYED REWARDS</span>
          <span className="text-white/60 font-mono text-[10px]">{purchasedIds.length} ITEMS ACTIVE</span>
        </h4>

        {/* Visual Map representational grid */}
        <div className="bg-[#121016] border-2 border-black/80 rounded-none p-4 min-h-[160px] flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle tiles grid overlay */}
          <div className="absolute inset-0 pixel-bg-grid opacity-25 pointer-events-none" />

          {/* Render Active Bought Stall Assets inside map view */}
          <div className="flex flex-wrap justify-around items-center gap-4 my-auto relative z-10">
            
            {/* Base Stall */}
            <div className="flex flex-col items-center">
              <span className="text-2xl animate-pulse">🏡</span>
              <span className="text-[10px] font-mono text-gray-400 bg-black/60 px-1.5 py-0.5 border border-black/40 mt-1">Study Tent</span>
            </div>

            {purchasedIds.includes('chrono_blade') && (
              <div className="flex flex-col items-center animate-bounce-slow">
                <span className="text-2xl">⚔️</span>
                <span className="text-[10px] font-mono text-amber-400 bg-black/60 px-1.5 py-0.5 border border-[#ff9800]/40 mt-1">Blade Stand</span>
              </div>
            )}

            {purchasedIds.includes('sovereign_shield') && (
              <div className="flex flex-col items-center">
                <span className="text-2xl">🛡️</span>
                <span className="text-[10px] font-mono text-teal-400 bg-black/60 px-1.5 py-0.5 border border-white/20 mt-1">Sovereign Shield</span>
              </div>
            )}

            {purchasedIds.includes('royal_canopy') && (
              <div className="flex flex-col items-center">
                <span className="text-3xl">🎪</span>
                <span className="text-[10px] font-mono text-purple-400 bg-black/60 px-1.5 py-0.5 border border-black/40 mt-1">Comfort Canopy</span>
              </div>
            )}

            {purchasedIds.includes('alchemist_stove') && (
              <div className="flex flex-col items-center">
                <span className="text-2xl animate-bounce">⚗️</span>
                <span className="text-[10px] font-mono text-[#4caf50] bg-black/60 px-1.5 py-0.5 border border-[#4caf50]/40 mt-1">Study Lab</span>
              </div>
            )}

            {purchasedIds.includes('cozy_fireplace') && (
              <div className="flex flex-col items-center">
                <span className="text-2xl animate-pulse">🔥</span>
                <span className="text-[10px] font-mono text-orange-400 bg-black/60 px-1.5 py-0.5 border border-black/40 mt-1">Study Firepit</span>
              </div>
            )}

            {purchasedIds.includes('sorcerer_hat') && (
              <div className="flex flex-col items-center">
                <span className="text-2xl">🧙‍♂️</span>
                <span className="text-[10px] font-mono text-[#ff9800] bg-black/60 px-1.5 py-0.5 border border-black/40 mt-1">Focus Cap</span>
              </div>
            )}

            {purchasedIds.includes('focus_potion') && (
              <div className="flex flex-col items-center">
                <span className="text-2xl">🧪</span>
                <span className="text-[10px] font-mono text-sky-400 bg-black/60 px-1.5 py-0.5 border border-black/40 mt-1">Flask Bench</span>
              </div>
            )}

          </div>

          <p className="text-[10px] font-mono text-gray-500 font-semibold text-center border-t border-black/30 pt-2 leading-tight">
            * Items bought from the store list below will materialize instantly in your rewards layout!
          </p>
        </div>

        {/* Passive Inventory Buff statistics sheet */}
        <div className="mt-2.5 bg-black/20 border border-black/40 p-2.5 text-xs font-mono font-semibold text-[#d7c09d]/90">
          <p className="text-white font-bold uppercase text-xs text-[#ff9800] tracking-wider mb-1">🛡️ PASSIVE ACTIVE MULTIPLIERS:</p>
          <div className="grid grid-cols-2 gap-1 gap-y-1.5 text-gray-300">
            <span className="flex items-center gap-1.5">
              • Sword Speed: <strong className="text-white">{purchasedIds.includes('chrono_blade') ? '+15%' : '0%'}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              • Shield Focus: <strong className="text-white">{purchasedIds.includes('sovereign_shield') ? '+10%' : '0%'}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              • Memory Caps: <strong className="text-white">{purchasedIds.includes('sorcerer_hat') ? '+20%' : '0%'}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              • Alchemist bonus: <strong className="text-white">{purchasedIds.includes('alchemist_stove') ? '+5%' : '0%'}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Interactive shop filters */}
      <div className="bg-[#1a1a2e] border-4 border-black p-3 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
        
        {/* Purchase Status Notifications bubble */}
        <AnimatePresence mode="wait">
          {purchaseMessage && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-3 p-2 text-xs font-mono font-bold text-center bg-black/80 border-2 border-orange-400 text-[#ff9800] leading-snug"
            >
              {purchaseMessage}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-1.5 overflow-x-auto pb-2 select-none border-b border-black/25 mb-3">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'gear', label: '⚔️ Gear & Tools' },
            { id: 'elixir', label: '🧪 Energy Elixirs' },
            { id: 'decor', label: '🎪 Station Decor' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setActiveTab(f.id as any)}
              className={`px-2 py-1 text-[11px] font-bold uppercase shrink-0 border border-black ${
                activeTab === f.id
                  ? 'bg-[#ff9800] text-black'
                  : 'bg-black/30 text-[#d7c09d]/75'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Shopkeepers grid */}
        <div className="space-y-2.5 max-h-[300px] overflow-y-auto scrollbar-thin select-none pr-1">
          {filteredItems.map(item => {
            const isOwned = purchasedIds.includes(item.id);

            return (
              <div 
                key={item.id}
                className={`p-2.5 border-2 flex items-center justify-between gap-3 text-left transition ${
                  isOwned 
                    ? 'bg-black/25 border-gray-800 text-gray-500' 
                    : 'bg-[#121016]/80 border-[#3e2731] text-[#d7c09d]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#3e2731] border-2 border-black flex items-center justify-center text-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="text-[12px] font-sans font-bold leading-tight uppercase text-white">
                      {item.name} {isOwned && <span className="text-[9px] text-[#4caf50] ml-1">[OWNED ✓]</span>}
                    </h5>
                    <p className="text-xs text-[#d7c09d]/75 leading-snug line-clamp-2 mt-0.5 max-w-[210px] font-semibold">
                      {item.description}
                    </p>
                    <span className="inline-block text-[10px] font-bold text-[#ff9800] bg-black/40 px-1.5 py-0.5 border border-black/45 mt-1 font-mono">
                      Effect: {item.effect}
                    </span>
                  </div>
                </div>

                <button
                  disabled={isOwned}
                  onClick={() => handleBuy(item)}
                  className={`pixel-button shrink-0 text-xs py-1.5 px-3 font-mono font-extrabold border border-black ${
                    isOwned
                      ? 'bg-gray-800 text-gray-650 cursor-not-allowed'
                      : 'bg-[#ff9800] hover:bg-white text-black font-extrabold active:translate-y-px'
                  }`}
                >
                  💎 {item.cost}
                </button>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
