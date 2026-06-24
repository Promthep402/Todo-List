import { v4 as uuidv4 } from 'uuid';
import db from '../database.js';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export class TodoModel {
  static create(title: string, description?: string): Todo {
    const id = uuidv4();
    const stmt = db.prepare(`
      INSERT INTO todos (id, title, description)
      VALUES (?, ?, ?)
    `);
    stmt.run(id, title, description || null);
    
    const selectStmt = db.prepare('SELECT * FROM todos WHERE id = ?');
    const result = selectStmt.get(id) as any;
    return {
      ...result,
      completed: Boolean(result.completed)
    };
  }

  static getAll(): Todo[] {
    const stmt = db.prepare('SELECT * FROM todos ORDER BY created_at DESC');
    const results = stmt.all() as any[];
    return results.map(r => ({
      ...r,
      completed: Boolean(r.completed)
    }));
  }

  static getById(id: string): Todo | null {
    const stmt = db.prepare('SELECT * FROM todos WHERE id = ?');
    const result = stmt.get(id) as any;
    if (!result) return null;
    return {
      ...result,
      completed: Boolean(result.completed)
    };
  }

  static update(id: string, title?: string, description?: string, completed?: boolean): Todo {
    const current = this.getById(id);
    if (!current) throw new Error('Todo not found');

    const updates: string[] = [];
    const values: any[] = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (completed !== undefined) {
      updates.push('completed = ?');
      values.push(completed ? 1 : 0);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const query = `UPDATE todos SET ${updates.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(query);
    stmt.run(...values);

    const selectStmt = db.prepare('SELECT * FROM todos WHERE id = ?');
    const result = selectStmt.get(id) as any;
    return {
      ...result,
      completed: Boolean(result.completed)
    };
  }

  static delete(id: string): boolean {
    const stmt = db.prepare('DELETE FROM todos WHERE id = ?');
    const result = stmt.run(id);
    return (result.changes ?? 0) > 0;
  }

  static updateStatus(id: string, completed: boolean): Todo {
    const stmt = db.prepare('UPDATE todos SET completed = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    stmt.run(completed ? 1 : 0, id);

    const selectStmt = db.prepare('SELECT * FROM todos WHERE id = ?');
    const result = selectStmt.get(id) as any;
    return {
      ...result,
      completed: Boolean(result.completed)
    };
  }
}
