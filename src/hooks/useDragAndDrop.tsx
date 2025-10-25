import { useState } from 'react';
import { useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import type { Task, Status } from '../types/tasks';
import { STATUS_TODO, STATUS_IN_PROGRESS, STATUS_DONE } from '../consts/tasks';

interface UseDragAndDropProps {
  tasks: {
    [key in Status]?: Task[];
  };
  updateStatus: (taskId: number, direction: 'forward' | 'back') => void;
  reorderTask: (taskId: number, newStatus: Status, newOrder: number) => void;
}

interface UseDragAndDropReturn {
  activeTask: Task | null;
  sensors: ReturnType<typeof useSensors>;
  handleDragStart: (event: DragStartEvent) => void;
  handleDragEnd: (event: DragEndEvent) => void;
}

/**
 * Custom hook to handle drag and drop logic for tasks
 * Manages drag state, sensors, and drag event handlers
 */
export const useDragAndDrop = ({
  tasks,
  updateStatus,
  reorderTask,
}: UseDragAndDropProps): UseDragAndDropReturn => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Configure sensors for drag interactions
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px movement before drag starts
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    // Convert string ID back to number for comparison
    const taskId = Number(active.id);
    // Find the active task across all columns
    const task = Object.values(tasks)
      .flat()
      .find((t) => t.id === taskId);
    console.log('Drag started:', { taskId, task });
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    console.log('Drag ended:', { active: active.id, over: over?.id });
    setActiveTask(null);

    if (!over) {
      console.log('No drop target detected');
      return;
    }

    // Convert string ID back to number
    const activeId = Number(active.id);
    const overId = over.id;

    console.log('Drop target:', overId);

    // Find the task being dragged
    const activeTask = Object.values(tasks)
      .flat()
      .find((t) => t.id === activeId);

    if (!activeTask) return;

    // Check if dropping onto another task (for reordering)
    const overTaskId = Number(overId);
    const overTask = Object.values(tasks)
      .flat()
      .find((t) => t.id === overTaskId);

    if (overTask) {
      // Dropping on another task - reorder
      console.log('Dropping on task:', overTask.id, 'order:', overTask.order);

      // If dropping on a task in a different column, move to that column at that position
      // If dropping on a task in the same column, reorder
      reorderTask(activeId, overTask.status, overTask.order);
    } else {
      // Check if dropping into a column (status change without specific order)
      const overStatus = overId as Status;

      if (
        overStatus === STATUS_TODO ||
        overStatus === STATUS_IN_PROGRESS ||
        overStatus === STATUS_DONE
      ) {
        console.log('Moving task to:', overStatus, 'from:', activeTask?.status);

        if (activeTask && activeTask.status !== overStatus) {
          // Determine direction based on status transition
          const currentStatus = activeTask.status;
          let direction: 'forward' | 'back' = 'forward';

          if (
            currentStatus === STATUS_IN_PROGRESS &&
            overStatus === STATUS_TODO
          ) {
            direction = 'back';
          } else if (
            currentStatus === STATUS_DONE &&
            overStatus !== STATUS_DONE
          ) {
            direction = 'back';
          }

          console.log('Updating status with direction:', direction);
          updateStatus(activeId, direction);
        }
      }
    }
  };

  return {
    activeTask,
    sensors,
    handleDragStart,
    handleDragEnd,
  };
};
