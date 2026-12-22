import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Sparkles,
  Clock,
  Wrench,
  Compass,
  Heart,
  Play,
  CheckCircle2,
  RefreshCw,
  FilePlus2,
  Copy,
  MessageSquare,
  Briefcase,
  Bookmark,
  ChevronUp,
} from 'lucide-react';
import { ProductUpdateItem, UpdateStatus, UpdateTemplatePreview } from '../types/thinkspace';
import { ThinkspaceMascot } from './ThinkspaceMascot';

interface UpdatesViewProps {
  updates: ProductUpdateItem[];
  onToggleCheer: (updateId: string) => void;
  onToast: (title: string, description?: string) => void;
  onCreateFromTemplate?: (title: string, body: string) => void;
}

type StatusFilter = 'all' | UpdateStatus;

const STATUS_META: Record<
  UpdateStatus,
  { label: string; colorClass: string; icon: React.ReactNode }
> = {
  new: {
    label: 'New',
    colorClass: 'text-pink-600 dark:text-pink-400',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  'recently-updated': {
    label: 'Recently Updated',
    colorClass: 'text-sky-600 dark:text-sky-300',
    icon: <RefreshCw className="w-3.5 h-3.5" />,
  },
  'in-development': {
    label: 'In Development',
    colorClass: 'text-rose-600 dark:text-rose-300',
    icon: <Wrench className="w-3.5 h-3.5" />,
  },
  'coming-soon': {
    label: 'Coming Soon',
    colorClass: 'text-indigo-600 dark:text-indigo-300',
    icon: <Compass className="w-3.5 h-3.5" />,
  },
};

const CartoonMiniIllustration: React.FC<{ kind: ProductUpdateItem['illustration'] }> = ({ kind }) => {
  switch (kind) {
    case 'voice':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <rect x="6" y="8" width="76" height="48" rx="14" fill="#EC4899" fillOpacity="0.16" stroke="#EC4899" strokeWidth="2.5" />
          <rect x="20" y="24" width="6" height="16" rx="3" fill="#EC4899" />
          <rect x="31" y="16" width="6" height="32" rx="3" fill="#F472B6" />
          <rect x="42" y="20" width="6" height="24" rx="3" fill="#60A5FA" />
          <rect x="53" y="14" width="6" height="36" rx="3" fill="#F472B6" />
          <rect x="64" y="25" width="6" height="14" rx="3" fill="#EC4899" />
        </svg>
      );
    case 'mindmap':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <path d="M24 32h18M42 32l16-14M42 32l16 14" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
          <rect x="8" y="22" width="20" height="20" rx="7" fill="#EC4899" stroke="#0B152B" strokeWidth="2.2" />
          <rect x="56" y="8" width="24" height="18" rx="6" fill="#FBCFE8" stroke="#0B152B" strokeWidth="2.2" />
          <rect x="56" y="38" width="24" height="18" rx="6" fill="#60A5FA" stroke="#0B152B" strokeWidth="2.2" />
        </svg>
      );
    case 'community':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <rect x="8" y="10" width="44" height="30" rx="10" fill="#F472B6" stroke="#0B152B" strokeWidth="2.4" />
          <path d="M18 40l-4 9 11-5" fill="#F472B6" stroke="#0B152B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 21h22M18 29h15" stroke="#0B152B" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="42" y="24" width="38" height="26" rx="9" fill="#93C5FD" stroke="#0B152B" strokeWidth="2.4" />
          <circle cx="54" cy="37" r="2.6" fill="#0B152B" />
          <circle cx="62" cy="37" r="2.6" fill="#0B152B" />
          <circle cx="70" cy="37" r="2.6" fill="#0B152B" />
        </svg>
      );
    case 'marketplace':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <path d="M33 17v-4a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v4" stroke="#F472B6" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="14" y="17" width="60" height="36" rx="10" fill="#3B82F6" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="2.4" />
          <rect x="20" y="23" width="48" height="24" rx="7" fill="#FBCFE8" stroke="#0B152B" strokeWidth="2.2" />
          <path d="M29 32h18M29 39h28" stroke="#0B152B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="57" cy="31" r="4" fill="#EC4899" stroke="#0B152B" strokeWidth="2" />
        </svg>
      );
    case 'templates':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <rect x="14" y="14" width="44" height="40" rx="9" fill="#F472B6" fillOpacity="0.3" stroke="#EC4899" strokeWidth="2.4" />
          <rect x="28" y="8" width="46" height="42" rx="9" fill="#DBEAFE" stroke="#0B152B" strokeWidth="2.4" />
          <path d="M36 20h26M36 29h18M36 38h22" stroke="#0B152B" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'collab':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <circle cx="31" cy="28" r="14" fill="#F472B6" stroke="#0B152B" strokeWidth="2.4" />
          <circle cx="57" cy="34" r="14" fill="#93C5FD" stroke="#0B152B" strokeWidth="2.4" />
          <circle cx="27" cy="26" r="2" fill="#0B152B" />
          <circle cx="35" cy="26" r="2" fill="#0B152B" />
          <circle cx="53" cy="32" r="2" fill="#0B152B" />
          <circle cx="61" cy="32" r="2" fill="#0B152B" />
        </svg>
      );
    case 'focus':
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <circle cx="44" cy="32" r="22" fill="#EC4899" fillOpacity="0.18" stroke="#F472B6" strokeWidth="2.4" />
          <circle cx="44" cy="32" r="12" fill="#EC4899" stroke="#0B152B" strokeWidth="2.4" />
          <path d="M41 27l9 5-9 5v-10z" fill="#FDF2F8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 88 64" className="w-20 h-14 shrink-0" fill="none">
          <rect x="14" y="10" width="60" height="44" rx="14" fill="#FBCFE8" stroke="#0B152B" strokeWidth="2.4" />
          <circle cx="35" cy="30" r="3.5" fill="#0B152B" />
          <circle cx="53" cy="30" r="3.5" fill="#0B152B" />
          <path d="M38 39c3 4 9 4 12 0" stroke="#0B152B" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};

const TemplateShowcaseCard: React.FC<{
  template: UpdateTemplatePreview;
  onUseTemplate: (title: string, body: string) => void;
  onCopyTemplate: (body: string, title: string) => void;
  onClose: () => void;
}> = ({ template, onUseTemplate, onCopyTemplate, onClose }) => {
  const [sampleReacted, setSampleReacted] = useState(false);

  return (
    <div className="mt-5 pt-5 border-t border-slate-100 dark:border-[#1A2B4F]">
      <div className="rounded-2xl border border-slate-200/85 dark:border-[#243966] bg-slate-50/85 dark:bg-[#091124] p-4 sm:p-5 space-y-4">
        {/* Template Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-pink-600 dark:text-pink-400">
              {template.kind === 'community' ? (
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>Interactive Template Preview</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                {template.sampleMeta}
              </span>
            </div>
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-50">
              {template.templateTitle}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {template.templateSubtitle}
            </p>
          </div>

          <button
            onClick={() => setSampleReacted((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 self-start ${
              sampleReacted
                ? 'border-pink-400/50 bg-pink-500/15 text-pink-700 dark:text-pink-300'
                : 'border-slate-200 dark:border-[#243966] bg-white dark:bg-[#0E1A33] text-slate-600 dark:text-slate-300 hover:border-pink-400/40'
            }`}
          >
            {template.kind === 'community' ? (
              <>
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="tabular-nums">
                  {sampleReacted ? 'Sample Thread Joined · 13' : 'Join Sample Thread · 12'}
                </span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" fill={sampleReacted ? 'currentColor' : 'none'} />
                <span>{sampleReacted ? 'Brief Bookmarked' : 'Bookmark Sample Brief'}</span>
              </>
            )}
          </button>
        </div>

        {/* Structured Template Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {template.sections.map((section, index) => (
            <div
              key={section.label}
              className="rounded-xl border border-slate-200/75 dark:border-[#1A2B4F] bg-white dark:bg-[#0E1A33] p-3.5 space-y-1"
            >
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <span className="text-pink-600 dark:text-pink-400 tabular-nums">
                  0{index + 1}
                </span>
                <span>{section.label}</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {section.placeholder}
              </p>
            </div>
          ))}
        </div>

        {/* Template Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onUseTemplate(template.noteTitle, template.noteBody)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-pink-600 hover:bg-pink-500 text-white transition-colors whitespace-nowrap"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              Use Template in Notes
            </button>
            <button
              onClick={() => onCopyTemplate(template.noteBody, template.templateTitle)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#243966] bg-white dark:bg-[#0E1A33] text-slate-700 dark:text-slate-200 hover:border-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Template
            </button>
          </div>

          <button
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            Hide Template
          </button>
        </div>
      </div>
    </div>
  );
};

export const UpdatesView: React.FC<UpdatesViewProps> = ({
  updates,
  onToggleCheer,
  onToast,
  onCreateFromTemplate,
}) => {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [openPreviews, setOpenPreviews] = useState<Record<string, boolean>>({
    'upd-community': true,
    'upd-talent-marketplace': true,
  });
  const [pipWaved, setPipWaved] = useState(false);

  const filtered = filter === 'all' ? updates : updates.filter((u) => u.status === filter);

  const handleInteractiveDemo = (item: ProductUpdateItem) => {
    if (item.id === 'upd-pip-companion') {
      setPipWaved(true);
      onToast('Pip says hi!', 'Ready to help you capture and shape ideas.');
      window.setTimeout(() => setPipWaved(false), 2000);
      return;
    }
    setOpenPreviews((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
  };

  const handleUseTemplate = (title: string, body: string) => {
    if (onCreateFromTemplate) {
      onCreateFromTemplate(title, body);
      return;
    }
    navigator.clipboard?.writeText(`${title}\n\n${body}`).catch(() => {});
    onToast('Template copied', 'Paste it into any Thinkspace note to start filling it in.');
  };

  const handleCopyTemplate = (body: string, templateTitle: string) => {
    navigator.clipboard?.writeText(body).catch(() => {});
    onToast('Template copied', `${templateTitle} is ready to paste.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-7 space-y-7">
      {/* Header Hero with Pip */}
      <section className="rounded-3xl border border-slate-200/85 dark:border-[#243966] bg-gradient-to-br from-white via-pink-50/45 to-slate-100/70 dark:from-[#112042] dark:via-[#0C162E] dark:to-[#221438] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-xl">
          <p className="text-xs font-semibold text-pink-600 dark:text-pink-400">
            Fresh Drops &amp; Roadmap
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 text-balance">
            What&apos;s New in Thinkspace
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            See what just shipped, test interactive previews, and explore upcoming studio templates.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
          <ThinkspaceMascot mood={pipWaved ? 'celebrate' : 'spark'} size={92} label="Pip announcing updates" />
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 dark:bg-[#0B152B] border border-slate-200/75 dark:border-[#1A2B4F] w-fit">
        {(
          [
            { id: 'all', label: 'All Drops' },
            { id: 'new', label: 'New' },
            { id: 'recently-updated', label: 'Recently Updated' },
            { id: 'in-development', label: 'In Development' },
            { id: 'coming-soon', label: 'Coming Soon' },
          ] as { id: StatusFilter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              filter === tab.id
                ? 'bg-white dark:bg-[#132242] text-slate-900 dark:text-slate-50 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Visual Timeline of Product Updates */}
      <div className="relative space-y-4">
        {filtered.map((item, idx) => {
          const statusMeta = STATUS_META[item.status];
          const inlineOpen = Boolean(openPreviews[item.id]);

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: idx * 0.03 }}
              className="rounded-2xl border border-slate-200/85 dark:border-[#1A2B4F] bg-white dark:bg-[#0E1A33] p-5 sm:p-6 transition-all hover:border-[var(--accent-border)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4 min-w-0">
                  <CartoonMiniIllustration kind={item.illustration} />

                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`inline-flex items-center gap-1 font-semibold ${statusMeta.colorClass}`}>
                        {statusMeta.icon}
                        {statusMeta.label}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.releaseLabel}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-50">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Actions: Interactive Preview / Template + Cheer Counter */}
                <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
                  <button
                    onClick={() => handleInteractiveDemo(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#243966] bg-slate-50 dark:bg-[#132242] text-slate-800 dark:text-slate-100 hover:border-[var(--accent)] hover:-translate-y-0.5 active:translate-y-0 transition-all whitespace-nowrap"
                  >
                    <Play className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                    {item.templatePreview
                      ? inlineOpen
                        ? `Hide ${item.interactiveHint}`
                        : `View ${item.interactiveHint}`
                      : item.interactiveHint}
                  </button>

                  <button
                    onClick={() => onToggleCheer(item.id)}
                    aria-label="Upvote update"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap tabular-nums active:scale-95 ${
                      item.cheered
                        ? 'border-pink-400 dark:border-pink-500/40 bg-pink-50 dark:bg-pink-500/15 text-pink-600 dark:text-pink-300'
                        : 'border-slate-200 dark:border-[#243966] text-slate-600 dark:text-slate-300 hover:border-pink-300'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={item.cheered ? 'currentColor' : 'none'} />
                    {item.cheers}
                  </button>
                </div>
              </div>

              {/* Inline Template Showcase or Mini Interactive Preview */}
              <AnimatePresence>
                {inlineOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    {item.templatePreview ? (
                      <TemplateShowcaseCard
                        template={item.templatePreview}
                        onUseTemplate={handleUseTemplate}
                        onCopyTemplate={handleCopyTemplate}
                        onClose={() =>
                          setOpenPreviews((prev) => ({ ...prev, [item.id]: false }))
                        }
                      />
                    ) : (
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-[#1A2B4F] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-pink-500 shrink-0" />
                          <span>
                            Early access preview enabled for{' '}
                            <strong className="font-semibold">{item.title}</strong> — you&apos;ll
                            get notified the moment live testing opens!
                          </span>
                        </div>
                        <button
                          onClick={() =>
                            setOpenPreviews((prev) => ({ ...prev, [item.id]: false }))
                          }
                          className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          Close
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
