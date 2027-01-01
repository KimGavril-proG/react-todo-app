import { useState } from 'react';
import { Footer } from './components/Footer/Footer';
import { NewTaskForm } from './components/NewTaskForm/NewTaskForm';
import { TaskList } from './components/TaskList/TaskList';
import type { FilterValue, TodoItem } from './types/todo';

const INITIAL_TASKS: TodoItem[] = [
  {
    id: '1',
    description: 'Completed task',
    createdAt: new Date(Date.now() - 17_000),
    completed: true,
  },
  {
    id: '2',
    description: 'Editing task',
    createdAt: new Date(Date.now() - 5 * 60_000),
    completed: false,
    isEditing: true,
  },
  {
    id: '3',
    description: 'Active task',
    createdAt: new Date(Date.now() - 5 * 60_000),
    completed: false,
  },
];

const CREATED_LABELS: Record<string, string> = {
  '1': 'created 17 seconds ago',
  '2': 'created 5 minutes ago',
  '3': 'created 5 minutes ago',
};

export function App() {
  const [tasks] = useState<TodoItem[]>(INITIAL_TASKS);
  const [filter] = useState<FilterValue>('all');

  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <section className="todoapp">
      <NewTaskForm />
      <section className="main">
        <TaskList tasks={tasks} createdLabels={CREATED_LABELS} />
        <Footer activeCount={activeCount} filter={filter} />
      </section>
    </section>
  );
}

export default App;
