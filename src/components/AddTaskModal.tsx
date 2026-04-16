'use client';

import { useState } from 'react';
import { CreateTaskInput, Priority, Category } from '@/types/task';

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (task: CreateTaskInput) => void;
  defaultDate?: string;
}

const priorities: { value: Priority; label: string; active: string; idle: string }[] = [
  { value: 'high',   label: '🔴 High',   active: 'bg-rose-500 border-rose-500 text-white',    idle: 'border-rose-200 text-rose-500 hover:bg-rose-50' },
  { value: 'medium', label: '🟡 Medium', active: 'bg-amber-400 border-amber-400 text-white',  idle: 'border-amber-200 text-amber-500 hover:bg-amber-50' },
  { value: 'low',    label: '🟢 Low',    active: 'bg-emerald-500 border-emerald-500 text-white', idle: 'border-emerald-200 text-emerald-500 hover:bg-emerald-50' },
];

const categories: { value: Category; label: string; active: string; idle: string }[] = [
  { value: 'personal', label: '🙋 Personal', active: 'bg-pink-500 border-pink-500 text-white',   idle: 'border-pink-200 text-pink-500 hover:bg-pink-50' },
  { value: 'work',     label: '💼 Work',     active: 'bg-sky-500 border-sky-500 text-white',     idle: 'border-sky-200 text-sky-500 hover:bg-sky-50' },
  { value: 'school',   label: '📚 School',   active: 'bg-violet-500 border-violet-500 text-white', idle: 'border-violet-200 text-violet-500 hover:bg-violet-50' },
];

function getQuickDates() {
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  const today = new Date(); today.setHours(0,0,0,0);
  const tom = new Date(today); tom.setDate(today.getDate() + 1);
  const in3 = new Date(today); in3.setDate(today.getDate() + 3);
  const nextWeek = new Date(today); nextWeek.setDate(today.getDate() + 7);
  return [
    { label: 'Today',     date: fmt(today) },
    { label: 'Tomorrow',  date: fmt(tom) },
    { label: 'In 3 days', date: fmt(in3) },
    { label: 'Next week', date: fmt(nextWeek) },
  ];
}

export default function AddTaskModal({ onClose, onAdd, defaultDate }: AddTaskModalProps) {
  const today = new Date().toISOString().split('T')[0];
  const quickDates = getQuickDates();

  const [form, setForm] = useState<CreateTaskInput>({
    title: '',
    description: '',
    due_date: defaultDate ?? today,
    priority: 'medium',
    category: 'personal',
  });
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Give your task a name!'); return; }
    onAdd(form);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
        <div className="h-1.5 bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400" />

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">New Task</h2>
              <p className="text-sm text-gray-400 mt-0.5">What needs to get done?</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <input
                type="text"
                value={form.title}
                onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(''); }}
                placeholder="Task name..."
                autoFocus
                className="w-full text-gray-800 font-semibold text-base placeholder-gray-300 border-0 border-b-2 border-gray-100 focus:border-violet-400 outline-none pb-2 transition-colors bg-transparent"
              />
              {error && <p className="text-rose-500 text-xs mt-1">{error}</p>}
            </div>

            {/* Description */}
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Add details (optional)"
              rows={2}
              className="w-full text-sm text-gray-600 placeholder-gray-300 border-0 border-b-2 border-gray-100 focus:border-violet-400 outline-none pb-2 resize-none transition-colors bg-transparent"
            />

            {/* Quick dates */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Due Date</label>
              <div className="flex gap-2 mb-2 flex-wrap">
                {quickDates.map((q) => (
                  <button
                    key={q.date}
                    type="button"
                    onClick={() => setForm({ ...form, due_date: q.date })}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-all
                      ${form.due_date === q.date
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'border-gray-200 text-gray-500 hover:border-violet-300'}`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
              <input
                type="date"
                value={form.due_date}
                onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400 transition-colors"
              />
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Priority</label>
              <div className="flex gap-2">
                {priorities.map((p) => (
                  <button key={p.value} type="button"
                    onClick={() => setForm({ ...form, priority: p.value })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all
                      ${form.priority === p.value ? p.active : `bg-white ${p.idle}`}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category</label>
              <div className="flex gap-2">
                {categories.map((c) => (
                  <button key={c.value} type="button"
                    onClick={() => setForm({ ...form, category: c.value })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all
                      ${form.category === c.value ? c.active : `bg-white ${c.idle}`}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:opacity-90 text-white font-extrabold rounded-2xl transition-all shadow-lg shadow-violet-100 mt-1 text-sm"
            >
              Add Task ✓
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
