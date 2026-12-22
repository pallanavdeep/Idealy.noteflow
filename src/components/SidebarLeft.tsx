import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  FileText,
  Kanban,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Plus,
  Star,
  Clock,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Flame,
  X,
  Gift,
} from 'lucide-react';
import { FolderItem, NoteItem, PageRoute, UserProfile, WorkspacePreferences } from '../types/thinkspace';

interface SidebarLeftProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  notes: NoteItem[];
  activeNoteId: string;
  onSelectNote: (noteId: string) => void;
  folders: FolderItem[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  onToggleFolderExpand: (folderId: string) => void;
  onCreateFolder: (name: string) => void;
  onCreateNote: (folderId?: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  user: UserProfile;
  preferences: WorkspacePreferences;
  streakDays: number;
  newUpdatesCount: number;
}

export const SidebarLeft: React.FC<SidebarLeftProps> = ({
  currentPage,
  onNavigate,
  notes,
  activeNoteId,
  onSelectNote,
  folders,
  selectedFolderId,
  onSelectFolder,
  onToggleFolderExpand,
  onCreateFolder,
  onCreateNote,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  user,
  preferences,
  streakDays,
  newUpdatesCount,
}) => {
  const [addingFolder, setAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const favoriteNotes = notes.filter((n) => n.isFavorite);
  const recentNotes = notes.slice(0, 4);

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
    { id: 'notes', label: 'My Notes', icon: <FileText className="w-4 h-4 shrink-0" /> },
    { id: 'boards', label: 'My Boards', icon: <Kanban className="w-4 h-4 shrink-0" /> },
  ];

  const handleFolderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    onCreateFolder(trimmed);
    setNewFolderName('');
    setAddingFolder(false);
  };

  const sidebarContent = (isMobileDrawer: boolean) => {
    const collapsed = isCollapsed && !isMobileDrawer;

    return (
      <div className="flex flex-col h-full bg-[#EBEEF7] dark:bg-[#091124] border-r border-slate-200/90 dark:border-[#1A2B4F] text-slate-800 dark:text-slate-200 select-none">
        {/* Brand Header */}
        <div
          className={`flex items-center h-14 px-3.5 border-b border-slate-200/80 dark:border-[#1A2B4F] ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          {!collapsed && (
            <button
              onClick={() => {
                onNavigate('dashboard');
                onCloseMobile();
              }}
              className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg px-1 py-0.5"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 transition-transform duration-150 group-hover:scale-105"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-[2.2]">
                  <path d="M4 7h10M4 12h16M4 17h7" strokeLinecap="round" />
                  <circle cx="17" cy="7" r="2" className="fill-current stroke-none" />
                </svg>
              </div>
              <span className="font-display font-semibold text-[15px] tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap">
                Thinkspace
              </span>
            </button>
          )}

          {isMobileDrawer ? (
            <button
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onToggleCollapse}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* New Note Action */}
        <div className="px-3 pt-3 pb-2">
          <button
            onClick={() => {
              onCreateNote();
              onCloseMobile();
            }}
            title="Create a new note"
            className={`w-full flex items-center justify-center gap-2 rounded-lg text-sm font-medium text-white transition-all duration-150 shadow-xs hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] ${
              collapsed ? 'h-9 px-0' : 'h-9 px-3'
            }`}
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Plus className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">New Note</span>}
          </button>
        </div>

        {/* Scrollable Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-2.5 py-2 space-y-5">
          {/* Primary Nav */}
          <nav aria-label="Primary Navigation" className="space-y-0.5">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.id || (item.id === 'notes' && currentPage === 'editor' && !selectedFolderId);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectFolder(null);
                    onNavigate(item.id);
                    onCloseMobile();
                  }}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-2.5 rounded-lg text-[13.5px] font-medium transition-colors duration-150 ${
                    collapsed ? 'justify-center px-2 py-2.5' : 'px-2.5 py-2'
                  } ${
                    isActive
                      ? 'bg-white dark:bg-[#132242] text-slate-900 dark:text-white shadow-2xs border border-slate-200/80 dark:border-[#243966]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-[#132242]/60 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent'
                  }`}
                >
                  <span style={isActive ? { color: 'var(--accent)' } : undefined}>{item.icon}</span>
                  {!collapsed && <span className="truncate whitespace-nowrap">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {/* Favorites */}
          {!collapsed && preferences.showFavoritesInSidebar && favoriteNotes.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 flex items-center justify-between text-[11.5px] font-medium text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Star className="w-3 h-3" />
                  Favorites
                </span>
                <span className="tabular-nums text-[11px]">{favoriteNotes.length}</span>
              </div>
              <div className="space-y-0.5">
                {favoriteNotes.map((note) => {
                  const active = currentPage === 'editor' && activeNoteId === note.id;
                  return (
                    <button
                      key={note.id}
                      onClick={() => {
                        onSelectNote(note.id);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                        active
                          ? 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 font-medium'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: note.colorDot }}
                      />
                      <span className="truncate">{note.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Recent Notes */}
          {!collapsed && preferences.showRecentInSidebar && (
            <div className="space-y-1">
              <div className="px-2.5 flex items-center justify-between text-[11.5px] font-medium text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  Recent Notes
                </span>
              </div>
              <div className="space-y-0.5">
                {recentNotes.map((note) => {
                  const active = currentPage === 'editor' && activeNoteId === note.id;
                  return (
                    <button
                      key={note.id}
                      onClick={() => {
                        onSelectNote(note.id);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                        active
                          ? 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 font-medium'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      <span className="truncate">{note.title}</span>
                      <span className="text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0 tabular-nums">
                        {note.updatedAt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Custom Folders */}
          {!collapsed && (
            <div className="space-y-1">
              <div className="px-2.5 flex items-center justify-between text-[11.5px] font-medium text-zinc-500 dark:text-zinc-400">
                <span>Folders</span>
                <button
                  onClick={() => setAddingFolder((v) => !v)}
                  title="New folder"
                  aria-label="Create new folder"
                  className="p-0.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {addingFolder && (
                <form onSubmit={handleFolderSubmit} className="px-1.5 py-1">
                  <input
                    autoFocus
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    onBlur={() => {
                      if (!newFolderName.trim()) setAddingFolder(false);
                    }}
                    placeholder="Folder name..."
                    className="w-full px-2.5 py-1.5 text-xs rounded-md bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  />
                </form>
              )}

              <div className="space-y-0.5">
                {folders.map((folder) => {
                  const folderNotes = notes.filter((n) => n.folderId === folder.id);
                  const isFolderSelected = selectedFolderId === folder.id && currentPage === 'notes';

                  return (
                    <div key={folder.id}>
                      <div
                        className={`group flex items-center justify-between rounded-md px-1.5 py-1.5 text-[13px] transition-colors ${
                          isFolderSelected
                            ? 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 font-medium'
                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        <div className="flex items-center gap-1 min-w-0 flex-1">
                          <button
                            onClick={() => onToggleFolderExpand(folder.id)}
                            aria-label={folder.isExpanded ? `Collapse ${folder.name}` : `Expand ${folder.name}`}
                            className="p-0.5 rounded hover:bg-zinc-300/60 dark:hover:bg-zinc-700/60 text-zinc-400"
                          >
                            {folder.isExpanded ? (
                              <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() => {
                              onSelectFolder(folder.id);
                              onNavigate('notes');
                              onCloseMobile();
                            }}
                            className="flex items-center gap-2 min-w-0 flex-1 text-left"
                          >
                            {folder.isExpanded ? (
                              <FolderOpen className="w-3.5 h-3.5 shrink-0" style={{ color: folder.color }} />
                            ) : (
                              <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: folder.color }} />
                            )}
                            <span className="truncate">{folder.name}</span>
                          </button>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => {
                              onCreateNote(folder.id);
                              onCloseMobile();
                            }}
                            title={`New note in ${folder.name}`}
                            className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-zinc-300/60 dark:hover:bg-zinc-700 text-zinc-500 transition-opacity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums pr-1">
                            {folderNotes.length}
                          </span>
                        </div>
                      </div>

                      {folder.isExpanded && folderNotes.length > 0 && (
                        <div className="ml-5 pl-2.5 border-l border-zinc-200 dark:border-zinc-800 space-y-0.5 my-0.5">
                          {folderNotes.map((note) => {
                            const isNoteActive = currentPage === 'editor' && activeNoteId === note.id;
                            return (
                              <button
                                key={note.id}
                                onClick={() => {
                                  onSelectNote(note.id);
                                  onCloseMobile();
                                }}
                                className={`w-full text-left px-2 py-1 rounded text-[12.5px] truncate transition-colors ${
                                  isNoteActive
                                    ? 'text-[var(--accent)] font-medium bg-[var(--accent-soft)]'
                                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/40 dark:hover:bg-zinc-800/40'
                                }`}
                              >
                                {note.title}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer: Updates, Streak, Settings, Profile */}
        <div className="border-t border-slate-200/80 dark:border-[#1A2B4F] p-2.5 space-y-1">
          <button
            onClick={() => {
              onNavigate('updates');
              onCloseMobile();
            }}
            title={collapsed ? "What's New" : undefined}
            className={`w-full flex items-center justify-between gap-2 rounded-lg text-[13px] transition-colors ${
              collapsed ? 'justify-center px-2 py-2' : 'px-2.5 py-1.5'
            } ${
              currentPage === 'updates'
                ? 'bg-white dark:bg-[#132242] text-slate-900 dark:text-slate-50 font-medium'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-[#132242]/60 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Gift className="w-4 h-4 shrink-0 text-pink-500" />
              {!collapsed && <span className="truncate whitespace-nowrap">What&apos;s New</span>}
            </span>
            {!collapsed && newUpdatesCount > 0 && (
              <span className="text-[11px] font-semibold text-pink-600 dark:text-pink-400 tabular-nums shrink-0">
                {newUpdatesCount} new
              </span>
            )}
          </button>

          {!collapsed && (
            <button
              onClick={() => {
                onNavigate('profile');
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 transition-colors"
            >
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span>Writing Streak</span>
              </span>
              <span className="font-mono font-medium text-zinc-800 dark:text-zinc-200 tabular-nums">
                {streakDays} days
              </span>
            </button>
          )}

          <button
            onClick={() => {
              onNavigate('settings');
              onCloseMobile();
            }}
            title={collapsed ? 'Settings' : undefined}
            className={`w-full flex items-center gap-2.5 rounded-lg text-[13px] transition-colors ${
              collapsed ? 'justify-center px-2 py-2' : 'px-2.5 py-1.5'
            } ${
              currentPage === 'settings'
                ? 'bg-white dark:bg-[#132242] text-slate-900 dark:text-slate-50 font-medium'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-[#132242]/60 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>

          <button
            onClick={() => {
              onNavigate('profile');
              onCloseMobile();
            }}
            title={collapsed ? user.name : undefined}
            className={`w-full flex items-center gap-2.5 rounded-lg transition-colors ${
              collapsed ? 'justify-center p-1.5' : 'px-2 py-1.5'
            } ${
              currentPage === 'profile'
                ? 'bg-white dark:bg-[#132242]'
                : 'hover:bg-slate-200/60 dark:hover:bg-[#132242]/60'
            }`}
          >
            <img
              src={user.avatar}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover shrink-0 border border-zinc-300/70 dark:border-zinc-700"
            />
            {!collapsed && (
              <div className="min-w-0 text-left">
                <p className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate leading-tight">
                  {user.email}
                </p>
              </div>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 h-full transition-all duration-200 ease-out ${
          isCollapsed ? 'w-[68px]' : 'w-[260px]'
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile/Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
              onClick={onCloseMobile}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[272px] max-w-[85vw] h-full z-10 shadow-2xl"
            >
              {sidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
