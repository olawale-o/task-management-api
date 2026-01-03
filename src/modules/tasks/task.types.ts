export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
}

export interface TaskProps {
  id?: string;
  taskId?: string;
  title: string;
  description: string | null;
  dueDate?: Date;
  status: TaskStatus;
  createdAt?: string;
  updatedAt?: string;
}
