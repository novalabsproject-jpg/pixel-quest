import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Sparkles, 
  ChevronRight, 
  Award, 
  Target, 
  Compass, 
  MapPin, 
  TrendingUp, 
  UserCheck,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface AppGuidesProps {
  monarchLevel: number;
  onClaimReward?: (xp: number, crystals: number) => void;
}

export default function AppGuides({ monarchLevel, onClaimReward }: AppGuidesProps) {
  const [activeWalkthroughTab, setActiveWalkthroughTab] = useState<'loop' | 'notes' | 'quests' | 'paths' | 'charts'>('loop');
  const [hasClaimedTutorialReward, setHasClaimedTutorialReward] = useState(() => {
    return localStorage.getItem('pixel_quest_claimed_tutorial_guide') === 'true';
  });
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  const handleClaimTutorial = () => {
    if (hasClaimedTutorialReward) return;
    if (onClaimReward) {
      onClaimReward(150, 10);
      setHasClaimedTutorialReward(true);
      localStorage.setItem('pixel_quest_claimed_tutorial_guide', 'true');
    }
  };

  const faqItems = [
    {
      q: "How do I level up in Pixel Quest?",
      a: "Progress is gained by completing scheduled tasks, checking off pathway steps, and writing useful notes. Check off quests on the '30-Day Tasks' tab or accomplish learning node steps in the 'Learning Pathways' tab to instantly earn XP rewards."
    },
    {
      q: "What do Mana Crystals do?",
      a: "Mana Crystals are the main currency of Pixel Quest. Each completed daily goal and challenge earns crystals. They represent your consistency and commitment to your study routines."
    },
    {
      q: "Some notes in the archive are locked. Why?",
      a: "As a student, some premium high-level study notes require reaching a higher Level (e.g., Level 2 or 3). Check off goals to level up and gain access to these premium notes!"
    },
    {
      q: "Is my progress stored safely?",
      a: "Yes, your progress is saved to the local storage (localStorage) of your device. Signing in via the secure Google account simulation protects your profile."
    }
  ];

  return (
    <div className="space-y-4 animate-fade-in" id="app-guides-container">
      
      {/* Hero Welcome banner */}
      <div className="bg-[#3e2731] border-4 border-black p-4 text-[#d7c09d] relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="absolute top-0 right-0 w-16 h-16 bg-[#ff9800]/10 rounded-full filter blur-xl pointer-events-none" />
        <Compass className="w-8 h-8 text-[#ff9800] absolute right-3 top-3 opacity-20" />
        
        <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#ff9800] flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-[#ff9800]" /> Help & Guide Center
        </h3>
        <p className="text-xs font-mono text-white/80 mt-1.5 leading-relaxed">
          Learn how to make the most of your daily study desk. Use these interactive guides to optimize your habits, stay productive, and earn crystals!
        </p>

        {/* Claimable tutorial reward button */}
        <div className="mt-3.5 bg-black/40 border border-white/10 p-2.5 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white uppercase leading-none flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> Tutorial Reward
            </p>
            <p className="text-xs text-gray-300 mt-1">
              Claim a quick tutorial reward for reviewing these reference guides!
            </p>
          </div>
          <button
            onClick={handleClaimTutorial}
            disabled={hasClaimedTutorialReward}
            className={`pixel-button shrink-0 text-xs font-extrabold px-3 py-1.5 border border-black ${
              hasClaimedTutorialReward
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-[#4caf50] text-[#121016] hover:bg-emerald-400 active:translate-y-px"
            }`}
          >
            {hasClaimedTutorialReward ? "CLAIMED ✓" : "CLAIM +150 XP"}
          </button>
        </div>
      </div>

      {/* Interactive Tabs Guide manual switcher */}
      <div className="bg-[#1a1a2e] border-4 border-black p-3.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h4 className="text-xs font-bold uppercase tracking-widest text-[#ff9800] mb-3 pb-1.5 border-b-2 border-black/30">
          HOW TO USE THE TABS
        </h4>

        {/* Sub-menu switches */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin select-none">
          {[
            { id: 'loop', label: 'Quest Loop' },
            { id: 'notes', label: 'Notebook' },
            { id: 'quests', label: 'Calendars' },
            { id: 'paths', label: 'Forest Paths' },
            { id: 'charts', label: 'Analytics' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveWalkthroughTab(tab.id as any)}
              className={`px-2.5 py-1 text-[11px] font-bold uppercase shrink-0 border border-black transition ${
                activeWalkthroughTab === tab.id
                  ? 'bg-[#ff9800] text-black'
                  : 'bg-black/30 text-[#d7c09d]/75 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Walkthrough visualizer area */}
        <div className="mt-3 bg-black/40 border-2 border-[#3e2731] p-3 text-left">
          {activeWalkthroughTab === 'loop' && (
            <div className="space-y-2.5">
              <span className="text-[11px] text-[#ff9800] font-extrabold uppercase bg-[#ff9800]/10 px-1.5 py-0.5 border border-[#ff9800]/25 rounded">
                The Progression Loop
              </span>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                Your progression boils down to 3 main steps to build your daily habits and increase your score:
              </p>
              <div className="space-y-2 pt-1 text-xs">
                <div className="flex gap-2 items-start">
                  <span className="w-5 h-5 rounded-full bg-[#ff9800] text-black text-xs font-bold flex items-center justify-center shrink-0">1</span>
                  <div className="text-gray-300 font-semibold">
                    <strong className="text-white">Identify Your Tasks:</strong> View your planned study targets in the <strong className="text-[#ff9800]">30-Day Tasks</strong> tab.
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="w-5 h-5 rounded-full bg-[#ff9800] text-black text-xs font-bold flex items-center justify-center shrink-0">2</span>
                  <div className="text-gray-300 font-semibold">
                    <strong className="text-white">Perform Work & Mark Done:</strong> Completing tasks yields instant points and crystals. Watch your LEVEL increase!
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <span className="w-5 h-5 rounded-full bg-[#ff9800] text-black text-xs font-bold flex items-center justify-center shrink-0">3</span>
                  <div className="text-gray-300 font-semibold">
                    <strong className="text-white">Ascend Level Thresholds:</strong> Reaching higher levels unlocks premium study templates inside the <strong className="text-emerald-400">Notes Library</strong>.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeWalkthroughTab === 'notes' && (
            <div className="space-y-2.5">
              <span className="text-[11px] text-amber-400 font-extrabold uppercase bg-amber-400/10 px-1.5 py-0.5 border border-amber-400/25 rounded flex items-center gap-1 w-max">
                <BookOpen className="w-3 h-3 text-amber-400" /> Wisdom Notes Library
              </span>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                Keep an interactive companion of what you learn. The library includes your own notes as well as default templates:
              </p>
              <ul className="text-xs list-disc list-inside space-y-1.5 text-gray-400 pl-1 font-semibold">
                <li><strong className="text-white">Write Custom Notes:</strong> Add customized study texts, key formulas, or reference materials.</li>
                <li><strong className="text-white">Level Unlocks:</strong> Some premium read-only guides require a Sovereign Level <strong className="text-amber-400">Level 2+</strong> or <strong className="text-amber-400">Level 3+</strong>!</li>
                <li><strong className="text-white">Custom Filter tags:</strong> Tap category chips to filter your notes by subject.</li>
              </ul>
            </div>
          )}

          {activeWalkthroughTab === 'quests' && (
            <div className="space-y-2.5">
              <span className="text-[11px] text-sky-400 font-extrabold uppercase bg-sky-400/10 px-1.5 py-0.5 border border-sky-400/25 rounded flex items-center gap-1 w-max">
                <Target className="w-3 h-3 text-sky-400" /> Task Calendars
              </span>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                Your main schedule dashboard, visually organized as a grid of 30-day study habit milestones:
              </p>
              <ul className="text-xs list-disc list-inside space-y-1.5 text-gray-400 pl-1 font-semibold">
                <li><strong className="text-white">Days 1 to 30 Grid:</strong> Click on any day blocks on the schedules grid.</li>
                <li><strong className="text-white">Complete Tasks:</strong> Check off checkboxes next to tasks to receive <strong className="text-teal-400">XP and Crystals instantly!</strong></li>
              </ul>
            </div>
          )}

          {activeWalkthroughTab === 'paths' && (
            <div className="space-y-2.5">
              <span className="text-[11px] text-emerald-400 font-extrabold uppercase bg-emerald-400/10 px-1.5 py-0.5 border border-emerald-400/25 rounded flex items-center gap-1 w-max">
                <MapPin className="w-3 h-3 text-emerald-400 text-xs" /> Learning Pathways
              </span>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                Structured sequences representing study milestones. Perfect for planning long-term skills:
              </p>
              <ul className="text-xs list-disc list-inside space-y-1.5 text-gray-400 pl-1 font-semibold">
                <li><strong className="text-white">Sequential Steps:</strong> Steps are completed in sequence. Complete previous steps to unlock next ones.</li>
                <li><strong className="text-white">Milestone Steps:</strong> Key milestones yield higher rewards!</li>
                <li><strong className="text-white">Interactive Progress:</strong> Allows you to build customized structured tracks.</li>
              </ul>
            </div>
          )}

          {activeWalkthroughTab === 'charts' && (
            <div className="space-y-2.5">
              <span className="text-[11px] text-purple-400 font-extrabold uppercase bg-purple-400/10 px-1.5 py-0.5 border border-purple-400/25 rounded flex items-center gap-1 w-max">
                <TrendingUp className="w-3 h-3 text-purple-400" /> Study Analytics & Charts
              </span>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                Clean visual bar charts tracking your daily tasks. Understand consistency effortlessly:
              </p>
              <ul className="text-xs list-disc list-inside space-y-1.5 text-gray-400 pl-1 font-semibold">
                <li><strong className="text-white">Hover Over Columns:</strong> Simply hover over any daily column of the bar chart to view precise metrics.</li>
                <li><strong className="text-white">Completion Rate:</strong> Evaluates overall study consistency. A high rate grants you multiplier bonuses!</li>
                <li><strong className="text-white">Weekly Crystals:</strong> Aggregates crystals earned from daily habits and schedules.</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Frequently Asked Scrolls Section */}
      <div className="bg-[#2d1b33] border-4 border-black p-3.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h4 className="text-[#ff9800] mb-3 flex items-center gap-1.5 font-bold uppercase tracking-widest text-[11px]">
          <Award className="w-4 h-4 text-[#ff9800]" /> FREQUENTLY ASKED QUESTIONS (FAQ)
        </h4>

        <div className="space-y-2.5">
          {faqItems.map((faq, idx) => {
            const isOpen = selectedFaq === idx;
            return (
              <div 
                key={idx} 
                className="border-2 border-black/45 bg-black/20 overflow-hidden"
              >
                <button
                  onClick={() => setSelectedFaq(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-2.5 text-xs font-bold text-white text-left hover:bg-black/40 transition select-none"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#ff9800]">Q:</span> {faq.q}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 text-[#ff9800] shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>
                
                {isOpen && (
                  <div className="px-3 pb-3 pt-0 border-t border-black/20 bg-[#121016]/40">
                    <p className="text-xs text-gray-300 font-medium leading-relaxed pt-2">
                      <span className="text-[#4caf50] font-bold">A: </span> {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
