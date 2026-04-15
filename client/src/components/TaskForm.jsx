import { useState } from 'react';
import { useTask } from '../context/TaskContext';
import '../styles/components.css';

export default function TaskForm({ onClose, editingTask, onEditComplete }) {
  const { createTask, updateTask } = useTask();
  const [formData, setFormData] = useState({
    title: editingTask?.title || '',
    description: editingTask?.description || '',
    priority: editingTask?.priority || 'medium',
    deadline: editingTask?.deadline?.split('T')[0] || ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        if (onEditComplete) onEditComplete();
      } else {
        await createTask(formData);
      }
      setFormData({ title: '', description: '', priority: 'medium', deadline: '' });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
      {error && <div className="error-message">{error}</div>}

      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description (optional)"
        value={formData.description}
        onChange={handleChange}
        rows="3"
      />

      <select name="priority" value={formData.priority} onChange={handleChange}>
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>

      <input
        type="date"
        name="deadline"
        value={formData.deadline}
        onChange={handleChange}
      />

      <div className="form-buttons">
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : editingTask ? 'Update' : 'Create'}
        </button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}
