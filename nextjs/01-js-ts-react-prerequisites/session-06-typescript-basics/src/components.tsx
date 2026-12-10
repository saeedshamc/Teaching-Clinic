import type { Task, User } from "./types";

// Props interface — used in React components
interface TaskCardProps {
  task: Task;
  onComplete?: (id: number) => void;
  compact?: boolean;
}

export function TaskCard({ task, onComplete, compact = false }: TaskCardProps) {
  return (
    <div className={`task-card ${compact ? "compact" : ""}`}>
      <h3>{task.title}</h3>
      <span className={`priority-${task.priority}`}>{task.priority}</span>
      <span className={`status-${task.status}`}>{task.status}</span>
      {onComplete && (
        <button onClick={() => onComplete(task.id)}>Complete</button>
      )}
    </div>
  );
}

interface UserProfileProps {
  user: User;
  showEmail?: boolean;
}

export function UserProfile({ user, showEmail = true }: UserProfileProps) {
  return (
    <div>
      <h2>{user.name}</h2>
      {showEmail && user.email && <p>{user.email}</p>}
      <span>Role: {user.role}</span>
    </div>
  );
}
