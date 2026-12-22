export type PageRoute =
  | 'dashboard'
  | 'notes'
  | 'editor'
  | 'boards'
  | 'updates'
  | 'profile'
  | 'settings';

export type AccentPreset = 'pink' | 'indigo' | 'violet' | 'cobalt' | 'emerald' | 'rose';

export type FontPreset = 'jakarta' | 'swiss' | 'geometric' | 'editorial' | 'warm' | 'mono';

export type BlockType =
  | 'heading1'
  | 'heading2'
  | 'paragraph'
  | 'bullet'
  | 'numbered'
  | 'checklist'
  | 'quote'
  | 'code'
  | 'image';

export type NoteType = 'business' | 'project' | 'creative' | 'brainstorm';

export interface NoteBlock {
  id: string;
  type: BlockType;
  content: string;
  checked?: boolean;
  align?: 'left' | 'center' | 'right';
  imageUrl?: string;
  imageCaption?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  linkUrl?: string;
}

export interface NoteItem {
  id: string;
  title: string;
  folderId: string;
  projectId?: string;
  category: string;
  noteType: NoteType;
  colorDot: string;
  updatedAt: string;
  createdAt: string;
  isFavorite: boolean;
  isPinned?: boolean;
  isBrainstorm?: boolean;
  ideasDevelopedCount?: number;
  preview: string;
  blocks: NoteBlock[];
}

export interface FolderItem {
  id: string;
  name: string;
  color: string;
  isExpanded: boolean;
}

export type TaskStatus = 'ideas' | 'planning' | 'in-progress' | 'completed';

export interface BoardTask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  assigneeName: string;
  assigneeAvatar: string;
  dueDate: string;
  linkedNoteId?: string;
}

export interface ProjectBoard {
  id: string;
  name: string;
  description: string;
  category: string;
  accentColor: string;
  needsAttention?: boolean;
  attentionNote?: string;
  linkedNoteIds: string[];
  tasks: BoardTask[];
}

export type EditorAIActionKey =
  | 'improve'
  | 'expand'
  | 'organize'
  | 'challenge'
  | 'next-steps'
  | 'ask';

export type AIStatusState = 'ready' | 'reviewing' | 'available' | 'paused';

export interface InlineAISuggestion {
  id: string;
  targetBlockId: string;
  text: string;
  rationale: string;
  applyContent: string;
  dismissed?: boolean;
}

export interface NoteAIFeedback {
  noteId: string;
  detectedType: NoteType;
  initialFeedback: string[];
  areasForImprovement: string[];
  suggestionsToConsider: string[];
  nextSteps: string[];
  questionsToThinkAbout: string[];
  inlineSuggestion: InlineAISuggestion | null;
  lastAnalyzedCharCount: number;
  updatedLabel: string;
}

export interface EditorAIActionResult {
  id: string;
  actionKey: EditorAIActionKey;
  title: string;
  content: string;
}

export interface NotificationItem {
  id: string;
  type: 'invite' | 'comment' | 'project';
  title: string;
  body: string;
  time: string;
  read: boolean;
  avatar?: string;
}

export interface WorkspacePreferences {
  theme: 'light' | 'dark';
  accent: AccentPreset;
  font: FontPreset;
  editorWidth: 'comfortable' | 'wide';
  showFavoritesInSidebar: boolean;
  showRecentInSidebar: boolean;
  compactDensity: boolean;
}

export interface UserProfile {
  name: string;
  firstName: string;
  role: string;
  email: string;
  location: string;
  bio: string;
  avatar: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

export type UpdateStatus = 'new' | 'recently-updated' | 'in-development' | 'coming-soon';

export interface UpdateTemplateSection {
  label: string;
  placeholder: string;
}

export interface UpdateTemplatePreview {
  kind: 'community' | 'marketplace';
  templateTitle: string;
  templateSubtitle: string;
  sampleMeta: string;
  sections: UpdateTemplateSection[];
  noteTitle: string;
  noteBody: string;
}

export interface ProductUpdateItem {
  id: string;
  title: string;
  shortDesc: string;
  status: UpdateStatus;
  releaseLabel: string;
  illustration:
    | 'voice'
    | 'mindmap'
    | 'templates'
    | 'collab'
    | 'stickers'
    | 'focus'
    | 'community'
    | 'marketplace';
  interactiveHint: string;
  cheers: number;
  cheered?: boolean;
  templatePreview?: UpdateTemplatePreview;
}


