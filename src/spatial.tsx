import { SpatialBoot } from "@webspatial/react-sdk";
import type { ReactElement } from "react";
import type { TaskTracker } from "./tracker";

export interface SpatialTaskBoardProps {
  tracker: TaskTracker;
}

export function SpatialTaskBoard({
  tracker,
}: SpatialTaskBoardProps): ReactElement {
  const tasks = tracker.getTasks();

  return (
    <SpatialBoot>
      <main className="spatial-task-board">
        <h1>Tasks</h1>
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul>
            {tasks.map((task, index) => (
              <li
                key={task.id}
                className="spatial-task-card"
                enable-xr
                style={{
                  position: "relative",
                  "--xr-back": index * 24,
                }}
              >
                <h2>{task.title}</h2>
                <p>Status: {task.status}</p>
                {task.priority && <p>Priority: {task.priority}</p>}
              </li>
            ))}
          </ul>
        )}
      </main>
    </SpatialBoot>
  );
}
