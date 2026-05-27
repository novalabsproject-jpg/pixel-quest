import React, { useState } from 'react';
import { MonarchStats } from '../types';
import { Award, Flame, UserCheck, Key, ShieldAlert, Sparkles, Scroll } from 'lucide-react';

interface SignInRegistryProps {
  stats: MonarchStats;
  onSignInToggle?: (updatedStats: MonarchStats) => void;
}

export default function SignInRegistry({ stats, onSignInToggle }: SignInRegistryProps) {
  const [isSignedIn, setIsSignedIn] = useState(stats.isSignedIn);
  const [dynastyName, setDynastyName] = useState(stats.dynastyName);
  const [monarchTitle, setMonarchTitle] = useState(stats.monarchTitle);

  // Synchronize internal fields when active account/user switches from high level
  React.useEffect(() => {
    setIsSignedIn(stats.isSignedIn);
    setDynastyName(stats.dynastyName);
    setMonarchTitle(stats.monarchTitle);
  }, [stats.dynastyName, stats.monarchTitle, stats.isSignedIn]);

  // Sign-in record for the last 7 week days
  const weekdaySeals = [
    { day: 'Monday', signed: stats.attendedDays?.includes('Monday') || false },
    { day: 'Tuesday', signed: stats.attendedDays?.includes('Tuesday') || false },
    { day: 'Wednesday', signed: stats.attendedDays?.includes('Wednesday') || false },
    { day: 'Thursday', signed: stats.attendedDays?.includes('Thursday') || false },
    { day: 'Friday', signed: stats.attendedDays?.includes('Friday') || false },
    { day: 'Saturday', signed: stats.attendedDays?.includes('Saturday') || false },
    { day: 'Sunday', signed: stats.attendedDays?.includes('Sunday') || false },
  ];

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextSignedIn = !isSignedIn;
    setIsSignedIn(nextSignedIn);

    // Get today's weekday name dynamically
    const todayWeekday = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    let currentAttended = stats.attendedDays ? [...stats.attendedDays] : [];

    if (nextSignedIn) {
      if (!currentAttended.includes(todayWeekday)) {
        currentAttended.push(todayWeekday);
      }
    } else {
      currentAttended = currentAttended.filter(d => d !== todayWeekday);
    }

    if (onSignInToggle) {
      onSignInToggle({
        ...stats,
        isSignedIn: nextSignedIn,
        dynastyName,
        monarchTitle,
        attendedDays: currentAttended,
      });
    }
  };

  return (
    <div className="bg-[#3e2731] border-4 border-black text-[#e0e0e0] p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]" id="royal-registry-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/30 pb-3 mb-4 gap-3">
        <div className="flex items-center gap-2">
          <Scroll className="w-6 h-6 text-[#ff9800]" />
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-wider">Attendance Registry</h2>
            <p className="text-[10px] font-mono text-gray-400">Sign in daily to register your presence in the study room</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Registry form - Category 4 */}
        <div className="lg:col-span-6 bg-black/40 p-4 border-2 border-black flex flex-col justify-between">
          <form onSubmit={handleSignInSubmit}>
            <div className="flex items-center gap-2 text-xs font-mono text-[#ff9800] uppercase mb-4 tracking-widest border-b border-black/40 pb-2">
              <Key className="w-4 h-4 text-[#ff9800]" /> Configure Your Profile
            </div>

            <div className="mb-3">
              <label className="block text-[10px] font-mono text-gray-450 uppercase mb-1">Your Profile Name</label>
              <input
                type="text"
                value={dynastyName}
                onChange={e => setDynastyName(e.target.value)}
                className="w-full bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800] focus:outline-none"
                placeholder="Solaria..."
              />
            </div>

            <div className="mb-4">
              <label className="block text-[10px] font-mono text-gray-450 uppercase mb-1">Your Study Title</label>
              <select
                value={monarchTitle}
                onChange={e => setMonarchTitle(e.target.value)}
                className="w-full bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800]"
              >
                <option value="Advanced Graduate Scholar">Advanced Graduate Scholar</option>
                <option value="Focused Engineer Scholar">Focused Engineer Scholar</option>
                <option value="Library of Notes Scholar">Library of Notes Scholar</option>
                <option value="Data Analyst Scholar">Data Analyst Scholar</option>
                <option value="Consistent Scribe Scholar">Consistent Scribe Scholar</option>
              </select>
            </div>

            <button
              type="submit"
              className={`w-full pixel-button py-2.5 font-mono text-xs font-bold border-2 shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                isSignedIn 
                  ? 'bg-[#1a1a2e] hover:bg-black text-rose-400 border-black' 
                  : 'bg-[#ff9800] hover:bg-white text-black border-black'
              }`}
            >
              {isSignedIn ? '✕ Sign Out' : '✓ Sign In Today'}
            </button>
          </form>

          <p className="text-[10px] font-pixel text-gray-400 mt-3 leading-relaxed">
            🌿 Signing in logs your daily attendance and creates persistent records of your study consistency.
          </p>

          <div className="mt-4 p-2.5 bg-[#121016]/80 border border-emerald-500/30 text-[10px] font-mono text-emerald-300 leading-relaxed flex items-start gap-2.5">
            <span className="text-sm select-none shrink-0">🛡️</span>
            <div>
              <span className="font-bold text-white uppercase tracking-wider block mb-0.5">Safe & Secure Storage</span>
              <span>All registration credentials and progress records are locked locally in your browser. No passwords, credentials, or tracking identifiers are ever transmitted to an external server.</span>
            </div>
          </div>
        </div>

        {/* 7-day visual attendance ledger status */}
        <div className="lg:col-span-6 bg-black/50 p-4 border-2 border-black">
          <div className="flex justify-between items-center border-b border-black/40 pb-2 mb-4">
            <h3 className="font-mono text-xs text-[#ff9800] uppercase tracking-widest flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-[#ff9800] animate-pulse" /> Daily Study Attendance
            </h3>
            <span className="font-pixel text-gray-400 text-xs">Level: {stats.level}</span>
          </div>

          <div className="grid grid-cols-7 gap-1 ml-auto mr-auto my-2">
            {weekdaySeals.map((seal, i) => {
              // Highlight according to state
              const isCurrentlyActive = seal.signed;
              const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
              const isToday = seal.day === todayName;

              return (
                <div
                  key={seal.day}
                  className={`border-2 p-1 text-center flex flex-col justify-between h-20 transition duration-75 select-none ${
                    isCurrentlyActive
                      ? isToday
                        ? 'bg-[#ff9800]/20 border-amber-400 text-amber-200 ring-2 ring-amber-500/30'
                        : 'bg-[#ff9800]/10 border-[#ff9800] text-amber-200'
                      : isToday
                        ? 'bg-amber-500/15 border-amber-500 text-amber-400 ring-2 ring-amber-500/10'
                        : 'bg-black/60 border-black text-gray-600'
                  }`}
                >
                  <p className={`text-[10px] font-mono uppercase leading-none font-bold ${
                    isToday ? 'text-amber-400 font-extrabold' : 'text-gray-400'
                  }`}>
                    {seal.day.substring(0, 3)} {isToday && '★'}
                  </p>
                  
                  <div className="flex flex-col items-center gap-1 py-1">
                    {isCurrentlyActive ? (
                      <div className="relative">
                        <span className="text-xl">🕯️</span>
                        <div className="absolute -top-1 left-1.5 w-2 h-2 bg-[#ff9800] rounded-full animate-ping opacity-60" />
                      </div>
                    ) : (
                      <span className="text-lg grayscale opacity-10">🕯️</span>
                    )}
                  </div>

                  <p className={`text-[9.5px] font-mono uppercase font-bold leading-none tracking-tight ${
                    isToday ? 'text-amber-300' : ''
                  }`}>
                    {isCurrentlyActive ? 'SIGNED' : 'ABSENT'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-2.5 bg-[#1a1a2e]/60 border border-black rounded-none flex items-start gap-2.5 text-xs font-mono text-gray-400">
            <Sparkles className="w-4 h-4 text-[#ff9800] shrink-0 self-center" />
            <span>
              <span className="font-bold text-[#ff9800]">ATTENDANCE BONUSES:</span> Consecutive daily check-ins boost daily XP rates. Keep your learning momentum high!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
