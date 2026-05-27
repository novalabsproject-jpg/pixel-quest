import React, { useState } from 'react';
import { NoteScroll } from '../types';
import { Search, BookOpen, Feather, Lock, Eye, Plus, Trash2, ShieldCheck } from 'lucide-react';

interface LibraryOfNotesProps {
  scrolls: NoteScroll[];
  monarchLevel: number;
  currentUser: string | null;
  onCompleteNote?: (id: string, reward: { xp: number; crystals: number }) => void;
  key?: React.Key;
}

export default function LibraryOfNotes({ scrolls: initialScrolls, monarchLevel, currentUser, onCompleteNote }: LibraryOfNotesProps) {
  const [scrollList, setScrollList] = useState<NoteScroll[]>(() => {
    const key = currentUser ? `pixel_quest_notes_${currentUser}` : 'pixel_quest_notes_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    // Brand new logged-in account starts completely empty as requested!
    if (currentUser) {
      return [];
    }
    return initialScrolls;
  });

  const [selectedScroll, setSelectedScroll] = useState<NoteScroll | null>(() => {
    const key = currentUser ? `pixel_quest_notes_${currentUser}` : 'pixel_quest_notes_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) return parsed[0];
      } catch (e) {}
    }
    if (currentUser) {
      return null;
    }
    return initialScrolls && initialScrolls.length > 0 ? initialScrolls[0] : null;
  });

  // Sync to localStorage
  React.useEffect(() => {
    const key = currentUser ? `pixel_quest_notes_${currentUser}` : 'pixel_quest_notes_guest';
    localStorage.setItem(key, JSON.stringify(scrollList));
  }, [scrollList, currentUser]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Input for adding a new scribed note (structure support)
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<NoteScroll['category']>('Alchemy');
  const [newContent, setNewContent] = useState('');
  const [newLevel, setNewLevel] = useState(1);
  const [scribeMode, setScribeMode] = useState(false);

  // Filter Categories
  const categories: string[] = ['All', 'Alchemy', 'Astronomy', 'History', 'Runes', 'Herbalism', 'Statecraft'];

  const filteredScrolls = scrollList.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleScribeNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newScroll: NoteScroll = {
      id: `scroll-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      content: newContent,
      levelRequired: newLevel,
      isUnlocked: monarchLevel >= newLevel,
      dateDiscovered: new Date().toISOString().split('T')[0]
    };

    setScrollList(prev => [newScroll, ...prev]);
    setSelectedScroll(newScroll);
    setNewTitle('');
    setNewContent('');
    setNewLevel(1);
    setScribeMode(false);
  };

  const handleDeleteScroll = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = scrollList.filter(s => s.id !== id);
    setScrollList(updated);
    if (selectedScroll?.id === id) {
      setSelectedScroll(updated[0] || null);
    }
  };

  const handleCompleteScroll = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const scroll = scrollList.find(s => s.id === id);
    if (!scroll) return;

    if (onCompleteNote) {
      onCompleteNote(id, { xp: 150, crystals: 4 });
    }

    const updated = scrollList.filter(s => s.id !== id);
    setScrollList(updated);
    if (selectedScroll?.id === id) {
      setSelectedScroll(updated[0] || null);
    }
  };

  return (
    <div className="bg-[#5d4037] border-4 border-black text-[#d7c09d] p-5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]" id="scroll-library-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-black/30 pb-3 mb-4 gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-[#ff9800]" />
          <div>
            <h2 className="text-xl font-mono font-bold text-white uppercase tracking-wider">Study Notes Library</h2>
            <p className="text-[10px] font-mono text-[#d7c09d]/80">Write, organize, and reference your personal study notes</p>
          </div>
        </div>
        <button
          onClick={() => setScribeMode(!scribeMode)}
          className="pixel-button bg-[#ff9800] hover:bg-white border-2 border-black text-black px-3 py-1 font-mono text-xs font-bold flex items-center gap-2"
        >
          <Feather className="w-4 h-4 text-black" />
          {scribeMode ? 'Cancel Form' : 'Add Note'}
        </button>
      </div>

      {scribeMode && (
        <form onSubmit={handleScribeNote} className="bg-[#3e2731] p-4 border-2 border-[#ff9800] mb-4 rounded-none">
          <h3 className="text-sm font-mono text-[#ff9800] mb-3 uppercase tracking-wider flex items-center gap-2">
            <Feather className="w-4 h-4" /> Add New Study Note
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <div>
              <label className="block text-[11px] font-mono text-[#d7c09d] uppercase mb-1">Note Title</label>
              <input
                type="text"
                placeholder="e.g. Codex of Fire Elements..."
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                className="w-full bg-[#1a1a2e ] bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#d7c09d] uppercase mb-1">Note Category</label>
              <select
                value={newCategory}
                onChange={e => setNewCategory(e.target.value as NoteScroll['category'])}
                className="w-full bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800] focus:outline-none"
              >
                {categories.slice(1).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#d7c09d] uppercase mb-1">Unlock Level Required</label>
              <input
                type="number"
                min="1"
                max="10"
                value={newLevel}
                onChange={e => setNewLevel(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800] focus:outline-none"
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="block text-[11px] font-mono text-[#d7c09d] uppercase mb-1">Note Content & Key takeaway</label>
            <textarea
              rows={3}
              placeholder="Write your formulas, study strategies, or key notes..."
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              className="w-full bg-[#1a1a2e] text-white border-2 border-black p-2 font-mono text-sm focus:border-[#ff9800] focus:outline-none resize-none"
              required
            />
          </div>
          <div className="flex justify-end gap-3 text-sm font-mono">
            <button
              type="button"
              onClick={() => setScribeMode(false)}
              className="px-4 py-1.5 bg-black text-[#d7c09d] border-2 border-black hover:bg-[#1a1a2e] font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#ff9800] text-black font-bold border-2 border-black"
            >
              Save Note
            </button>
          </div>
        </form>
      )}

      {/* Main Panel layout with Sidebar and Reading pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Scroll Selector Sidebar */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {/* Filters & Search */}
          <div className="bg-[#3e2731] p-2 border-2 border-black flex flex-col gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[#d7c09d]/70 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-[#1a1a2e] text-white pl-9 pr-3 py-1.5 font-mono text-xs border-2 border-black focus:border-[#ff9800] focus:outline-none"
              />
            </div>
            
            {/* Horizontal filter chips */}
            <div className="flex flex-wrap gap-1 mt-1">
              {categories.map(c => (
                <button
                  key={c}
                  onClick={() => setCategoryFilter(c)}
                  className={`px-2 py-0.5 font-mono text-[10px] transition duration-75 border-2 ${
                    categoryFilter === c
                      ? 'bg-[#ff9800] border-black text-black font-bold'
                      : 'bg-[#1a1a2e] border-black text-[#d7c09d] hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* List of scrolls */}
          <div className="max-h-[350px] overflow-y-auto flex flex-col gap-2 pr-1">
            {filteredScrolls.length === 0 ? (
              <p className="text-center font-pixel text-[#d7c09d]/60 text-md py-6">No study notes found matching your search term.</p>
            ) : (
              filteredScrolls.map(scroll => {
                const isDiscovered = monarchLevel >= scroll.levelRequired;
                const isSelected = selectedScroll?.id === scroll.id;

                // Color mappings mapping precisely to requirements
                const categoryColors: Record<string, string> = {
                  'Alchemy': '#ff9800',
                  'Astronomy': '#2196f3',
                  'Herbalism': '#4caf50',
                  'History': '#9c27b0',
                  'Runes': '#ff5722',
                  'Statecraft': '#e91e63'
                };
                const col = categoryColors[scroll.category] || '#ff9800';

                return (
                  <div
                    key={scroll.id}
                    onClick={() => setSelectedScroll(scroll)}
                    className="p-1 cursor-pointer transition duration-75"
                  >
                    <div 
                      className={`p-2.5 border-4 flex justify-between items-center relative ${
                        isSelected
                          ? 'bg-[#3e2731] border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                          : 'bg-black/40 border-black/60 hover:bg-black/60'
                      }`}
                      style={{ borderLeftColor: col }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 flex items-center justify-center border ${
                          isSelected ? 'border-amber-500/50 text-[#ff9800]' : 'border-black/50 text-gray-500'
                        }`}>
                          {isDiscovered ? <Feather className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </div>
                        <div>
                          <h4 className="font-mono text-xs text-white font-bold tracking-tight">
                            {scroll.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span 
                              className="text-[10px] font-mono uppercase px-1 text-white font-bold"
                              style={{ backgroundColor: col }}
                            >
                              {scroll.category}
                            </span>
                            <span className={`text-[10px] font-pixel font-bold ${isDiscovered ? 'text-[#4caf50]' : 'text-rose-400'}`}>
                              {isDiscovered ? '✓ Unlocked' : `Req Lvl ${scroll.levelRequired}`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleDeleteScroll(scroll.id, e)}
                        className="text-[#d7c09d]/50 hover:text-rose-500 p-1 transition"
                        title="Delete Note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Current Scroll Reading Pane */}
        <div className="lg:col-span-7">
          {selectedScroll ? (
            <div className="border-4 border-black bg-[#d7c09d] text-[#3e2731] p-6 min-h-[300px] relative flex flex-col justify-between shadow-[4px_4px_0_0_rgba(0,0,0,0.5)]">
              {/* Torn parchment decoration */}
              <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(to_right,transparent_10%,rgba(0,0,0,0.05)_10%,rgba(0,0,0,0.05)_20%,transparent_20%)]" />

              <div>
                {/* Header of scroll */}
                <div className="flex justify-between items-center border-b-2 border-[#3e2731]/20 pb-3 mb-4 flex-wrap gap-2">
                  <div>
                    <span className="text-xs font-mono text-[#3e2731]/80 font-bold uppercase tracking-wider">
                      CATEGORY: {selectedScroll.category.toUpperCase()}
                    </span>
                    <h3 className="text-lg font-mono font-bold text-[#3e2731] mt-1 leading-tight">
                      {selectedScroll.title}
                    </h3>
                  </div>
                  <div className="p-1 px-2 border-2 border-black bg-[#3e2731]/10 font-mono text-xs text-[#3e2731]/80 uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#3e2731]/80" />
                    {selectedScroll.dateDiscovered}
                  </div>
                </div>

                {/* Content area */}
                <div className="relative">
                  <span className="text-3xl text-[#3e2731]/30 font-serif absolute -top-2 -left-2 select-none">“</span>
                  <p className="font-serif italic text-sm text-[#3e2731] leading-relaxed px-5 py-2">
                    {selectedScroll.content}
                  </p>
                </div>

                {/* Master Note button */}
                {monarchLevel >= selectedScroll.levelRequired && (
                  <div className="mt-4 pt-1 mb-2 flex justify-end">
                    <button
                      onClick={(e) => handleCompleteScroll(selectedScroll.id, e)}
                      className="px-3 py-1.5 bg-[#4caf50] hover:bg-emerald-500 text-white font-mono font-bold text-xs border-2 border-black tracking-wide cursor-pointer transition select-none flex items-center gap-1.5"
                    >
                      ✓ Master & Complete Note (+150 XP, +4 💎)
                    </button>
                  </div>
                )}
              </div>

              {/* Wisdom Footer lock warning */}
              <div className="mt-6 border-t border-[#3e2731]/20 pt-3 flex items-center justify-between text-[10px] font-mono text-[#3e2731]/70">
                <span>Note ID: {selectedScroll.id.substring(0, 10)}</span>
                {monarchLevel < selectedScroll.levelRequired ? (
                  <span className="text-rose-700 flex items-center gap-1 font-bold">
                    <Lock className="w-3.5 h-3.5" /> Requires Level {selectedScroll.levelRequired} to unlock
                  </span>
                ) : (
                  <span className="text-emerald-850 font-bold">✓ Unlocked: Study Note Active</span>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-black/30 border-4 border-dashed border-[#5d4037]/60 rounded-none h-full min-h-[300px] flex items-center justify-center">
              <div className="text-center font-pixel text-[#d7c09d]/40 text-lg">
                <BookOpen className="w-10 h-10 mx-auto mb-2 text-[#d7c09d]/30" />
                Select a study note from the list on the left to read its full content.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
