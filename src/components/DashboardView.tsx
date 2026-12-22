import React, { useState } from 'react';
import {
  Plus,
  Mic,
  ArrowRight,
  Star,
  Pin,
  Flame,
  FolderKanban,
  Lightbulb,
  AlertCircle,
  FilePlus2,
  X,
  CheckCircle2,
  Layers,
  Clock,
  Gift,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WEEKLY_ACTIVITY } from '../data/mockData';
import { NoteItem, PageRoute, ProjectBoard } from '../types/thinkspace';
import { MascotMood, ThinkspaceMascot } from './ThinkspaceMascot';

interface DashboardViewProps {
  firstName: string;
  notes: NoteItem[];
  boards: ProjectBoard[];
  streakDays: number;
  onCreateNote: (initialTitle?: string, initialBody?: string) => void;
  onStartBrainstorming: () => void;
  onSelectNote: (noteId: string) => void;
  onToggleFavorite: (noteId: string) => void;
  onTogglePin: (noteId: string) => void;
  onOpenVoiceModal: () => void;
  onSelectBoard: (boardId: string) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenNewProjectModal: () => void;
  onOpenQuickIdeaModal: () => void;
  showUpdateBanner: boolean;
  onDismissUpdateBanner: () => void;
}

const NOTE_STARTERS = [
  {
    label: 'Business concept outline',
    title: 'Business Concept Outline',
    body: 'Problem worth solving:\n\nTarget customer:\n\nWhy now & unique angle:\n',
  },
  {
    label: 'Product launch plan',
    title: 'Product Launch Plan',
    body: 'Launch goal:\n\nKey milestones:\n\nBiggest risk to watch:\n',
  },
  {
    label: 'Brainstorm spark',
    title: 'Fresh Brainstorm Spark',
    body: 'Core hunch:\n\nQuestions to explore:\n',
  },
  {
    label: 'Project next steps',
    title: 'Project Next Steps',
    body: 'What is working today:\n\nWhat needs simplifying:\n',
  },
];

type DashboardTab = 'all' | 'ideas' | 'projects';

export const DashboardView: React.FC<DashboardViewProps> = ({
  firstName,
  notes,
  boards,
  streakDays,
  onCreateNote,
  onStartBrainstorming,
  onSelectNote,
  onToggleFavorite,
  onTogglePin,
  onOpenVoiceModal,
  onSelectBoard,
  onNavigate,
  onOpenNewProjectModal,
  onOpenQuickIdeaModal,
  showUpdateBanner,
  onDismissUpdateBanner,
}) => {
  const [ideaInput, setIdeaInput] = useState('');
  const [weeklyDays, setWeeklyDays] = useState(WEEKLY_ACTIVITY);
  const [activeTab, setActiveTab] = useState<DashboardTab>('all');
  const [pipMood, setPipMood] = useState<MascotMood>('happy');

  const triggerPipCelebrate = () => {
    setPipMood('celebrate');
    window.setTimeout(() => setPipMood('happy'), 2200);
  };

  const pinnedNotes = notes.filter((n) => n.isPinned);
  const featuredPinned = pinnedNotes[0] || notes[0];
  const secondaryPinned = pinnedNotes.slice(1, 3);
  const recentNotes = notes.slice(0, 5);
  const brainstormNotes = notes.filter((n) => n.isBrainstorm || n.noteType === 'brainstorm').slice(0, 4);
  const attentionBoards = boards.filter((b) => b.needsAttention);
  const totalIdeasDeveloped = notes.reduce((acc, n) => acc + (n.ideasDevelopedCount || 1), 0);

  const handleStartNoteFromSketchpad = (customTitle?: string, customBody?: string) => {
    const raw = (customBody ?? ideaInput).trim();
    if (!raw) return;
    const derivedTitle =
      customTitle || raw.split(/[.!?\n]/)[0].slice(0, 48).trim() || 'Captured Note';
    setIdeaInput('');
    onCreateNote(derivedTitle, raw);
  };

  const toggleDayCheck = (index: number) => {
    setWeeklyDays((prev) =>
      prev.map((d, i) => (i === index ? { ...d, active: !d.active, notes: d.active ? 0 : Math.max(1, d.notes) } : d))
    );
    triggerPipCelebrate();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-28 space-y-8">
      {/* What's New Announcement Strip */}
      <AnimatePresence>
        {showUpdateBanner && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-50 via-white to-indigo-50/70 dark:from-[#1B1233] dark:via-[#0E1A33] dark:to-[#241335] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ThinkspaceMascot mood="spark" size={44} className="shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-pink-700 dark:text-pink-300 flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  <span>New Drop · Smart Voice Chapters &amp; Visual Branching</span>
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 truncate">
                  Pip brought new studio tools and visual drops to explore.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNavigate('updates')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                See What&apos;s New
              </button>
              <button
                onClick={onDismissUpdateBanner}
                aria-label="Dismiss update banner"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* A. Playful Studio Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-[#243966] bg-gradient-to-br from-white via-slate-50/80 to-pink-50/80 dark:from-[#0F1E3D] dark:via-[#0B152B] dark:to-[#1F1336] p-7 sm:p-10 shadow-xs">
        {/* Soft Multi-Layered Ambient Visual Elements */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.06, 1], opacity: [0.22, 0.3, 0.22] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full opacity-15 dark:opacity-20 blur-3xl bg-pink-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.045]"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                Hey <span className="font-semibold text-zinc-900 dark:text-white">{firstName}</span>
                <span className="mx-2 text-zinc-300 dark:text-zinc-600">·</span>
                <span style={{ color: 'var(--accent)' }}>Creative Workshop</span>
              </p>
            </div>

            <h1 className="font-display text-3xl sm:text-[42px] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.12] text-balance">
              Turn loose sparks into real projects.
            </h1>

            <p className="text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg">
              Capture messy notes, bounce thoughts with Pip, and watch ideas grow into launchable boards.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onCreateNote()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-white shadow-sm hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-150 whitespace-nowrap"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Plus className="w-4 h-4" />
                Create New Note
              </button>

              <button
                onClick={onStartBrainstorming}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold border border-slate-200 dark:border-[#243966] bg-white/90 dark:bg-[#091124]/90 text-slate-800 dark:text-slate-100 hover:border-[var(--accent-border)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-150 whitespace-nowrap"
              >
                <Lightbulb className="w-4 h-4 text-pink-400" />
                Sketch an Idea
              </button>
            </div>
          </div>

          {/* Right Interactive Pipeline Visual + Pip Companion */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/85 dark:border-[#20345E] bg-white/85 dark:bg-[#080F20]/90 backdrop-blur-md p-5 space-y-3.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <ThinkspaceMascot mood={pipMood} size={46} label="Pip companion" />
                  <div>
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100 block">
                      Studio Pulse
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 tabular-nums">
                      {notes.length} notes · {boards.length} boards
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    step: '01. Featured Concept',
                    detail: featuredPinned?.title || 'Micro-SaaS Subscription Radar',
                    meta: 'Open note',
                    onClick: () => featuredPinned && onSelectNote(featuredPinned.id),
                  },
                  {
                    step: '02. In-Note AI Feedback',
                    detail: (notes[1] || notes[0])?.title || 'Draft Note',
                    meta: `${totalIdeasDeveloped} ideas`,
                    highlight: true,
                    onClick: () => {
                      const target = notes[1] || notes[0];
                      if (target) onSelectNote(target.id);
                    },
                  },
                  {
                    step: '03. Active Launch Board',
                    detail: boards[0]?.name || 'Thinkspace 2.0 Launch',
                    meta: `${boards[0]?.tasks.length || 0} tasks`,
                    onClick: () => boards[0] && onSelectBoard(boards[0].id),
                  },
                ].map((stage) => (
                  <button
                    key={stage.step}
                    onClick={stage.onClick}
                    className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50/90 dark:bg-[#101C38] border border-slate-200/70 dark:border-[#1D3056] hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-all duration-150 group"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-zinc-400">{stage.step}</p>
                      <p className="text-[13px] font-medium text-zinc-800 dark:text-zinc-100 truncate group-hover:text-[var(--accent)] transition-colors">
                        {stage.detail}
                      </p>
                    </div>
                    <span
                      className="text-[11px] font-mono shrink-0 tabular-nums"
                      style={{ color: stage.highlight ? 'var(--accent)' : undefined }}
                    >
                      {stage.meta}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Quick Note Capture */}
      <section className="rounded-2xl border border-[var(--accent-border)] bg-gradient-to-b from-white to-slate-50/60 dark:from-[#0F1E3D] dark:to-[#0A1328] p-6 sm:p-7 space-y-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xs"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Idea Sketchpad
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Jot down a rough spark and open it in a note — in-note AI reviews right inside the editor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('notes')}
              className="text-xs font-semibold hover:underline whitespace-nowrap"
              style={{ color: 'var(--accent)' }}
            >
              Browse All Notes
            </button>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleStartNoteFromSketchpad();
          }}
          className="space-y-3"
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              placeholder="Write a spark, outline, or question to open in a note..."
              className="flex-1 h-12 px-4 rounded-xl text-[14.5px] bg-white dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <button
              type="submit"
              disabled={!ideaInput.trim()}
              className="h-12 px-5 rounded-xl text-sm font-medium text-white inline-flex items-center justify-center gap-2 disabled:opacity-45 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <FilePlus2 className="w-4 h-4" />
              Open in Note
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11.5px] text-slate-400 mr-1">Starter notes:</span>
            {NOTE_STARTERS.map((starter) => (
              <button
                key={starter.label}
                type="button"
                onClick={() => handleStartNoteFromSketchpad(starter.title, starter.body)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#132242] text-slate-700 dark:text-slate-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] active:scale-[0.98] transition-all text-left"
              >
                {starter.label}
              </button>
            ))}
          </div>
        </form>
      </section>

      {/* Quick Creation Actions */}
      <section aria-label="Quick Actions" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: 'Create a Note',
            sub: 'Blank canvas with Note AI',
            icon: <Plus className="w-4 h-4" />,
            action: () => onCreateNote(),
          },
          {
            label: 'Capture an Idea',
            sub: 'Fast thought modal',
            icon: <Lightbulb className="w-4 h-4" />,
            action: onOpenQuickIdeaModal,
          },
          {
            label: 'Start a Project',
            sub: 'New Kanban board',
            icon: <FolderKanban className="w-4 h-4" />,
            action: onOpenNewProjectModal,
          },
          {
            label: 'Record Voice Note',
            sub: 'Speak & transcribe',
            icon: <Mic className="w-4 h-4" />,
            action: onOpenVoiceModal,
          },
        ].map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="group bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] hover:border-[var(--accent-border)] hover:-translate-y-0.5 hover:shadow-sm rounded-xl p-3.5 text-left transition-all duration-150 flex items-center gap-3 active:translate-y-0"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#132242] group-hover:bg-[var(--accent-soft)] text-slate-600 dark:text-slate-300 group-hover:text-[var(--accent)] flex items-center justify-center shrink-0 transition-colors">
              {item.icon}
            </div>
            <div className="min-w-0">
              <p className="font-display text-[13px] font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {item.label}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{item.sub}</p>
            </div>
          </button>
        ))}
      </section>

      {/* C. My Creative Workspace with Smooth View Switcher */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              My Creative Workspace
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Featured pinned notes, active projects, and recently developed ideas
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F]">
            {(
              [
                { id: 'all', label: 'Overview' },
                { id: 'ideas', label: 'Pinned & Ideas' },
                { id: 'projects', label: 'Projects' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-50 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Spotlight & Ideas Row */}
            {(activeTab === 'all' || activeTab === 'ideas') && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Featured Pinned Note Card */}
                {featuredPinned && (
                  <div
                    onClick={() => onSelectNote(featuredPinned.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') onSelectNote(featuredPinned.id);
                    }}
                    className="lg:col-span-7 relative overflow-hidden bg-gradient-to-br from-white to-pink-50/60 dark:from-[#132242] dark:to-[#0C162D] border border-slate-200/90 dark:border-[#20345E] hover:border-[var(--accent-border)] hover:-translate-y-0.5 hover:shadow-md rounded-2xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-200 group"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <Pin className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                          <span className="font-semibold text-zinc-800 dark:text-zinc-200">Featured Pinned Note</span>
                          <span aria-hidden="true">·</span>
                          <span>{featuredPinned.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{featuredPinned.updatedAt}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onTogglePin(featuredPinned.id);
                            }}
                            title="Unpin note"
                            className="p-1.5 rounded-lg text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(featuredPinned.id);
                            }}
                            title="Toggle star"
                            className={`p-1.5 rounded-lg transition-colors ${
                              featuredPinned.isFavorite
                                ? 'text-amber-500'
                                : 'text-zinc-400 hover:text-amber-500'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5" fill={featuredPinned.isFavorite ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-[var(--accent)] transition-colors">
                        {featuredPinned.title}
                      </h3>
                      <p className="text-[14.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {featuredPinned.preview}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
                      <span className="tabular-nums">
                        {featuredPinned.blocks.length} blocks · {featuredPinned.ideasDevelopedCount || 1} AI iterations
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] transition-colors">
                        Open in Editor <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                )}

                {/* Right Column: Recently Developed Ideas */}
                <div className="lg:col-span-5 bg-white dark:bg-[#0E1A33] border border-slate-200/90 dark:border-[#1A2B4F] rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        Recently Developed Ideas
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
                        {brainstormNotes.length + secondaryPinned.length}
                      </span>
                    </div>

                    <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                      {[...secondaryPinned, ...brainstormNotes]
                        .filter((item, idx, arr) => arr.findIndex((x) => x.id === item.id) === idx)
                        .slice(0, 4)
                        .map((note) => (
                          <button
                            key={note.id}
                            onClick={() => onSelectNote(note.id)}
                            className="w-full py-3 first:pt-1 last:pb-1 text-left flex items-start justify-between gap-3 group"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                                <span
                                  className="w-1.5 h-1.5 rounded-full shrink-0"
                                  style={{ backgroundColor: note.colorDot }}
                                />
                                <span>{note.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{note.updatedAt}</span>
                              </div>
                              <p className="font-display font-medium text-[13.5px] text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] truncate mt-0.5 transition-colors">
                                {note.title}
                              </p>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 mt-2 shrink-0 transition-all" />
                          </button>
                        ))}
                    </div>
                  </div>

                  <button
                    onClick={onOpenQuickIdeaModal}
                    className="w-full py-2.5 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                  >
                    + Capture Quick Idea
                  </button>
                </div>
              </div>
            )}

            {/* Recent Activity & Projects Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Recent Activity */}
              {(activeTab === 'all' || activeTab === 'ideas') && (
                <div
                  className={`${
                    activeTab === 'ideas' ? 'lg:col-span-12' : 'lg:col-span-6'
                  } bg-white dark:bg-[#0E1A33] border border-slate-200/90 dark:border-[#1A2B4F] rounded-2xl p-5 sm:p-6 space-y-3`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-zinc-400" />
                      Recent Activity
                    </h3>
                    <button
                      onClick={() => onNavigate('notes')}
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      All notes
                    </button>
                  </div>

                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                    {recentNotes.map((note) => (
                      <div
                        key={note.id}
                        onClick={() => onSelectNote(note.id)}
                        className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 cursor-pointer group hover:px-2 -mx-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-all"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: note.colorDot }}
                            />
                            <h4 className="font-display font-medium text-[14px] text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] truncate transition-colors">
                              {note.title}
                            </h4>
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5 pl-4.5">
                            {note.preview}
                          </p>
                        </div>

                        <span className="text-[11px] font-mono text-zinc-400 tabular-nums shrink-0">
                          {note.updatedAt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Interactive Projects */}
              {(activeTab === 'all' || activeTab === 'projects') && (
                <div className={`${activeTab === 'projects' ? 'lg:col-span-12' : 'lg:col-span-6'} space-y-4`}>
                  <div className="bg-white dark:bg-[#0E1A33] border border-slate-200/90 dark:border-[#1A2B4F] rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <FolderKanban className="w-4 h-4 text-pink-500" />
                        Active Projects
                      </h3>
                      <button
                        onClick={onOpenNewProjectModal}
                        className="text-xs font-medium hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        + New Project
                      </button>
                    </div>

                    <div className={`grid gap-3 ${activeTab === 'projects' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                      {boards.slice(0, activeTab === 'projects' ? boards.length : 2).map((board) => {
                        const total = board.tasks.length;
                        const done = board.tasks.filter((t) => t.status === 'completed').length;
                        const pct = total === 0 ? 0 : Math.round((done / total) * 100);
                        return (
                          <button
                            key={board.id}
                            onClick={() => onSelectBoard(board.id)}
                            className="w-full text-left p-4 rounded-xl bg-slate-50/90 dark:bg-[#0B152B] border border-slate-200/70 dark:border-[#1D3056] hover:border-[var(--accent-border)] hover:-translate-y-0.5 hover:shadow-xs transition-all duration-150 group"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] transition-colors">
                                {board.name}
                              </span>
                              <span className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-300 tabular-nums">
                                {pct}%
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1">
                              {board.description}
                            </p>
                            <div className="mt-3 flex items-center gap-3">
                              <div className="flex-1 h-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: board.accentColor }}
                                />
                              </div>
                              <span className="text-[11px] font-mono text-zinc-400 tabular-nums shrink-0">
                                {done}/{total}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {attentionBoards.length > 0 && (
                    <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Needs Attention</span>
                      </div>
                      <div className="space-y-2">
                        {attentionBoards.map((board) => (
                          <button
                            key={board.id}
                            onClick={() => onSelectBoard(board.id)}
                            className="w-full text-left flex items-center justify-between gap-3 text-xs hover:underline text-zinc-800 dark:text-zinc-200"
                          >
                            <span className="truncate">
                              <strong className="font-medium">{board.name}:</strong>{' '}
                              <span className="text-zinc-600 dark:text-zinc-400">
                                {board.attentionNote || 'Milestone tasks require review.'}
                              </span>
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* D. Secondary Productivity Overview */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Notes Created</p>
              <p className="mt-1 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 tabular-nums">
                {notes.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Active Projects</p>
              <p className="mt-1 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 tabular-nums">
                {boards.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Ideas Developed</p>
              <p className="mt-1 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 tabular-nums">
                {totalIdeasDeveloped}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Creation Streak</p>
              <p className="mt-1 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-1.5 tabular-nums">
                <Flame className="w-4 h-4 text-pink-500" />
                {streakDays}d
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t lg:border-t-0 lg:border-l pt-4 lg:pt-0 lg:pl-6 border-slate-100 dark:border-[#1A2B4F]">
            <div className="space-y-1">
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Weekly Creative Activity</p>
              <p className="text-[11px] text-zinc-400 tabular-nums">
                {weeklyDays.reduce((s, d) => s + d.notes, 0)} sessions logged
              </p>
            </div>
            <div className="flex items-end gap-1.5 h-10">
              {weeklyDays.map((d, idx) => (
                <button
                  key={d.day}
                  onClick={() => toggleDayCheck(idx)}
                  title={`${d.day}: ${d.notes} creative notes`}
                  className="flex flex-col items-center gap-1 group"
                >
                  <motion.span
                    initial={{ height: 6 }}
                    animate={{ height: Math.max(6, d.notes * 7) }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-3 rounded-xs"
                    style={{
                      backgroundColor: d.active ? 'var(--accent)' : 'rgba(161,161,170,0.3)',
                    }}
                  />
                  <span className="text-[10px] text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200">
                    {d.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
