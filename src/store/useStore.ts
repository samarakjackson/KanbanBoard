import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { defaultCards, STATUS_CONFIG, STATUS_TODO } from '../consts/tasks';
import type { MoveDirection, Status, Task } from '../types/tasks';

export type TasksState = {
  tasks: Task[];
  addTask: (task: { title: string; description: string }) => void;
  updateStatus: (taskId: number, direction: MoveDirection) => void;
  updateTask: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  reorderTask: (taskId: number, newStatus: Status, newOrder: number) => void;
  resetTasks: () => void;
};

const useStore = create<TasksState>()(
  persist(
    (set) => ({
      tasks: [...defaultCards],

      addTask: (task: { title: string; description: string }) =>
        set((state) => {
          const updatedTasks = [...state.tasks];
          const tasksInStatus = updatedTasks.filter(
            (t) => t.status === STATUS_TODO
          );
          const maxOrder =
            tasksInStatus.length > 0
              ? Math.max(...tasksInStatus.map((t) => t.order))
              : -1;
          const newCard: Task = {
            id: state.tasks.length + 1,
            title: task.title,
            description: task.description,
            status: STATUS_TODO,
            order: maxOrder + 1,
          };
          updatedTasks.push(newCard);
          return { tasks: updatedTasks };
        }),

      updateStatus: (taskId: number, direction: MoveDirection) =>
        set((state) => {
          const taskIndex = state.tasks.findIndex((task) => task.id === taskId);
          if (taskIndex === -1) return state;

          const task = state.tasks[taskIndex];
          const statusConfig = STATUS_CONFIG[task.status as Status];
          const updatedTasks = [...state.tasks];

          if (!statusConfig[direction]) {
            return state;
          }
          const newStatus = statusConfig[direction] as Status;

          // Calculate the new order for the task in the target column
          const tasksInNewStatus = updatedTasks.filter(
            (t) => t.status === newStatus
          );
          const maxOrder =
            tasksInNewStatus.length > 0
              ? Math.max(...tasksInNewStatus.map((t) => t.order))
              : -1;

          updatedTasks[taskIndex] = {
            ...updatedTasks[taskIndex],
            status: newStatus,
            order: maxOrder + 1,
          };
          return { tasks: updatedTasks };
        }),

      updateTask: (taskId: number, updates: Partial<Omit<Task, 'id'>>) =>
        set((state) => {
          const taskIndex = state.tasks.findIndex((task) => task.id === taskId);
          if (taskIndex === -1) return state;

          const updatedTasks = [...state.tasks];
          updatedTasks[taskIndex] = {
            ...updatedTasks[taskIndex],
            ...updates,
          };
          return { tasks: updatedTasks };
        }),

      reorderTask: (taskId: number, newStatus: Status, newOrder: number) =>
        set((state) => {
          const taskIndex = state.tasks.findIndex((task) => task.id === taskId);
          if (taskIndex === -1) return state;

          const task = state.tasks[taskIndex];
          const oldStatus = task.status;
          const updatedTasks = [...state.tasks];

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

            if (oldOrder === newOrder) return state; // No change needed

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

          return { tasks: updatedTasks };
        }),

      resetTasks: () => set({ tasks: [...defaultCards] }),
    }),
    {
      name: 'tasks',
    }
  )
);

export default useStore;
