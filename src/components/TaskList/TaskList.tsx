import type { Todo } from '@/types';
import { Task } from '@components/Task';

type TaskListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
};

export function TaskList({ todos, onToggle, onEdit, onDelete }: TaskListProps) {
  return (
    <ul className="todo-list" aria-label="Todos">
      {' '}
      {todos.map((todo) => (
        <Task
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
