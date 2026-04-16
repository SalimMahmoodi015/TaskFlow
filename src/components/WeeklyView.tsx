'use client';

import { Task } from '@/types/task';
import TaskCard from './TaskCard';

interface WeeklyViewProps {
  tasks: Task[];
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

const dayColors = [
  'from-violet-500 to-purple-600',
  'from-sky-500 to-blue-600',
  'from-pink-500 to-rose-600',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-600',
  'from-fuchsia-500 to-pink-600',
  'from-cyan-500 to-sky-600',
];

function getWeekDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      date: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      fullLabel: i === 0
        ? `Today — ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`
        : d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      isToday: i === 0,
      gradient: dayColors[i],
    };
  });
}

export default function WeeklyView({ tasks, onToggle, onDelete }: WeeklyViewProps) {
  const weekDays = getWeekDays();

  return (
    <div className="space-y-4">
      {weekDays.map((day) => {
        const dayTasks = tasks.filter((t) => t.due_date === day.date);
        const completedCount = dayTasks.filter((t) => t.completed === 1).length;
        const progress = dayTasks.length === 0 ? 0 : Math.round((completedCount / dayTasks.length) * 100);

        return (
          <div key={day.date} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Day header */}
            <div className={`bg-gradient-to-r ${day.gradient} px-4 py-3 flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <span className="text-white font-bold text-sm">{day.fullLabel}</span>
                {day.isToday && (
                  <span className="bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">Now</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {dayTasks.length > 0 && (
                  <span className="text-white/80 text-xs">{completedCount}/{dayTasks.length}</span>
                )}
                {dayTasks.length > 0 && (
                  <div className="w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Tasks */}
            <div className="p-3 space-y-2">
              {dayTasks.length === 0 ? (
                <p className="text-center text-sm text-gray-300 py-4">Nothing planned — enjoy the free time!</p>
              ) : (
                dayTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
