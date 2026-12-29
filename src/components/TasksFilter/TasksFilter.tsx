import type { Filter } from '@/types';

type TasksFilterProps = {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
};

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TasksFilter({ filter, onFilterChange }: TasksFilterProps) {
  return (
    <ul className="filters" aria-label="Filter todos">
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
  );
}
