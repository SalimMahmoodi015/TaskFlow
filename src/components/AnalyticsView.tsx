'use client';

import { Task } from '@/types/task';

interface AnalyticsViewProps {
  tasks: Task[];
}

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-bold text-gray-500 w-6 text-right">{value}</span>
    </div>
  );
}

function getWeekDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    return {
      date: d.toISOString().split('T')[0],
      label: i === 6 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
    };
  });
}

export default function AnalyticsView({ tasks }: AnalyticsViewProps) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed === 1).length;
  const pending = tasks.filter((t) => t.completed === 0).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const today = new Date().toISOString().split('T')[0];
  const overdue = tasks.filter((t) => {
    if (t.completed) return false;
    return new Date(t.due_date + 'T00:00:00') < new Date(today + 'T00:00:00');
  }).length;

  // Category breakdown
  const cats = ['personal', 'work', 'school'] as const;
  const catData = cats.map((c) => ({
    label: c === 'personal' ? '🙋 Personal' : c === 'work' ? '💼 Work' : '📚 School',
    total: tasks.filter((t) => t.category === c).length,
    done: tasks.filter((t) => t.category === c && t.completed === 1).length,
    color: c === 'personal' ? 'bg-pink-400' : c === 'work' ? 'bg-sky-400' : 'bg-violet-400',
  }));
  const maxCat = Math.max(...catData.map((c) => c.total), 1);

  // Priority breakdown
  const pris = ['high', 'medium', 'low'] as const;
  const priData = pris.map((p) => ({
    label: p === 'high' ? '🔴 High' : p === 'medium' ? '🟡 Medium' : '🟢 Low',
    total: tasks.filter((t) => t.priority === p).length,
    done: tasks.filter((t) => t.priority === p && t.completed === 1).length,
    color: p === 'high' ? 'bg-rose-400' : p === 'medium' ? 'bg-amber-400' : 'bg-emerald-400',
  }));
  const maxPri = Math.max(...priData.map((p) => p.total), 1);

  // Last 7 days activity
  const weekDays = getWeekDates();
  const maxDay = Math.max(
    ...weekDays.map((d) => tasks.filter((t) => t.due_date === d.date).length),
    1
  );

  return (
    <div className="space-y-4">

      {/* Big stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-2xl p-5 shadow-sm">
          <p className="text-white/70 text-xs font-semibold uppercase tracking-wider">Completion Rate</p>
          <p className="text-white text-5xl font-extrabold mt-1">{completionRate}<span className="text-2xl">%</span></p>
          <p className="text-white/70 text-xs mt-1">{completed} of {total} tasks done</p>
        </div>
        <div className="grid grid-rows-2 gap-3">
          <div className="bg-white rounded-2xl p-3 shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-lg">✅</div>
            <div>
              <p className="text-2xl font-extrabold text-gray-800">{completed}</p>
              <p className="text-xs text-gray-400 font-medium">Completed</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-lg">⏳</div>
            <div>
              <p className="text-2xl font-extrabold text-gray-800">{pending}</p>
              <p className="text-xs text-gray-400 font-medium">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overdue alert */}
      {overdue > 0 && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="text-rose-700 font-bold text-sm">{overdue} overdue task{overdue !== 1 ? 's' : ''}</p>
            <p className="text-rose-500 text-xs mt-0.5">Switch to Today or This Week to clear them</p>
          </div>
        </div>
      )}

      {/* Last 7 days bar chart */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-bold text-gray-800 mb-4">Last 7 Days Activity</p>
        <div className="flex items-end gap-2 h-20">
          {weekDays.map((day) => {
            const dayTasks = tasks.filter((t) => t.due_date === day.date);
            const dayDone = dayTasks.filter((t) => t.completed === 1).length;
            const dayTotal = dayTasks.length;
            const heightPct = maxDay === 0 ? 0 : Math.round((dayTotal / maxDay) * 100);
            const donePct = dayTotal === 0 ? 0 : Math.round((dayDone / dayTotal) * 100);
            const isToday = day.label === 'Today';

            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col justify-end rounded-lg overflow-hidden bg-gray-100" style={{ height: '64px' }}>
                  <div
                    className={`w-full rounded-lg transition-all duration-500 ${isToday ? 'bg-gradient-to-t from-violet-600 to-fuchsia-500' : 'bg-gradient-to-t from-violet-300 to-violet-200'}`}
                    style={{ height: `${Math.max(heightPct, dayTotal > 0 ? 15 : 0)}%` }}
                  >
                    {dayDone > 0 && (
                      <div
                        className="w-full bg-emerald-400/60 rounded-b-lg"
                        style={{ height: `${donePct}%` }}
                      />
                    )}
                  </div>
                </div>
                <span className={`text-xs font-semibold ${isToday ? 'text-violet-600' : 'text-gray-400'}`}>
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-bold text-gray-800 mb-4">By Category</p>
        <div className="space-y-3">
          {catData.map((c) => (
            <div key={c.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-gray-600">{c.label}</span>
                <span className="text-xs text-gray-400">
                  {c.done}/{c.total} done
                  {c.total > 0 && (
                    <span className="ml-1 text-gray-300">· {Math.round((c.done / c.total) * 100)}%</span>
                  )}
                </span>
              </div>
              <Bar value={c.total} max={maxCat} color={c.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Priority breakdown */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-bold text-gray-800 mb-4">By Priority</p>
        <div className="space-y-3">
          {priData.map((p) => (
            <div key={p.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-gray-600">{p.label}</span>
                <span className="text-xs text-gray-400">
                  {p.done}/{p.total} done
                  {p.total > 0 && (
                    <span className="ml-1 text-gray-300">· {Math.round((p.done / p.total) * 100)}%</span>
                  )}
                </span>
              </div>
              <Bar value={p.total} max={maxPri} color={p.color} />
            </div>
          ))}
        </div>
      </div>

      {total === 0 && (
        <div className="bg-white rounded-2xl p-10 shadow-sm text-center">
          <p className="text-4xl mb-2">📊</p>
          <p className="text-gray-600 font-semibold">No data yet</p>
          <p className="text-gray-400 text-sm mt-1">Add some tasks and your stats will appear here</p>
        </div>
      )}
    </div>
  );
}
