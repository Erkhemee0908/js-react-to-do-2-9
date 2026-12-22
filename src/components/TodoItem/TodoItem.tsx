import type { Todo } from '@/types';
import { useState } from 'react';
import { EditTodoInput } from '@components/EditTodoInput';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

function timeAgo(timestamp: number) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  return `${Math.floor(hours / 24)} days ago`;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const className = [
    todo.completed ? 'completed' : '',
    isEditing ? 'editing' : '',
  ]
    .join(' ')
    .trim();

  return (
    <li className={className}>
      <div className="view">
        <input
          aria-label={`Todo item: ${todo.title}`}
          type="checkbox"
          className="toggle"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label>
          <span className="description">{todo.title}</span>
          <span className="created">created {timeAgo(todo.createdAt)}</span>
        </label>
        <button
          aria-label={`Edit ${todo.title}`}
          className="icon icon-edit"
          onClick={() => setIsEditing(true)}
        />
        <button
          aria-label={`Delete ${todo.title}`}
          className="icon icon-destroy"
          onClick={() => onDelete(todo.id)}
        />
      </div>
      {isEditing && (
        <EditTodoInput
          initialTitle={todo.title}
          onSave={(title) => {
            onEdit(todo.id, title);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </li>
  );
}
