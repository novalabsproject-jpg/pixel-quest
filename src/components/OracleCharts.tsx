import React, { useState } from 'react';
import { CompletionData } from '../types';
import { BarChart2, Star, Target, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

interface OracleChartsProps {
  stats: CompletionData[];
}

export default function OracleCharts({ stats }: OracleChartsProps) {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);

  // Math helper for bar scales
  const maxTasks = Math.max(...stats.map(s => s.completedCount + s.failedCount), 1);
  const maxCrystals = Math.max(...stats.map(s => s.crystalsHarvested), 1);

  // Sum total completed, failed, and rate
  const totalCompleted = stats.reduce((acc, d) => acc + d.completedCount, 0);
  const totalFailed = stats.reduce((acc, d) => acc + d.failedCount, 0);
  const totalTasks = totalCompleted + totalFailed;
  const completionRate = totalTasks > 0 ? ((totalCompleted / totalTasks) * 100).toFixed(1) : "0.0";

  const totalCrystalsVal = stats.reduce((acc, d) => acc + d.crystalsHarvested, 0);

  return (
    <div className="bg-[#3e2731] border-4 border-black text-[#d7c09d] p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]" id="kingdom-oracle-charts">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/20 pb-3 mb-4 gap-3">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-6 h-6 text-[#ff9800]" />
          <div>
            <h2 className="text-xl font-mono font-bold text-[#ff9800] uppercase tracking-wider">Study Charts & Analytics</h2>
            <p className="text-[10px] font-mono text-white/70 font-semibold">Visual statistics of your study habits and daily progress</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Customized Pixel Column Chart for completion rates - Category 5 */}
        <div className="lg:col-span-8 bg-[#1a1a2e] p-4 border-4 border-black flex flex-col justify-between shadow-[inset_0_4px_0_rgba(0,0,0,0.4)]">
          <div>
            <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
              <span className="text-xs font-mono text-[#ff9800] uppercase font-bold tracking-wider block">Weekly Task Completion Rates</span>
              <span className="text-xs font-mono text-gray-500 uppercase font-bold">Hover bar for task data details</span>
            </div>

            {/* Custom SVG/CSS Pixel Columns representing completion levels */}
            <div className="flex justify-around items-end h-48 border-b-2 border-[#3e2731]/80 px-2 pt-4 relative">
              {/* Backgrid lines */}
              <div className="absolute inset-x-0 bottom-1/4 h-[1px] bg-white/5 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-2/4 h-[1px] bg-white/5 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-3/4 h-[1px] bg-white/5 pointer-events-none" />

              {stats.map((dayData) => {
                const total = dayData.completedCount + dayData.failedCount;
                const completedHeight = Math.floor((dayData.completedCount / maxTasks) * 100);
                const failedHeight = Math.floor((dayData.failedCount / maxTasks) * 100);
                const isActive = activeSegment === dayData.dayName;

                return (
                  <div
                    key={dayData.dayName}
                    onMouseEnter={() => setActiveSegment(dayData.dayName)}
                    onMouseLeave={() => setActiveSegment(null)}
                    className="flex flex-col items-center w-12 cursor-help relative group animate-fade-in"
                  >
                    {/* Floating Info Tooltip */}
                    {isActive && (
                      <div className="absolute bottom-full mb-2 bg-[#3e2731] border-2 border-[#ff9800] p-2.5 text-xs font-mono w-40 z-30 shadow-xl pointer-events-none text-[#d7c09d]">
                        <p className="text-[#ff9800] font-bold">{dayData.dayName}</p>
                        <p className="text-[#4caf50] mt-0.5 font-bold">✓ Daily Done: {dayData.completedCount}</p>
                        <p className="text-red-400 font-bold">✗ Failed: {dayData.failedCount}</p>
                        <p className="text-teal-400 border-t border-black/30 mt-1 pt-1 font-bold">💎 Crystals: +{dayData.crystalsHarvested}</p>
                      </div>
                    )}

                    {/* Columns stacked */}
                    <div className="w-6 bg-black border-2 border-[#3e2731] flex flex-col justify-end h-32 relative overflow-hidden transition group-hover:border-[#ff9800]">
                      {/* Completed Tasks block (greenish) */}
                      <div
                        className="bg-[#4caf50] border-t border-emerald-400 transition-all duration-300"
                        style={{ height: `${completedHeight}%` }}
                        title={`Completed: ${dayData.completedCount}`}
                      />
                      {/* Failed Tasks block (reddish) */}
                      <div
                        className="bg-red-700 border-t border-rose-500 transition-all duration-300"
                        style={{ height: `${failedHeight}%` }}
                        title={`Failed: ${dayData.failedCount}`}
                      />
                    </div>

                    <span className="text-xs font-mono font-bold text-gray-500 mt-2">
                      {dayData.dayName.substring(0, 3).toUpperCase()}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4 items-center justify-center mt-3 text-xs font-mono font-bold text-white/80 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#4caf50] border border-black inline-block" /> Completed Tasks
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-red-700 border border-black inline-block" /> Failed Tasks
              </span>
            </div>
          </div>

          <div className="mt-4 border-t-2 border-[#3e2731] pt-3 flex flex-wrap justify-between text-xs font-mono text-[#d7c09d]/75 font-bold gap-2">
            <span>Data Source: Local Scribe Log</span>
            <span>Total Harvested Week Index: {totalCrystalsVal} Crystals</span>
          </div>
        </div>

        {/* Oracle Rune Stat summary widgets */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {/* Completion rate meter */}
          <div className="bg-[#1a1a2e] p-4 border-4 border-black text-center relative overflow-hidden shadow-[inset_0_4px_0_rgba(0,0,0,0.4)]">
            <Target className="w-6 h-6 text-emerald-500 absolute top-2 right-2 opacity-20" />
            <p className="text-xs font-mono text-[#ff9800] uppercase font-bold tracking-widest">Task Completion Rate</p>
            
            <div className="my-3">
              <span className="font-pixel text-4xl text-[#4caf50] font-bold">{completionRate}%</span>
            </div>

            <p className="text-xs font-mono text-gray-400 font-semibold leading-relaxed text-center">
              Your study habit consistency is high, granting custom multipliers to your forest growth!
            </p>
          </div>

          {/* Crystals harvested sum */}
          <div className="bg-[#1a1a2e] p-4 border-4 border-black text-center relative overflow-hidden shadow-[inset_0_4px_0_rgba(0,0,0,0.4)]">
            <Sparkles className="w-6 h-6 text-amber-500 absolute top-2 right-2 opacity-20" />
            <p className="text-xs font-mono text-teal-400 uppercase font-bold tracking-widest">Crystals Harvested</p>
            
            <div className="my-3">
              <span className="font-pixel text-4xl text-[#00bcd4] font-bold">{totalCrystalsVal} 💎</span>
            </div>

            <p className="text-xs font-mono text-gray-400 font-semibold leading-relaxed text-center">
              Total study crystals and rewards harvested during the current monthly interval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
