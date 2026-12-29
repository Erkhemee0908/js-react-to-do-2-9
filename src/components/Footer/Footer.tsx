import type { Filter } from '@/types';
import { TasksFilter } from '@components/TasksFilter';

type FooterProps = {
  activeCount: number;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
};

export default function Footer({
  activeCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: FooterProps) {
  return (
    <footer className="footer">
      <span className="todo-count" aria-live="polite">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>
      <TasksFilter filter={filter} onFilterChange={onFilterChange} />
      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}
