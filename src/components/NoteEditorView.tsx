import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Star,
  Share2,
  MoreHorizontal,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Code,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Image as ImageIcon,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Mic,
  Check,
  Copy,
  Files,
  ChevronRight,
  Heading1,
  Heading2,
  Type,
  X,
  RefreshCw,
  PauseCircle,
  PlayCircle,
  PanelRightClose,
  FilePlus2,
  Replace,
  Send,
  Lightbulb,
  AlertTriangle,
  Compass,
  HelpCircle,
  CheckCircle2,
  Pin,
} from 'lucide-react';
import {
  ASSETS,
  analyzeNoteWithAI,
  generateEditorAIActionResponse,
} from '../data/mockData';
import {
  AIStatusState,
  BlockType,
  EditorAIActionKey,
  EditorAIActionResult,
  FolderItem,
  NoteAIFeedback,
  NoteBlock,
  NoteItem,
  NoteType,
} from '../types/thinkspace';

interface NoteEditorViewProps {
  note: NoteItem;
  folders: FolderItem[];
  editorWidth: 'comfortable' | 'wide';
  selectedBlockId: string | null;
  onSelectBlock: (blockId: string | null) => void;
  onUpdateNote: (updated: NoteItem) => void;
  onToggleFavorite: (noteId: string) => void;
  onTogglePin: (noteId: string) => void;
  onDuplicateNote: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  onOpenVoiceModal: () => void;
  onBackToNotes: () => void;
  onToast: (title: string, description?: string) => void;
  aiFeedbackPanelOpen: boolean;
  onToggleAiFeedbackPanel: () => void;
  feedbackByNoteId: Record<string, NoteAIFeedback>;
  onUpdateNoteFeedback: (noteId: string, feedback: NoteAIFeedback) => void;
}

const SLASH_OPTIONS: { type: BlockType; label: string; desc: string; icon: React.ReactNode }[] = [
  { type: 'paragraph', label: 'Paragraph', desc: 'Plain writing block', icon: <Type className="w-4 h-4" /> },
  { type: 'heading1', label: 'Heading 1', desc: 'Large section title', icon: <Heading1 className="w-4 h-4" /> },
  { type: 'heading2', label: 'Heading 2', desc: 'Medium subsection heading', icon: <Heading2 className="w-4 h-4" /> },
  { type: 'checklist', label: 'Checklist', desc: 'Interactive action item', icon: <CheckSquare className="w-4 h-4" /> },
  { type: 'bullet', label: 'Bullet List', desc: 'Unordered list point', icon: <List className="w-4 h-4" /> },
  { type: 'numbered', label: 'Numbered List', desc: 'Sequential step item', icon: <ListOrdered className="w-4 h-4" /> },
  { type: 'quote', label: 'Blockquote', desc: 'Editorial callout quote', icon: <Quote className="w-4 h-4" /> },
  { type: 'code', label: 'Code Block', desc: 'Monospace snippet', icon: <Code className="w-4 h-4" /> },
  { type: 'image', label: 'Image', desc: 'Insert visual reference', icon: <ImageIcon className="w-4 h-4" /> },
];

const NOTE_TYPE_LABELS: Record<NoteType, string> = {
  business: 'Business Idea',
  project: 'Project Plan',
  creative: 'Creative Writing',
  brainstorm: 'Brainstorming',
};

const EDITOR_AI_ACTIONS: { key: EditorAIActionKey; label: string }[] = [
  { key: 'improve', label: 'Improve This' },
  { key: 'expand', label: 'Expand My Idea' },
  { key: 'organize', label: 'Organize My Thoughts' },
  { key: 'challenge', label: 'Challenge My Idea' },
  { key: 'next-steps', label: 'Generate Next Steps' },
  { key: 'ask', label: 'Ask AI' },
];

export const NoteEditorView: React.FC<NoteEditorViewProps> = ({
  note,
  folders,
  editorWidth,
  selectedBlockId,
  onSelectBlock,
  onUpdateNote,
  onToggleFavorite,
  onTogglePin,
  onDuplicateNote,
  onDeleteNote,
  onOpenVoiceModal,
  onBackToNotes,
  onToast,
  aiFeedbackPanelOpen,
  onToggleAiFeedbackPanel,
  feedbackByNoteId,
  onUpdateNoteFeedback,
}) => {
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const [slashMenuBlockId, setSlashMenuBlockId] = useState<string | null>(null);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [linkPromptBlockId, setLinkPromptBlockId] = useState<string | null>(null);
  const [linkDraftUrl, setLinkDraftUrl] = useState('');

  // Context-aware AI state
  const [autoAiEnabled, setAutoAiEnabled] = useState(true);
  const [aiStatus, setAiStatus] = useState<AIStatusState>('available');
  const [actionResult, setActionResult] = useState<EditorAIActionResult | null>(null);
  const [askInputOpen, setAskInputOpen] = useState(false);
  const [askQuery, setAskQuery] = useState('');
  const [inlineLearnMore, setInlineLearnMore] = useState(false);

  const saveTimerRef = useRef<number | null>(null);
  const aiDebounceRef = useRef<number | null>(null);
  const aiReviewFinishRef = useRef<number | null>(null);
  const blockRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});

  const folder = folders.find((f) => f.id === note.folderId);
  const activeBlock = note.blocks.find((b) => b.id === selectedBlockId) || note.blocks[0];

  // Ensure each note has its own tailored AI feedback snapshot
  const currentFeedback: NoteAIFeedback =
    feedbackByNoteId[note.id] || analyzeNoteWithAI(note, note.noteType);

  useEffect(() => {
    if (!feedbackByNoteId[note.id]) {
      onUpdateNoteFeedback(note.id, analyzeNoteWithAI(note, note.noteType));
    }
    setActionResult(null);
    setAskInputOpen(false);
    setInlineLearnMore(false);
    setAiStatus(autoAiEnabled ? 'available' : 'paused');
    // Auto-focus first block if creating a fresh blank note
    if (note.blocks.length === 1 && note.blocks[0].content === '') {
      const targetId = note.blocks[0].id;
      window.setTimeout(() => {
        blockRefs.current[targetId]?.focus();
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id]);

  useEffect(() => {
    if (selectedBlockId && blockRefs.current[selectedBlockId]) {
      const el = blockRefs.current[selectedBlockId];
      if (el && document.activeElement !== el) {
        el.focus();
      }
    }
  }, [selectedBlockId]);

  useEffect(() => {
    return () => {
      if (aiDebounceRef.current) window.clearTimeout(aiDebounceRef.current);
      if (aiReviewFinishRef.current) window.clearTimeout(aiReviewFinishRef.current);
    };
  }, []);

  const triggerAIAnalysis = (targetNote: NoteItem, overrideType?: NoteType) => {
    if (aiReviewFinishRef.current) window.clearTimeout(aiReviewFinishRef.current);
    setAiStatus('reviewing');

    aiReviewFinishRef.current = window.setTimeout(() => {
      const fresh = analyzeNoteWithAI(targetNote, overrideType);
      onUpdateNoteFeedback(targetNote.id, fresh);
      setAiStatus('available');
    }, 850);
  };

  const scheduleAutoReview = (updatedNote: NoteItem) => {
    if (!autoAiEnabled) {
      setAiStatus('paused');
      return;
    }
    const textLength = updatedNote.blocks.map((b) => b.content).join(' ').trim().length;
    const prevLength = currentFeedback.lastAnalyzedCharCount;

    if (aiDebounceRef.current) window.clearTimeout(aiDebounceRef.current);

    // Wait for meaningful writing pause before reviewing
    if (textLength >= 35 && Math.abs(textLength - prevLength) >= 12) {
      aiDebounceRef.current = window.setTimeout(() => {
        triggerAIAnalysis(updatedNote);
      }, 1100);
    }
  };

  const commitUpdate = (nextNote: NoteItem, triggerReview = true) => {
    setSaveState('saving');
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);

    const firstText =
      nextNote.blocks.find((b) => b.type === 'paragraph' || b.type === 'heading1')?.content ||
      nextNote.preview;

    const finalNote: NoteItem = {
      ...nextNote,
      preview: firstText.slice(0, 140),
      updatedAt: 'Just now',
    };

    onUpdateNote(finalNote);
    if (triggerReview) {
      scheduleAutoReview(finalNote);
    }

    saveTimerRef.current = window.setTimeout(() => {
      setSaveState('saved');
    }, 400);
  };

  const updateBlock = (blockId: string, patch: Partial<NoteBlock>) => {
    commitUpdate({
      ...note,
      blocks: note.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    });
  };

  const addBlockAfter = (afterId: string, type: BlockType = 'paragraph', initialContent = '') => {
    const newId = `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newBlock: NoteBlock = {
      id: newId,
      type,
      content: initialContent,
      checked: type === 'checklist' ? false : undefined,
      imageUrl: type === 'image' ? ASSETS.noteCover : undefined,
      imageCaption: type === 'image' ? 'Studio workspace reference' : undefined,
    };

    const idx = note.blocks.findIndex((b) => b.id === afterId);
    const nextBlocks = [...note.blocks];
    nextBlocks.splice(idx === -1 ? nextBlocks.length : idx + 1, 0, newBlock);

    commitUpdate({ ...note, blocks: nextBlocks }, !!initialContent);
    onSelectBlock(newId);
    setSlashMenuBlockId(null);
  };

  const deleteBlock = (blockId: string) => {
    if (note.blocks.length <= 1) {
      updateBlock(blockId, { content: '', type: 'paragraph' });
      return;
    }
    const idx = note.blocks.findIndex((b) => b.id === blockId);
    const nextBlocks = note.blocks.filter((b) => b.id !== blockId);
    commitUpdate({ ...note, blocks: nextBlocks });
    const prevBlock = nextBlocks[Math.max(0, idx - 1)];
    onSelectBlock(prevBlock?.id ?? null);
  };

  const moveBlock = (blockId: string, direction: -1 | 1) => {
    const idx = note.blocks.findIndex((b) => b.id === blockId);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= note.blocks.length) return;
    const nextBlocks = [...note.blocks];
    const [removed] = nextBlocks.splice(idx, 1);
    nextBlocks.splice(targetIdx, 0, removed);
    commitUpdate({ ...note, blocks: nextBlocks }, false);
  };

  const convertBlockType = (blockId: string, type: BlockType) => {
    const current = note.blocks.find((b) => b.id === blockId);
    if (!current) return;
    const cleanedContent = current.content.startsWith('/') ? '' : current.content;
    updateBlock(blockId, {
      type,
      content: cleanedContent,
      checked: type === 'checklist' ? current.checked ?? false : undefined,
      imageUrl: type === 'image' ? current.imageUrl || ASSETS.noteCover : current.imageUrl,
      imageCaption: type === 'image' ? current.imageCaption || 'Workspace visual attachment' : current.imageCaption,
    });
    setSlashMenuBlockId(null);
  };

  const handleRunEditorAIAction = (actionKey: EditorAIActionKey, customQ?: string) => {
    if (actionKey === 'ask' && !customQ) {
      setAskInputOpen(true);
      return;
    }
    const label = EDITOR_AI_ACTIONS.find((a) => a.key === actionKey)?.label || 'AI Suggestion';
    const response = generateEditorAIActionResponse(
      actionKey,
      note,
      currentFeedback.detectedType,
      selectedBlockId ? activeBlock?.content : undefined,
      customQ
    );
    setActionResult({
      id: `res-${Date.now()}`,
      actionKey,
      title: customQ ? `Answer: ${customQ}` : label,
      content: response,
    });
    if (customQ) {
      setAskQuery('');
      setAskInputOpen(false);
    }
  };

  const handleInsertAIContent = (text: string) => {
    const lastId = note.blocks[note.blocks.length - 1]?.id || '';
    addBlockAfter(lastId, 'paragraph', text);
    onToast('Inserted into note', 'Added AI suggestion without overwriting your draft.');
  };

  const handleReplaceSelectedWithAI = (text: string) => {
    if (!selectedBlockId) return;
    updateBlock(selectedBlockId, { content: text });
    onToast('Replaced selected block');
  };

  const handleDismissInlineSuggestion = () => {
    if (!currentFeedback.inlineSuggestion) return;
    onUpdateNoteFeedback(note.id, {
      ...currentFeedback,
      inlineSuggestion: { ...currentFeedback.inlineSuggestion, dismissed: true },
    });
  };

  const handleApplyInlineSuggestion = () => {
    if (!currentFeedback.inlineSuggestion) return;
    const { targetBlockId, applyContent } = currentFeedback.inlineSuggestion;
    addBlockAfter(targetBlockId, 'paragraph', applyContent);
    onUpdateNoteFeedback(note.id, {
      ...currentFeedback,
      inlineSuggestion: { ...currentFeedback.inlineSuggestion, dismissed: true },
    });
    onToast('Suggestion added to note');
  };

  const handleCopyMarkdown = () => {
    const md = [
      `# ${note.title}`,
      '',
      ...note.blocks.map((b) => {
        if (b.type === 'heading1') return `# ${b.content}`;
        if (b.type === 'heading2') return `## ${b.content}`;
        if (b.type === 'bullet') return `- ${b.content}`;
        if (b.type === 'numbered') return `1. ${b.content}`;
        if (b.type === 'checklist') return `- [${b.checked ? 'x' : ' '}] ${b.content}`;
        if (b.type === 'quote') return `> ${b.content}`;
        if (b.type === 'code') return `\`\`\`\n${b.content}\n\`\`\``;
        return b.content;
      }),
    ].join('\n');
    navigator.clipboard?.writeText(md).catch(() => {});
    onToast('Copied as Markdown', 'Your note content is ready to paste anywhere.');
    setMoreMenuOpen(false);
  };

  const getBlockTextAlignClass = (align?: 'left' | 'center' | 'right') => {
    if (align === 'center') return 'text-center';
    if (align === 'right') return 'text-right';
    return 'text-left';
  };

  const getStatusDisplay = () => {
    if (!autoAiEnabled || aiStatus === 'paused') return 'AI paused';
    if (aiStatus === 'reviewing') return 'Thinkspace AI is reviewing your idea...';
    if (aiStatus === 'available') return 'Feedback available';
    return 'AI Ready';
  };

  let numberedCounter = 0;

  return (
    <div className="flex h-full min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0E1A33]">
      {/* Left/Center Writing Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Editor Header */}
        <div className="px-4 sm:px-8 py-3 border-b border-slate-200/80 dark:border-[#1A2B4F] flex flex-wrap items-center justify-between gap-3">
          {/* Breadcrumb & AI Status */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 min-w-0">
            <button
              onClick={onBackToNotes}
              className="hover:text-[#0F1B3D] dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              {folder ? folder.name : 'Notes'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-800 dark:text-slate-200 max-w-[180px]">
              {note.title || 'Untitled Note'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums whitespace-nowrap">
              {saveState === 'saving' ? 'Saving...' : `Saved · ${note.updatedAt}`}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className="inline-flex items-center gap-1 font-medium whitespace-nowrap"
              style={{
                color:
                  aiStatus === 'paused' || !autoAiEnabled
                    ? undefined
                    : 'var(--accent)',
              }}
            >
              <Sparkles className="w-3 h-3" />
              {getStatusDisplay()}
            </span>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onToggleAiFeedbackPanel}
              className={`h-8 px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                aiFeedbackPanelOpen
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-slate-200 dark:border-[#1E3158] text-slate-700 dark:text-slate-200 hover:border-[var(--accent)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Feedback</span>
            </button>

            <button
              onClick={() => onTogglePin(note.id)}
              title={note.isPinned ? 'Unpin from Dashboard' : 'Pin to Dashboard'}
              className={`h-8 w-8 rounded-lg inline-flex items-center justify-center border transition-colors ${
                note.isPinned
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-slate-200 dark:border-[#1E3158] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#16274D]'
              }`}
            >
              <Pin className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onToggleFavorite(note.id)}
              aria-label={note.isFavorite ? 'Remove favorite' : 'Mark as favorite'}
              className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border transition-colors ${
                note.isFavorite
                  ? 'border-pink-300/80 dark:border-pink-500/40 bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400'
                  : 'border-slate-200 dark:border-[#1E3158] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#16274D]'
              }`}
            >
              <Star className="w-3.5 h-3.5" fill={note.isFavorite ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{note.isFavorite ? 'Starred' : 'Favorite'}</span>
            </button>

            <button
              onClick={() => setShareModalOpen(true)}
              className="h-8 px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium border border-slate-200 dark:border-[#1E3158] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#16274D] transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setMoreMenuOpen((v) => !v)}
                aria-label="More note options"
                className="h-8 w-8 rounded-lg inline-flex items-center justify-center border border-slate-200 dark:border-[#1E3158] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#16274D] transition-colors"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl p-1.5 z-40">
                  <button
                    onClick={() => {
                      onDuplicateNote(note.id);
                      setMoreMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B2F5B]"
                  >
                    <Files className="w-3.5 h-3.5 text-slate-500" />
                    Duplicate Note
                  </button>
                  <button
                    onClick={handleCopyMarkdown}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B2F5B]"
                  >
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    Copy Markdown
                  </button>
                  <button
                    onClick={() => {
                      onDeleteNote(note.id);
                      setMoreMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Note
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Formatting Toolbar */}
        <div className="sticky top-0 z-20 px-4 sm:px-8 py-2 border-b border-slate-200/80 dark:border-[#1A2B4F] bg-[#F6F8FC]/95 dark:bg-[#0B152B]/95 backdrop-blur-sm flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 shrink-0">
            {/* Block Type Quick Buttons */}
            <div className="flex items-center gap-0.5 pr-2 border-r border-slate-200 dark:border-[#1E3158] shrink-0">
              {[
                { type: 'heading1' as BlockType, icon: <Heading1 className="w-3.5 h-3.5" />, label: 'Heading 1' },
                { type: 'heading2' as BlockType, icon: <Heading2 className="w-3.5 h-3.5" />, label: 'Heading 2' },
                { type: 'bullet' as BlockType, icon: <List className="w-3.5 h-3.5" />, label: 'Bullet List' },
                { type: 'numbered' as BlockType, icon: <ListOrdered className="w-3.5 h-3.5" />, label: 'Numbered List' },
                { type: 'checklist' as BlockType, icon: <CheckSquare className="w-3.5 h-3.5" />, label: 'Checklist' },
                { type: 'quote' as BlockType, icon: <Quote className="w-3.5 h-3.5" />, label: 'Quote' },
                { type: 'code' as BlockType, icon: <Code className="w-3.5 h-3.5" />, label: 'Code' },
              ].map((btn) => {
                const isActive = activeBlock?.type === btn.type;
                return (
                  <button
                    key={btn.type}
                    type="button"
                    title={btn.label}
                    aria-label={btn.label}
                    onClick={() => activeBlock && convertBlockType(activeBlock.id, btn.type)}
                    className={`p-1.5 rounded-md transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {btn.icon}
                  </button>
                );
              })}
            </div>

            {/* Inline Styles */}
            <div className="flex items-center gap-0.5 px-2 border-r border-zinc-200 dark:border-zinc-800 shrink-0">
              <button
                type="button"
                title="Bold"
                aria-label="Toggle bold"
                onClick={() => activeBlock && updateBlock(activeBlock.id, { bold: !activeBlock.bold })}
                className={`p-1.5 rounded-md transition-colors ${
                  activeBlock?.bold
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Italic"
                aria-label="Toggle italic"
                onClick={() => activeBlock && updateBlock(activeBlock.id, { italic: !activeBlock.italic })}
                className={`p-1.5 rounded-md transition-colors ${
                  activeBlock?.italic
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Underline"
                aria-label="Toggle underline"
                onClick={() => activeBlock && updateBlock(activeBlock.id, { underline: !activeBlock.underline })}
                className={`p-1.5 rounded-md transition-colors ${
                  activeBlock?.underline
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                <Underline className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Attach Link"
                aria-label="Attach link"
                onClick={() => {
                  if (!activeBlock) return;
                  setLinkDraftUrl(activeBlock.linkUrl || 'https://');
                  setLinkPromptBlockId(activeBlock.id);
                }}
                className={`p-1.5 rounded-md transition-colors ${
                  activeBlock?.linkUrl
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Alignment */}
            <div className="flex items-center gap-0.5 px-2 border-r border-zinc-200 dark:border-zinc-800 shrink-0">
              {(
                [
                  { align: 'left', icon: <AlignLeft className="w-3.5 h-3.5" /> },
                  { align: 'center', icon: <AlignCenter className="w-3.5 h-3.5" /> },
                  { align: 'right', icon: <AlignRight className="w-3.5 h-3.5" /> },
                ] as const
              ).map((a) => (
                <button
                  key={a.align}
                  type="button"
                  title={`Align ${a.align}`}
                  aria-label={`Align ${a.align}`}
                  onClick={() => activeBlock && updateBlock(activeBlock.id, { align: a.align })}
                  className={`p-1.5 rounded-md transition-colors ${
                    (activeBlock?.align || 'left') === a.align
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                  }`}
                >
                  {a.icon}
                </button>
              ))}
            </div>

            {/* Insert Media & Voice */}
            <div className="flex items-center gap-1 pl-1 shrink-0">
              <button
                type="button"
                onClick={() => addBlockAfter(activeBlock?.id || note.blocks[note.blocks.length - 1]?.id, 'image')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Image
              </button>
              <button
                type="button"
                onClick={onOpenVoiceModal}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                <Mic className="w-3.5 h-3.5" />
                Voice
              </button>
            </div>
          </div>

          {/* Right Toolbar AI Quick Review */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                triggerAIAnalysis(note);
                if (!aiFeedbackPanelOpen) onToggleAiFeedbackPanel();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <RefreshCw className={`w-3 h-3 ${aiStatus === 'reviewing' ? 'animate-spin' : ''}`} />
              Review Idea
            </button>
          </div>
        </div>

        {/* Inline Link Input Bar */}
        {linkPromptBlockId && (
          <div className="px-4 sm:px-8 py-2 bg-[var(--accent-soft)] border-b border-[var(--accent-border)] flex items-center justify-center gap-2">
            <LinkIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
            <input
              type="url"
              value={linkDraftUrl}
              onChange={(e) => setLinkDraftUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-64 sm:w-80 px-2.5 py-1 rounded-md text-xs bg-white dark:bg-[#0B152B] border border-slate-300 dark:border-[#243966] text-slate-900 dark:text-slate-100 focus:outline-none"
            />
            <button
              onClick={() => {
                updateBlock(linkPromptBlockId, { linkUrl: linkDraftUrl.trim() || undefined });
                setLinkPromptBlockId(null);
              }}
              className="px-2.5 py-1 rounded-md text-xs font-medium text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Apply
            </button>
            <button
              onClick={() => setLinkPromptBlockId(null)}
              className="p-1 text-slate-500 hover:text-[#0F1B3D] dark:hover:text-slate-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Distraction-Free Editor Canvas */}
        <div className="flex-1 px-4 sm:px-10 py-9 overflow-y-auto">
          <div className={`mx-auto ${editorWidth === 'wide' ? 'max-w-4xl' : 'max-w-2xl'} space-y-6`}>
            {/* Document Meta & Editable Title */}
            <div className="space-y-2.5 pb-4 border-b border-slate-200/70 dark:border-[#1A2B4F]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: note.colorDot }} />
                  <span>{NOTE_TYPE_LABELS[currentFeedback.detectedType]}</span>
                  <span aria-hidden="true">·</span>
                  <span>Created {note.createdAt}</span>
                </div>

                <select
                  aria-label="Note category lens for AI feedback"
                  value={currentFeedback.detectedType}
                  onChange={(e) => {
                    const nextType = e.target.value as NoteType;
                    onUpdateNote({ ...note, noteType: nextType, category: NOTE_TYPE_LABELS[nextType] });
                    triggerAIAnalysis({ ...note, noteType: nextType }, nextType);
                  }}
                  className="text-[11px] bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] rounded-md px-2 py-1 text-slate-600 dark:text-slate-300 focus:outline-none"
                >
                  <option value="business">Lens: Business Idea</option>
                  <option value="project">Lens: Project Plan</option>
                  <option value="creative">Lens: Creative Writing</option>
                  <option value="brainstorm">Lens: Brainstorming</option>
                </select>
              </div>

              <input
                type="text"
                value={note.title}
                onChange={(e) => commitUpdate({ ...note, title: e.target.value })}
                placeholder="Untitled Idea..."
                className="w-full bg-transparent font-display text-2xl sm:text-[30px] font-semibold tracking-tight text-[#0F1B3D] dark:text-slate-50 placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none"
              />
            </div>

            {/* Blocks */}
            <div className="space-y-3 pb-32">
              {note.blocks.map((block, index) => {
                if (block.type === 'numbered') {
                  numberedCounter += 1;
                } else {
                  numberedCounter = 0;
                }
                const currentNumber = numberedCounter;
                const isSelected = selectedBlockId === block.id;

                const inlineSuggestForBlock =
                  autoAiEnabled &&
                  currentFeedback.inlineSuggestion &&
                  !currentFeedback.inlineSuggestion.dismissed &&
                  currentFeedback.inlineSuggestion.targetBlockId === block.id
                    ? currentFeedback.inlineSuggestion
                    : null;

                return (
                  <div key={block.id} className="space-y-2">
                    <div
                      onClick={() => onSelectBlock(block.id)}
                      className={`group relative rounded-xl transition-colors px-2 py-1 -mx-2 ${
                        isSelected ? 'bg-slate-50/90 dark:bg-[#132242]/60' : 'hover:bg-slate-50/60 dark:hover:bg-[#132242]/30'
                      }`}
                    >
                      {/* Floating Contextual Toolbar on Selected Block */}
                      {isSelected && (
                        <div className="hidden sm:flex items-center gap-0.5 absolute -top-9 right-2 z-20 px-1.5 py-1 rounded-lg bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-lg">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateBlock(block.id, { bold: !block.bold });
                            }}
                            className={`p-1 rounded text-xs ${
                              block.bold
                                ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                            }`}
                            title="Bold"
                          >
                            <Bold className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateBlock(block.id, { italic: !block.italic });
                            }}
                            className={`p-1 rounded text-xs ${
                              block.italic
                                ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                            }`}
                            title="Italic"
                          >
                            <Italic className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(block.id, -1);
                            }}
                            className="p-1 rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                            title="Move up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(block.id, 1);
                            }}
                            className="p-1 rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                            title="Move down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-700 mx-1" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!aiFeedbackPanelOpen) onToggleAiFeedbackPanel();
                              handleRunEditorAIAction('improve');
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] whitespace-nowrap"
                          >
                            <Sparkles className="w-3 h-3" />
                            Improve with AI
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteBlock(block.id);
                            }}
                            className="p-1 rounded text-zinc-400 hover:text-red-500"
                            title="Delete block"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="flex items-start gap-2">
                        {/* Left Gutter Add Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addBlockAfter(block.id, 'paragraph');
                          }}
                          title="Add block below"
                          aria-label="Add block below"
                          className="opacity-0 group-hover:opacity-100 mt-1.5 p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-opacity shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>

                        {/* Block Content */}
                        <div className="flex-1 min-w-0">
                          {block.type === 'image' ? (
                            <div className="my-2 rounded-xl overflow-hidden border border-slate-200/80 dark:border-[#1E3158] bg-slate-50 dark:bg-[#0B152B]">
                              <img
                                src={block.imageUrl || ASSETS.noteCover}
                                alt={block.imageCaption || 'Note visual attachment'}
                                referrerPolicy="no-referrer"
                                className="w-full max-h-72 object-cover"
                              />
                              <div className="px-3.5 py-2 border-t border-slate-200/70 dark:border-[#1E3158]">
                                <input
                                  type="text"
                                  value={block.imageCaption || ''}
                                  onChange={(e) => updateBlock(block.id, { imageCaption: e.target.value })}
                                  placeholder="Add an image caption..."
                                  className="w-full bg-transparent text-xs text-slate-500 dark:text-slate-400 focus:outline-none"
                                />
                              </div>
                            </div>
                          ) : block.type === 'code' ? (
                            <div className="my-1 rounded-xl border border-slate-200 dark:border-[#1E3158] bg-[#060B18] text-slate-100 p-4">
                              <textarea
                                rows={Math.max(2, block.content.split('\n').length)}
                                value={block.content}
                                onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                                placeholder="// Write snippet..."
                                className="w-full bg-transparent font-mono text-[13px] leading-relaxed resize-none focus:outline-none text-slate-100"
                              />
                            </div>
                          ) : block.type === 'quote' ? (
                            <div className="my-1 rounded-xl border border-slate-200/80 dark:border-[#1E3158] bg-slate-50/90 dark:bg-[#132242]/75 px-5 py-3.5 flex items-start gap-3">
                              <Quote className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)] opacity-75" />
                              <textarea
                                rows={Math.max(1, Math.ceil(block.content.length / 68))}
                                value={block.content}
                                onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    addBlockAfter(block.id, 'paragraph');
                                  }
                                }}
                                placeholder="Write a quote or core principle..."
                                className={`w-full bg-transparent resize-none text-[15px] italic text-zinc-700 dark:text-zinc-300 leading-relaxed focus:outline-none ${getBlockTextAlignClass(
                                  block.align
                                )}`}
                              />
                            </div>
                          ) : (
                            <div className="flex items-start gap-2.5">
                              {block.type === 'checklist' && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    updateBlock(block.id, { checked: !block.checked });
                                  }}
                                  aria-label={block.checked ? 'Uncheck item' : 'Check item'}
                                  className={`mt-1.5 w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                                    block.checked
                                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                                      : 'border-zinc-300 dark:border-zinc-600 hover:border-[var(--accent)]'
                                  }`}
                                >
                                  {block.checked && <Check className="w-3 h-3 stroke-[3]" />}
                                </button>
                              )}

                              {block.type === 'bullet' && (
                                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                              )}

                              {block.type === 'numbered' && (
                                <span className="mt-1 font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500 shrink-0 tabular-nums w-4">
                                  {currentNumber}.
                                </span>
                              )}

                              <textarea
                                ref={(el) => {
                                  blockRefs.current[block.id] = el;
                                }}
                                rows={Math.max(
                                  1,
                                  Math.ceil((block.content.length || 1) / (block.type === 'heading1' ? 40 : 68))
                                )}
                                value={block.content}
                                onFocus={() => onSelectBlock(block.id)}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateBlock(block.id, { content: val });
                                  if (val === '/') {
                                    setSlashMenuBlockId(block.id);
                                  } else if (slashMenuBlockId === block.id && !val.startsWith('/')) {
                                    setSlashMenuBlockId(null);
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    const nextType =
                                      block.type === 'bullet' || block.type === 'numbered' || block.type === 'checklist'
                                        ? block.type
                                        : 'paragraph';
                                    addBlockAfter(block.id, nextType);
                                  } else if (e.key === 'Backspace' && block.content === '' && index > 0) {
                                    e.preventDefault();
                                    deleteBlock(block.id);
                                  } else if (e.key === 'Escape') {
                                    setSlashMenuBlockId(null);
                                  }
                                }}
                                placeholder={
                                  block.type === 'heading1'
                                    ? 'Heading 1'
                                    : block.type === 'heading2'
                                      ? 'Heading 2'
                                      : "Start writing your idea... (pause briefly for AI review, or type '/')"
                                }
                                className={`w-full bg-transparent resize-none focus:outline-none leading-relaxed ${getBlockTextAlignClass(
                                  block.align
                                )} ${
                                  block.type === 'heading1'
                                    ? 'font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 pt-2'
                                    : block.type === 'heading2'
                                      ? 'font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100 pt-1.5'
                                      : 'text-[15.5px] text-zinc-700 dark:text-zinc-300'
                                } ${block.bold ? 'font-semibold' : ''} ${block.italic ? 'italic' : ''} ${
                                  block.underline ? 'underline underline-offset-4' : ''
                                } ${block.checked ? 'line-through text-zinc-400 dark:text-zinc-500' : ''}`}
                              />
                            </div>
                          )}

                          {block.linkUrl && (
                            <a
                              href={block.linkUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs mt-1 hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              <LinkIcon className="w-3 h-3" />
                              {block.linkUrl}
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Slash Command Popover */}
                      {slashMenuBlockId === block.id && (
                        <div className="ml-8 mt-1 w-64 rounded-xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-xl p-1.5 z-30">
                          <p className="px-2.5 py-1 text-[11px] font-medium text-slate-400">Insert block</p>
                          <div className="max-h-60 overflow-y-auto space-y-0.5">
                            {SLASH_OPTIONS.map((opt) => (
                              <button
                                key={opt.type}
                                type="button"
                                onClick={() => convertBlockType(block.id, opt.type)}
                                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-[#1B2F5B] transition-colors"
                              >
                                <span className="p-1.5 rounded-md bg-slate-100 dark:bg-[#0B152B] text-slate-600 dark:text-slate-300">
                                  {opt.icon}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100">
                                    {opt.label}
                                  </p>
                                  <p className="text-[11px] text-zinc-500 truncate">{opt.desc}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* D. Unobtrusive Inline Contextual AI Suggestion */}
                    {inlineSuggestForBlock && (
                      <div className="ml-7 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2 text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                            <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            <span>{inlineSuggestForBlock.text}</span>
                          </div>
                        </div>

                        {inlineLearnMore && (
                          <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 pl-5 leading-relaxed">
                            {inlineSuggestForBlock.rationale}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pl-5">
                          <button
                            type="button"
                            onClick={handleApplyInlineSuggestion}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium text-white hover:opacity-95 transition-opacity"
                            style={{ backgroundColor: 'var(--accent)' }}
                          >
                            Apply Suggestion
                          </button>
                          <button
                            type="button"
                            onClick={() => setInlineLearnMore((v) => !v)}
                            className="px-2 py-1 rounded-md text-[11px] font-medium text-zinc-700 dark:text-zinc-200 hover:bg-white/60 dark:hover:bg-zinc-800/60"
                          >
                            {inlineLearnMore ? 'Hide Note' : 'Learn More'}
                          </button>
                          <button
                            type="button"
                            onClick={handleDismissInlineSuggestion}
                            className="px-2 py-1 rounded-md text-[11px] text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add Block Trigger */}
              <button
                type="button"
                onClick={() => {
                  const lastId = note.blocks[note.blocks.length - 1]?.id || '';
                  addBlockAfter(lastId, 'paragraph');
                }}
                className="w-full text-left pl-9 py-2 text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
              >
                + Add a new block...
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* B & C. Integrated Context-Aware AI Feedback Panel */}
      <AnimatePresence initial={false}>
        {aiFeedbackPanelOpen && (
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex w-[370px] xl:w-[395px] shrink-0 flex-col border-l border-slate-200/80 dark:border-[#1A2B4F] bg-[#F6F8FC] dark:bg-[#091124]"
          >
          {/* Panel Header */}
          <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-[#1A2B4F] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-[13.5px] text-[#0F1B3D] dark:text-slate-100 leading-tight">
                  Note AI Partner
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {NOTE_TYPE_LABELS[currentFeedback.detectedType]} · {getStatusDisplay()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAutoAiEnabled((prev) => {
                    const next = !prev;
                    setAiStatus(next ? 'available' : 'paused');
                    return next;
                  });
                }}
                title={autoAiEnabled ? 'Pause automatic AI review' : 'Resume automatic AI review'}
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1B3D] dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-[#16274D] transition-colors"
              >
                {autoAiEnabled ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => triggerAIAnalysis(note)}
                title="Request fresh AI review"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1B3D] dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-[#16274D] transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${aiStatus === 'reviewing' ? 'animate-spin' : ''}`} />
              </button>
              <button
                type="button"
                onClick={onToggleAiFeedbackPanel}
                title="Collapse AI feedback"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F1B3D] dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-[#16274D] transition-colors"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Feedback Sections */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiStatus === 'reviewing' && (
              <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-medium text-[var(--accent)]">
                <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
                <span>Thinkspace AI is reviewing your idea...</span>
              </div>
            )}

            {/* 1. Initial Feedback */}
            <div className="bg-white dark:bg-[#132242] border border-slate-200/80 dark:border-[#243966] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F1B3D] dark:text-slate-100">
                <CheckCircle2 className="w-3.5 h-3.5 text-pink-500" />
                <span>1. Initial Feedback</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentFeedback.initialFeedback.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* 2. Areas for Improvement */}
            <div className="bg-white dark:bg-[#132242] border border-slate-200/80 dark:border-[#243966] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F1B3D] dark:text-slate-100">
                <AlertTriangle className="w-3.5 h-3.5 text-pink-400" />
                <span>2. Areas for Improvement</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentFeedback.areasForImprovement.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-pink-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Suggestions to Consider */}
            <div className="bg-white dark:bg-[#132242] border border-slate-200/80 dark:border-[#243966] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F1B3D] dark:text-slate-100">
                <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>3. Suggestions to Consider</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentFeedback.suggestionsToConsider.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Next Steps */}
            <div className="bg-white dark:bg-[#132242] border border-slate-200/80 dark:border-[#243966] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F1B3D] dark:text-slate-100">
                <Compass className="w-3.5 h-3.5 text-sky-500" />
                <span>4. Next Steps</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentFeedback.nextSteps.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-[11px] text-slate-400">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Questions to Think About */}
            <div className="bg-white dark:bg-[#132242] border border-slate-200/80 dark:border-[#243966] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F1B3D] dark:text-slate-100">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                <span>5. Questions to Think About</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentFeedback.questionsToThinkAbout.map((item, i) => (
                  <li key={i} className="italic">&ldquo;{item}&rdquo;</li>
                ))}
              </ul>
            </div>

            {/* Interactive AI Action Output Card */}
            {actionResult && (
              <div className="rounded-xl border border-[var(--accent-border)] bg-white dark:bg-[#132242] p-3.5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    {actionResult.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActionResult(null)}
                    className="p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                    aria-label="Dismiss AI output"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs text-zinc-700 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed">
                  {actionResult.content}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => handleInsertAIContent(actionResult.content)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <FilePlus2 className="w-3 h-3" />
                    Insert
                  </button>
                  {selectedBlockId && (
                    <button
                      type="button"
                      onClick={() => handleReplaceSelectedWithAI(actionResult.content)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-[var(--accent)]"
                    >
                      <Replace className="w-3 h-3" />
                      Replace Selected
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(actionResult.content).catch(() => {});
                      onToast('Copied suggestion');
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    <Copy className="w-3 h-3" />
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunEditorAIAction(actionResult.actionKey)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    <RefreshCw className="w-3 h-3" />
                    More
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* C. Interactive AI Actions Footer */}
          <div className="p-3.5 border-t border-slate-200/80 dark:border-[#1A2B4F] bg-white/85 dark:bg-[#0E1A33] space-y-2.5 shrink-0">
            <div className="grid grid-cols-2 gap-1.5">
              {EDITOR_AI_ACTIONS.map((act) => (
                <button
                  key={act.key}
                  type="button"
                  onClick={() => handleRunEditorAIAction(act.key)}
                  className="px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium text-left bg-slate-100/90 dark:bg-[#132242] text-slate-700 dark:text-slate-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors truncate"
                >
                  {act.label}
                </button>
              ))}
            </div>

            {askInputOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!askQuery.trim()) return;
                  handleRunEditorAIAction('ask', askQuery.trim());
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  autoFocus
                  type="text"
                  value={askQuery}
                  onChange={(e) => setAskQuery(e.target.value)}
                  placeholder="Ask about this note..."
                  className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#243966] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={!askQuery.trim()}
                  className="h-8 px-2.5 rounded-lg text-white disabled:opacity-40"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile/Tablet Floating AI Feedback Drawer when toggled */}
      <AnimatePresence>
        {aiFeedbackPanelOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 bg-[#060B18]/55"
              onClick={onToggleAiFeedbackPanel}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[360px] max-w-[92vw] h-full bg-[#F6F8FC] dark:bg-[#091124] z-10 flex flex-col shadow-2xl"
            >
              <div className="px-4 py-3.5 border-b border-slate-200 dark:border-[#1A2B4F] flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <span className="font-display font-semibold text-sm text-[#0F1B3D] dark:text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Note AI Partner</span>
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {NOTE_TYPE_LABELS[currentFeedback.detectedType]} · {getStatusDisplay()}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoAiEnabled((prev) => {
                        const next = !prev;
                        setAiStatus(next ? 'available' : 'paused');
                        return next;
                      });
                    }}
                    title={autoAiEnabled ? 'Pause automatic AI review' : 'Resume automatic AI review'}
                    className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-[#16274D]"
                  >
                    {autoAiEnabled ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerAIAnalysis(note)}
                    title="Request fresh AI review"
                    className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-[#16274D]"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${aiStatus === 'reviewing' ? 'animate-spin' : ''}`} />
                  </button>
                  <button onClick={onToggleAiFeedbackPanel} className="p-1.5 text-slate-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
                {aiStatus === 'reviewing' && (
                  <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
                    <span>Thinkspace AI is reviewing your idea...</span>
                  </div>
                )}

                <div className="bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] rounded-xl p-3 space-y-1.5">
                  <p className="font-semibold text-[#0F1B3D] dark:text-slate-100">1. Initial Feedback</p>
                  {currentFeedback.initialFeedback.map((t, i) => (
                    <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed">{t}</p>
                  ))}
                </div>
                <div className="bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] rounded-xl p-3 space-y-1.5">
                  <p className="font-semibold text-[#0F1B3D] dark:text-slate-100">2. Areas for Improvement</p>
                  {currentFeedback.areasForImprovement.map((t, i) => (
                    <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed">• {t}</p>
                  ))}
                </div>
                <div className="bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] rounded-xl p-3 space-y-1.5">
                  <p className="font-semibold text-[#0F1B3D] dark:text-slate-100">3. Suggestions to Consider</p>
                  {currentFeedback.suggestionsToConsider.map((t, i) => (
                    <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed">• {t}</p>
                  ))}
                </div>
                <div className="bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] rounded-xl p-3 space-y-1.5">
                  <p className="font-semibold text-[#0F1B3D] dark:text-slate-100">4. Next Steps</p>
                  {currentFeedback.nextSteps.map((t, i) => (
                    <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed">{i + 1}. {t}</p>
                  ))}
                </div>
                <div className="bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] rounded-xl p-3 space-y-1.5">
                  <p className="font-semibold text-[#0F1B3D] dark:text-slate-100">5. Questions to Think About</p>
                  {currentFeedback.questionsToThinkAbout.map((t, i) => (
                    <p key={i} className="text-slate-600 dark:text-slate-300 italic leading-relaxed">&ldquo;{t}&rdquo;</p>
                  ))}
                </div>

                {actionResult && (
                  <div className="rounded-xl border border-[var(--accent-border)] bg-white dark:bg-[#132242] p-3.5 space-y-2.5 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {actionResult.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActionResult(null)}
                        className="p-0.5 text-zinc-400"
                        aria-label="Dismiss AI output"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xs text-zinc-700 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed">
                      {actionResult.content}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      <button
                        type="button"
                        onClick={() => handleInsertAIContent(actionResult.content)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-white"
                        style={{ backgroundColor: 'var(--accent)' }}
                      >
                        <FilePlus2 className="w-3 h-3" />
                        Insert
                      </button>
                      {selectedBlockId && (
                        <button
                          type="button"
                          onClick={() => handleReplaceSelectedWithAI(actionResult.content)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"
                        >
                          <Replace className="w-3 h-3" />
                          Replace Selected
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3.5 border-t border-slate-200 dark:border-[#1A2B4F] bg-white/95 dark:bg-[#0E1A33] space-y-2 shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
                <div className="grid grid-cols-2 gap-1.5">
                  {EDITOR_AI_ACTIONS.map((act) => (
                    <button
                      key={act.key}
                      type="button"
                      onClick={() => handleRunEditorAIAction(act.key)}
                      className="px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium text-left bg-slate-100/90 dark:bg-[#132242] text-slate-700 dark:text-slate-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors truncate"
                    >
                      {act.label}
                    </button>
                  ))}
                </div>

                {askInputOpen && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!askQuery.trim()) return;
                      handleRunEditorAIAction('ask', askQuery.trim());
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      autoFocus
                      type="text"
                      value={askQuery}
                      onChange={(e) => setAskQuery(e.target.value)}
                      placeholder="Ask about this note..."
                      className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#243966] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="submit"
                      disabled={!askQuery.trim()}
                      className="h-8 px-2.5 rounded-lg text-white disabled:opacity-40"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {shareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShareModalOpen(false)}
              className="fixed inset-0 bg-[#060B18]/60 backdrop-blur-[1px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold text-base text-[#0F1B3D] dark:text-slate-100">
                  Share &ldquo;{note.title}&rdquo;
                </h3>
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Invite collaborators to review, comment, or co-edit this note in Thinkspace.
              </p>

              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={`https://thinkspace.studio/notes/${note.id}`}
                  className="flex-1 px-3 py-2 rounded-lg text-xs font-mono bg-slate-100 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-slate-700 dark:text-slate-300"
                />
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(`https://thinkspace.studio/notes/${note.id}`).catch(() => {});
                    onToast('Link copied', 'Collaborators with access can open this note directly.');
                    setShareModalOpen(false);
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium text-white shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  Copy Link
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
