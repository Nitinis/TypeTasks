import { TaskTracker } from "./tracker";
import type { Task } from "./types";

export * from "./tracker";
export * from "./types";

export function runExample(): Task[] {
  const tracker = new TaskTracker();
  const release = tracker.add("Prepare release", "high");
  tracker.add("Review open tasks", "medium");
  tracker.update(release.id, { status: "in-progress" });

  return tracker.sort({ by: "priority", direction: "desc" });
}
