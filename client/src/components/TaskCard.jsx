import { useState } from 'react';
import { useTask } from '../context/TaskContext';
import TaskForm from './TaskForm';
import '../styles/components.css';

export default function TaskCard({ task }) {
  const { updateTask, deleteTask } = useTask();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setLoading(true);
    try {
      await updateTask(task._id, { status: newStatus });
    } catch (error) {
      console.error('Failed to update status', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      try {
        await deleteTask(task._id);
      } catch (error) {
        console.error('Failed to delete task', error);
      } finally {
        setLoading(false);
      }
    }
  };

  if (isEditing) {
    return (
      <div className="task-edit-wrapper">
        <TaskForm
          editingTask={task}
          onClose={() => setIsEditing(false)}
          onEditComplete={() => setIsEditing(false)}
        />
      </div>
    );
  }

  const deadlineDate = task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline';
  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'completed';

  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status-badge status-${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
        <span className={`deadline ${isOverdue ? 'overdue' : ''}`}>
          {isOverdue ? '⚠️ ' : '📅 '}{deadlineDate}
        </span>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="status-select"
          disabled={loading}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button onClick={() => setIsEditing(true)} className="edit-btn" disabled={loading}>
          Edit
        </button>

        <button onClick={handleDelete} className="delete-btn" disabled={loading}>
          Delete
        </button>
      </div>
    </div>
  );
}
