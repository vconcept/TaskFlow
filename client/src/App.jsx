import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TaskProvider, useTask } from './context/TaskContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Tasks from './pages/Tasks';
import './App.css';

function ProtectedRoute({ children }) {
  const { token } = useTask();
  return token ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <Tasks />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/tasks" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <Router>
        <AppRoutes />
      </Router>
    </TaskProvider>
  );
}
