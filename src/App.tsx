import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import {
  INITIAL_BOARDS,
  INITIAL_FOLDERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_NOTES,
  INITIAL_USER,
  detectNoteType,
} from './data/mockData';
import {
  BoardTask,
  FolderItem,
  NoteAIFeedback,
  NoteItem,
  NotificationItem,
  PageRoute,
  ProductUpdateItem,
  ProjectBoard,
  TaskStatus,
  ToastMessage,
  UserProfile,
  WorkspacePreferences,
} from './types/thinkspace';
import { SidebarLeft } from './components/SidebarLeft';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { NotesListView } from './components/NotesListView';
import { NoteEditorView } from './components/NoteEditorView';
import { BoardsView } from './components/BoardsView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { VoiceCaptureModal } from './components/VoiceCaptureModal';
import { FloatingCreationBar } from './components/FloatingCreationBar';
import { QuickIdeaModal } from './components/QuickIdeaModal';
import { NewProjectModal } from './components/NewProjectModal';
import { UpdatesView } from './components/UpdatesView';
import { PRODUCT_UPDATES } from './data/updatesAndPremiumData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('dashboard');
  const [notes, setNotes] = useState<NoteItem[]>(INITIAL_NOTES);
  const [activeNoteId, setActiveNoteId] = useState<string>(INITIAL_NOTES[0].id);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [feedbackByNoteId, setFeedbackByNoteId] = useState<Record<string, NoteAIFeedback>>({});
  const [editorFeedbackOpen, setEditorFeedbackOpen] = useState<boolean>(true);

  const [folders, setFolders] = useState<FolderItem[]>(INITIAL_FOLDERS);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const [boards, setBoards] = useState<ProjectBoard[]>(INITIAL_BOARDS);
  const [activeBoardId, setActiveBoardId] = useState<string>(INITIAL_BOARDS[0].id);
  const [createBoardModalOpen, setCreateBoardModalOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);

  const [preferences, setPreferences] = useState<WorkspacePreferences>({
    theme: 'dark',
    accent: 'pink',
    font: 'jakarta',
    editorWidth: 'comfortable',
    showFavoritesInSidebar: true,
    showRecentInSidebar: true,
    compactDensity: false,
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [quickIdeaModalOpen, setQuickIdeaModalOpen] = useState(false);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);
  const [updates, setUpdates] = useState<ProductUpdateItem[]>(PRODUCT_UPDATES);
  const [showUpdateBanner, setShowUpdateBanner] = useState(true);
  const [streakDays] = useState(14);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-accent', preferences.accent);
    root.setAttribute('data-font', preferences.font);
  }, [preferences.theme, preferences.accent, preferences.font]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      if (e.key === '/' && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((title: string, description?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev, { id, title, description }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  const handleSelectNote = (noteId: string) => {
    setActiveNoteId(noteId);
    setSelectedBlockId(null);
    setCurrentPage('editor');
  };

  const handleCreateNote = (folderId?: string, initialTitle?: string, initialBody?: string) => {
    const targetFolder = folderId || selectedFolderId || folders[0].id;
    const folderObj = folders.find((f) => f.id === targetFolder);
    const newId = `n-${Date.now()}`;
    const firstBlockId = `b-${Date.now()}-1`;
    const detected = detectNoteType(initialTitle || '', initialBody || '', 'brainstorm');

    const newNote: NoteItem = {
      id: newId,
      title: initialTitle || 'Untitled Idea',
      folderId: targetFolder,
      category: folderObj?.name || 'Brainstorm',
      noteType: detected,
      colorDot: folderObj?.color || '#ec4899',
      updatedAt: 'Just now',
      createdAt: 'Today',
      isFavorite: false,
      isBrainstorm: true,
      ideasDevelopedCount: 1,
      preview: initialBody || 'Start writing your idea—Thinkspace AI will review as you pause.',
      blocks: [
        {
          id: firstBlockId,
          type: 'paragraph',
          content: initialBody || '',
        },
      ],
    };

    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newId);
    setSelectedBlockId(firstBlockId);
    setEditorFeedbackOpen(true);
    setCurrentPage('editor');
    showToast('New note created', `Opened in ${folderObj?.name || 'Workspace'}`);
  };

  const handleStartBrainstorming = () => {
    const newId = `n-brainstorm-${Date.now()}`;
    const b1 = `b-${Date.now()}-1`;
    const b2 = `b-${Date.now()}-2`;
    const b3 = `b-${Date.now()}-3`;

    const brainstormNote: NoteItem = {
      id: newId,
      title: 'New Idea Exploration',
      folderId: folders[3]?.id || folders[0].id,
      category: 'Brainstorm',
      noteType: 'brainstorm',
      colorDot: '#ec4899',
      updatedAt: 'Just now',
      createdAt: 'Today',
      isFavorite: false,
      isBrainstorm: true,
      ideasDevelopedCount: 1,
      preview: 'Open canvas for developing raw sparks with live AI thought feedback.',
      blocks: [
        { id: b1, type: 'heading1', content: 'Core Opportunity or Problem' },
        { id: b2, type: 'paragraph', content: 'Describe the idea, target audience, or creative tension here...' },
        { id: b3, type: 'checklist', checked: false, content: 'Review AI feedback panel to stress-test assumptions' },
      ],
    };

    setNotes((prev) => [brainstormNote, ...prev]);
    setActiveNoteId(newId);
    setSelectedBlockId(b2);
    setEditorFeedbackOpen(true);
    setCurrentPage('editor');
    showToast('Brainstorm canvas ready', 'Pause briefly after writing for live AI feedback.');
  };

  const handleUpdateNote = (updated: NoteItem) => {
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
  };

  const handleToggleFavorite = (noteId: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, isFavorite: !n.isFavorite } : n))
    );
  };

  const handleTogglePin = (noteId: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, isPinned: !n.isPinned } : n))
    );
    showToast('Workspace pin updated');
  };

  const handleDuplicateNote = (noteId: string) => {
    const source = notes.find((n) => n.id === noteId);
    if (!source) return;
    const copy: NoteItem = {
      ...source,
      id: `n-${Date.now()}`,
      title: `${source.title} (Copy)`,
      updatedAt: 'Just now',
      blocks: source.blocks.map((b) => ({ ...b, id: `${b.id}-copy-${Date.now()}` })),
    };
    setNotes((prev) => [copy, ...prev]);
    setActiveNoteId(copy.id);
    showToast('Note duplicated', `Created "${copy.title}"`);
  };

  const handleDeleteNote = (noteId: string) => {
    const remaining = notes.filter((n) => n.id !== noteId);
    setNotes(remaining);
    if (activeNoteId === noteId) {
      if (remaining.length > 0) {
        setActiveNoteId(remaining[0].id);
      } else {
        setCurrentPage('notes');
      }
    }
    showToast('Note deleted');
  };

  const handleToggleFolderExpand = (folderId: string) => {
    setFolders((prev) =>
      prev.map((f) => (f.id === folderId ? { ...f, isExpanded: !f.isExpanded } : f))
    );
  };

  const handleCreateFolder = (name: string) => {
    const palette = ['#ec4899', '#db2777', '#3b82f6', '#f472b6', '#6366f1'];
    const newFolder: FolderItem = {
      id: `f-${Date.now()}`,
      name,
      color: palette[folders.length % palette.length],
      isExpanded: true,
    };
    setFolders((prev) => [...prev, newFolder]);
    showToast('Folder created', name);
  };

  const handleSaveVoiceTranscript = (transcript: string, mode: 'append' | 'new') => {
    if (mode === 'append' && activeNote) {
      const newBlockId = `b-voice-${Date.now()}`;
      handleUpdateNote({
        ...activeNote,
        updatedAt: 'Just now',
        blocks: [
          ...activeNote.blocks,
          { id: newBlockId, type: 'paragraph', content: transcript },
        ],
      });
      setSelectedBlockId(newBlockId);
      setCurrentPage('editor');
      showToast('Voice transcript added', `Appended to "${activeNote.title}"`);
    } else {
      handleCreateNote(folders[3]?.id || folders[0].id, 'Voice Spark: Captured Idea', transcript);
    }
  };

  const handleMoveTask = (boardId: string, taskId: string, status: TaskStatus) => {
    setBoards((prev) =>
      prev.map((b) =>
        b.id === boardId
          ? {
              ...b,
              tasks: b.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
            }
          : b
      )
    );
    showToast('Task updated', `Moved to ${status.replace('-', ' ')}`);
    if (status === 'completed') {
      showToast('Pip celebrates!', 'Awesome progress — task completed!');
    }
  };

  const handleAddTask = (boardId: string, taskData: Omit<BoardTask, 'id'>) => {
    const newTask: BoardTask = {
      ...taskData,
      id: `t-${Date.now()}`,
    };
    setBoards((prev) =>
      prev.map((b) => (b.id === boardId ? { ...b, tasks: [newTask, ...b.tasks] } : b))
    );
    showToast('Task added', newTask.title);
  };

  const handleCreateBoard = (data: { name: string; description: string; category: string }) => {
    const newBoard: ProjectBoard = {
      id: `b-${Date.now()}`,
      name: data.name,
      description: data.description,
      category: data.category,
      accentColor: '#ec4899',
      linkedNoteIds: [],
      tasks: [],
    };
    setBoards((prev) => [...prev, newBoard]);
    setActiveBoardId(newBoard.id);
    setCurrentPage('boards');
    showToast('Project board created', data.name);
  };

  return (
    <div className="h-screen w-full overflow-hidden flex bg-[#F4F6FB] dark:bg-[#060B18] text-[#0F1B3D] dark:text-slate-100">
      {/* Left Sidebar Navigation */}
      <SidebarLeft
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        notes={notes}
        activeNoteId={activeNoteId}
        onSelectNote={handleSelectNote}
        folders={folders}
        selectedFolderId={selectedFolderId}
        onSelectFolder={setSelectedFolderId}
        onToggleFolderExpand={handleToggleFolderExpand}
        onCreateFolder={handleCreateFolder}
        onCreateNote={(fId) => handleCreateNote(fId)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        user={user}
        preferences={preferences}
        streakDays={streakDays}
        newUpdatesCount={updates.filter((u) => u.status === 'new').length}
      />

      {/* Center Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <TopBar
          currentPage={currentPage}
          activeNote={activeNote}
          user={user}
          theme={preferences.theme}
          onToggleTheme={() =>
            setPreferences((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
          }
          font={preferences.font}
          onChangeFont={(font) => setPreferences((p) => ({ ...p, font }))}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onCreateNote={() => handleCreateNote()}
          onOpenVoiceModal={() => setVoiceModalOpen(true)}
          onNavigate={setCurrentPage}
          onSelectNote={handleSelectNote}
          notes={notes}
          boards={boards}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onMarkOneRead={(id) =>
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
          }
          searchInputRef={searchInputRef}
        />

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${currentPage === 'editor' ? activeNoteId : ''}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className={`min-h-full ${
                currentPage !== 'dashboard' && currentPage !== 'editor'
                  ? 'pb-24'
                  : ''
              }`}
            >
              {currentPage === 'dashboard' && (
                <DashboardView
                  firstName={user.firstName}
                  notes={notes}
                  boards={boards}
                  streakDays={streakDays}
                  onCreateNote={(title, body) => handleCreateNote(undefined, title, body)}
                  onStartBrainstorming={handleStartBrainstorming}
                  onSelectNote={handleSelectNote}
                  onToggleFavorite={handleToggleFavorite}
                  onTogglePin={handleTogglePin}
                  onOpenVoiceModal={() => setVoiceModalOpen(true)}
                  onSelectBoard={(bId) => {
                    setActiveBoardId(bId);
                    setCurrentPage('boards');
                  }}
                  onNavigate={setCurrentPage}
                  onOpenNewProjectModal={() => setNewProjectModalOpen(true)}
                  onOpenQuickIdeaModal={() => setQuickIdeaModalOpen(true)}
                  showUpdateBanner={showUpdateBanner}
                  onDismissUpdateBanner={() => setShowUpdateBanner(false)}
                />
              )}

              {currentPage === 'notes' && (
                <NotesListView
                  notes={notes}
                  folders={folders}
                  selectedFolderId={selectedFolderId}
                  onSelectFolder={setSelectedFolderId}
                  onSelectNote={handleSelectNote}
                  onCreateNote={(fId) => handleCreateNote(fId)}
                  onToggleFavorite={handleToggleFavorite}
                  onDeleteNote={handleDeleteNote}
                />
              )}

              {currentPage === 'editor' && activeNote && (
                <NoteEditorView
                  note={activeNote}
                  folders={folders}
                  editorWidth={preferences.editorWidth}
                  selectedBlockId={selectedBlockId}
                  onSelectBlock={setSelectedBlockId}
                  onUpdateNote={handleUpdateNote}
                  onToggleFavorite={handleToggleFavorite}
                  onTogglePin={handleTogglePin}
                  onDuplicateNote={handleDuplicateNote}
                  onDeleteNote={handleDeleteNote}
                  onOpenVoiceModal={() => setVoiceModalOpen(true)}
                  onBackToNotes={() => setCurrentPage('notes')}
                  onToast={showToast}
                  aiFeedbackPanelOpen={editorFeedbackOpen}
                  onToggleAiFeedbackPanel={() => setEditorFeedbackOpen((v) => !v)}
                  feedbackByNoteId={feedbackByNoteId}
                  onUpdateNoteFeedback={(nId, fb) =>
                    setFeedbackByNoteId((prev) => ({ ...prev, [nId]: fb }))
                  }
                />
              )}

              {currentPage === 'boards' && (
                <BoardsView
                  boards={boards}
                  activeBoardId={activeBoardId}
                  onSelectBoard={setActiveBoardId}
                  notes={notes}
                  onOpenNote={handleSelectNote}
                  onMoveTask={handleMoveTask}
                  onAddTask={handleAddTask}
                  onCreateBoard={handleCreateBoard}
                  createBoardModalOpen={createBoardModalOpen}
                  onSetCreateBoardModalOpen={setCreateBoardModalOpen}
                />
              )}

              {currentPage === 'profile' && (
                <ProfileView
                  user={user}
                  onUpdateUser={(patch) => {
                    setUser((prev) => ({ ...prev, ...patch }));
                    showToast('Profile updated');
                  }}
                  notes={notes}
                  boards={boards}
                  streakDays={streakDays}
                  onSelectNote={handleSelectNote}
                  onSelectBoard={(bId) => {
                    setActiveBoardId(bId);
                    setCurrentPage('boards');
                  }}
                />
              )}

              {currentPage === 'updates' && (
                <UpdatesView
                  updates={updates}
                  onToggleCheer={(updateId) => {
                    setUpdates((prev) =>
                      prev.map((u) =>
                        u.id === updateId
                          ? { ...u, cheered: !u.cheered, cheers: u.cheered ? u.cheers - 1 : u.cheers + 1 }
                          : u
                      )
                    );
                  }}
                  onToast={showToast}
                  onCreateFromTemplate={(title, body) =>
                    handleCreateNote(folders[3]?.id || folders[0].id, title, body)
                  }
                />
              )}

              {currentPage === 'settings' && (
                <SettingsView
                  preferences={preferences}
                  onUpdatePreferences={(patch) => setPreferences((p) => ({ ...p, ...patch }))}
                  sidebarCollapsed={sidebarCollapsed}
                  onToggleSidebarCollapse={() => setSidebarCollapsed((v) => !v)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Bottom Creation Bar */}
      <FloatingCreationBar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onCreateNewNote={() => handleCreateNote()}
        onOpenQuickIdea={() => setQuickIdeaModalOpen(true)}
        onOpenNewProject={() => setNewProjectModalOpen(true)}
        onOpenVoiceNote={() => setVoiceModalOpen(true)}
        onStartBrainstorm={handleStartBrainstorming}
      />

      {/* Quick Idea Capture Modal */}
      <QuickIdeaModal
        isOpen={quickIdeaModalOpen}
        onClose={() => setQuickIdeaModalOpen(false)}
        onSaveAsNote={(title, body) => handleCreateNote(folders[3]?.id || folders[0].id, title, body)}
      />

      {/* New Project Creation Modal */}
      <NewProjectModal
        isOpen={newProjectModalOpen}
        onClose={() => setNewProjectModalOpen(false)}
        onCreateBoard={handleCreateBoard}
      />

      {/* Voice-to-Note Modal */}
      <VoiceCaptureModal
        isOpen={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        activeNoteTitle={currentPage === 'editor' ? activeNote?.title : undefined}
        onSaveTranscript={handleSaveVoiceTranscript}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-24 md:bottom-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-auto rounded-xl bg-[#0F1B3D] dark:bg-slate-100 text-white dark:text-[#0F1B3D] px-4 py-3 shadow-xl border border-[#243966] dark:border-slate-200 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-pink-400 dark:text-pink-600 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{toast.title}</p>
                  {toast.description && (
                    <p className="text-[11.5px] opacity-80 mt-0.5 line-clamp-2">{toast.description}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="opacity-60 hover:opacity-100 p-0.5 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
