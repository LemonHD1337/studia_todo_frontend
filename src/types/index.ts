export type TaskStatus = 'Todo' | 'InProgress' | 'Done';
export type PriorityValue = 'Low' | 'Medium' | 'High' | 'Critical';

export interface PriorityScore {
  value: PriorityValue;
  score: number;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CategoryWithColor extends Category {
  color: string;
}

export interface TodoTask {
  id: string;
  title: string;
  description: string;
  dueDate?: string;
  status: TaskStatus;
  priorityScore?: PriorityScore;
  categoryId: string;
  category?: Category;
  createdAt: string;
}

export interface TaskComment {
  id: string;
  taskId: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface TaskFilters {
  categoryId?: string;
  minPriority?: number;
  status?: TaskStatus;
  sort?: 'priority' | 'dueDate' | 'createdAt';
}

export interface CreateTaskDto {
  title: string;
  description: string;
  categoryId: string;
  priority: PriorityValue;
  dueDate?: string;
}

export interface CreateCategoryDto {
  name: string;
}

export interface CreateCommentDto {
  author: string;
  message: string;
}

export interface CategoryColorMapping {
  [categoryId: string]: string;
}

