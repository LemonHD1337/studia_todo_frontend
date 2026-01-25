import React, { useState, useEffect } from 'react';
import { Calendar, Tag, AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { TaskComments } from './TaskComments';
import { useSignalR } from '../../hooks/useSignalR';
import { getCategoryColor } from '../../services/categoryColors';
import type { TodoTask } from '../../types';
import './TaskDetails.css';

interface TaskDetailsProps {
  task: TodoTask;
  onClose: () => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({ task, onClose }) => {
  const [currentTask, setCurrentTask] = useState(task);

  const { joinTask, leaveTask, isConnected } = useSignalR({
    onTaskUpdated: (updatedTask) => {
      if (updatedTask.id === currentTask.id) {
        setCurrentTask(updatedTask);
      }
    },
  });

  useEffect(() => {
    if(!isConnected) return;

    joinTask(task.id);

    return () => {
      leaveTask(task.id);
    };
  }, [task.id, isConnected, joinTask, leaveTask]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCreatedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'var(--priority-critical)';
      case 'High':
        return 'var(--priority-high)';
      case 'Medium':
        return 'var(--priority-medium)';
      default:
        return 'var(--priority-low)';
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Task Details" size="lg">
      <div className="task-details">
        <div className="task-details-header">
          <h2>{currentTask.title}</h2>
          <div className="task-details-meta">
            <Badge status={currentTask.status}>{currentTask.status}</Badge>
            <div
              className="task-details-priority"
              style={{ color: getPriorityColor(currentTask.priorityScore?.value || 'Low') }}
            >
              <AlertCircle size={18} />
              <span>{currentTask.priorityScore?.value || 'Low'} Priority</span>
            </div>
          </div>
        </div>

        {currentTask.description && (
          <div className="task-details-section">
            <h3>Description</h3>
            <p>{currentTask.description}</p>
          </div>
        )}

        <div className="task-details-info">
          <div className="info-item">
            <Calendar size={18} />
            <div>
              <span className="info-label">Due Date</span>
              <span className="info-value">{formatDate(currentTask.dueDate)}</span>
            </div>
          </div>

          {currentTask.category && (
            <div className="info-item">
              <Tag size={18} />
              <div>
                <span className="info-label">Category</span>
                <span
                  className="info-value category-badge"
                  style={{ backgroundColor: getCategoryColor(currentTask.category) }}
                >
                  {currentTask.category.name}
                </span>
              </div>
            </div>
          )}

          <div className="info-item">
            <span className="info-label">Created</span>
            <span className="info-value">{formatCreatedDate(currentTask.createdAt)}</span>
          </div>
        </div>

        <div className="task-details-section">
          <h3>Comments</h3>
          <TaskComments taskId={currentTask.id} />
        </div>
      </div>
    </Modal>
  );
};

