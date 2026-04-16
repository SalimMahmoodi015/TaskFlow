'use client';

import { Task } from '@/types/task';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

const priorityConfig = {
  high:   { label: 'High',   bar: 'bg-rose-500',   badge: 'bg-rose-100 text-rose-600',   dot: 'bg-rose-500' },
  medium: { label: 'Medium', bar: 'bg-amber-400',  badge: 'bg-amber-100 text-amber-600', dot: 'bg-amber-400' },
  low:    { label: 'Low',    bar: 'bg-emerald-400', badge: 'bg-emerald-100 text-emerald-600', dot: 'bg-emerald-500' },
};

const categoryConfig = {
  work:     { label: 'Work',     style: 'bg-sky-100 text-sky-600' },
  school:   { label: 'School',   style: 'bg-violet-100 text-violet-600' },
  personal: { label: 'Personal', style: 'bg-pink-100 text-pink-600' },
};

function isOverdue(dueDate: string, completed: number): boolean {
  if (completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dueDate + 'T00:00:00') < today;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (date.getTime() === today.getTime()) return 'Today';
  if (date.getTime() === tomorrow.getTime()) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const priority = priorityConfig[task.priority] ?? priorityConfig.medium;
  const category = categoryConfig[task.category] ?? categoryConfig.personal;
  const overdue = isOverdue(task.due_date, task.completed);
  const done = task.completed === 1;

  return (
    <div className={`group relative flex items-start gap-0 bg-white rounded-2xl shadow-sm border transition-all duration-200 overflow-hidden
      ${done ? 'opacity-60' : 'hover:shadow-md hover:-translate-y-0.5'}
      ${overdue ? 'border-rose-200' : 'border-transparent'}`}
    >
      {/* Left color bar */}
      <div className={`w-1 self-stretch flex-shrink-0 rounded-l-2xl ${priority.bar} ${done ? 'opacity-40' : ''}`} />

      <div className="flex items-start gap-3 p-4 flex-1 min-w-0">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id, !done)}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
            ${done ? 'bg-violet-500 border-violet-500' : 'border-gray-300 hover:border-violet-400'}`}
        >
          {done && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm leading-snug ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{task.description}</p>
          )}

          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${priority.badge}`}>
              {priority.label}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${category.style}`}>
              {category.label}
            </span>
            <span className={`text-xs ml-auto font-medium ${overdue ? 'text-rose-500' : 'text-gray-400'}`}>
              {overdue ? '⚠ Overdue' : formatDate(task.due_date)}
            </span>
          </div>
        </div>

        {/* Delete button */}
        <button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-gray-300 hover:text-rose-400 transition-all mt-0.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
