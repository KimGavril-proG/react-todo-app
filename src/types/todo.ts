export type FilterValue = 'all' | 'active' | 'completed';

export interface TodoItem {
  id: string;
  description: string;
  createdAt: Date;
  completed: boolean;
  isEditing?: boolean;
}
