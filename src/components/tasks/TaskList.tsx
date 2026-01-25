import React, { useState, useEffect } from 'react';
import { Plus, Filter, SortAsc } from 'lucide-react';
import { tasksApi, categoriesApi } from '../../services/api';
import { useSignalR } from '../../hooks/useSignalR';
import type { TodoTask, TaskStatus, TaskFilters, Category } from '../../types';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskDetails } from './TaskDetails';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { toast } from 'react-toastify';
import './TaskList.css';

interface TaskListProps {
  selectedCategoryId?: string;
}

export const TaskList: React.FC<TaskListProps> = ({ selectedCategoryId }) => {
  const [tasks, setTasks] = useState<TodoTask[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TodoTask | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({
    categoryId: selectedCategoryId,
    sort: 'priority',
  });

  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const enrichTasksWithCategories = (tasks: TodoTask[]): TodoTask[] => {
    return tasks.map(task => ({
      ...task,
      category: categories.find(c => c.id === task.categoryId)
    }));
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await tasksApi.getAll(filters);
      const enrichedTasks = enrichTasksWithCategories(data);
      setTasks(enrichedTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, categoryId: selectedCategoryId }));
  }, [selectedCategoryId]);

  useEffect(() => {
    if (categories.length > 0) {
      loadTasks();
    }
  }, [filters, categories]);

  useSignalR({
    onTaskCreated: (task) => {
      const enrichedTask = {
        ...task,
        category: categories.find(c => c.id === task.categoryId)
      };
      setTasks((prev) => [enrichedTask, ...prev]);
      toast.success('Task created');
    },
    onTaskUpdated: (task) => {
      const enrichedTask = {
        ...task,
        category: categories.find(c => c.id === task.categoryId)
      };
      setTasks((prev) => prev.map((t) => (t.id === task.id ? enrichedTask : t)));
      if (selectedTask?.id === task.id) {
        setSelectedTask(enrichedTask);
      }
      toast.info('Task updated');
    },
    onTaskDeleted: (taskId) => {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      if (selectedTask?.id === taskId) {
        setSelectedTask(null);
      }
      toast.info('Task deleted');
    },
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await tasksApi.delete(id);
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      await tasksApi.changeStatus(id, status);
    } catch (error) {
      console.error('Failed to change status:', error);
      toast.error('Failed to change status');
    }
  };

  const handleMarkDone = async (id: string) => {
    try {
      await tasksApi.markDone(id);
      toast.success('Task marked as done!');
    } catch (error) {
      console.error('Failed to mark task as done:', error);
      toast.error('Failed to mark task as done');
    }
  };

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2>Tasks</h2>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus size={20} />
          New Task
        </Button>
      </div>

      <div className="task-filters">
        <div className="filter-group">
          <Filter size={18} />
          <Select
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'Todo', label: 'Todo' },
              { value: 'InProgress', label: 'In Progress' },
              { value: 'Done', label: 'Done' },
            ]}
            value={filters.status || ''}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                status: e.target.value as TaskStatus | undefined,
              }))
            }
          />
        </div>

        <div className="filter-group">
          <SortAsc size={18} />
          <Select
            options={[
              { value: 'priority', label: 'Sort by Priority' },
              { value: 'dueDate', label: 'Sort by Due Date' },
              { value: 'createdAt', label: 'Sort by Created' },
            ]}
            value={filters.sort || 'priority'}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sort: e.target.value as 'priority' | 'dueDate' | 'createdAt',
              }))
            }
          />
        </div>
      </div>

      {loading ? (
        <div className="task-list-loading">
          <div className="spinner"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="task-list-empty">
          <p>No tasks found. Create your first task!</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onMarkDone={handleMarkDone}
              onClick={setSelectedTask}
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <TaskForm
          onClose={() => setIsFormOpen(false)}
          onSuccess={() => setIsFormOpen(false)}
          defaultCategoryId={selectedCategoryId}
        />
      )}

      {selectedTask && (
        <TaskDetails task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
};

