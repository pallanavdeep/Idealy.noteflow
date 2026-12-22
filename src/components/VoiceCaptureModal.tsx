import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mic, Pause, Play, Square, X, FilePlus2, RotateCcw } from 'lucide-react';

interface VoiceCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeNoteTitle?: string;
  onSaveTranscript: (transcript: string, mode: 'append' | 'new') => void;
}

const SAMPLE_SENTENCES = [
  'Before we finalize the Q4 launch checklist, let us simplify the onboarding empty state.',
  'Users should be able to open Thinkspace and capture a voice memo or rough paragraph within three seconds.',
  'Then Thinkspace AI can organize the messy transcript into clear headings and two or three actionable next steps.',
  'Also remember to share the updated prototype with Maya and Marcus before Thursday review.',
];

export const VoiceCaptureModal: React.FC<VoiceCaptureModalProps> = ({
  isOpen,
  onClose,
  activeNoteTitle,
  onSaveTranscript,
}) => {
  const [status, setStatus] = useState<'recording' | 'paused' | 'stopped'>('recording');
  const [seconds, setSeconds] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [bars, setBars] = useState<number[]>(Array.from({ length: 24 }, () => 25));

  useEffect(() => {
    if (!isOpen) return;
    setStatus('recording');
    setSeconds(0);
    setTranscript('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || status !== 'recording') return;

    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
      setBars(Array.from({ length: 24 }, () => Math.floor(18 + Math.random() * 76)));
    }, 1000);

    const waveTimer = window.setInterval(() => {
      setBars(Array.from({ length: 24 }, () => Math.floor(16 + Math.random() * 80)));
    }, 180);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(waveTimer);
    };
  }, [isOpen, status]);

  useEffect(() => {
    if (!isOpen || status !== 'recording') return;
    if (seconds === 1) setTranscript(SAMPLE_SENTENCES[0]);
    if (seconds === 3) setTranscript(`${SAMPLE_SENTENCES[0]} ${SAMPLE_SENTENCES[1]}`);
    if (seconds === 6) setTranscript(`${SAMPLE_SENTENCES[0]} ${SAMPLE_SENTENCES[1]} ${SAMPLE_SENTENCES[2]}`);
    if (seconds === 9) setTranscript(SAMPLE_SENTENCES.join(' '));
  }, [seconds, isOpen, status]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60)
      .toString()
      .padStart(2, '0');
    const secs = (totalSec % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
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
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl overflow-hidden"
          >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-[#1A2B4F] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm text-[#0F1B3D] dark:text-slate-100">
                Voice-to-Note Capture
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {status === 'recording'
                  ? 'Listening and transcribing...'
                  : status === 'paused'
                    ? 'Recording paused'
                    : 'Transcript ready to insert'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close voice capture modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B2F5B] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Waveform & Timer */}
        <div className="px-6 py-6 bg-slate-50/75 dark:bg-[#0B152B] border-b border-slate-100 dark:border-[#1A2B4F] flex flex-col items-center gap-5">
          <div className="font-mono text-2xl font-semibold text-[#0F1B3D] dark:text-slate-50 tabular-nums">
            {formatTime(seconds)}
          </div>

          <div className="h-14 flex items-center justify-center gap-1.5 w-full max-w-xs">
            {bars.map((height, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full transition-all duration-150"
                style={{
                  height: status === 'recording' ? `${height}%` : '22%',
                  backgroundColor: status === 'recording' ? 'var(--accent)' : 'rgba(148,163,184,0.35)',
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            {status !== 'stopped' ? (
              <>
                <button
                  onClick={() => setStatus(status === 'recording' ? 'paused' : 'recording')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#1B2F5B] transition-colors"
                >
                  {status === 'recording' ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Resume
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setStatus('stopped');
                    if (!transcript) setTranscript(SAMPLE_SENTENCES.slice(0, 2).join(' '));
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-[#0F1B3D] dark:bg-pink-500 text-white hover:opacity-90 transition-opacity"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop Recording
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setSeconds(0);
                  setTranscript('');
                  setStatus('recording');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#1B2F5B] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Record Again
              </button>
            )}
          </div>
        </div>

        {/* Transcription Preview */}
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Transcription Preview (editable)
              </label>
            </div>
            <textarea
              rows={4}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Speak naturally — your words will appear here in real time..."
              className="w-full resize-none rounded-xl p-3.5 text-[13.5px] leading-relaxed bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1B2F5B] transition-colors"
            >
              Cancel
            </button>
            {activeNoteTitle && (
              <button
                disabled={!transcript.trim()}
                onClick={() => {
                  onSaveTranscript(transcript.trim(), 'append');
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-[#243966] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#1B2F5B] disabled:opacity-40 transition-colors"
              >
                Add to &ldquo;{activeNoteTitle}&rdquo;
              </button>
            )}
            <button
              disabled={!transcript.trim()}
              onClick={() => {
                onSaveTranscript(transcript.trim(), 'new');
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white disabled:opacity-40 transition-opacity"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              Add to Note
            </button>
          </div>
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
