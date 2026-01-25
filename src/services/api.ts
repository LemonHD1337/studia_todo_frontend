import axios from 'axios';
import type {
  TodoTask,
  Category,
  TaskComment,
  TaskFilters,
  CreateTaskDto,
  CreateCategoryDto,
  CreateCommentDto,
  TaskStatus,
} from '../types';

const API_URL = '/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const tasksApi = {
  getAll: async (params?: TaskFilters) => {
    const response = await api.get<TodoTask[]>('/tasks', { params });
    return response.data;
  },

  create: async (data: CreateTaskDto) => {
    const response = await api.post<TodoTask>('/tasks', data);
    return response.data;
  },

  markDone: async (id: string) => {
    const response = await api.put<TodoTask>(`/tasks/${id}/done`);
    return response.data;
  },

  changeStatus: async (id: string, status: TaskStatus) => {
    const response = await api.put<TodoTask>(`/tasks/${id}/status`, { status });
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/tasks/${id}`);
  },

  getComments: async (taskId: string) => {
    const response = await api.get<TaskComment[]>(`/tasks/${taskId}/comments`);
    return response.data;
  },

  addComment: async (taskId: string, data: CreateCommentDto) => {
    const response = await api.post<TaskComment>(`/tasks/${taskId}/comments`, data);
    return response.data;
  },
};

export const categoriesApi = {
  getAll: async () => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },

  create: async (data: CreateCategoryDto) => {
    const response = await api.post<Category>('/categories', data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/categories/${id}`);
  },
};

