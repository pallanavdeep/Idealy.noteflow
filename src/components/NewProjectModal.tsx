import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FolderKanban, X } from 'lucide-react';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateBoard: (board: { name: string; description: string; category: string }) => void;
}

const PROJECT_CATEGORIES = [
  'Product Release',
  'Venture Concept',
  'Design Systems',
  'Creative Campaign',
  'Community Pilot',
];

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateBoard,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Product Release');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreateBoard({
      name: name.trim(),
      description:
        description.trim() || 'Structured workspace board for organizing ideas, tasks, and milestones.',
      category,
    });
    setName('');
    setDescription('');
    setCategory('Product Release');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#060B18]/60 backdrop-blur-[2px]"
          />

          <motion.form
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-500/15 text-pink-500 flex items-center justify-center">
                  <FolderKanban className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base text-[#0F1B3D] dark:text-slate-100">
                    Start a New Project
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Create a board to organize ideas into milestones
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="p-1 text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Project Name
                </label>
                <input
                  autoFocus
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Founder Beta Launch"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[var(--accent)]"
                >
                  {PROJECT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What are you building and what does success look like?"
                  className="w-full resize-none px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1B2F5B]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-medium text-white hover:opacity-95 transition-opacity"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Create Project
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
};
