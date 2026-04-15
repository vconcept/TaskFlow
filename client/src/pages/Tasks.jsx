import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import '../styles/tasks.css';

export default function Tasks() {
  const navigate = useNavigate();
  const { user, token, tasks, fetchTasks, logout } = useTask();
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '', sort: 'newest' });

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTasks(filters);
  }, [token, filters]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="tasks-container">
      <nav className="navbar">
        <h1>TASKFLOW</h1>
        <div className="nav-actions">
          {user && <span>Welcome, {user.username}!</span>}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="main-content">
        <div className="sidebar">
          <button onClick={() => setShowForm(!showForm)} className="add-task-btn">
            {showForm ? 'Cancel' : '+ Add Task'}
          </button>

          {showForm && <TaskForm onClose={() => setShowForm(false)} />}

          <div className="filters">
            <h3>Filters</h3>
            <input
              type="text"
              name="search"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleFilterChange}
              className="filter-input"
            />

            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select name="priority" value={filters.priority} onChange={handleFilterChange}>
              <option value="">All Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <select name="sort" value={filters.sort} onChange={handleFilterChange}>
              <option value="newest">Newest First</option>
              <option value="deadline">By Deadline</option>
              <option value="priority">By Priority</option>
            </select>
          </div>
        </div>

        <div className="tasks-list">
          <h2>Your Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks found. Create your first task!</p>
          ) : (
            tasks.map(task => <TaskCard key={task._id} task={task} />)
          )}
        </div>
      </div>
    </div>
  );
}
