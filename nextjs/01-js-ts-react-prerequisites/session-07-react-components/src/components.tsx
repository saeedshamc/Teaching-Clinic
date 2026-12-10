"use client";

import type { ReactNode } from "react";

// UserCard.tsx
interface User {
  id: number;
  name: string;
  role: "admin" | "user" | "guest";
  avatar?: string;
}

interface UserCardProps {
  user: User;
  onSelect?: (id: number) => void;
}

export function UserCard({ user, onSelect }: UserCardProps) {
  return (
    <div className="user-card" onClick={() => onSelect?.(user.id)}>
      {user.avatar && <img src={user.avatar} alt={user.name} />}
      <div>
        <h3>{user.name}</h3>
        <span className={`role-${user.role}`}>{user.role}</span>
      </div>
    </div>
  );
}

// UserList.tsx
interface UserListProps {
  users: User[];
  loading?: boolean;
  emptyMessage?: string;
}

export function UserList({ users, loading = false, emptyMessage = "No users" }: UserListProps) {
  if (loading) return <p>Loading...</p>;
  if (users.length === 0) return <p>{emptyMessage}</p>;

  return (
    <div className="user-list">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

// Card.tsx — Composition با children
interface CardProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Card({ title, children, footer }: CardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}
