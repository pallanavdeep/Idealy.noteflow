import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb, X, FilePlus2 } from 'lucide-react';

interface QuickIdeaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveAsNote: (title: string, body: string) => void;
}

export const QuickIdeaModal: React.FC<QuickIdeaModalProps> = ({
  isOpen,
  onClose,
  onSaveAsNote,
}) => {
  const [thought, setThought] = useState('');

  const handleSave = () => {
    if (!thought.trim()) return;
    const firstLine = thought.trim().split(/[.!?\n]/)[0].slice(0, 50) || 'Captured Idea';
    onSaveAsNote(firstLine, thought.trim());
    setThought('');
    onClose();
  };

  const handleClose = () => {
    setThought('');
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
            onClick={handleClose}
            className="fixed inset-0 bg-[#060B18]/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 dark:border-[#1A2B4F] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-500/15 text-pink-500 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#0F1B3D] dark:text-slate-100">
                    Capture a New Idea
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Jot down a thought and open it in a note — in-note AI will review as you write
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close idea capture"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <textarea
                autoFocus
                rows={4}
                value={thought}
                onChange={(e) => setThought(e.target.value)}
                placeholder="Write an unedited spark, product concept, or question on your mind..."
                className="w-full resize-none rounded-xl p-3.5 text-sm leading-relaxed bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[var(--accent)]"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1B2F5B]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!thought.trim()}
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white disabled:opacity-40 transition-opacity"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  Save &amp; Open Note
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

