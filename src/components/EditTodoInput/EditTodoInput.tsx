import { useRef } from 'react';

type EditTodoInputProps = {
  initialTitle: string;
  onSave: (title: string) => void;
  onCancel: () => void;
};

export function EditTodoInput({
  initialTitle,
  onSave,
  onCancel,
}: EditTodoInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <input
      ref={inputRef}
      aria-label="Edit todo"
      type="text"
      className="edit"
      autoFocus
      defaultValue={initialTitle}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') onSave(inputRef.current?.value ?? initialTitle);
        if (e.key === 'Escape') onCancel();
      }}
    />
  );
}
