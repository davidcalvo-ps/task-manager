import { useState, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority } from './types';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskFilters } from './components/TaskFilters';
import { getTasks, createTask, updateTask, deleteTask } from './api/tasks';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'ALL'>('ALL');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const filters: any = {};
      if (statusFilter !== 'ALL') filters.status = statusFilter;
      if (priorityFilter !== 'ALL') filters.priority = priorityFilter;
      
      const data = await getTasks(filters);
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Error loading tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter]);

  const handleCreateTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await createTask(taskData);
      await fetchTasks();
    } catch (err) {
      setError('Error creating task');
      console.error(err);
    }
  };

  const handleUpdateTask = async (id: string, taskData: Partial<Task>) => {
    try {
      await updateTask(id, taskData);
      await fetchTasks();
      setEditingTask(null);
    } catch (err) {
      setError('Error updating task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        await fetchTasks();
      } catch (err) {
        setError('Error deleting task');
        console.error(err);
      }
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Task Manager</h1>
      </header>

      <main className="app-main">
        <div className="app-container">
          {error && (
            <div className="error-message">
              {error}
              <button onClick={() => setError(null)}>×</button>
            </div>
          )}

          <section className="form-section">
            <h2>{editingTask ? 'Edit Task' : 'New Task'}</h2>
            <TaskForm
              onSubmit={editingTask ? 
                (data) => handleUpdateTask(editingTask.id, data) : 
                handleCreateTask
              }
              initialData={editingTask || undefined}
              submitLabel={editingTask ? 'Update' : 'Create'}
              onCancel={editingTask ? handleCancelEdit : undefined}
            />
          </section>

          <section className="tasks-section">
            <h2>Tasks</h2>
            <TaskFilters
              statusFilter={statusFilter}
              priorityFilter={priorityFilter}
              onStatusChange={setStatusFilter}
              onPriorityChange={setPriorityFilter}
            />
            
            {loading ? (
              <div className="loading">Loading tasks...</div>
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={handleDeleteTask}
                onStatusChange={(id, status) => handleUpdateTask(id, { status })}
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;