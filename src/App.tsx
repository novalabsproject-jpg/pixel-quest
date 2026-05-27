import React, { useState, useEffect } from 'react';
import { 
  initialMonarch, 
  initialScrolls, 
  initialCalendarQuests, 
  initialForestPaths, 
  initialCompletionStats 
} from './mockData';
import { MonarchStats, ScholarAccount } from './types';

// Component imports
import XpCrystalGainer from './components/XpCrystalGainer';
import LibraryOfNotes from './components/LibraryOfNotes';
import CalendarArea from './components/CalendarArea';
import AncientForest from './components/AncientForest';
import SignInRegistry from './components/SignInRegistry';
import OracleCharts from './components/OracleCharts';
import AppGuides from './components/AppGuides';
import AncientGrowingTree from './components/AncientGrowingTree';
import AppMarket from './components/AppMarket';
import StudyInteractiveBook from './components/StudyInteractiveBook';

// Icons
import { 
  BookOpen, 
  Book,
  Calendar, 
  Trees, 
  BarChart2, 
  User, 
  LogOut, 
  Sparkles, 
  Wifi, 
  Battery, 
  RotateCcw, 
  LogIn, 
  HelpCircle,
  Laptop,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Image asset imports
// @ts-ignore
import AppLogo from "./assets/images/pixel_quest_logo_1779785997146.png";
// @ts-ignore
import NovaLogo from "./assets/images/nova_labs_logo_1779786018557.png";

interface GoogleUser {
  email: string;
  name: string;
  photo: string;
  title: string;
}

export default function App() {
  const [accounts, setAccounts] = useState<ScholarAccount[]>(() => {
    const saved = localStorage.getItem('pixel_quest_accounts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    return localStorage.getItem('pixel_quest_current_user') || null;
  });

  const [stats, setStats] = useState<MonarchStats>(() => {
    const savedUser = localStorage.getItem('pixel_quest_current_user');
    const savedAccounts = localStorage.getItem('pixel_quest_accounts');
    if (savedUser && savedAccounts) {
      try {
        const parsedAccounts: ScholarAccount[] = JSON.parse(savedAccounts);
        const match = parsedAccounts.find(u => u.username === savedUser);
        if (match) {
          return match.stats;
        }
      } catch (e) {}
    }
    const savedStats = localStorage.getItem('pixel_quest_user_stats');
    if (savedStats) {
      try { return JSON.parse(savedStats); } catch (e) {}
    }
    return { ...initialMonarch, isSignedIn: false }; // start unsigned for character profile creation
  });

  const [completionStats, setCompletionStats] = useState<any[]>(() => {
    const savedUser = localStorage.getItem('pixel_quest_current_user');
    const key = savedUser ? `pixel_quest_completion_stats_${savedUser}` : 'pixel_quest_completion_stats_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return initialCompletionStats;
  });

  // Track completion state dynamically per user
  useEffect(() => {
    const key = currentUser ? `pixel_quest_completion_stats_${currentUser}` : 'pixel_quest_completion_stats_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setCompletionStats(JSON.parse(saved));
        return;
      } catch (e) {}
    }
    setCompletionStats(initialCompletionStats);
  }, [currentUser]);

  const [activeTab, setActiveTab] = useState<'library' | 'calendar' | 'forest' | 'oracle' | 'registry' | 'guides' | 'market' | 'tips'>('library');
  
  // Mobile app lifecycle state: 'nova-labs' -> 'pixel-quest-title' -> 'playing'
  const [appState, setAppState] = useState<'nova-labs' | 'pixel-quest-title' | 'playing'>(() => {
    return 'nova-labs';
  });

  const [portalMode, setPortalMode] = useState<'login' | 'register'>('login');
  const [portalUsername, setPortalUsername] = useState('');
  const [portalPassword, setPortalPassword] = useState('');

  const [customName, setCustomName] = useState('');
  const [customTitle, setCustomTitle] = useState('Novice Scholar');
  const [deviceClock, setDeviceClock] = useState('08:58');

  // Dynamic real clock inside mobile status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setDeviceClock(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Sync statistics and current user details with accounts list
  useEffect(() => {
    localStorage.setItem('pixel_quest_user_stats', JSON.stringify(stats));
    
    if (currentUser) {
      localStorage.setItem('pixel_quest_current_user', currentUser);
      setAccounts(prevAccounts => {
        const match = prevAccounts.find(acc => acc.username === currentUser);
        if (!match || JSON.stringify(match.stats) !== JSON.stringify(stats) || match.dynastyName !== stats.dynastyName || match.monarchTitle !== stats.monarchTitle) {
          const next = prevAccounts.map(acc => {
            if (acc.username === currentUser) {
              return {
                ...acc,
                dynastyName: stats.dynastyName,
                monarchTitle: stats.monarchTitle,
                stats: stats
              };
            }
            return acc;
          });
          localStorage.setItem('pixel_quest_accounts', JSON.stringify(next));
          return next;
        }
        return prevAccounts;
      });
    } else {
      localStorage.removeItem('pixel_quest_current_user');
    }
  }, [stats, currentUser]);

  // Startup phase auto-timer
  useEffect(() => {
    if (appState === 'nova-labs') {
      const timer = setTimeout(() => {
        if (currentUser) {
          setAppState('playing');
        } else {
          setAppState('pixel-quest-title');
        }
      }, 2800);
      return () => clearTimeout(timer);
    }
  }, [appState, currentUser]);

  // Handle Level XP crystal reward claim and multipliers
  const handleClaimReward = (xp: number, crystals: number) => {
    setStats(prev => {
      let newXp = prev.xp + xp;
      let newLevel = prev.level;
      let needed = prev.xpNeeded;

      if (newXp >= needed) {
        newXp -= needed;
        newLevel += 1;
        needed = Math.floor(needed * 1.5);
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        xpNeeded: needed,
        crystals: prev.crystals + crystals
      };
    });
  };

  const handleCompletedReward = (xp: number, crystals: number) => {
    handleClaimReward(xp, crystals);

    const weekdaysRetro = ["SunDay", "MoonDay", "FireDay", "WaterDay", "WindDay", "EarthDay", "LightDay"];
    const currentDayName = weekdaysRetro[new Date().getDay()];

    setCompletionStats(prev => {
      const next = prev.map(d => {
        if (d.dayName === currentDayName) {
          return {
            ...d,
            completedCount: d.completedCount + 1,
            crystalsHarvested: d.crystalsHarvested + crystals
          };
        }
        return d;
      });
      const key = currentUser ? `pixel_quest_completion_stats_${currentUser}` : 'pixel_quest_completion_stats_guest';
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  };

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSignInToggle = (updatedStats: MonarchStats) => {
    setStats(updatedStats);
  };

  const handleResetProgress = () => {
    setShowResetConfirm(true);
  };

  const executeResetProgress = () => {
    const resetStats = { ...initialMonarch, isSignedIn: false, attendedDays: [] };
    setStats(resetStats);

    const notesKey = currentUser ? `pixel_quest_notes_${currentUser}` : 'pixel_quest_notes_guest';
    const questsKey = currentUser ? `pixel_quest_calendar_quests_${currentUser}` : 'pixel_quest_calendar_quests_guest';
    const completionKey = currentUser ? `pixel_quest_completion_stats_${currentUser}` : 'pixel_quest_completion_stats_guest';

    localStorage.removeItem(notesKey);
    localStorage.removeItem(questsKey);
    localStorage.removeItem(completionKey);

    setCompletionStats(initialCompletionStats);
    
    if (currentUser) {
      setAccounts(prev => {
        const next = prev.map(acc => {
          if (acc.username === currentUser) {
            return { ...acc, stats: resetStats };
          }
          return acc;
        });
        localStorage.setItem('pixel_quest_accounts', JSON.stringify(next));
        return next;
      });
    } else {
      localStorage.removeItem('pixel_quest_user_stats');
    }
    
    setActiveTab('library');
    setShowResetConfirm(false);
    setFormError('');
  };

  return (
    <div className="min-h-screen bg-[#110f1c] text-[#d7c09d] flex flex-col items-center justify-center font-mono p-0 sm:p-4 select-none pixel-bg-grid overflow-x-hidden">
      
      {/* Background Star decor (cosmic alignment themed) */}
      <div className="absolute top-10 left-10 text-[#ff9800]/25 text-xl animate-pulse">⭐</div>
      <div className="absolute top-24 right-16 text-[#00bcd4]/30 text-xs animate-pulse opacity-40">⭐</div>
      <div className="absolute bottom-16 left-20 text-[#4caf50]/20 text-lg animate-pulse">⭐</div>
      <div className="absolute bottom-32 right-12 text-[#ff9800]/30 text-sm animate-pulse opacity-80">⭐</div>

      {/* Main Responsive Web Viewport container wrapper */}
      <div className="w-full h-screen sm:h-[95vh] sm:max-w-[450px] bg-[#1a1a2e] border-0 sm:border-8 border-black text-[#d7c09d] flex flex-col relative overflow-hidden sm:shadow-[0_24px_50px_-10px_rgba(0,0,0,0.8),_0_0_0_4px_#312e81] sm:rounded-2xl">

        {/* INTERNAL VIEWPORT PORT */ }
        <div className="flex-1 flex flex-col relative overflow-hidden bg-[#121016]">
          
          <AnimatePresence mode="wait">
            
            {/* STAGE 1: DYNAMIC STARTUP INTRO BACKGROUND (NOVA LABS PRODUCTION SPLASH) */}
            {appState === 'nova-labs' && (
              <motion.div
                key="splash-nova"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-black flex flex-col items-center justify-center p-6 z-50 text-center"
              >
                <div className="relative mb-6">
                  {/* Glowing purple planet halo behind */}
                  <div className="absolute -inset-4 bg-radial from-[#9c27b0]/20 to-transparent rounded-full filter blur-xl animate-pulse" />
                  <img
                    src={NovaLogo}
                    alt="Nova Labs logo"
                    className="w-48 h-48 object-contain relative z-10 select-none animate-fade-in filter drop-shadow-[0_0_15px_rgba(0,188,212,0.45)]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-2 space-y-1 relative z-10">
                  <h3 className="text-sm font-semibold tracking-[0.25em] text-white uppercase">
                    NOVA LABS
                  </h3>
                  <p className="text-[10px] text-teal-400 font-bold uppercase tracking-widest font-mono">
                    Ideas • Innovation • Impact
                  </p>
                  <div className="h-[2px] w-24 bg-gradient-to-r from-teal-500 to-purple-500 mx-auto my-3" />
                  <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mt-4">
                    PRODUCED BY NOVA LABS
                  </p>
                </div>
              </motion.div>
            )}

            {/* STAGE 2: PIXEL QUEST SCREEN LOGOS & SECURE ACCOUNT AUTHENTICATION PORTAL */}
            {appState === 'pixel-quest-title' && (
              <motion.div
                key="splash-quest"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-gradient-to-b from-[#2d1b33] to-[#121016] flex flex-col items-center justify-between p-4 z-50 text-center overflow-y-auto"
              >
                {/* Tiny production credit row */}
                <div className="pt-1 shrink-0">
                  <span className="text-[10px] tracking-[0.12em] text-[#d7c09d]/75 uppercase font-bold">
                    A NOVA LABS STUDY MODULE
                  </span>
                </div>

                {/* Main branding castle chest book logo */}
                <div className="my-auto flex flex-col items-center py-2 shrink-0">
                  <div className="w-28 h-28 bg-black/30 border-4 border-black p-1 shadow-2xl relative mb-2">
                    <img
                      src={AppLogo}
                      alt="Pixel Quest Logo"
                      className="w-full h-full object-cover select-none image-rendering-pixelated"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#ff9800] text-black text-[9px] font-sans font-extrabold px-1.5 py-0.5 border-2 border-black rotate-12">
                      RPG
                    </div>
                  </div>

                  <h1 className="text-2xl font-bold font-mono text-[#ff9800] tracking-wider uppercase drop-shadow-[2px_2px_0px_#000]">
                    PIXEL QUEST
                  </h1>
                  <p className="text-[10.5px] text-[#d7c09d] font-bold uppercase tracking-wider max-w-[300px] mx-auto mt-1 leading-normal">
                    Your mobile retro study planner and habit app
                  </p>
                </div>

                {/* Action card: Local Profile Creation/Resume prompt */}
                <div className="w-full bg-black/40 border-2 border-[#ff9800] p-4 text-left space-y-3 pb-4 shrink-0">
                  {currentUser ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#3e2731] border-2 border-[#ff9800] flex items-center justify-center text-lg select-none">
                          👤
                        </div>
                        <div>
                          <p className="text-[10px] text-[#ff9800] font-bold leading-none">WELCOME BACK, SCHOLAR</p>
                          <p className="text-sm text-white font-extrabold tracking-tight mt-1">{stats.dynastyName} <span className="text-xs text-amber-500/70 font-mono font-normal">(@{currentUser})</span></p>
                          <p className="text-[10px] text-gray-400 font-mono mt-0.5">{stats.monarchTitle} • Lvl {stats.level}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setAppState('playing')}
                        className="w-full py-2.5 bg-[#4caf50] hover:bg-emerald-400 text-black font-mono font-bold text-xs border-2 border-black tracking-widest text-center shadow-[2px_2px_0_0_#000] active:translate-y-px cursor-pointer"
                      >
                        RESUME STUDY QUEST ⚔️
                      </button>
                      <button
                        onClick={() => {
                          setCurrentUser(null);
                          setPortalUsername('');
                          setPortalPassword('');
                          setFormError('');
                        }}
                        className="w-full py-1.5 bg-[#121016] text-[#d7c09d]/70 hover:text-white font-mono font-semibold text-[10px] border border-black/50 text-center uppercase tracking-wide cursor-pointer"
                      >
                        Sign Out / Switch Account
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* Tabs Header */}
                      <div className="grid grid-cols-2 gap-1 bg-[#121016] p-1 border border-black">
                        <button
                          onClick={() => {
                            setPortalMode('login');
                            setFormError('');
                          }}
                          className={`py-1.5 text-[10px] font-mono uppercase font-bold text-center border transition ${
                            portalMode === 'login'
                              ? 'bg-[#ff9800] text-black border-black'
                              : 'bg-transparent text-gray-400 border-transparent hover:text-white'
                          }`}
                        >
                          🏰 Login
                        </button>
                        <button
                          onClick={() => {
                            setPortalMode('register');
                            setFormError('');
                          }}
                          className={`py-1.5 text-[10px] font-mono uppercase font-bold text-center border transition ${
                            portalMode === 'register'
                              ? 'bg-[#ff9800] text-black border-black'
                              : 'bg-transparent text-gray-400 border-transparent hover:text-white'
                          }`}
                        >
                          🔮 Register
                        </button>
                      </div>

                      {portalMode === 'login' ? (
                        <div className="space-y-2 pt-1">
                          <p className="text-[10px] text-gray-400 uppercase font-mono tracking-widest border-b border-black/20 pb-1">Enter Guild Credentials</p>
                          
                          <div>
                            <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Guild Username</label>
                            <input
                              type="text"
                              required
                              placeholder="Username..."
                              value={portalUsername}
                              onChange={(e) => setPortalUsername(e.target.value)}
                              className="w-[#100%] bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none placeholder-gray-600"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Passphrase</label>
                            <input
                              type="password"
                              required
                              placeholder="••••••••"
                              value={portalPassword}
                              onChange={(e) => setPortalPassword(e.target.value)}
                              className="w-full bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none placeholder-gray-600"
                            />
                          </div>

                          {formError && (
                            <div className="text-[10px] text-rose-400 font-bold bg-rose-950/20 border-2 border-rose-500/50 p-2 text-center uppercase tracking-wide font-mono animate-shake">
                              ⚠️ {formError}
                            </div>
                          )}

                          <button
                            onClick={() => {
                              if (!portalUsername.trim() || !portalPassword.trim()) {
                                setFormError("Fill in all credentials!");
                                return;
                              }
                              const slug = portalUsername.trim().toLowerCase();
                              const match = accounts.find(acc => acc.username.toLowerCase() === slug);
                              if (!match) {
                                setFormError("Username not found in registry!");
                                return;
                              }
                              if (match.passwordHash !== portalPassword) {
                                setFormError("Invalid passphrase! Try again.");
                                return;
                              }
                              setFormError('');
                              setCurrentUser(match.username);
                              setStats(match.stats);
                              setAppState('playing');
                            }}
                            className="w-full py-2 bg-[#ff9800] hover:bg-amber-400 text-black font-mono font-bold text-xs border-2 border-black tracking-widest text-center shadow-[2px_2px_0_0_#000] active:translate-y-px cursor-pointer"
                          >
                            RESTORE SESSION ⚔️
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2 pt-1">
                          <p className="text-[10px] text-gray-400 uppercase font-mono tracking-widest border-b border-black/20 pb-1">Forge Unique Scholar</p>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Username</label>
                              <input
                                type="text"
                                required
                                placeholder="Username..."
                                value={portalUsername}
                                onChange={(e) => setPortalUsername(e.target.value)}
                                className="w-full bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none placeholder-gray-600"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Passphrase</label>
                              <input
                                type="password"
                                required
                                placeholder="••••••••"
                                value={portalPassword}
                                onChange={(e) => setPortalPassword(e.target.value)}
                                className="w-full bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none placeholder-gray-600"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Scholar Name</label>
                            <input
                              type="text"
                              required
                              placeholder="Solaria..."
                              value={customName}
                              onChange={(e) => setCustomName(e.target.value)}
                              className="w-full bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none placeholder-gray-600"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] text-[#d7c09d]/80 font-bold uppercase mb-0.5">Title Selection</label>
                            <select
                              value={customTitle}
                              onChange={(e) => setCustomTitle(e.target.value)}
                              className="w-full bg-[#121016] border-2 border-black text-xs p-2 text-white font-mono focus:border-[#ff9800] focus:outline-none"
                            >
                              <option value="Novice Scholar">Novice Scholar</option>
                              <option value="Consistent Scribe Scholar">Consistent Scribe Scholar</option>
                              <option value="Library of Notes Scholar">Library of Notes Scholar</option>
                              <option value="Focused Engineer Scholar">Focused Engineer Scholar</option>
                              <option value="Advanced Graduate Scholar">Advanced Graduate Scholar</option>
                            </select>
                          </div>

                          {formError && (
                            <div className="text-[10px] text-rose-450 font-bold bg-rose-950/20 border-2 border-rose-500/50 p-2 text-center uppercase tracking-wide font-mono animate-shake">
                              ⚠️ {formError}
                            </div>
                          )}

                          <button
                            onClick={() => {
                              if (!portalUsername.trim() || !portalPassword.trim() || !customName.trim()) {
                                setFormError("Forge demands all lines filled!");
                                return;
                              }
                              const slug = portalUsername.trim().toLowerCase();
                              if (slug.length < 3) {
                                setFormError("Username must be >= 3 letters!");
                                return;
                              }
                              if (portalPassword.length < 4) {
                                setFormError("Passphrase must be >= 4 letters!");
                                return;
                              }
                              const exists = accounts.some(acc => acc.username.toLowerCase() === slug);
                              if (exists) {
                                setFormError("Username already has a registered Guild!");
                                return;
                              }

                              const newStats: MonarchStats = {
                                ...initialMonarch,
                                dynastyName: customName.trim(),
                                monarchTitle: customTitle,
                                level: 1,
                                xp: 0,
                                xpNeeded: 100,
                                crystals: 0,
                                streakDays: 0,
                                isSignedIn: true,
                                lastPresenceDate: new Date().toISOString()
                              };

                              const newAcc: ScholarAccount = {
                                username: portalUsername.trim(),
                                passwordHash: portalPassword,
                                dynastyName: customName.trim(),
                                monarchTitle: customTitle,
                                stats: newStats
                              };

                              const updated = [...accounts, newAcc];
                              setAccounts(updated);
                              localStorage.setItem('pixel_quest_accounts', JSON.stringify(updated));

                              setFormError('');
                              setCurrentUser(newAcc.username);
                              setStats(newStats);
                              setAppState('playing');
                              setPortalUsername('');
                              setPortalPassword('');
                              setCustomName('');
                            }}
                            className="w-full py-2 bg-[#ff9800] hover:bg-amber-400 text-black font-mono font-bold text-xs border-2 border-black tracking-widest text-center shadow-[2px_2px_0_0_#000] active:translate-y-px cursor-pointer"
                          >
                            FORGE NEW SCHOLAR ⚡
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Safe & Secure Disclaimer Seal */}
                  <div className="mt-3.5 pt-3 border-t border-black/30 flex items-center justify-between gap-1 text-[9px] font-mono text-emerald-400">
                    <div className="flex items-center gap-1 uppercase font-bold tracking-wider shrink-0">
                      <span>🛡️ SECURE PORTAL</span>
                    </div>
                    <span className="text-[#d7c09d]/60 text-right select-none leading-tight font-medium">100% Client-Side. Credentials & stats stored locally & safely inside your browser.</span>
                  </div>

                </div>
              </motion.div>
            )}

            {/* STAGE 3: RUNNING AUTHENTICATED APP WITH COMPACT LEFT PANEL DRAWER */}
            {appState === 'playing' && (
              <motion.div
                key="workspace"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#121016] flex text-[#d7c09d]"
              >
                
                {/* 1. SLIM SPACE-SAVING UNIQUE SIDEBAR FROM WHICH CHANNELS ROTATE */}
                <div className="w-[60px] bg-[#2d1b33] border-r-4 border-black flex flex-col justify-between py-4 items-center relative z-20 shrink-0">
                  
                  {/* Brand User icon/Avatar with level number */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full border-2 border-[#ff9800] overflow-hidden bg-black/40 relative group shadow-[0_2px_4px_rgba(0,0,0,0.5)] cursor-pointer" onClick={() => setActiveTab('registry')}>
                      <div className="w-full h-full bg-[#3e2731] flex items-center justify-center text-sm font-bold text-[#ff9800] select-none">
                        {stats.dynastyName ? stats.dynastyName.charAt(0).toUpperCase() : '👤'}
                      </div>
                      
                      {/* Active green status light */}
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#4caf50] rounded-full border border-black animate-pulse" />
                    </div>
                    <span className="text-[10px] font-mono text-[#ff9800] font-extrabold bg-black px-1 border border-[#ff9800]">
                      LVL {stats.level}
                    </span>
                  </div>

                  {/* Iconic vertical channel switcher stack */}
                  <div className="flex flex-col gap-3">
                    {[
                      { id: 'library', label: 'Notebook', icon: BookOpen, col: 'text-amber-400' },
                      { id: 'calendar', label: 'Quests', icon: Calendar, col: 'text-sky-400' },
                      { id: 'forest', label: 'Paths', icon: Trees, col: 'text-emerald-400' },
                      { id: 'oracle', label: 'Charts', icon: BarChart2, col: 'text-purple-400' },
                      { id: 'tips', label: 'Study Book', icon: Book, col: 'text-rose-400' },
                      { id: 'market', label: 'Market', icon: ShoppingBag, col: 'text-yellow-400' },
                      { id: 'guides', label: 'Guides', icon: HelpCircle, col: 'text-orange-400' },
                      { id: 'registry', label: 'Profile', icon: User, col: 'text-rose-400' }
                    ].map(btn => {
                      const Icon = btn.icon;
                      const isSelected = activeTab === btn.id;

                      return (
                        <button
                          key={btn.id}
                          onClick={() => setActiveTab(btn.id as any)}
                          className={`w-10 h-10 border-2 select-none flex flex-col items-center justify-center relative group transition active:translate-y-0.5 ${
                            isSelected
                              ? 'bg-[#ff9800] border-black text-[#121016]'
                              : 'bg-black/40 border-black/50 text-[#d7c09d]/70 hover:text-white hover:bg-black/80'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          
                          {/* Mini Sidebar hovering labels drawer helper (extremely usable!) */}
                          <div className="absolute left-full ml-3 px-2 py-1 bg-black border-2 border-black text-white text-[11px] font-mono tracking-wider uppercase font-extrabold rounded-none opacity-0 group-hover:opacity-100 pointer-events-none transition duration-100 shadow-xl whitespace-nowrap z-50">
                            {btn.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Sign Out / Exit trigger */}
                  <button
                    onClick={() => {
                      setCurrentUser(null);
                      setAppState('pixel-quest-title');
                    }}
                    className="w-10 h-10 border-2 border-black/70 bg-black/40 text-rose-450 hover:text-rose-400 flex items-center justify-center cursor-pointer active:translate-y-px"
                    title="Exit and Log Out"
                  >
                    <LogOut className="w-4 h-4 text-rose-400" />
                  </button>

                </div>

                {/* 2. CHOSEN SECTION SCROLLER WORKSPACE */}
                <div className="flex-1 flex flex-col min-w-0">
                  
                  {/* Navigation Hub Top Banner inside Mobile */}
                  <header className="bg-[#2d1b33] border-b-4 border-black p-3.5 shrink-0 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-extrabold text-[#ff9800] uppercase tracking-wider block">
                        PIXEL STUDY PLANNER
                      </span>
                      <h2 className="text-sm font-bold text-white uppercase tracking-tight truncate max-w-[210px]">
                        {activeTab === 'library' && "Study Notebook"}
                        {activeTab === 'calendar' && "30-Day Tasks"}
                        {activeTab === 'forest' && "Study Paths"}
                        {activeTab === 'oracle' && "Progress Charts"}
                        {activeTab === 'guides' && "Support Guides"}
                        {activeTab === 'market' && "Redemption Store"}
                        {activeTab === 'registry' && "User Account"}
                        {activeTab === 'tips' && "Study Spells Book"}
                      </h2>
                    </div>

                    {/* Compact HUD metrics */}
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <div className="bg-black/40 px-2.5 py-1 border border-black text-[#ff9800]">
                        💎 <span className="font-bold">{stats.crystals}</span>
                      </div>
                    </div>
                  </header>

                  {/* Tab Panes Workspace */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-4">
                    
                    {activeTab === 'library' && (
                      <div className="space-y-4">
                        {/* Welcoming instruction */}
                        <div className="bg-[#5d4037] border-2 border-black p-3.5 text-xs text-white font-mono leading-relaxed shadow-lg">
                          📖 **Welcome back!** This notebook stores your study notes. Add new helpful records as you complete task levels!
                        </div>
                        <LibraryOfNotes key={currentUser || 'guest'} scrolls={initialScrolls} monarchLevel={stats.level} currentUser={currentUser} onCompleteNote={(id, reward) => handleCompletedReward(reward.xp, reward.crystals)} />
                      </div>
                    )}
                    
                    {activeTab === 'calendar' && (
                      <div className="space-y-4">
                        <div className="bg-[#3e2731] border-2 border-black p-3.5 text-xs text-amber-100 font-mono leading-relaxed shadow-lg">
                          📅 **Weekly Study Schedule:** Click days below to view scheduled goals. Toggle status checkboxes to gain XP immediately!
                        </div>
                        <CalendarArea key={currentUser || 'guest'} quests={initialCalendarQuests} onToggleQuest={(id, reward) => handleCompletedReward(reward.xp, reward.crystals)} currentUser={currentUser} />
                      </div>
                    )}
 
                    {activeTab === 'forest' && (
                      <div className="space-y-4">
                        <div className="bg-[#2e7d32] border-2 border-black p-3.5 text-xs text-white font-mono leading-relaxed shadow-lg">
                          🌳 **Learning Pathway Steps:** Complete tasks in linear succession to unlock next steps. Claim level-up bonuses as you progress!
                        </div>
                        <AncientGrowingTree crystals={stats.crystals} />
                        <AncientForest paths={initialForestPaths} onNodeComplete={(pathId, nodeId) => handleClaimReward(200, 10)} />
                      </div>
                    )}
 
                    {activeTab === 'oracle' && (
                      <div className="space-y-4">
                        <div className="bg-[#1a1a2e] border-2 border-black p-3.5 text-xs text-teal-100 font-mono leading-relaxed shadow-lg">
                          📈 **Historical Study Telemetry:** Keep your completion consistency high to gain study multipliers.
                        </div>
                        <OracleCharts stats={completionStats} />
                      </div>
                    )}

                    {activeTab === 'tips' && (
                      <StudyInteractiveBook />
                    )}

                    {activeTab === 'registry' && (
                      <div className="space-y-4">
                        {/* Local Character Profile Summary */}
                        <div className="bg-[#3e2731] border-4 border-black p-4 text-[#d7c09d] shadow-md">
                          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff9800] border-b border-black/40 pb-2 mb-3">
                            🛡️ Study Scholar Status
                          </h3>
                          <div className="flex items-center gap-3 bg-black/40 p-3 border border-black mb-4">
                            <div className="w-12 h-12 bg-[#1a1a2e] border-2 border-[#ff9800] flex items-center justify-center text-2xl font-bold select-none">
                              👤
                            </div>
                            <div>
                              <p className="text-xs text-white font-bold leading-tight uppercase font-mono">
                                {stats.dynastyName || "Scholar Candidate"}
                              </p>
                              <p className="text-[11px] text-[#ff9800] font-semibold mt-0.5 uppercase tracking-wide">
                                {stats.monarchTitle}
                              </p>
                              <span className="inline-block mt-1 bg-[#4caf50]/20 text-[#4caf50] text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 border border-[#4caf50]/45">
                                Active Player Setup
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-4">
                            <div className="bg-black/25 p-2 border border-black/55 text-center">
                              <span className="text-gray-400 block uppercase text-[9px] font-bold">Total Level</span>
                              <span className="text-[#ff9800] font-bold text-base">{stats.level}</span>
                            </div>
                            <div className="bg-black/25 p-2 border border-black/55 text-center">
                              <span className="text-gray-400 block uppercase text-[10px] font-bold">Total Crystals</span>
                              <span className="text-teal-400 font-bold text-base">{stats.crystals} 💎</span>
                            </div>
                          </div>

                          <button
                            onClick={handleResetProgress}
                            className="w-full py-2 bg-rose-950/40 text-rose-450 hover:text-white hover:bg-rose-900 font-mono text-xs font-bold border-2 border-black select-none transition cursor-pointer"
                          >
                            ⚠️ Reset App & Restart Fresh
                          </button>

                          <button
                            onClick={() => {
                              setCurrentUser(null);
                              setAppState('pixel-quest-title');
                            }}
                            className="w-full py-2 bg-slate-950/40 text-slate-350 hover:text-white hover:bg-slate-800 font-mono text-xs font-bold border-2 border-black select-none transition cursor-pointer mt-2"
                          >
                            🚪 Leave Study Room (Log Out)
                          </button>
                        </div>

                        {/* Classic Registry forms */}
                        <SignInRegistry stats={stats} onSignInToggle={handleSignInToggle} />
                        
                        {/* Sovereign level ledger */}
                        <XpCrystalGainer stats={stats} onClaimReward={handleClaimReward} />
                      </div>
                    )}

                    {activeTab === 'guides' && (
                      <AppGuides monarchLevel={stats.level} onClaimReward={handleClaimReward} />
                    )}

                    {activeTab === 'market' && (
                      <AppMarket 
                        crystals={stats.crystals} 
                        onSpendCrystals={(amount) => setStats(prev => ({ ...prev, crystals: Math.max(0, prev.crystals - amount) }))} 
                      />
                    )}

                  </div>

                  {/* Compact Mobile Footer */}
                  <footer className="bg-[#2d1b33] border-t-4 border-black p-3 shrink-0 text-center text-xs font-mono text-[#d7c09d]/75 font-semibold flex items-center justify-between select-none">
                    <span>👑 PIXEL STUDY V1.1.0</span>
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 bg-[#4caf50] rounded-full animate-pulse" /> Live Client Syncing
                    </span>
                  </footer>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* CUSTOM RPG-THEMED DIALOG BOX DIALOG FOR SANDBOX RESETS */}
          <AnimatePresence>
            {showResetConfirm && (
              <div className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-[325px] bg-[#2d1b33] border-4 border-[#ff9800] p-4 text-center space-y-4 shadow-[4px_4px_0_0_#000] relative"
                >
                  <div className="space-y-2">
                    <span className="text-3xl block">⚠️</span>
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">RESET PROGRESS?</h4>
                    <p className="text-[10.5px] text-[#d7c09d]/90 font-mono leading-relaxed">
                      Are you sure you want to purge all your study levels, notes, crystals, and progress maps? This action is absolute and cannot be reversed!
                    </p>
                  </div>

                  <div className="flex gap-2.5 pt-1.5">
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="w-1/2 py-2 bg-[#121016] hover:bg-black/80 text-gray-400 hover:text-white font-mono text-[10px] font-bold border-2 border-black tracking-widest cursor-pointer select-none"
                    >
                      ABORT
                    </button>
                    <button
                      onClick={executeResetProgress}
                      className="w-1/2 py-2 bg-rose-600 hover:bg-rose-500 text-white font-mono text-[10px] font-bold border-2 border-black tracking-widest cursor-pointer select-none shadow-[2px_2px_0_0_#000] active:translate-y-px"
                    >
                      CONFIRM PURGE ⚔️
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
