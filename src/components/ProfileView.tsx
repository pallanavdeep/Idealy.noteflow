import React, { useState } from 'react';
import { Flame, Award, MapPin, Edit3, Check, FolderKanban, Clock } from 'lucide-react';
import { HEATMAP_WEEKS, WEEKLY_ACTIVITY } from '../data/mockData';
import { NoteItem, ProjectBoard, UserProfile } from '../types/thinkspace';

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  notes: NoteItem[];
  boards: ProjectBoard[];
  streakDays: number;
  onSelectNote: (noteId: string) => void;
  onSelectBoard: (boardId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onUpdateUser,
  notes,
  boards,
  streakDays,
  onSelectNote,
  onSelectBoard,
}) => {
  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(user.bio);

  const getHeatColor = (level: number) => {
    if (level === 0) return 'bg-slate-100 dark:bg-[#132242]';
    if (level === 1) return 'bg-pink-200/80 dark:bg-pink-950/70';
    if (level === 2) return 'bg-pink-300 dark:bg-pink-800';
    if (level === 3) return 'bg-pink-500 dark:bg-pink-600';
    return 'bg-pink-600 dark:bg-pink-500';
  };

  const achievements = [
    { title: '14-Day Writing Streak', detail: 'Consistent daily notes for two full weeks' },
    { title: 'Structured Thinker', detail: 'Promoted 10+ draft notes into project boards' },
    { title: 'Idea Builder', detail: 'Turned rough sparks into clear next steps' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-7 space-y-7">
      {/* Profile Header Card */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <img
            src={user.avatar}
            alt={user.name}
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-2xl object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
          />
          <div className="space-y-2 max-w-xl">
            <div>
              <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                {user.name}
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-2 mt-0.5">
                <span>{user.role}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {user.location}
                </span>
              </p>
            </div>

            {editingBio ? (
              <div className="space-y-2 pt-1">
                <textarea
                  rows={3}
                  value={bioDraft}
                  onChange={(e) => setBioDraft(e.target.value)}
                  className="w-full resize-none rounded-xl p-2.5 text-xs bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[var(--accent)]"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onUpdateUser({ bio: bioDraft });
                      setEditingBio(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium text-white"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Check className="w-3 h-3" />
                    Save Bio
                  </button>
                  <button
                    onClick={() => {
                      setBioDraft(user.bio);
                      setEditingBio(false);
                    }}
                    className="px-3 py-1 rounded-lg text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <p className="text-[13.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed">{user.bio}</p>
                <button
                  onClick={() => setEditingBio(true)}
                  title="Edit biography"
                  aria-label="Edit biography"
                  className="p-1 rounded text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-1 gap-3 sm:text-right shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-zinc-100 dark:border-zinc-800">
          <div>
            <p className="text-[11px] text-zinc-400">Streak</p>
            <p className="font-display font-semibold text-lg text-zinc-900 dark:text-zinc-100 tabular-nums">
              {streakDays} days
            </p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400">Notes</p>
            <p className="font-display font-semibold text-lg text-zinc-900 dark:text-zinc-100 tabular-nums">
              {notes.length}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-400">Projects</p>
            <p className="font-display font-semibold text-lg text-zinc-900 dark:text-zinc-100 tabular-nums">
              {boards.length}
            </p>
          </div>
        </div>
      </section>

      {/* Habit Tracking & Activity Heatmap */}
      <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Flame className="w-4 h-4 text-pink-500" />
              Creative Habit & Activity Heatmap
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              12-week writing cadence · {WEEKLY_ACTIVITY.reduce((s, d) => s + d.notes, 0)} notes captured this week
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span key={lvl} className={`w-3 h-3 rounded-xs ${getHeatColor(lvl)}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* 12-week Heatmap */}
        <div className="overflow-x-auto pb-1">
          <div className="inline-grid grid-flow-col gap-1.5">
            {HEATMAP_WEEKS.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                {week.map((lvl, dIdx) => (
                  <div
                    key={dIdx}
                    title={`Week ${wIdx + 1}, Day ${dIdx + 1}: ${lvl} writing sessions`}
                    className={`w-4 h-4 rounded-xs transition-transform hover:scale-110 ${getHeatColor(lvl)}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/70">
          {achievements.map((ach) => (
            <div key={ach.title} className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{ach.title}</p>
                <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 mt-0.5">{ach.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Created Projects & Shared Ideas / Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-semibold text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <FolderKanban className="w-4 h-4 text-zinc-400" />
            Created Projects
          </h3>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {boards.map((board) => (
              <button
                key={board.id}
                onClick={() => onSelectBoard(board.id)}
                className="w-full py-3 first:pt-0 last:pb-0 text-left flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--accent)] truncate">
                    {board.name}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">{board.description}</p>
                </div>
                <span className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
                  {board.tasks.length} tasks
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-semibold text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-400" />
            Recent Activity
          </h3>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {notes.slice(0, 5).map((n) => (
              <button
                key={n.id}
                onClick={() => onSelectNote(n.id)}
                className="w-full py-2.5 first:pt-0 last:pb-0 text-left flex items-center justify-between gap-3 group"
              >
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-[var(--accent)] truncate">
                  Edited &ldquo;{n.title}&rdquo;
                </span>
                <span className="text-[11px] text-zinc-400 tabular-nums shrink-0">{n.updatedAt}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
