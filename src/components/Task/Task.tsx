import type { Todo } from '@/types';
import { useState } from 'react';
import { EditTodoInput } from '@components/EditTodoInput';
import { CreatedTime } from '@components/CreatedTime';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
};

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
          <CreatedTime createdAt={todo.createdAt} />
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
