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

## WebSpatial React integration

The optional `typetasks/spatial` entry exports `SpatialTaskBoard`, a React
component that reads tasks from a `TaskTracker`. It boots the official
`@webspatial/react-sdk` with `SpatialBoot` and marks each task card with
`enable-xr`. Cards use WebSpatial's `--xr-back` CSS property to step each card
24 points farther forward in Z-space. In a regular browser, the SDK falls back
to ordinary HTML; spatial effects require a supported WebSpatial Runtime.
The board reads a task snapshot on each render, so a host app should trigger a
React render after mutating its tracker.

Use the spatial entry from a React app configured with the WebSpatial JSX
runtime (`jsx: "react-jsx"` and
`jsxImportSource: "@webspatial/react-sdk"`):

```tsx
import { createRoot } from "react-dom/client";
import { TaskTracker } from "typetasks";
import { SpatialTaskBoard } from "typetasks/spatial";

const tracker = new TaskTracker();
tracker.add("Explore spatial tasks", "high");

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing React root element.");
}
createRoot(root).render(<SpatialTaskBoard tracker={tracker} />);
```

Build the tracker and spatial entry together with `npm run build`; both are
type-checked by `npm run typecheck`. The existing `npm run example` remains a
CLI demonstration of the tracker. To run spatial effects, use the component
in a React web app and launch it in a WebSpatial-supported runtime. For
visionOS, the official
[WebSpatial Builder](https://webspatial.dev/docs/introduction/getting-started#step-2-optional-builder)
and Xcode/visionOS tooling are additionally required; this library does not
bundle a device runtime or a React host app.

## Development

```sh
npm install
npm run typecheck
npm run build
npm run example
```
