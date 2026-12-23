# TypeTasks

A strictly typed task tracker model in TypeScript.

## Usage

```ts
import { TaskTracker } from "typetasks";

const tracker = new TaskTracker();
const task = tracker.add("Ship the feature", "high");
tracker.update(task.id, { status: "in-progress" });

const activeTasks = tracker.filter({ status: "in-progress" });
const tasksByPriority = tracker.sort({
  by: "priority",
  direction: "desc",
});
```

`TaskTracker` supports adding, updating, deleting, filtering, and sorting tasks.
The original helper functions remain available from `model.ts`.

## Development

```sh
npm install
npm run typecheck
npm run build
npm run example
```
