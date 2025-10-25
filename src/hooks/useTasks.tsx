import { useMemo } from 'react';
import { STATUS_CONFIG } from '../consts/tasks.ts';
import type { MoveDirection, Status, Task } from '../types/tasks.ts';
import useStore from '../store/useStore';

export interface UseTasksReturn {
  addTask: (task: { title: string; description: string }) => void;
  updateStatus: (taskId: number, direction: MoveDirection) => void;
  updateTask: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  reorderTask: (taskId: number, newStatus: Status, newOrder: number) => void;
  resetTasks: () => void;
  tasks: {
    [key in Status]?: Task[];
  };
}

export const useTasks = (): UseTasksReturn => {
  // Get tasks and actions from Zustand store
  const tasksArray = useStore((state) => state.tasks);
  const addTask = useStore((state) => state.addTask);
  const updateStatus = useStore((state) => state.updateStatus);
  const updateTask = useStore((state) => state.updateTask);
  const reorderTask = useStore((state) => state.reorderTask);
  const resetTasks = useStore((state) => state.resetTasks);

  /**
   * I decided to create the columns based on task statuses and keeping all tasks
   * in a single array to make it simpler to manage and update tasks.
   * This also makes it so if we add more statuses, it will dynamically add them
   * Tasks are sorted by their order property within each status
   */
  const allTasks = useMemo(() => {
    const allTasksObject: { [key in Status]?: Task[] } = {};
    (Object.keys(STATUS_CONFIG) as Status[]).forEach((status: Status) => {
      allTasksObject[status] = tasksArray
        .filter((task) => task.status === status)
        .sort((a, b) => a.order - b.order);
    });
    return allTasksObject;
  }, [tasksArray]);

  return {
    addTask,
    updateStatus,
    updateTask,
    reorderTask,
    resetTasks,
    tasks: allTasks,
  };
};
