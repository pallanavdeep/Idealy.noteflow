import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  Lightbulb,
  FolderKanban,
  Mic,
  MoreHorizontal,
  Plus,
  Gift,
  LayoutDashboard,
  X,
} from 'lucide-react';
import { PageRoute } from '../types/thinkspace';

interface FloatingCreationBarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onCreateNewNote: () => void;
  onOpenQuickIdea: () => void;
  onOpenNewProject: () => void;
  onOpenVoiceNote: () => void;
  onStartBrainstorm: () => void;
}

export const FloatingCreationBar: React.FC<FloatingCreationBarProps> = ({
  currentPage,
  onNavigate,
  onCreateNewNote,
  onOpenQuickIdea,
  onOpenNewProject,
  onOpenVoiceNote,
  onStartBrainstorm,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileCreateOpen, setMobileCreateOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const moreActions = [
    {
      label: 'Brainstorm Note',
      desc: 'Guided note canvas with Note AI',
      icon: <FileText className="w-4 h-4" />,
      action: () => {
        onStartBrainstorm();
        setMoreOpen(false);
      },
    },
    {
      label: "What's New",
      desc: 'Latest features & drops',
      icon: <Gift className="w-4 h-4" />,
      action: () => {
        onNavigate('updates');
        setMoreOpen(false);
      },
    },
  ];

  return (
    <>
      {/* Desktop Floating Creation Dock */}
      <div
        ref={moreRef}
        className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 p-1.5 rounded-2xl bg-white/92 dark:bg-[#0B152B]/94 backdrop-blur-xl border border-slate-200/90 dark:border-[#243966] shadow-[0_16px_40px_-10px_rgba(15,27,61,0.18)] dark:shadow-[0_18px_44px_-10px_rgba(2,6,23,0.75)]"
      >
        {/* Expandable More Menu */}
        <AnimatePresence>
          {moreOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-full right-0 mb-2.5 w-60 rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-1.5"
            >
              <p className="px-2.5 py-1 text-[11px] font-medium text-zinc-400">More Creation Workflows</p>
              {moreActions.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 bg-[var(--accent-soft)]"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{item.desc}</p>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Action: New Note */}
        <button
          onClick={onCreateNewNote}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-medium text-white shadow-xs hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Note</span>
        </button>

        <div className="w-px h-5 bg-zinc-200/90 dark:bg-zinc-700/70 mx-0.5" />

        {/* New Idea */}
        <button
          onClick={onOpenQuickIdea}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
        >
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>New Idea</span>
        </button>

        {/* New Project */}
        <button
          onClick={onOpenNewProject}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
        >
          <FolderKanban className="w-3.5 h-3.5 text-pink-500" />
          <span>New Project</span>
        </button>

        {/* Voice Note */}
        <button
          onClick={onOpenVoiceNote}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
        >
          <Mic className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          <span>Voice Note</span>
        </button>

        {/* More */}
        <button
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-xl text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
            moreOpen
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          <MoreHorizontal className="w-4 h-4" />
          <span>More</span>
        </button>
      </div>

      {/* Mobile Expandable Creation Sheet */}
      <AnimatePresence>
        {mobileCreateOpen && (
          <div className="md:hidden fixed inset-0 z-40 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileCreateOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[calc(100%-2rem)] max-w-sm mb-20 rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between px-2 py-1">
                <span className="font-display text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Quick Create
                </span>
                <button
                  onClick={() => setMobileCreateOpen(false)}
                  aria-label="Close creation menu"
                  className="p-1 text-zinc-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    label: 'New Note',
                    icon: <FileText className="w-4 h-4" />,
                    action: () => {
                      setMobileCreateOpen(false);
                      onCreateNewNote();
                    },
                  },
                  {
                    label: 'New Idea',
                    icon: <Lightbulb className="w-4 h-4 text-amber-500" />,
                    action: () => {
                      setMobileCreateOpen(false);
                      onOpenQuickIdea();
                    },
                  },
                  {
                    label: 'New Project',
                    icon: <FolderKanban className="w-4 h-4 text-pink-500" />,
                    action: () => {
                      setMobileCreateOpen(false);
                      onOpenNewProject();
                    },
                  },
                  {
                    label: 'Voice Note',
                    icon: <Mic className="w-4 h-4" style={{ color: 'var(--accent)' }} />,
                    action: () => {
                      setMobileCreateOpen(false);
                      onOpenVoiceNote();
                    },
                  },
                ].map((act) => (
                  <button
                    key={act.label}
                    onClick={act.action}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-100 active:scale-[0.98] transition-transform"
                  >
                    {act.icon}
                    <span>{act.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Fixed Bottom Navigation + Central Plus Button */}
      <nav
        aria-label="Mobile Creation & Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0B152B]/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-[#1A2B4F] px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around"
      >
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center justify-center min-w-[54px] min-h-[44px] rounded-xl text-[10.5px] font-medium transition-colors ${
            currentPage === 'dashboard' ? 'text-[var(--accent)]' : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => onNavigate('notes')}
          className={`flex flex-col items-center justify-center min-w-[54px] min-h-[44px] rounded-xl text-[10.5px] font-medium transition-colors ${
            currentPage === 'notes' || currentPage === 'editor'
              ? 'text-[var(--accent)]'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          <FileText className="w-4 h-4 mb-0.5" />
          <span>Notes</span>
        </button>

        {/* Central Elevated Plus Button */}
        <button
          onClick={() => setMobileCreateOpen((v) => !v)}
          aria-label="Create new content"
          className="w-12 h-12 -mt-5 rounded-2xl text-white shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <motion.span
            animate={{ rotate: mobileCreateOpen ? 45 : 0 }}
            transition={{ duration: 0.16 }}
            className="flex items-center justify-center"
          >
            <Plus className="w-5 h-5" />
          </motion.span>
        </button>

        <button
          onClick={() => onNavigate('boards')}
          className={`flex flex-col items-center justify-center min-w-[54px] min-h-[44px] rounded-xl text-[10.5px] font-medium transition-colors ${
            currentPage === 'boards' ? 'text-[var(--accent)]' : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          <FolderKanban className="w-4 h-4 mb-0.5" />
          <span>Boards</span>
        </button>

        <button
          onClick={() => onNavigate('updates')}
          className={`flex flex-col items-center justify-center min-w-[54px] min-h-[44px] rounded-xl text-[10.5px] font-medium transition-colors ${
            currentPage === 'updates' ? 'text-[var(--accent)]' : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          <Gift className="w-4 h-4 mb-0.5" />
          <span>Updates</span>
        </button>
      </nav>
    </>
  );
};
