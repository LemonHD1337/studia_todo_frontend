import React from 'react';
import { Calendar, Trash2, CheckCircle, Circle, Clock, AlertCircle } from 'lucide-react';
import type { TodoTask } from '../../types';
import { Badge } from '../ui/Badge';
import { getCategoryColor } from '../../services/categoryColors';
import './TaskCard.css';

interface TaskCardProps {
  task: TodoTask;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'Todo' | 'InProgress' | 'Done') => void;
  onMarkDone: (id: string) => void;
  onClick: (task: TodoTask) => void;
}

const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case 'Critical':
      return <AlertCircle size={16} color="var(--priority-critical)" />;
    case 'High':
      return <AlertCircle size={16} color="var(--priority-high)" />;
    case 'Medium':
      return <Clock size={16} color="var(--priority-medium)" />;
    default:
      return <Circle size={16} color="var(--priority-low)" />;
  }
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onDelete,
  onStatusChange,
  onMarkDone,
  onClick,
}) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done';
  const categoryColor = task.category ? getCategoryColor(task.category) : '#ccc';

  return (
    <div
      className={`task-card ${task.status === 'Done' ? 'done' : ''}`}
      onClick={() => onClick(task)}
      style={{ borderTop: `4px solid ${categoryColor}` }}
    >
      {task.category && (
        <div className="task-category-title" style={{ color: categoryColor }}>
          {task.category.name}
        </div>
      )}

      <div className="task-card-header">
        <div className="task-priority">
          {getPriorityIcon(task.priorityScore?.value || 'Low')}
          <span className="priority-label">{task.priorityScore?.value || 'Low'}</span>
        </div>
        <div className="task-actions" onClick={(e) => e.stopPropagation()}>
          {task.status !== 'Done' && (
            <button
              className="task-action-btn"
              onClick={() => onMarkDone(task.id)}
              title="Mark as done"
            >
              <CheckCircle size={18} />
            </button>
          )}
          <button
            className="task-action-btn delete"
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <div className="task-meta">
          <Badge status={task.status}>{task.status}</Badge>

          {task.dueDate && (
            <span className={`task-due-date ${isOverdue ? 'overdue' : ''}`}>
              <Calendar size={14} />
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {task.status !== 'Done' && (
        <div className="task-status-buttons" onClick={(e) => e.stopPropagation()}>
          <button
            className={`status-btn ${task.status === 'Todo' ? 'active' : ''}`}
            onClick={() => onStatusChange(task.id, 'Todo')}
          >
            Todo
          </button>
          <button
            className={`status-btn ${task.status === 'InProgress' ? 'active' : ''}`}
            onClick={() => onStatusChange(task.id, 'InProgress')}
          >
            In Progress
          </button>
          <button
            className={`status-btn ${task.status === 'Done' ? 'active' : ''}`}
            onClick={() => onStatusChange(task.id, 'Done')}
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
};

