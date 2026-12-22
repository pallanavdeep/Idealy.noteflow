import React, { useState } from 'react';
import {
  Plus,
  Kanban,
  List,
  LayoutGrid,
  FileText,
  Calendar,
  ArrowRight,
  X,
  GripVertical,
} from 'lucide-react';
import { ASSETS } from '../data/mockData';
import { BoardTask, NoteItem, ProjectBoard, TaskStatus } from '../types/thinkspace';

interface BoardsViewProps {
  boards: ProjectBoard[];
  activeBoardId: string;
  onSelectBoard: (boardId: string) => void;
  notes: NoteItem[];
  onOpenNote: (noteId: string) => void;
  onMoveTask: (boardId: string, taskId: string, status: TaskStatus) => void;
  onAddTask: (boardId: string, task: Omit<BoardTask, 'id'>) => void;
  onCreateBoard: (board: { name: string; description: string; category: string }) => void;
  createBoardModalOpen: boolean;
  onSetCreateBoardModalOpen: (open: boolean) => void;
}

const COLUMNS: { id: TaskStatus; label: string; dotColor: string }[] = [
  { id: 'ideas', label: 'Ideas', dotColor: '#f472b6' },
  { id: 'planning', label: 'Planning', dotColor: '#60a5fa' },
  { id: 'in-progress', label: 'In Progress', dotColor: '#3b82f6' },
  { id: 'completed', label: 'Completed', dotColor: '#db2777' },
];

export const BoardsView: React.FC<BoardsViewProps> = ({
  boards,
  activeBoardId,
  onSelectBoard,
  notes,
  onOpenNote,
  onMoveTask,
  onAddTask,
  onCreateBoard,
  createBoardModalOpen,
  onSetCreateBoardModalOpen,
}) => {
  const [viewMode, setViewMode] = useState<'board' | 'list' | 'grid'>('board');
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [addTaskModalOpen, setAddTaskModalOpen] = useState(false);
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus>('ideas');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Product');
  const [newTaskPriority, setNewTaskPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardDesc, setNewBoardDesc] = useState('');
  const [newBoardCat, setNewBoardCat] = useState('Product Release');

  const activeBoard = boards.find((b) => b.id === activeBoardId) || boards[0];
  const totalTasks = activeBoard?.tasks.length || 0;
  const completedTasks = activeBoard?.tasks.filter((t) => t.status === 'completed').length || 0;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const linkedNotes = notes.filter((n) => activeBoard?.linkedNoteIds.includes(n.id));

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !activeBoard) return;
    onAddTask(activeBoard.id, {
      title: newTaskTitle.trim(),
      description: newTaskDesc.trim() || 'Scoped project task ready for refinement.',
      status: newTaskStatus,
      category: newTaskCategory,
      priority: newTaskPriority,
      assigneeName: 'Alex Rivera',
      assigneeAvatar: ASSETS.alexAvatar,
      dueDate: 'Dec 08',
    });
    setNewTaskTitle('');
    setNewTaskDesc('');
    setAddTaskModalOpen(false);
  };

  const handleCreateBoardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;
    onCreateBoard({
      name: newBoardName.trim(),
      description: newBoardDesc.trim() || 'Structured workspace board for organizing ideas and deliverables.',
      category: newBoardCat,
    });
    setNewBoardName('');
    setNewBoardDesc('');
    onSetCreateBoardModalOpen(false);
  };

  if (!activeBoard) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-7 space-y-6">
      {/* Top Board Switcher & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {boards.map((b) => {
            const active = b.id === activeBoard.id;
            return (
              <button
                key={b.id}
                onClick={() => onSelectBoard(b.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  active
                    ? 'bg-white dark:bg-[#132242] border-slate-300 dark:border-[#243966] text-slate-900 dark:text-slate-50 shadow-2xs'
                    : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-[#132242]/50'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.accentColor }} />
                {b.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onSetCreateBoardModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-[#1E3158] bg-white dark:bg-[#0E1A33] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-[#2B4375] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Board
          </button>

          <button
            onClick={() => {
              setNewTaskStatus('ideas');
              setAddTaskModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white hover:opacity-95 transition-opacity whitespace-nowrap"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Task
          </button>
        </div>
      </div>

      {/* Project Overview Banner */}
      <div className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>{activeBoard.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalTasks} tasks</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{progress}% complete</span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {activeBoard.name}
          </h1>
          <p className="text-[13.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {activeBoard.description}
          </p>

          {/* Associated Notes */}
          {linkedNotes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-zinc-400">Linked notes:</span>
              {linkedNotes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => onOpenNote(n.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#132242] text-slate-700 dark:text-slate-200 hover:text-[var(--accent)] transition-colors"
                >
                  <FileText className="w-3 h-3" />
                  <span>{n.title}</span>
                  <ArrowRight className="w-3 h-3 opacity-60" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* View Switcher & Progress */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F]">
            {(
              [
                { id: 'board', label: 'Board', icon: <Kanban className="w-3.5 h-3.5" /> },
                { id: 'list', label: 'List', icon: <List className="w-3.5 h-3.5" /> },
                { id: 'grid', label: 'Grid', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  viewMode === v.id
                    ? 'bg-white dark:bg-[#132242] text-[#0F1B3D] dark:text-slate-50 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-100'
                }`}
              >
                {v.icon}
                {v.label}
              </button>
            ))}
          </div>

          <div className="w-48 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>Completion</span>
              <span className="font-mono font-medium text-[#0F1B3D] dark:text-slate-200">{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-[#091124] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, backgroundColor: activeBoard.accentColor }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {COLUMNS.map((col) => {
            const colTasks = activeBoard.tasks.filter((t) => t.status === col.id);

            return (
              <div
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedTaskId) {
                    onMoveTask(activeBoard.id, draggedTaskId, col.id);
                    setDraggedTaskId(null);
                  }
                }}
                className="rounded-2xl bg-slate-100/80 dark:bg-[#091124] border border-slate-200/80 dark:border-[#1A2B4F] p-3.5 space-y-3 min-h-[340px]"
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: col.dotColor }} />
                    <h3 className="font-display text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {col.label}
                    </h3>
                    <span className="text-xs font-mono text-zinc-400 tabular-nums">{colTasks.length}</span>
                  </div>
                  <button
                    onClick={() => {
                      setNewTaskStatus(col.id);
                      setAddTaskModalOpen(true);
                    }}
                    aria-label={`Add task to ${col.label}`}
                    className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => setDraggedTaskId(task.id)}
                      onDragEnd={() => setDraggedTaskId(null)}
                      className="group bg-white dark:bg-[#132242] border border-slate-200/85 dark:border-[#243966] rounded-xl p-3.5 space-y-2.5 cursor-grab active:cursor-grabbing hover:border-[var(--accent-border)] transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {task.category} · {task.priority}
                        </span>
                        <GripVertical className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-600 shrink-0" />
                      </div>

                      <h4 className="font-display font-medium text-[13.5px] text-zinc-900 dark:text-zinc-100 leading-snug">
                        {task.title}
                      </h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                        {task.description}
                      </p>

                      <div className="pt-2 border-t border-slate-100 dark:border-[#1E3158] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <img
                            src={task.assigneeAvatar}
                            alt={task.assigneeName}
                            referrerPolicy="no-referrer"
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span className="text-[11px] text-slate-400 tabular-nums flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {task.dueDate}
                          </span>
                        </div>

                        <select
                          aria-label="Move task column"
                          value={task.status}
                          onChange={(e) => onMoveTask(activeBoard.id, task.id, e.target.value as TaskStatus)}
                          className="text-[11px] bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#243966] rounded px-1.5 py-0.5 text-slate-600 dark:text-slate-300 focus:outline-none"
                        >
                          {COLUMNS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-[#1A2B4F] text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5">Task</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-5 text-right">Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1A2B4F] text-[13px]">
              {activeBoard.tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50 dark:hover:bg-[#132242]/50 transition-colors">
                  <td className="py-3 px-5">
                    <p className="font-medium text-[#0F1B3D] dark:text-slate-100">{task.title}</p>
                    <p className="text-xs text-slate-500 truncate max-w-sm">{task.description}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{task.category}</td>
                  <td className="py-3 px-4">
                    <select
                      value={task.status}
                      onChange={(e) => onMoveTask(activeBoard.id, task.id, e.target.value as TaskStatus)}
                      className="text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#243966] rounded-md px-2 py-1 text-slate-700 dark:text-slate-200"
                    >
                      {COLUMNS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">{task.priority}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={task.assigneeAvatar}
                        alt={task.assigneeName}
                        referrerPolicy="no-referrer"
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span className="text-xs text-zinc-600 dark:text-zinc-300">{task.assigneeName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-5 text-right font-mono text-xs text-zinc-500 tabular-nums">
                    {task.dueDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeBoard.tasks.map((task) => {
            const col = COLUMNS.find((c) => c.id === task.status);
            return (
              <div
                key={task.id}
                className="bg-white dark:bg-[#0E1A33] border border-slate-200/85 dark:border-[#1A2B4F] rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: col?.dotColor }} />
                      {col?.label}
                    </span>
                    <span>{task.priority} Priority</span>
                  </div>
                  <h4 className="font-display font-semibold text-[15px] text-zinc-900 dark:text-zinc-100">
                    {task.title}
                  </h4>
                  <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed">{task.description}</p>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/70 flex items-center justify-between text-xs text-zinc-500">
                  <div className="flex items-center gap-2">
                    <img
                      src={task.assigneeAvatar}
                      alt={task.assigneeName}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span>{task.assigneeName}</span>
                  </div>
                  <span className="font-mono tabular-nums">{task.dueDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Task Modal */}
      {addTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[1px]">
          <form
            onSubmit={handleAddTaskSubmit}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-base text-zinc-900 dark:text-zinc-100">
                Add Task to {activeBoard.name}
              </h3>
              <button
                type="button"
                onClick={() => setAddTaskModalOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                required
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Task title..."
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
              />
              <textarea
                rows={3}
                value={newTaskDesc}
                onChange={(e) => setNewTaskDesc(e.target.value)}
                placeholder="Short description or outcome..."
                className="w-full resize-none px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={newTaskStatus}
                  onChange={(e) => setNewTaskStatus(e.target.value as TaskStatus)}
                  className="px-2.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-slate-800 dark:text-slate-200"
                >
                  {COLUMNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value as 'Low' | 'Medium' | 'High')}
                  className="px-2.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-slate-800 dark:text-slate-200"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <input
                  type="text"
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value)}
                  placeholder="Category"
                  className="px-2.5 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddTaskModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1B2F5B]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Create Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Board Modal */}
      {createBoardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/60 backdrop-blur-[1px]">
          <form
            onSubmit={handleCreateBoardSubmit}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#132242] border border-slate-200 dark:border-[#243966] shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-base text-[#0F1B3D] dark:text-slate-100">
                Create Project Board
              </h3>
              <button
                type="button"
                onClick={() => onSetCreateBoardModalOpen(false)}
                className="p-1 text-slate-400 hover:text-[#0F1B3D] dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                required
                type="text"
                value={newBoardName}
                onChange={(e) => setNewBoardName(e.target.value)}
                placeholder="Project name (e.g., Mobile Capture Beta)"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={newBoardCat}
                onChange={(e) => setNewBoardCat(e.target.value)}
                placeholder="Category"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
              />
              <textarea
                rows={3}
                value={newBoardDesc}
                onChange={(e) => setNewBoardDesc(e.target.value)}
                placeholder="Describe the project goals and deliverables..."
                className="w-full resize-none px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B152B] border border-slate-200 dark:border-[#1E3158] text-[#0F1B3D] dark:text-slate-100 focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => onSetCreateBoardModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Create Board
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
