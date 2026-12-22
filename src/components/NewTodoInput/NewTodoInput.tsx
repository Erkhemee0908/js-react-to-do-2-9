import { useState } from 'react';

type NewTodoInputProps = {
  onAdd: (title: string) => void;
};

export function NewTodoInput({ onAdd }: NewTodoInputProps) {
  const [title, setTitle] = useState('');

  return (
    <input
      aria-label="New todo"
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== 'Enter') return;
        onAdd(title);
        setTitle('');
      }}
    />
  );
}
