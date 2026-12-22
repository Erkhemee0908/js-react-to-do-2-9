import { useState } from 'react';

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
  const [title, setTitle] = useState(initialTitle);

  return (
    <input
      aria-label="Edit todo"
      type="text"
      className="edit"
      autoFocus
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') onSave(title);
        if (e.key === 'Escape') onCancel();
      }}
    />
  );
}
