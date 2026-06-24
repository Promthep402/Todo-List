import axios, { AxiosInstance } from 'axios';
import { Todo } from '../types/Todo';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoService = {
  async getAllTodos(): Promise<Todo[]> {
    const response = await apiClient.get('/todos');
    return response.data;
  },

  async getTodoById(id: string): Promise<Todo> {
    const response = await apiClient.get(`/todos/${id}`);
    return response.data;
  },

  async createTodo(title: string, description?: string): Promise<Todo> {
    const response = await apiClient.post('/todos', {
      title,
      description: description || null,
    });
    return response.data;
  },

  async updateTodo(id: string, title?: string, description?: string, completed?: boolean): Promise<Todo> {
    const response = await apiClient.put(`/todos/${id}`, {
      title,
      description,
      completed,
    });
    return response.data;
  },

  async updateTodoStatus(id: string, completed: boolean): Promise<Todo> {
    const response = await apiClient.patch(`/todos/${id}/status`, {
      completed,
    });
    return response.data;
  },

  async deleteTodo(id: string): Promise<void> {
    await apiClient.delete(`/todos/${id}`);
  },
};
