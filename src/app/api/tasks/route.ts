import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

export async function GET() {
  const db = getDb();
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY due_date ASC, created_at DESC').all();
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, description, due_date, priority, category } = body;

  if (!title || !due_date) {
    return NextResponse.json({ error: 'Title and due date are required' }, { status: 400 });
  }

  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO tasks (title, description, due_date, priority, category) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(
    title,
    description || '',
    due_date,
    priority || 'medium',
    category || 'personal'
  );

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json(task, { status: 201 });
}
