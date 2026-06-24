import { v4 as uuidv4 } from 'uuid';
import pool from '../database.js';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export class TodoModel {
  static async create(title: string, description?: string): Promise<Todo> {
    const id = uuidv4();
    const query = `
      INSERT INTO todos (id, title, description)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const result = await pool.query(query, [id, title, description || null]);
    return result.rows[0];
  }

  static async getAll(): Promise<Todo[]> {
    const query = 'SELECT * FROM todos ORDER BY created_at DESC;';
    const result = await pool.query(query);
    return result.rows;
  }

  static async getById(id: string): Promise<Todo | null> {
    const query = 'SELECT * FROM todos WHERE id = $1;';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async update(id: string, title?: string, description?: string, completed?: boolean): Promise<Todo> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      values.push(title);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description);
    }
    if (completed !== undefined) {
      updates.push(`completed = $${paramCount++}`);
      values.push(completed);
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE todos
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *;
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const query = 'DELETE FROM todos WHERE id = $1 RETURNING id;';
    const result = await pool.query(query, [id]);
    return result.rows.length > 0;
  }

  static async updateStatus(id: string, completed: boolean): Promise<Todo> {
    const query = `
      UPDATE todos
      SET completed = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *;
    `;
    const result = await pool.query(query, [completed, id]);
    return result.rows[0];
  }
}
