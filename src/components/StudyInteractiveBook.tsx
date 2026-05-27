import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Plus, 
  Check, 
  RotateCcw, 
  Play, 
  Pause, 
  AlertTriangle, 
  Sparkles, 
  FileText, 
  ShieldCheck, 
  Flame, 
  HelpCircle,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export default function StudyInteractiveBook() {
  const [currentPage, setCurrentPage] = useState(0);
  
  // PAGE 1: POMODORO TIMER SPELL STATE
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerType, setTimerType] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive) {
      interval = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(prev => prev - 1);
        } else if (timerSeconds === 0) {
          if (timerMinutes === 0) {
            // End of block
            if (timerType === 'focus') {
              setTimerType('break');
              setTimerMinutes(5);
            } else {
              setTimerType('focus');
              setTimerMinutes(25);
            }
            setTimerSeconds(0);
            setTimerActive(false);
            try {
              // Soft system beep approximation using audio context if supported and context allowed
              const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.type = 'sine';
              osc.frequency.setValueAtTime(800, ctx.currentTime);
              gain.gain.setValueAtTime(0.2, ctx.currentTime);
              osc.start();
              osc.stop(ctx.currentTime + 0.3);
            } catch (e) {}
          } else {
            setTimerMinutes(prev => prev - 1);
            setTimerSeconds(59);
          }
        }
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, timerSeconds, timerMinutes, timerType]);

  const handleResetTimer = () => {
    setTimerActive(false);
    setTimerType('focus');
    setTimerMinutes(25);
    setTimerSeconds(0);
  };

  // PAGE 2: INTERACTIVE TASK CHUNKER STATE
  const [chunkInput, setChunkInput] = useState('');
  const [chunkedTasks, setChunkedTasks] = useState<SubTask[]>([]);

  const handleDeconstructTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chunkInput.trim()) return;

    // A smart static script that deconstructs standard study terms or generates clever micro-steps
    const prompt = chunkInput.toLowerCase();
    let steps: string[] = [];

    if (prompt.includes('essay') || prompt.includes('paper') || prompt.includes('write')) {
      steps = [
        "Jot down 3 core thesis arguments in a bullet list (15 min)",
        "Harvest 4 external citations/quotes matching the arguments (25 min)",
        "Draft the structured outline: Hook, Paragraphs, Conclusion (10 min)",
        "Write the body argument paragraphs blindly without back-editing (40 min)",
        "Review grammar and check transitions with a warm beverage (20 min)"
      ];
    } else if (prompt.includes('exam') || prompt.includes('test') || prompt.includes('study') || prompt.includes('learn')) {
      steps = [
        "Divide study guide modules into 3 small bites (10 min)",
        "Review primary definitions using Leitner card flashcards (25 min)",
        "Take a paper-and-pencil 10-minute mock blind retrieval test (15 min)",
        "Correct errors in red ink to cement the memory triggers (10 min)",
        "Implement a visual mind-map connector for difficult concepts (20 min)"
      ];
    } else if (prompt.includes('read') || prompt.includes('chapter') || prompt.includes('book')) {
      steps = [
        "Scan headings, italicized words, and chapter summaries first (5 min)",
        "Read Chapter section by section, writing 1 sentence summary for each (20 min)",
        "Explain the core concept aloud to an imaginary pupil (5 min)",
        "Solve chapter review questions or highlight gaps (15 min)"
      ];
    } else {
      // Generic breakdown
      steps = [
        `Prepare distraction-free space for: ${chunkInput} (5 min)`,
        `Isolate first micro-milestone or outline step (15 min)`,
        "Focus on executing milestone in a 25-minute Pomodoro slice (25 min)",
        "Brief review of work done & write down starting line for tomorrow (10 min)"
      ];
    }

    const compiled: SubTask[] = steps.map((s, index) => ({
      id: `st-${index}-${Date.now()}`,
      text: s,
      completed: false
    }));

    setChunkedTasks(compiled);
    setChunkInput('');
  };

  const toggleSubTask = (id: string) => {
    setChunkedTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };


  // PAGE 3: PROCRASTINATION REFLEX GAME STATE
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const scenarios = [
    {
      title: "The Silent Dread of Blank Pages",
      situation: "You open your laptop to write, but the glowing blank screen fills you with minor chest tightness. What shield do you summon?",
      options: [
        {
          text: "Write 100% pure absolute nonsense for exactly 5 minutes without deleting.",
          feedback: "✨ SAGE CRIT! Writing messy text shatters the perfectionist paralysis of the blank page. You can easily edit trash, but you can't edit nothing!",
          score: "Success!"
        },
        {
          text: "Double down on researching more references for the next 2 hours instead.",
          feedback: "⚠️ PROCRASTINATION TRAP! Researching acts as a productive-looking shield to delay the actual scary task of writing. Face the pen!",
          score: "Delayed!"
        }
      ]
    },
    {
      title: "The Looming Storm of 6 Chapters",
      situation: "You have an exam tomorrow and 6 full textbook chapters left unread. Stress is surging. How do you respond?",
      options: [
        {
          text: "Pull a coffee-fuelled all-nighter trying to read all 6 cover-to-cover.",
          feedback: "⚠️ INTENSITY FAIL! Brain memory buffers saturate after 3 hours. Sleep is crucial for memory storage. You will memorize little and feel fatigued.",
          score: "Crashed!"
        },
        {
          text: "Select only the high-value summaries and solve the quiz questions from each chapter (30 min per chapter).",
          feedback: "✨ TACTICAL TRIUMPH! Active solving targets key curriculum hotspots. You leverage 80% of results for 20% of reading fatigue.",
          score: "Passed!"
        }
      ]
    }
  ];

  // PAGE 4: RETRO FLASHCARDS STUDY STATE
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const flashcards = [
    {
      question: "What is the Leitner System?",
      answer: "A memory method using flashcard boxes. Correct answers move cards forward (spaced out less frequently). Incorrect ones return to Box 1 (reviewed daily) to exploit spaced repetition."
    },
    {
      question: "What is Active Recall?",
      answer: "A study tactic where you close the book and try to reconstruct details entirely from memory. Far superior to passive re-reading, which creates an illusion of competence."
    },
    {
      question: "What is the 5-Minute Rule?",
      answer: "If you want to procrastinate, agree to do the task for just 5 minutes. Usually, once you cross the startup friction threshold, momentum carries you to completion."
    },
    {
      question: "What is Pareto's 80/20 Principle?",
      answer: "80% of exam results derive from 20% of core concepts. Isolate key core terms first rather than memorizing every paragraph margins list."
    }
  ];

  const handleCardNext = () => {
    setCardFlipped(false);
    setTimeout(() => {
      setCardIndex(p => (p + 1) % flashcards.length);
    }, 150);
  };


  const totalPages = 5;

  return (
    <div className="bg-[#2d1b33] border-4 border-black p-4 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] select-none">
      
      {/* Decorative Ribbon Header */}
      <div className="bg-black/35 border-2 border-black p-3 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#9c27b0]/20 border-2 border-[#9c27b0] flex items-center justify-center shrink-0">
            <span className="text-sm">📖</span>
          </div>
          <div>
            <h2 className="text-base font-mono font-bold text-[#ff9800] uppercase tracking-wider">Study Spells & Tips</h2>
            <p className="text-[10px] font-mono text-gray-300">An interactive guide to ancient retro-productivity rituals</p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold bg-[#3e2731] border border-black px-2 py-0.5 text-[#ff9800]">
          PAGE {currentPage + 1} / {totalPages}
        </span>
      </div>

      {/* Book Outer container simulating pages */}
      <div className="bg-[#f0e6d2] border-4 border-[#3e2731] text-gray-900 p-4 min-h-[460px] flex flex-col justify-between relative shadow-inner">
        {/* Binder Ring emulation decor */}
        <div className="absolute top-1/2 -left-3 -translate-y-1/2 flex flex-col gap-8 pointer-events-none">
          <div className="w-4 h-6 bg-[#3e2731] rounded-l border border-black" />
          <div className="w-4 h-6 bg-[#3e2731] rounded-l border border-black" />
          <div className="w-4 h-6 bg-[#3e2731] rounded-l border border-black" />
        </div>

        {/* Content Renderers with Animating state */}
        <div className="flex-1 flex flex-col">
          
          {currentPage === 0 && (
            <div className="space-y-4 py-2 animate-fade-in">
              <div className="text-center">
                <span className="text-4xl filter drop-shadow">🧙‍♀️</span>
                <h3 className="font-mono font-extrabold text-[#9c27b0] text-sm md:text-base uppercase tracking-wider mt-2">
                  The Library of Magic Study Spells
                </h3>
                <p className="text-[10.5px] font-mono text-gray-600 uppercase font-bold tracking-tight">
                  TOME OF RETRO CONSISTENCY & ACTION
                </p>
              </div>

              <div className="bg-black/5 p-3.5 border-2 border-dashed border-[#3e2731]/30 text-xs font-mono space-y-2.5 leading-relaxed text-gray-800">
                <p className="font-semibold text-[#3e2731]">Greetings, Adventurer!</p>
                <p>Welcome to your personal Study Spellbook. Here you will find no boring theoretical essays. Instead, run real interactive ritual tools designed to conquer your schedule:</p>
                <ul className="space-y-1.5 list-disc pl-4 text-gray-700 font-semibold">
                  <li><span className="text-[#9c27b0]">Page 2:</span> Focus Timer Arcana (Your custom Pomodoro)</li>
                  <li><span className="text-[#008b8b]">Page 3:</span> Dynamic Deconstructor (Conquer overwhelming topics)</li>
                  <li><span className="text-[#b22222]">Page 4:</span> Procrastination Shields (Challenge scenario reflexes)</li>
                  <li><span className="text-[#c71585]">Page 5:</span> Wisdom Flashcards (Train memory with study secrets)</li>
                </ul>
              </div>

              <p className="text-[10px] text-gray-500 font-mono italic text-center mt-4">
                "Small efforts repeated daily trigger massive geometric level-up gains."
              </p>
            </div>
          )}

          {/* PAGE 1: POMODORO TIMER SPELL */}
          {currentPage === 1 && (
            <div className="space-y-3 py-1 animate-fade-in">
              <div className="border-b border-[#3e2731]/20 pb-2 flex items-center justify-between">
                <div>
                  <h4 className="font-mono font-extrabold text-[#9c27b0] text-sm uppercase flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#9c27b0]" /> Focus Timer spell
                  </h4>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">THE POMODORO METHOD</p>
                </div>
                <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase border-2 text-white ${timerType === 'focus' ? 'bg-[#ff1272] border-black' : 'bg-emerald-600 border-black'}`}>
                  {timerType === 'focus' ? '🔒 FOCUSING' : '☕ RECESS'}
                </span>
              </div>

              <div className="bg-[#3e2731] text-[#ff9800] p-4 text-center border-4 border-black font-pixel">
                <div className="text-4xl tracking-widest leading-none">
                  {timerMinutes.toString().padStart(2, '0')}:{timerSeconds.toString().padStart(2, '0')}
                </div>
                <div className="text-[8px] font-mono font-bold uppercase text-gray-300 mt-1">
                  {timerType === 'focus' ? '25 Minute Focus Portal' : '5 Minute Relaxation break'}
                </div>
              </div>

              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => setTimerActive(!timerActive)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold flex items-center gap-1.5 border-2 border-black cursor-pointer shadow-[2px_2px_0px_#000] transition active:translate-y-px ${
                    timerActive ? 'bg-[#ff9800] text-black' : 'bg-[#4caf50] text-[#121016]'
                  }`}
                >
                  {timerActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{timerActive ? 'PAUSE' : 'START'}</span>
                </button>
                <button
                  onClick={handleResetTimer}
                  className="px-3 py-1.5 text-xs font-mono font-bold bg-white text-gray-800 border-2 border-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#000] active:translate-y-px"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET</span>
                </button>
              </div>

              <div className="text-[11px] text-gray-700 space-y-1.5 leading-relaxed py-1 px-2.5 bg-black/5 border border-black/10">
                <p className="font-bold">✨ Ritual Instructions:</p>
                <p>Mute thy scroll feed. Commit coordinates to study tasks. When timer completes, relax thy mind without any physical tasks or reading digests.</p>
              </div>
            </div>
          )}

          {/* PAGE 2: TASK DECONSTRUCTOR */}
          {currentPage === 2 && (
            <div className="space-y-2 py-1 animate-fade-in flex-1 flex flex-col justify-between">
              <div>
                <div className="border-b border-[#3e2731]/20 pb-1.5 flex items-center justify-between">
                  <div>
                    <h4 className="font-mono font-extrabold text-[#008b8b] text-sm uppercase flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-[#008b8b]" /> Dynamic Deconstructor
                    </h4>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">Task Chunking tool</p>
                  </div>
                </div>

                <form onSubmit={handleDeconstructTask} className="mt-2.5 flex gap-1.5">
                  <input
                    type="text"
                    required
                    placeholder="e.g., Write Biology Essay, Learn Algebra Exam..."
                    value={chunkInput}
                    onChange={e => setChunkInput(e.target.value)}
                    className="flex-1 bg-white text-gray-800 border-2 border-black p-1.5 text-xs font-mono outline-none focus:ring-1 focus:ring-[#008b8b]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1 text-xs font-mono font-bold bg-[#008b8b] hover:bg-white border-2 border-black text-white hover:text-black cursor-pointer flex items-center gap-1 shadow-[2px_2px_0px_#000] shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>DECONSTRUCT</span>
                  </button>
                </form>
              </div>

              {/* Steps display list */}
              <div className="my-3 flex-1 overflow-y-auto max-h-[190px] border border-black/10 p-2 bg-black/5 space-y-1.5">
                {chunkedTasks.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-4 text-gray-500 font-mono text-xs select-none">
                    <span>🪓</span>
                    <p className="font-bold mt-1">Ready to chop tasks!</p>
                    <p className="text-[10px]">Type a daunting topic above and press Deconstruct to slice it into digestible 15-25 min bites immediately.</p>
                  </div>
                ) : (
                  chunkedTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleSubTask(task.id)}
                      className="flex items-start gap-2 p-1.5 bg-white border border-gray-300 rounded-none cursor-pointer hover:bg-emerald-50/50 transition"
                    >
                      <div className={`w-4 h-4 border-2 border-black flex items-center justify-center shrink-0 mt-0.5 ${task.completed ? 'bg-emerald-500 text-white' : 'bg-transparent'}`}>
                        {task.completed && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-[11px] font-mono leading-tight ${task.completed ? 'line-through text-gray-400 font-normal' : 'text-gray-800 font-bold'}`}>
                        {task.text}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <p className="text-[10px] text-gray-550 italic text-center font-bold">
                Why? Breaking a large task removes 90% of initiation anxiety and friction. Take baby steps!
              </p>
            </div>
          )}

          {/* PAGE 3: PROCRASTINATION CHALLENGE REFLEX */}
          {currentPage === 3 && (
            <div className="space-y-3 py-1 animate-fade-in">
              <div className="border-b border-[#3e2731]/20 pb-2">
                <h4 className="font-mono font-extrabold text-[#b22222] text-sm uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#b22222]" /> Procrastination Reflex
                </h4>
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">CHALLENGE YOUR TEMPTATION</p>
              </div>

              {selectedScenario === null ? (
                <div className="space-y-2">
                  <p className="text-xs font-mono text-gray-700 leading-normal">
                    Select a procrastination threat below. Train your mental triggers to resist lazy temptations and secure study multipliers!
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {scenarios.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedScenario(idx); setSelectedOption(null); }}
                        className="w-full text-left p-2.5 bg-white border-2 border-black hover:bg-rose-50/50 transition cursor-pointer text-xs font-mono font-bold uppercase tracking-wide text-gray-800 flex items-center justify-between shadow-[2px_2px_0px_#111]"
                      >
                        <span>{s.title}</span>
                        <ChevronRight className="w-4 h-4 text-[#b22222]" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[10px] font-bold text-[#b22222] uppercase tracking-wider">THREAT: {scenarios[selectedScenario].title}</span>
                    <button
                      onClick={() => setSelectedScenario(null)}
                      className="text-[9px] font-mono font-bold bg-[#3e2731] border border-black text-white px-1.5"
                    >
                      BACK
                    </button>
                  </div>
                  
                  <p className="text-xs font-mono leading-relaxed p-2 bg-rose-50 border border-rose-200 text-gray-800 font-bold text-center">
                    "{scenarios[selectedScenario].situation}"
                  </p>

                  <div className="space-y-2">
                    {scenarios[selectedScenario].options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => setSelectedOption(oIdx)}
                        className={`w-full text-left p-2 border-2 text-xs font-mono transition text-gray-800 ${
                          selectedOption === oIdx 
                            ? 'bg-[#3e2731] border-black text-amber-100 font-bold shadow-inner' 
                            : 'bg-white border-black hover:bg-gray-150 cursor-pointer font-semibold'
                        }`}
                      >
                        <span className="inline-block mr-1">{oIdx === 0 ? '🅰️' : '🅱️'}</span> {opt.text}
                      </button>
                    ))}
                  </div>

                  {selectedOption !== null && (
                    <div className="p-2.5 bg-black/5 border-2 border-dashed border-[#3e2731]/40 text-xs font-mono text-gray-800 leading-normal">
                      <div className="flex items-center gap-1 font-bold text-xs">
                        <Award className="w-3.5 h-3.5 text-[#ff9800]" />
                        <span>RATING: {scenarios[selectedScenario].options[selectedOption].score}</span>
                      </div>
                      <p className="mt-1 font-semibold text-[11px]">{scenarios[selectedScenario].options[selectedOption].feedback}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* PAGE 4: WISDOM RETRO FLASHCARDS */}
          {currentPage === 4 && (
            <div className="space-y-3 py-1 animate-fade-in flex-1 flex flex-col justify-between">
              <div className="border-b border-[#3e2731]/20 pb-2">
                <h4 className="font-mono font-extrabold text-[#c71585] text-sm uppercase flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#c71585]" /> Wisdom Flashcards
                </h4>
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">ACTIVE RECALL TRIVIA</p>
              </div>

              {/* CARD CONTAINER WITH FLIP ACCENT STYLE */}
              <div 
                onClick={() => setCardFlipped(!cardFlipped)}
                className="w-full h-[180px] bg-white border-4 border-black p-4 flex flex-col justify-between cursor-pointer select-none relative group overflow-hidden shadow-[3px_3px_0px_#111] bg-radial from-amber-50/20 to-white"
              >
                {/* Back card texture hint */}
                <span className="absolute top-1.5 right-2 text-[9px] font-bold tracking-tight text-gray-400 uppercase font-mono">
                  {cardFlipped ? '🙈 SHOW RUNE' : '👁️ REVEAL WISDOM'}
                </span>

                <div className="flex-1 flex items-center justify-center text-center p-2.5">
                  <AnimatePresence mode="wait">
                    {!cardFlipped ? (
                      <motion.div
                        key="front"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-1.5"
                      >
                        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest font-mono">Question {cardIndex + 1}</p>
                        <p className="text-xs md:text-sm text-gray-900 font-extrabold font-mono">
                          {flashcards[cardIndex].question}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="back"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <p className="text-emerald-600 text-[9px] uppercase font-bold tracking-widest font-mono">Wisdom Rune unlocked</p>
                        <p className="text-xs text-gray-800 font-semibold font-mono leading-relaxed">
                          {flashcards[cardIndex].answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="text-center font-mono text-[9px] text-[#c71585] font-black uppercase tracking-widest pt-2 border-t border-gray-150">
                  {cardFlipped ? "⚡ CLICK TO WRAP RUNE" : "✨ CLICK TO FLIP CARD"}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  onClick={handleCardNext}
                  className="px-3.5 py-1.5 bg-[#c71585] hover:bg-white text-white hover:text-black font-mono text-xs font-extrabold uppercase border-2 border-black cursor-pointer shadow-[2px_2px_0px_#111] active:translate-y-px"
                >
                  NEXT CARD ➔
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation within book */}
        <div className="border-t-2 border-[#3e2731]/20 pt-2.5 flex items-center justify-between select-none">
          <button
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="px-2.5 py-1 bg-[#3e2731] hover:bg-black text-[#d7c09d] hover:text-white disabled:opacity-30 border border-black text-xs font-mono font-bold flex items-center gap-1 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>LAST PAGE</span>
          </button>
          
          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, idx) => (
              <span 
                key={idx}
                className={`w-2 h-2 rounded-full border border-black ${idx === currentPage ? 'bg-[#9c27b0]' : 'bg-gray-400'}`} 
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage === totalPages - 1}
            className="px-2.5 py-1 bg-[#3e2731] hover:bg-black text-[#d7c09d] hover:text-white disabled:opacity-30 border border-black text-xs font-mono font-bold flex items-center gap-1 disabled:pointer-events-none cursor-pointer"
          >
            <span>NEXT PAGE</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
