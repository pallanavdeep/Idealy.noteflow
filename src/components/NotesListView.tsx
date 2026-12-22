import React, { useState } from 'react';
import { Plus, Search, Star, LayoutGrid, List, ArrowRight, Folder, Trash2 } from 'lucide-react';
import { FolderItem, NoteItem } from '../types/thinkspace';
import { ThinkspaceMascot } from './ThinkspaceMascot';

interface NotesListViewProps {
  notes: NoteItem[];
  folders: FolderItem[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  onSelectNote: (noteId: string) => void;
  onCreateNote: (folderId?: string) => void;
  onToggleFavorite: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
}

export const NotesListView: React.FC<NotesListViewProps> = ({
  notes,
  folders,
  selectedFolderId,
  onSelectFolder,
  onSelectNote,
  onCreateNote,
  onToggleFavorite,
  onDeleteNote,
}) => {
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeFolder = folders.find((f) => f.id === selectedFolderId);

  const filteredNotes = notes.filter((note) => {
    if (selectedFolderId && note.folderId !== selectedFolderId) return false;
    if (onlyFavorites && !note.isFavorite) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        note.title.toLowerCase().includes(q) ||
        note.preview.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {activeFolder ? activeFolder.name : 'My Notes'}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} in{' '}
            {activeFolder ? 'this folder' : 'your workspace'}
          </p>
        </div>

        <button
          onClick={() => onCreateNote(selectedFolderId || undefined)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-white hover:opacity-95 transition-opacity whitespace-nowrap"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Plus className="w-4 h-4" />
          New Note
        </button>
      </div>

      {/* Filter & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter notes..."
              className="h-9 pl-8 pr-3 rounded-lg text-xs bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-[#1E3158] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[var(--accent)] w-56"
            />
          </div>

          {/* Folder Filter Segmented Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F] overflow-x-auto max-w-full">
            <button
              onClick={() => onSelectFolder(null)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                !selectedFolderId
                  ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-50 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-100'
              }`}
            >
              All
            </button>
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => onSelectFolder(folder.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedFolderId === folder.id
                    ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-50 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-100'
                }`}
              >
                {folder.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
              onlyFavorites
                ? 'border-pink-300 dark:border-pink-500/40 bg-pink-50 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400'
                : 'border-slate-200 dark:border-[#1E3158] bg-white dark:bg-[#0E1A33] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#132242]'
            }`}
          >
            <Star className="w-3.5 h-3.5" fill={onlyFavorites ? 'currentColor' : 'none'} />
            Starred
          </button>
        </div>

        {/* Grid / List View Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F]">
          <button
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-100 shadow-2xs'
                : 'text-slate-500 hover:text-[#0F1B3D] dark:hover:text-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            aria-label="List view"
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === 'list'
                ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-100 shadow-2xs'
                : 'text-slate-500 hover:text-[#0F1B3D] dark:hover:text-slate-200'
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#243966] bg-white/60 dark:bg-[#0E1A33]/60 p-10 text-center space-y-3">
          <ThinkspaceMascot mood="curious" size={84} className="mx-auto" label="Pip looking for matching notes" />
          <h3 className="font-display font-semibold text-base text-zinc-900 dark:text-zinc-100">
            Pip couldn&apos;t find matching notes
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
            Clear your filter or start a fresh canvas right here.
          </p>
          <button
            onClick={() => onCreateNote(selectedFolderId || undefined)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            Create Note
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredNotes.map((note) => {
            const folder = folders.find((f) => f.id === note.folderId);
            return (
              <div
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelectNote(note.id);
                }}
                className="group bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] hover:border-[var(--accent-border)] rounded-xl p-5 flex flex-col justify-between cursor-pointer transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 min-w-0">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: note.colorDot }} />
                      <span className="truncate">{folder?.name || note.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">{note.updatedAt}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(note.id);
                        }}
                        aria-label="Toggle favorite"
                        className={`p-1 rounded ${
                          note.isFavorite ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-600 hover:text-amber-500'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" fill={note.isFavorite ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteNote(note.id);
                        }}
                        aria-label="Delete note"
                        className="opacity-0 group-hover:opacity-100 p-1 rounded text-zinc-400 hover:text-red-500 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-[15px] text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                    {note.title}
                  </h3>
                  <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {note.preview}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/70 flex items-center justify-between text-xs text-zinc-400">
                  <span className="tabular-nums">{note.blocks.length} blocks</span>
                  <span className="inline-flex items-center gap-1 font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-[var(--accent)]">
                    Edit
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-xl divide-y divide-slate-100 dark:divide-[#1A2B4F] overflow-hidden">
          {filteredNotes.map((note) => {
            const folder = folders.find((f) => f.id === note.folderId);
            return (
              <div
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className="group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: note.colorDot }} />
                  <div className="min-w-0">
                    <h3 className="font-display font-medium text-sm text-zinc-900 dark:text-zinc-100 truncate group-hover:text-[var(--accent)]">
                      {note.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{note.preview}</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-4 text-xs text-zinc-400 shrink-0">
                  <span>{folder?.name || note.category}</span>
                  <span className="tabular-nums w-20 text-right">{note.updatedAt}</span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(note.id);
                    }}
                    className={`p-1.5 rounded ${
                      note.isFavorite ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-600 hover:text-amber-500'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" fill={note.isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
