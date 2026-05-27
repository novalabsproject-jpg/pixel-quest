import React, { useState } from 'react';
import { CalendarQuest } from '../types';
import { AlignJustify, Calendar, Moon, Sun, Plus, CheckCircle, HelpCircle, AlertTriangle } from 'lucide-react';

interface CalendarAreaProps {
  quests: CalendarQuest[];
  onToggleQuest?: (id: string, reward: { xp: number; crystals: number }) => void;
  currentUser: string | null;
  key?: React.Key;
}

export default function CalendarArea({ quests: initialQuests, onToggleQuest, currentUser }: CalendarAreaProps) {
  const [questList, setQuestList] = useState<CalendarQuest[]>(() => {
    const key = currentUser ? `pixel_quest_calendar_quests_${currentUser}` : 'pixel_quest_calendar_quests_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    // If we have an active logged-in user but no saved quest list, start completely empty!
    if (currentUser) {
      return [];
    }
    
    // For guest accounts, dynamically re-map initial mock quests to the real today's date context
    const todayRealDate = new Date().getDate();
    const totalDaysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    return initialQuests.map(q => {
      // original reference was based on day 27 being today
      const offset = q.day - 27;
      let targetDay = todayRealDate + offset;
      if (targetDay < 1) targetDay += totalDaysInMonth;
      if (targetDay > totalDaysInMonth) targetDay -= totalDaysInMonth;
      return {
        ...q,
        day: targetDay
      };
    });
  });

  // Sync to localStorage
  React.useEffect(() => {
    const key = currentUser ? `pixel_quest_calendar_quests_${currentUser}` : 'pixel_quest_calendar_quests_guest';
    localStorage.setItem(key, JSON.stringify(questList));
  }, [questList, currentUser]);

  const [activeDay, setActiveDay] = useState(() => new Date().getDate());
  const [newQuestTitle, setNewQuestTitle] = useState('');
  const [newQuestDifficulty, setNewQuestDifficulty] = useState<CalendarQuest['difficulty']>('Novice');
  const [showAddForm, setShowAddForm] = useState(false);

  // Dynamic real-world days and month information
  const now = new Date();
  const currentMonthName = now.toLocaleString('en-US', { month: 'long' });
  const currentYear = now.getFullYear();
  const totalDays = new Date(currentYear, now.getMonth() + 1, 0).getDate();

  // Filter tasks for active day
  const activeQuests = questList.filter(q => q.day === activeDay);

  const handleToggle = (id: string) => {
    const quest = questList.find(q => q.id === id);
    if (!quest) return;

    // Fire completion callback to parent (awards XP, crystals, and increments completedCount under charts stats)
    if (onToggleQuest) {
      onToggleQuest(id, quest.soulReward);
    }

    // Done task deletes automatically immediately
    setQuestList(prev => prev.filter(q => q.id !== id));
  };

  const handleAddQuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestTitle.trim()) return;

    const reward = newQuestDifficulty === 'Novice' 
      ? { xp: 100, crystals: 3 }
      : newQuestDifficulty === 'Adequate'
        ? { xp: 250, crystals: 10 }
        : { xp: 500, crystals: 25 };

    const newQuest: CalendarQuest = {
      id: `quest-${Date.now()}`,
      title: newQuestTitle,
      day: activeDay,
      difficulty: newQuestDifficulty,
      isCompleted: false,
      soulReward: reward
    };

    setQuestList(prev => [...prev, newQuest]);
    setNewQuestTitle('');
    setNewQuestDifficulty('Novice');
    setShowAddForm(false);
  };

  const getDifficultyColor = (diff: CalendarQuest['difficulty']) => {
    switch (diff) {
      case 'Novice': return 'bg-emerald-950/40 text-emerald-400 border-emerald-800';
      case 'Adequate': return 'bg-amber-950/40 text-amber-400 border-amber-800';
      case 'Legendary': return 'bg-purple-950/40 text-purple-400 border-purple-800';
    }
  };

  return (
    <div className="bg-[#d7c09d] border-4 border-black text-[#3e2731] p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]" id="lunar-calendar-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/20 pb-3 mb-4 gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-6 h-6 text-[#3e2731]" />
          <div>
            <h2 className="text-xl font-mono font-bold text-[#3e2731] uppercase tracking-wider">{currentMonthName} {currentYear} Task Calendar</h2>
            <p className="text-[10px] font-mono text-[#3e2731]/80 font-semibold">Monitor your study habits over the course of {currentMonthName}</p>
          </div>
        </div>
        
        {/* Zodiac Season details */}
        <div className="flex items-center gap-2 bg-[#3e2731]/15 border-2 border-[#3e2731]/30 p-2 text-[#3e2731] font-mono text-xs font-bold">
          <Moon className="w-4 h-4 text-[#ff9800] animate-pulse" />
          <span>CURRENT STATUS: ON TRACK</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Dynamic 30-Day Grid Layout */}
        <div className="lg:col-span-7">
          <div className="bg-[#3e2731]/10 p-3 border-2 border-black">
            <h3 className="text-xs font-mono text-[#3e2731] font-bold mb-3 flex items-center justify-between">
              <span>{currentMonthName.toUpperCase()} HABIT GRID</span>
              <span className="text-right text-[10px] text-[#3e2731]/60">Days 1 - {totalDays}</span>
            </h3>

            {/* 30 block buttons in retro RPG style */}
            <div className="grid grid-cols-6 gap-2">
              {[...Array(totalDays)].map((_, i) => {
                const dayNum = i + 1;
                const hasQuests = questList.some(q => q.day === dayNum);
                const isSelected = activeDay === dayNum;
                const dailyAllDone = hasQuests && questList.filter(q => q.day === dayNum).every(q => q.isCompleted);

                return (
                  <button
                    key={dayNum}
                    onClick={() => setActiveDay(dayNum)}
                    className={`h-11 border-2 font-mono text-xs font-bold flex flex-col justify-between p-1 select-none transition relative ${
                      isSelected
                        ? 'bg-[#3e2731] border-black text-[#d7c09d]'
                        : dailyAllDone
                          ? 'bg-[#4caf50]/20 border-[#3e2731] text-[#3e2731] shadow-[inset_0_2px_0_rgba(76,175,80,0.1)]'
                          : hasQuests
                            ? 'bg-[#c5ad88] border-[#3e2731]/40 text-[#3e2731]'
                            : 'bg-[#d7c09d] border-black/20 text-[#3e2731]/40 hover:border-black/50'
                    }`}
                  >
                    <span>{dayNum}</span>
                    {hasQuests && (
                      <div className="flex gap-0.5 justify-end w-full">
                        {questList.filter(q => q.day === dayNum).map(q => (
                          <div
                            key={q.id}
                            className={`w-1.5 h-1.5 rounded-full ${
                              q.isCompleted ? 'bg-[#4caf50]' : 'bg-[#e91e63]'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3 justify-center items-center mt-3 text-xs font-mono text-[#3e2731]/70 font-bold flex-wrap">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 border border-black/20 bg-[#d7c09d]" /> Empty Days
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 border border-dashed border-black/60 bg-[#c5ad88]" /> Pending Tasks
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 border border-black bg-[#4caf50]/20" /> Fully Completed
              </span>
            </div>
          </div>
        </div>

        {/* Selected Day Quests Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="bg-[#3e2731]/10 border-2 border-black p-4">
            <div className="flex justify-between items-center border-b-2 border-black/20 pb-2 mb-3">
              <h3 className="font-mono text-sm font-bold text-[#3e2731]">
                DAY {activeDay} TASKS
              </h3>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-2 py-1 text-xs font-mono font-bold bg-[#3e2731] text-[#d7c09d] border-2 border-black flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> {showAddForm ? 'Hide Form' : 'Add Task'}
              </button>
            </div>

            {/* Input Form nested to match visual architecture layout */}
            {showAddForm && (
              <form onSubmit={handleAddQuest} className="bg-[#c5ad88] border-2 border-black p-3 mb-3 text-sm">
                <div className="mb-2">
                  <label className="block text-xs text-[#3e2731] font-mono font-bold mb-1 uppercase">Task Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Study React biology..."
                    value={newQuestTitle}
                    onChange={e => setNewQuestTitle(e.target.value)}
                    className="w-full bg-[#1a1a2e ] text-white p-2 font-mono text-xs border-2 border-black focus:outline-none"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-xs text-[#3e2731] font-mono font-bold mb-1 uppercase">Difficulty Level</label>
                  <select
                    value={newQuestDifficulty}
                    onChange={e => setNewQuestDifficulty(e.target.value as CalendarQuest['difficulty'])}
                    className="w-full bg-[#1a1a2e] text-white p-2 font-mono text-xs border-2 border-black focus:outline-none"
                  >
                    <option value="Novice">Novice (+100 XP)</option>
                    <option value="Adequate">Adequate (+250 XP)</option>
                    <option value="Legendary">Legendary (+500 XP)</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-2 py-1 bg-black/10 border border-black/40 text-black/80 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-[#3e2731] text-white font-bold border-2 border-black"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            )}

            {/* Daily tasks selection ledger */}
            <div className="flex flex-col gap-2 max-h-[190px] overflow-y-auto pr-1">
              {activeQuests.length === 0 ? (
                <p className="text-center font-pixel text-[#3e2731]/60 text-md py-6">
                  No tasks scheduled for today. Relax, or add a new task!
                </p>
              ) : (
                activeQuests.map(quest => (
                  <div
                    key={quest.id}
                    onClick={() => handleToggle(quest.id)}
                    className={`p-2 border-2 cursor-pointer flex justify-between items-start select-none transition duration-75 ${
                      quest.isCompleted
                        ? 'bg-[#4caf50]/10 border-[#3e2731]/40 line-through text-[#3e2731]/40'
                        : 'bg-[#d7c09d] border-black hover:bg-[#c5ad88]'
                    }`}
                  >
                    <div>
                      <h4 className="font-mono text-xs text-black font-bold tracking-wide">
                        {quest.title}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 border border-black uppercase bg-[#3e2731] text-[#d7c09d] font-bold`}>
                          {quest.difficulty}
                        </span>
                        <span className="text-xs font-mono text-teal-800 font-bold">
                          💎 {quest.soulReward.crystals}
                        </span>
                        <span className="text-xs font-mono text-[#3e2731] font-bold">
                          👾 {quest.soulReward.xp} XP
                        </span>
                      </div>
                    </div>

                    <div className="mt-0.5 shrink-0">
                      <div className={`w-5 h-5 border-2 border-black flex items-center justify-center ${
                        quest.isCompleted 
                          ? 'bg-[#3e2731] text-white font-bold' 
                          : 'bg-white'
                      }`}>
                        ✓
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-3 bg-[#3e2731]/20 p-2 border-2 border-black text-[10px] font-mono text-[#3e2731] font-semibold">
            ⭐ <span className="font-bold text-[#3e2731]">REMINDER:</span> Completed tasks automatically award XP and Crystals and are archived into your dynamic Progress Charts.
          </div>
        </div>
      </div>
    </div>
  );
}
