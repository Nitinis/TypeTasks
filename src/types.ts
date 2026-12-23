export type TaskStatus = "todo" | "in-progress" | "done";

export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
  priority?: Priority;
}

export interface FilterOptions {
  status?: TaskStatus;
  priority?: Priority;
  search?: string;
}

export type SortField = "id" | "title" | "status" | "priority";

export interface SortOptions {
  by: SortField;
  direction?: "asc" | "desc";
}

export type TaskUpdates = Partial<Pick<Task, "title" | "status" | "priority">>;
