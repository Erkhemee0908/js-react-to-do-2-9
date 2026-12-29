import { useRef } from 'react';

type NewTodoInputProps = {
  onAdd: (title: string) => void;
};

export function NewTodoInput({ onAdd }: NewTodoInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <input
      ref={inputRef}
      aria-label="New todo"
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key !== 'Enter' || !inputRef.current) return;
        onAdd(inputRef.current.value);
        inputRef.current.value = '';
      }}
    />
  );
}
