import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  Plus,
  Bell,
  Sun,
  Moon,
  Menu,
  FileText,
  Mic,
  Kanban,
  Check,
  User,
  Settings,
  ArrowUpRight,
  Type,
} from 'lucide-react';
import {
  FontPreset,
  NoteItem,
  NotificationItem,
  PageRoute,
  ProjectBoard,
  UserProfile,
} from '../types/thinkspace';
import { FONT_PRESETS } from '../data/fontPresets';

interface TopBarProps {
  currentPage: PageRoute;
  activeNote?: NoteItem;
  user: UserProfile;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  font: FontPreset;
  onChangeFont: (font: FontPreset) => void;
  onOpenMobileNav: () => void;
  onCreateNote: () => void;
  onOpenVoiceModal: () => void;
  onNavigate: (page: PageRoute) => void;
  onSelectNote: (noteId: string) => void;
  notes: NoteItem[];
  boards: ProjectBoard[];
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkOneRead: (id: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPage,
  activeNote,
  user,
  theme,
  onToggleTheme,
  font,
  onChangeFont,
  onOpenMobileNav,
  onCreateNote,
  onOpenVoiceModal,
  onNavigate,
  onSelectNote,
  notes,
  boards,
  notifications,
  onMarkAllRead,
  onMarkOneRead,
  searchInputRef,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickCreateOpen, setQuickCreateOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [fontOpen, setFontOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const quickCreateRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const fontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (quickCreateRef.current && !quickCreateRef.current.contains(e.target as Node)) {
        setQuickCreateOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (fontRef.current && !fontRef.current.contains(e.target as Node)) {
        setFontOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const q = searchQuery.trim().toLowerCase();
  const matchedNotes = q
    ? notes.filter((n) => n.title.toLowerCase().includes(q) || n.preview.toLowerCase().includes(q)).slice(0, 4)
    : [];
  const matchedBoards = q
    ? boards.filter((b) => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)).slice(0, 2)
    : [];

  const getContextLabel = () => {
    switch (currentPage) {
      case 'dashboard':
        return `Good afternoon, ${user.firstName}`;
      case 'notes':
        return 'All Notes';
      case 'editor':
        return activeNote ? activeNote.title : 'Note Editor';
      case 'boards':
        return 'Projects & Boards';
      case 'updates':
        return "What's New";
      case 'profile':
        return 'Profile & Habits';
      case 'settings':
        return 'Workspace Preferences';
    }
  };

  return (
    <header className="h-14 shrink-0 px-4 sm:px-6 border-b border-slate-200/80 dark:border-[#1A2B4F] bg-white/90 dark:bg-[#0B152B]/92 backdrop-blur-md flex items-center justify-between gap-4 z-30">
      {/* Left: Mobile Menu + Contextual Greeting / Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileNav}
          aria-label="Open navigation sidebar"
          className="lg:hidden p-2 -ml-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h2 className="font-display font-semibold text-[15px] text-zinc-900 dark:text-zinc-100 truncate">
          {getContextLabel()}
        </h2>
      </div>

      {/* Center: Global Search */}
      <div ref={searchWrapRef} className="relative flex-1 max-w-md hidden md:block">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search notes or project boards..."
            className="w-full h-9 pl-9 pr-12 rounded-lg text-[13px] bg-slate-100/90 dark:bg-[#101C38] border border-slate-200/90 dark:border-[#1E3158] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-[#132242] focus:border-[var(--accent)] transition-colors"
          />
          <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded absolute right-2.5">
            /
          </kbd>
        </div>

        <AnimatePresence>
          {searchOpen && q.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl overflow-hidden z-50"
            >
              {matchedNotes.length === 0 && matchedBoards.length === 0 ? (
                <div className="p-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
                  No matches found for &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                <div className="p-2 space-y-2 max-h-80 overflow-y-auto">
                  {matchedNotes.length > 0 && (
                    <div>
                      <p className="px-2.5 py-1 text-[11px] font-medium text-zinc-400">Notes</p>
                      {matchedNotes.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => {
                            onSelectNote(n.id);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 truncate">
                              {n.title}
                            </p>
                            <p className="text-[11.5px] text-zinc-500 truncate">{n.category}</p>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {matchedBoards.length > 0 && (
                    <div>
                      <p className="px-2.5 py-1 text-[11px] font-medium text-zinc-400">Project Boards</p>
                      {matchedBoards.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => {
                            onNavigate('boards');
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors"
                        >
                          <span className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 truncate">
                            {b.name}
                          </span>
                          <span className="text-[11px] text-zinc-400">{b.tasks.length} tasks</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Quick Create */}
        <div ref={quickCreateRef} className="relative">
          <button
            onClick={() => setQuickCreateOpen((v) => !v)}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Create</span>
          </button>

          <AnimatePresence>
            {quickCreateOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-lg p-1.5 z-50"
              >
                <button
                  onClick={() => {
                    onCreateNote();
                    setQuickCreateOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <FileText className="w-4 h-4 text-zinc-500" />
                  <span>Blank Note</span>
                </button>
                <button
                  onClick={() => {
                    onOpenVoiceModal();
                    setQuickCreateOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Mic className="w-4 h-4 text-zinc-500" />
                  <span>Voice Capture</span>
                </button>
                <button
                  onClick={() => {
                    onNavigate('boards');
                    setQuickCreateOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Kanban className="w-4 h-4 text-zinc-500" />
                  <span>Project Board</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Font Switcher */}
        <div ref={fontRef} className="relative">
          <button
            onClick={() => setFontOpen((v) => !v)}
            aria-label="Test different fonts"
            title="Test fonts"
            className={`h-8 px-2 rounded-lg flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              fontOpen
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-display">Aa</span>
          </button>

          <AnimatePresence>
            {fontOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl p-1.5 z-50"
              >
                <div className="px-2.5 py-1.5 border-b border-zinc-100 dark:border-zinc-800 mb-1 flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    Test Typography
                  </span>
                  <span className="text-[11px] text-zinc-400">Live preview</span>
                </div>
                <div className="space-y-0.5">
                  {FONT_PRESETS.map((preset) => {
                    const active = font === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => onChangeFont(preset.id)}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] text-zinc-900 dark:text-zinc-50'
                            : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/70 text-zinc-700 dark:text-zinc-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-8 h-8 rounded-lg border border-zinc-200/80 dark:border-zinc-700/80 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-sm font-semibold shrink-0"
                            style={{ fontFamily: preset.displayFont }}
                          >
                            Aa
                          </span>
                          <div className="min-w-0">
                            <p
                              className="text-[13px] font-semibold truncate"
                              style={{ fontFamily: preset.displayFont }}
                            >
                              {preset.name}
                            </p>
                            <p
                              className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate"
                              style={{ fontFamily: preset.bodyFont }}
                            >
                              {preset.pairing}
                            </p>
                          </div>
                        </div>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Switch */}
        <button
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          className="h-8 w-8 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            className="relative h-8 w-8 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-mono font-semibold text-white flex items-center justify-center tabular-nums"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl z-50 overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
                  <span className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <button
                      onClick={onMarkAllRead}
                      className="flex items-center gap-1 text-xs font-medium hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Check className="w-3 h-3" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => onMarkOneRead(n.id)}
                      className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${
                        !n.read ? 'bg-[var(--accent-soft)]' : ''
                      }`}
                    >
                      {n.avatar && (
                        <img
                          src={n.avatar}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 truncate">
                            {n.title}
                          </p>
                          <span className="text-[11px] text-zinc-400 shrink-0 tabular-nums">{n.time}</span>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-2">{n.body}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Avatar Menu */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen((v) => !v)}
            aria-label="Open profile menu"
            className="h-8 w-8 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <img
              src={user.avatar}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl p-1.5 z-50"
              >
                <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 mb-1">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{user.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{user.role}</p>
                </div>
                <button
                  onClick={() => {
                    onNavigate('profile');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <User className="w-4 h-4 text-zinc-500" />
                  <span>Profile & Habits</span>
                </button>
                <button
                  onClick={() => {
                    onNavigate('settings');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Settings className="w-4 h-4 text-zinc-500" />
                  <span>Workspace Settings</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
