import type { Filter } from '@/types';

type FooterProps = {
  activeCount: number;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
};

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function Footer({
  activeCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: FooterProps) {
  return (
    <footer className="footer">
      <span className="todo-count" aria-live="polite">
        {activeCount} {activeCount === 1 ? 'item' : 'items'}
      </span>
      <ul className="filters" aria-label="Filter todos">
        {' '}
        {filters.map(({ value, label }) => (
          <li key={value}>
            <button
              className={filter === value ? 'selected' : ''}
              aria-pressed={filter === value}
              onClick={() => onFilterChange(value)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}
