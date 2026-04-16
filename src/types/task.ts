export type Priority = 'high' | 'medium' | 'low';
export type Category = 'work' | 'school' | 'personal';

export interface Task {
  id: number;
  title: string;
  description: string;
  due_date: string; // YYYY-MM-DD
  priority: Priority;
  category: Category;
  completed: number; // 0 or 1
  created_at: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  due_date: string;
  priority: Priority;
  category: Category;
}
