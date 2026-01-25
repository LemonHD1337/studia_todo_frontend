import React, { useState, useEffect } from 'react';
import { Send, User } from 'lucide-react';
import { tasksApi } from '../../services/api';
import { useSignalR } from '../../hooks/useSignalR';
import type { TaskComment } from '../../types';
import { Button } from '../ui/Button';
import { toast } from 'react-toastify';
import './TaskComments.css';

interface TaskCommentsProps {
  taskId: string;
}

export const TaskComments: React.FC<TaskCommentsProps> = ({ taskId }) => {
  const [comments, setComments] = useState<TaskComment[]>([]);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadComments = async () => {
    try {
      const data = await tasksApi.getComments(taskId);
      setComments(data);
    } catch (error) {
      console.error('Failed to load comments:', error);
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const { joinTask, leaveTask, isConnected } = useSignalR({
    onCommentAdded: (comment) => {
      if (comment.taskId === taskId) {
        setComments((prev) => [...prev, comment]);
      }
    },
  });

  useEffect(() => {
    loadComments();

    if(!isConnected) return;

    joinTask(taskId);

    return () => {
      leaveTask(taskId);
    };
  }, [taskId, isConnected]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!author.trim() || !message.trim()) {
      toast.error('Author and message are required');
      return;
    }

    setSubmitting(true);
    try {
      await tasksApi.addComment(taskId, {
        author: author.trim(),
        message: message.trim(),
      });
      setMessage('');
      toast.success('Comment added');
    } catch (error) {
      console.error('Failed to add comment:', error);
      toast.error('Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="comments-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="task-comments">
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="comments-empty">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-avatar">
                <User size={20} />
              </div>
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">{comment.author}</span>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="comment-message">{comment.message}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="comment-author-input"
          disabled={submitting}
        />
        <div className="comment-input-group">
          <input
            type="text"
            placeholder="Write a comment..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="comment-message-input"
            disabled={submitting}
          />
          <Button type="submit" variant="primary" size="sm" disabled={submitting}>
            <Send size={16} />
          </Button>
        </div>
      </form>
    </div>
  );
};

