import type {
  FilterOptions,
  Priority,
  SortOptions,
  Task,
  TaskStatus,
  TaskUpdates,
} from "./types";

export function addTask(
  tasks: readonly Task[],
  title: string,
  priority?: Priority,
): Task[] {
  const usedIds = new Set(tasks.map((task) => task.id));
  let id = 1;

  while (usedIds.has(id) && id < Number.MAX_SAFE_INTEGER) {
    id += 1;
  }

  if (usedIds.has(id)) {
    throw new RangeError("Unable to generate a unique task id.");
  }

  const task: Task = priority
    ? { id, title, status: "todo", priority }
    : { id, title, status: "todo" };
  return [...tasks, task];
}

export function completeTask(tasks: readonly Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task,
  );
}

export function filterByStatus(
  tasks: readonly Task[],
  status: TaskStatus,
): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function deleteTask(tasks: readonly Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export class TaskTracker {
  private tasks: Task[];

  constructor(tasks: readonly Task[] = []) {
    this.tasks = tasks.map((task) => ({ ...task }));
  }

  add(title: string, priority?: Priority): Task {
    const nextTasks = addTask(this.tasks, title, priority);
    this.tasks = nextTasks;
    return { ...nextTasks[nextTasks.length - 1] };
  }

  update(id: number, updates: TaskUpdates): Task {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      throw new RangeError(`Task with id ${id} does not exist.`);
    }

    const updatedTask = { ...this.tasks[index], ...updates };
    this.tasks = this.tasks.map((task, taskIndex) =>
      taskIndex === index ? updatedTask : task,
    );
    return { ...updatedTask };
  }

  delete(id: number): boolean {
    const nextTasks = deleteTask(this.tasks, id);
    const wasDeleted = nextTasks.length !== this.tasks.length;
    this.tasks = nextTasks;
    return wasDeleted;
  }

  filter(options: FilterOptions = {}): Task[] {
    const search = options.search?.toLowerCase();

    return this.tasks
      .filter((task) => options.status === undefined || task.status === options.status)
      .filter(
        (task) =>
          options.priority === undefined || task.priority === options.priority,
      )
      .filter(
        (task) =>
          search === undefined || task.title.toLowerCase().includes(search),
      )
      .map((task) => ({ ...task }));
  }

  sort(options: SortOptions): Task[] {
    const direction = options.direction === "desc" ? -1 : 1;
    return [...this.tasks]
      .sort((left, right) => {
        if (options.by === "id") {
          return direction * (left.id - right.id);
        }
        if (options.by === "priority") {
          return (
            direction *
            ((left.priority ? priorityRank[left.priority] : 0) -
              (right.priority ? priorityRank[right.priority] : 0))
          );
        }

        const leftValue = left[options.by];
        const rightValue = right[options.by];
        return direction * leftValue.localeCompare(rightValue);
      })
      .map((task) => ({ ...task }));
  }

  getTasks(): Task[] {
    return this.tasks.map((task) => ({ ...task }));
  }
}

const priorityRank: Record<Priority, number> = {
  low: 1,
  medium: 2,
  high: 3,
};
