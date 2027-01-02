import { Task } from '../Task/Task';

export function TaskList() {
  return (
    <ul className="todo-list">
      <Task
        className="completed"
        label="Completed task"
        created="created 17 seconds ago"
      />
      <Task
        className="editing"
        label="Editing task"
        created="created 5 minutes ago"
      />
      <Task
        className="active"
        label="Active task"
        created="created 5 minutes ago"
      />
    </ul>
  );
}
