import type { FilterValue } from '../../types/todo';

interface TasksFilterProps {
  filter: FilterValue;
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TasksFilter({ filter }: TasksFilterProps) {
  return (
    <ul className="filters">
      {FILTERS.map(({ value, label }) => (
        <li key={value}>
          <button
            type="button"
            className={filter === value ? 'selected' : undefined}
          >
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}
