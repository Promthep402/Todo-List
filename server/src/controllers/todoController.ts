import { Request, Response } from 'express';
import { TodoModel } from '../models/Todo.js';

export class TodoController {
  static async create(req: Request, res: Response) {
    try {
      const { title, description } = req.body;

      if (!title) {
        res.status(400).json({ error: 'Title is required' });
        return;
      }

      const todo = await TodoModel.create(title, description);
      res.status(201).json(todo);
    } catch (error) {
      console.error('Error creating todo:', error);
      res.status(500).json({ error: 'Failed to create todo' });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const todos = await TodoModel.getAll();
      res.status(200).json(todos);
    } catch (error) {
      console.error('Error fetching todos:', error);
      res.status(500).json({ error: 'Failed to fetch todos' });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const todo = await TodoModel.getById(id);

      if (!todo) {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }

      res.status(200).json(todo);
    } catch (error) {
      console.error('Error fetching todo:', error);
      res.status(500).json({ error: 'Failed to fetch todo' });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;

      const existing = await TodoModel.getById(id);
      if (!existing) {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }

      const updated = await TodoModel.update(id, title, description, completed);
      res.status(200).json(updated);
    } catch (error) {
      console.error('Error updating todo:', error);
      res.status(500).json({ error: 'Failed to update todo' });
    }
  }

  static async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { completed } = req.body;

      const existing = await TodoModel.getById(id);
      if (!existing) {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }

      const updated = await TodoModel.updateStatus(id, completed);
      res.status(200).json(updated);
    } catch (error) {
      console.error('Error updating todo status:', error);
      res.status(500).json({ error: 'Failed to update todo status' });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const existing = await TodoModel.getById(id);
      if (!existing) {
        res.status(404).json({ error: 'Todo not found' });
        return;
      }

      await TodoModel.delete(id);
      res.status(200).json({ message: 'Todo deleted successfully', id });
    } catch (error) {
      console.error('Error deleting todo:', error);
      res.status(500).json({ error: 'Failed to delete todo' });
    }
  }
}
