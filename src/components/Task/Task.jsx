export function Task({ className = '', label, created }) {
  const isCompleted = className.includes('completed');
  const isEditing = className.includes('editing');

  return (
    <li className={className}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          defaultChecked={isCompleted}
        />
        <label>
          <span className="description">{label}</span>
          <span className="created">{created}</span>
        </label>
        <button
          className="icon icon-edit"
          type="button"
          aria-label="Edit task"
        />
        <button
          className="icon icon-destroy"
          type="button"
          aria-label="Delete task"
        />
      </div>
      {isEditing && <input type="text" className="edit" defaultValue={label} />}
    </li>
  );
}
