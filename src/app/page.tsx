'use client';

import { useEffect, useState, useCallback } from 'react';
import { Task, CreateTaskInput } from '@/types/task';
import TaskCard from '@/components/TaskCard';
import WeeklyView from '@/components/WeeklyView';
import AddTaskModal from '@/components/AddTaskModal';
import SearchFilter, { PriorityFilter, CategoryFilter } from '@/components/SearchFilter';
import AnalyticsView from '@/components/AnalyticsView';

type Tab = 'today' | 'week' | 'analytics';

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function getWeekDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function getTodayFormatted() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [tab, setTab] = useState<Tab>('today');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const fetchTasks = useCallback(async () => {
    const res = await fetch('/api/tasks');
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  // Keyboard shortcut: N = new task, Escape = close modal
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'n' || e.key === 'N') setShowModal(true);
      if (e.key === 'Escape') setShowModal(false);
      if (e.key === '1') setTab('today');
      if (e.key === '2') setTab('week');
      if (e.key === '3') setTab('analytics');
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  async function handleAdd(input: CreateTaskInput) {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const newTask = await res.json();
    setTasks((prev) => [...prev, newTask]);
  }

  async function handleToggle(id: number, completed: boolean) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    const updated = await res.json();
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id: number) {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function applyFilters(list: Task[]): Task[] {
    return list
      .filter((t) => priorityFilter === 'all' || t.priority === priorityFilter)
      .filter((t) => categoryFilter === 'all' || t.category === categoryFilter)
      .filter((t) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      });
  }

  const today = getTodayStr();
  const weekDates = getWeekDates();

  const todayTasks = tasks.filter((t) => t.due_date === today);
  const weekTasks = tasks.filter((t) => weekDates.includes(t.due_date));

  const todayDone = todayTasks.filter((t) => t.completed === 1).length;
  const todayTotal = todayTasks.length;
  const todayProgress = todayTotal === 0 ? 0 : Math.round((todayDone / todayTotal) * 100);
  const pendingToday = todayTotal - todayDone;

  const weekTotal = weekTasks.length;

  const overdueCount = tasks.filter((t) => {
    if (t.completed) return false;
    return new Date(t.due_date + 'T00:00:00') < new Date(today + 'T00:00:00');
  }).length;

  const filteredTodayTasks = applyFilters(todayTasks);
  const filteredWeekTasks = applyFilters(weekTasks);
  const hasFilters = search || priorityFilter !== 'all' || categoryFilter !== 'all';

  const tabs: { id: Tab; label: string; badge?: number }[] = [
    { id: 'today',     label: '📅 Today',      badge: pendingToday > 0 ? pendingToday : undefined },
    { id: 'week',      label: '🗓 Week',        badge: weekTotal > 0 ? weekTotal : undefined },
    { id: 'analytics', label: '📊 Stats' },
  ];

  return (
    <div className="min-h-screen bg-[#f0f2ff]">
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 px-4 pt-10 pb-28">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-violet-200 text-sm font-medium">{getTodayFormatted()}</p>
              <h1 className="text-white text-3xl font-extrabold mt-1 tracking-tight">
                {getGreeting()} 👋
              </h1>
              <p className="text-violet-200 text-sm mt-1">
                {pendingToday === 0 && todayTotal > 0
                  ? "You're all caught up today! 🎉"
                  : pendingToday === 0
                  ? 'No tasks today — add some!'
                  : `${pendingToday} task${pendingToday !== 1 ? 's' : ''} left today`}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => setShowModal(true)}
                className="bg-white text-violet-700 font-bold text-sm px-4 py-2.5 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Task
              </button>
              <span className="text-violet-300 text-xs opacity-70">press N</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-violet-200 text-xs font-medium">Today&apos;s progress</span>
              <span className="text-white text-xs font-bold">{todayDone}/{todayTotal} done · {todayProgress}%</span>
            </div>
            <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-700"
                style={{ width: `${todayProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main content overlaps header */}
      <div className="max-w-2xl mx-auto px-4 -mt-16 space-y-4 pb-12">

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-violet-600">{todayTotal}</p>
            <p className="text-xs font-semibold text-gray-400 mt-0.5">Today</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl p-4 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-white">{todayDone}</p>
            <p className="text-xs font-semibold text-white/80 mt-0.5">Done</p>
          </div>
          <div className={`rounded-2xl p-4 shadow-sm text-center transition-all
            ${overdueCount > 0 ? 'bg-gradient-to-br from-rose-400 to-pink-500' : 'bg-white'}`}>
            <p className={`text-3xl font-extrabold ${overdueCount > 0 ? 'text-white' : 'text-gray-300'}`}>{overdueCount}</p>
            <p className={`text-xs font-semibold mt-0.5 ${overdueCount > 0 ? 'text-white/80' : 'text-gray-400'}`}>Overdue</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl p-1.5 flex gap-1 shadow-sm">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-1.5
                ${tab === t.id
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-600'}`}
            >
              {t.label}
              {t.badge !== undefined && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold
                  ${tab === t.id ? 'bg-white/20 text-white' : 'bg-violet-100 text-violet-600'}`}>
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search + Filter (not on analytics tab) */}
        {tab !== 'analytics' && (
          <SearchFilter
            search={search} onSearch={setSearch}
            priority={priorityFilter} onPriority={setPriorityFilter}
            category={categoryFilter} onCategory={setCategoryFilter}
          />
        )}

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-violet-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : tab === 'analytics' ? (
          <AnalyticsView tasks={tasks} />
        ) : tab === 'today' ? (
          filteredTodayTasks.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 shadow-sm text-center">
              <p className="text-5xl mb-3">{hasFilters ? '🔍' : '✨'}</p>
              <p className="text-gray-700 font-semibold">
                {hasFilters ? 'No tasks match your filters' : 'Nothing here yet'}
              </p>
              <p className="text-gray-400 text-sm mt-1">
                {hasFilters ? 'Try clearing the filters above' : 'Add a task and start your day strong'}
              </p>
              {!hasFilters && (
                <button
                  onClick={() => setShowModal(true)}
                  className="mt-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                  + Add your first task
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredTodayTasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
              ))}
              {hasFilters && (
                <p className="text-center text-xs text-gray-400 pt-1">
                  Showing {filteredTodayTasks.length} of {todayTasks.length} tasks
                </p>
              )}
            </div>
          )
        ) : (
          <WeeklyView tasks={filteredWeekTasks} onToggle={handleToggle} onDelete={handleDelete} />
        )}

        {/* Keyboard shortcut hint */}
        {tab !== 'analytics' && tasks.length > 0 && (
          <p className="text-center text-xs text-gray-300 pb-2">
            Press <kbd className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono text-xs">N</kbd> to add a task
            · <kbd className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono text-xs">1</kbd>
            <kbd className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono text-xs">2</kbd>
            <kbd className="bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-mono text-xs">3</kbd> to switch tabs
          </p>
        )}
      </div>

      {showModal && (
        <AddTaskModal
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
          defaultDate={today}
        />
      )}
    </div>
  );
}
