import type { TodoItem } from '../../types/todo';
import { Task } from '../Task/Task';

interface TaskListProps {
  tasks: TodoItem[];
  createdLabels: Record<string, string>;
}

export function TaskList({ tasks, createdLabels }: TaskListProps) {
  return (
    <section className="main">
      <ul className="todo-list">
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            createdLabel={createdLabels[task.id] ?? ''}
          />
        ))}
      </ul>
    </section>
  );
}
