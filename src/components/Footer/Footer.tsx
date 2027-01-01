import type { FilterValue } from '../../types/todo';
import { TasksFilter } from '../TasksFilter/TasksFilter';

interface FooterProps {
  activeCount: number;
  filter: FilterValue;
}

export function Footer({ activeCount, filter }: FooterProps) {
  return (
    <footer className="footer">
      <span className="todo-count">{activeCount} items left</span>
      <TasksFilter filter={filter} />
      <button type="button" className="clear-completed">
        Clear completed
      </button>
    </footer>
  );
}
