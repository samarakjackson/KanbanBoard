import { useMemo, useState } from 'react';
import { defaultCards, STATUS_CONFIG, STATUS_TODO } from '../consts/tasks.ts';
import type { MoveDirection, Status, Task } from '../types/tasks.ts';

export interface UseTasksReturn {
  addTask: (task: { title: string; description: string }) => void;
  updateStatus: (taskId: number, direction: MoveDirection) => void;
  updateTask: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  reorderTask: (taskId: number, newStatus: Status, newOrder: number) => void;
  tasks: {
    [key in Status]?: Task[];
  };
}

export const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState([...defaultCards]);

  const addTask = (task: { title: string; description: string }) => {
    const updatedTasks = [...tasks];
    const tasksInStatus = updatedTasks.filter((t) => t.status === STATUS_TODO);
    const maxOrder =
      tasksInStatus.length > 0
        ? Math.max(...tasksInStatus.map((t) => t.order))
        : -1;
    const newCard: Task = {
      id: tasks.length + 1,
      title: task.title,
      description: task.description,
      status: STATUS_TODO,
      order: maxOrder + 1,
    };
    updatedTasks.push(newCard);
    setTasks(updatedTasks);
  };

  /**
   * I decided to create the columns based on task statuses and keeping all tasks
   * in a single array to make it simpler to manage and update tasks.
   * This also makes it so if we add more statuses, it will dynamically add them
   * Tasks are sorted by their order property within each status
   */
  const allTasks = useMemo(() => {
    const allTasksObject: { [key in Status]?: Task[] } = {};
    (Object.keys(STATUS_CONFIG) as Status[]).forEach((status: Status) => {
      allTasksObject[status] = tasks
        .filter((task) => task.status === status)
        .sort((a, b) => a.order - b.order);
    });
    return allTasksObject;
  }, [tasks]);

  const updateStatus = (taskId: number, direction: MoveDirection) => {
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    const task = tasks[taskIndex];
    const statusConfig = STATUS_CONFIG[task.status as Status];
    const updatedTasks = [...tasks];
    if (!statusConfig[direction]) {
      return;
    }
    const newStatus = statusConfig[direction] as Status;

    // Calculate the new order for the task in the target column
    const tasksInNewStatus = updatedTasks.filter((t) => t.status === newStatus);
    const maxOrder =
      tasksInNewStatus.length > 0
        ? Math.max(...tasksInNewStatus.map((t) => t.order))
        : -1;

    updatedTasks[taskIndex] = {
      ...updatedTasks[taskIndex],
      status: newStatus,
      order: maxOrder + 1,
    };
    setTasks(updatedTasks);
  };

  const updateTask = (taskId: number, updates: Partial<Omit<Task, 'id'>>) => {
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) return;

    const updatedTasks = [...tasks];
    updatedTasks[taskIndex] = {
      ...updatedTasks[taskIndex],
      ...updates,
    };
    setTasks(updatedTasks);
  };

  const reorderTask = (taskId: number, newStatus: Status, newOrder: number) => {
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) return;

    const task = tasks[taskIndex];
    const oldStatus = task.status;
    const updatedTasks = [...tasks];

    // If moving to a different column, update status
    if (oldStatus !== newStatus) {
      updatedTasks[taskIndex] = {
        ...updatedTasks[taskIndex],
        status: newStatus,
        order: newOrder,
      };

      // Reorder tasks in the new status column
      updatedTasks.forEach((t, idx) => {
        if (t.id === taskId) return; // Skip the moved task
        if (t.status === newStatus && t.order >= newOrder) {
          updatedTasks[idx] = { ...t, order: t.order + 1 };
        }
      });

      // Reorder tasks in the old status column
      updatedTasks.forEach((t, idx) => {
        if (t.id === taskId) return; // Skip the moved task
        if (t.status === oldStatus && t.order > task.order) {
          updatedTasks[idx] = { ...t, order: t.order - 1 };
        }
      });
    } else {
      // Reordering within the same column
      const oldOrder = task.order;

      if (oldOrder === newOrder) return; // No change needed

      updatedTasks[taskIndex] = {
        ...updatedTasks[taskIndex],
        order: newOrder,
      };

      // Adjust orders of other tasks in the same column
      if (oldOrder < newOrder) {
        // Moving down: decrease order of tasks between old and new position
        updatedTasks.forEach((t, idx) => {
          if (t.id === taskId) return;
          if (
            t.status === newStatus &&
            t.order > oldOrder &&
            t.order <= newOrder
          ) {
            updatedTasks[idx] = { ...t, order: t.order - 1 };
          }
        });
      } else {
        // Moving up: increase order of tasks between new and old position
        updatedTasks.forEach((t, idx) => {
          if (t.id === taskId) return;
          if (
            t.status === newStatus &&
            t.order >= newOrder &&
            t.order < oldOrder
          ) {
            updatedTasks[idx] = { ...t, order: t.order + 1 };
          }
        });
      }
    }

    setTasks(updatedTasks);
  };

  return {
    addTask,
    updateStatus,
    updateTask,
    reorderTask,
    tasks: allTasks,
  };
};
