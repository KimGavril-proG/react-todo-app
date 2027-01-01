import type { TodoItem } from '../../types/todo';

interface TaskProps {
  task: TodoItem;
  createdLabel: string;
}

export function Task({ task, createdLabel }: TaskProps) {
  const itemClassName = [
    task.completed ? 'completed' : '',
    task.isEditing ? 'editing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={itemClassName || undefined}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={task.completed}
          readOnly
        />
        <label>
          <span className="description">{task.description}</span>
          <span className="created">{createdLabel}</span>
        </label>
        <button type="button" className="icon icon-edit" aria-label="Edit" />
        <button
          type="button"
          className="icon icon-destroy"
          aria-label="Delete"
        />
      </div>
      {task.isEditing && (
        <input type="text" className="edit" defaultValue={task.description} />
      )}
    </li>
  );
}
