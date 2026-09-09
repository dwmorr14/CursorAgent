export interface Task {
  id: string;
  title: string;
  priority: number;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskFilter = "all" | "active" | "completed";

export interface CreateTaskInput {
  title: string;
  priority: number;
}
