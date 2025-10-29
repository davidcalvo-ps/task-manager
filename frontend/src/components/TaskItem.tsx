import { Task, TaskStatus } from '../types';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const PRIORITY_LABELS: Record<string, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
};

export const TaskItem = ({ task, onEdit, onDelete, onStatusChange }: TaskItemProps) => {
  const formatDate = (date: string | null) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('en-US');
  };

  return (
    <div className={`task-item status-${task.status.toLowerCase()}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <div className="task-badges">
          <span className={`badge priority-${task.priority.toLowerCase()}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          <span className={`badge status-${task.status.toLowerCase()}`}>
            {STATUS_LABELS[task.status]}
          </span>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        {task.dueDate && (
          <span className="task-due-date">
            📅 Due: {formatDate(task.dueDate)}
          </span>
        )}
        <span className="task-created">
          Created: {formatDate(task.createdAt)}
        </span>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          className="status-select"
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        
        <button onClick={() => onEdit(task)} className="btn btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(task.id)} className="btn btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
};