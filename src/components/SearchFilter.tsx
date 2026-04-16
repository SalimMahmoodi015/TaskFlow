'use client';

import { Priority, Category } from '@/types/task';

export type PriorityFilter = Priority | 'all';
export type CategoryFilter = Category | 'all';

interface SearchFilterProps {
  search: string;
  onSearch: (v: string) => void;
  priority: PriorityFilter;
  onPriority: (v: PriorityFilter) => void;
  category: CategoryFilter;
  onCategory: (v: CategoryFilter) => void;
}

const priorityFilters: { value: PriorityFilter; label: string }[] = [
  { value: 'all',    label: 'All' },
  { value: 'high',   label: '🔴 High' },
  { value: 'medium', label: '🟡 Med' },
  { value: 'low',    label: '🟢 Low' },
];

const categoryFilters: { value: CategoryFilter; label: string }[] = [
  { value: 'all',      label: 'All' },
  { value: 'personal', label: '🙋 Personal' },
  { value: 'work',     label: '💼 Work' },
  { value: 'school',   label: '📚 School' },
];

export default function SearchFilter({
  search, onSearch,
  priority, onPriority,
  category, onCategory,
}: SearchFilterProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-3 space-y-3">
      {/* Search input */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-9 pr-9 py-2 bg-gray-50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-300 transition-all"
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Priority filters */}
      <div className="flex gap-1.5 flex-wrap">
        {priorityFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => onPriority(f.value)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all border
              ${priority === f.value
                ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-violet-300'}`}
          >
            {f.label}
          </button>
        ))}
        <div className="w-px bg-gray-200 mx-0.5" />
        {categoryFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => onCategory(f.value)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all border
              ${category === f.value
                ? 'bg-fuchsia-600 text-white border-fuchsia-600 shadow-sm'
                : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-fuchsia-300'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
