import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTasks } from './useTasks';
import { STATUS_TODO, STATUS_IN_PROGRESS, STATUS_DONE } from '../consts/tasks';

describe('useTasks', () => {
  describe('initialization', () => {
    it('should initialize with default cards', () => {
      const { result } = renderHook(() => useTasks());

      expect(result.current.tasks).toBeDefined();
      expect(result.current.tasks[STATUS_TODO]).toBeDefined();
      expect(result.current.tasks[STATUS_IN_PROGRESS]).toBeDefined();
      expect(result.current.tasks[STATUS_DONE]).toBeDefined();
    });

    it('should organize tasks by status', () => {
      const { result } = renderHook(() => useTasks());

      // Check that tasks are properly organized
      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      const doneTasks = result.current.tasks[STATUS_DONE] || [];

      expect(todoTasks.every((task) => task.status === STATUS_TODO)).toBe(true);
      expect(
        inProgressTasks.every((task) => task.status === STATUS_IN_PROGRESS)
      ).toBe(true);
      expect(doneTasks.every((task) => task.status === STATUS_DONE)).toBe(true);
    });

    it('should sort tasks by order within each status', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];

      if (todoTasks.length > 1) {
        for (let i = 0; i < todoTasks.length - 1; i++) {
          expect(todoTasks[i].order).toBeLessThanOrEqual(
            todoTasks[i + 1].order
          );
        }
      }
    });
  });

  describe('addTask', () => {
    it('should add a new task to TODO column', () => {
      const { result } = renderHook(() => useTasks());

      const initialTodoCount = result.current.tasks[STATUS_TODO]?.length || 0;

      act(() => {
        result.current.addTask({
          title: 'New Task',
          description: 'New task description',
        });
      });

      const newTodoCount = result.current.tasks[STATUS_TODO]?.length || 0;
      expect(newTodoCount).toBe(initialTodoCount + 1);
    });

    it('should create task with correct properties', () => {
      const { result } = renderHook(() => useTasks());

      act(() => {
        result.current.addTask({
          title: 'Test Task',
          description: 'Test description',
        });
      });

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      const newTask = todoTasks[todoTasks.length - 1];

      expect(newTask.title).toBe('Test Task');
      expect(newTask.description).toBe('Test description');
      expect(newTask.status).toBe(STATUS_TODO);
      expect(newTask.id).toBeDefined();
    });

    it('should assign correct order to new task', () => {
      const { result } = renderHook(() => useTasks());

      const initialTodoTasks = result.current.tasks[STATUS_TODO] || [];
      const maxOrder =
        initialTodoTasks.length > 0
          ? Math.max(...initialTodoTasks.map((t) => t.order))
          : -1;

      act(() => {
        result.current.addTask({
          title: 'New Task',
          description: 'Description',
        });
      });

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      const newTask = todoTasks[todoTasks.length - 1];

      expect(newTask.order).toBe(maxOrder + 1);
    });
  });

  describe('updateStatus', () => {
    it('should move task forward from TODO to IN_PROGRESS', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;

      act(() => {
        result.current.updateStatus(taskId, 'forward');
      });

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      const movedTask = inProgressTasks.find((t) => t.id === taskId);

      expect(movedTask).toBeDefined();
      expect(movedTask?.status).toBe(STATUS_IN_PROGRESS);
    });

    it('should move task forward from IN_PROGRESS to DONE', () => {
      const { result } = renderHook(() => useTasks());

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      if (inProgressTasks.length === 0) return;

      const taskId = inProgressTasks[0].id;

      act(() => {
        result.current.updateStatus(taskId, 'forward');
      });

      const doneTasks = result.current.tasks[STATUS_DONE] || [];
      const movedTask = doneTasks.find((t) => t.id === taskId);

      expect(movedTask).toBeDefined();
      expect(movedTask?.status).toBe(STATUS_DONE);
    });

    it('should move task back from IN_PROGRESS to TODO', () => {
      const { result } = renderHook(() => useTasks());

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      if (inProgressTasks.length === 0) return;

      const taskId = inProgressTasks[0].id;

      act(() => {
        result.current.updateStatus(taskId, 'back');
      });

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      const movedTask = todoTasks.find((t) => t.id === taskId);

      expect(movedTask).toBeDefined();
      expect(movedTask?.status).toBe(STATUS_TODO);
    });

    it('should move task back from DONE to IN_PROGRESS', () => {
      const { result } = renderHook(() => useTasks());

      const doneTasks = result.current.tasks[STATUS_DONE] || [];
      if (doneTasks.length === 0) return;

      const taskId = doneTasks[0].id;

      act(() => {
        result.current.updateStatus(taskId, 'back');
      });

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      const movedTask = inProgressTasks.find((t) => t.id === taskId);

      expect(movedTask).toBeDefined();
      expect(movedTask?.status).toBe(STATUS_IN_PROGRESS);
    });

    it('should assign task to end of target column', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;
      const initialInProgressTasks =
        result.current.tasks[STATUS_IN_PROGRESS] || [];
      const maxOrder =
        initialInProgressTasks.length > 0
          ? Math.max(...initialInProgressTasks.map((t) => t.order))
          : -1;

      act(() => {
        result.current.updateStatus(taskId, 'forward');
      });

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      const movedTask = inProgressTasks.find((t) => t.id === taskId);

      expect(movedTask?.order).toBe(maxOrder + 1);
    });
  });

  describe('updateTask', () => {
    it('should update task title', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;

      act(() => {
        result.current.updateTask(taskId, { title: 'Updated Title' });
      });

      const allTasks = Object.values(result.current.tasks).flat();
      const updatedTask = allTasks.find((t) => t?.id === taskId);

      expect(updatedTask?.title).toBe('Updated Title');
    });

    it('should update task description', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;

      act(() => {
        result.current.updateTask(taskId, {
          description: 'Updated Description',
        });
      });

      const allTasks = Object.values(result.current.tasks).flat();
      const updatedTask = allTasks.find((t) => t?.id === taskId);

      expect(updatedTask?.description).toBe('Updated Description');
    });

    it('should update task status', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;

      act(() => {
        result.current.updateTask(taskId, { status: STATUS_DONE });
      });

      const doneTasks = result.current.tasks[STATUS_DONE] || [];
      const updatedTask = doneTasks.find((t) => t.id === taskId);

      expect(updatedTask).toBeDefined();
      expect(updatedTask?.status).toBe(STATUS_DONE);
    });

    it('should not affect other properties when updating', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;
      const originalTask = { ...todoTasks[0] };

      act(() => {
        result.current.updateTask(taskId, { title: 'New Title' });
      });

      const allTasks = Object.values(result.current.tasks).flat();
      const updatedTask = allTasks.find((t) => t?.id === taskId);

      expect(updatedTask?.description).toBe(originalTask.description);
      expect(updatedTask?.status).toBe(originalTask.status);
      expect(updatedTask?.order).toBe(originalTask.order);
    });

    it('should do nothing when task ID not found', () => {
      const { result } = renderHook(() => useTasks());

      const allTasksBefore = Object.values(result.current.tasks).flat();
      const beforeCount = allTasksBefore.length;

      act(() => {
        result.current.updateTask(99999, { title: 'Should Not Exist' });
      });

      const allTasksAfter = Object.values(result.current.tasks).flat();
      const afterCount = allTasksAfter.length;

      expect(beforeCount).toBe(afterCount);
    });
  });

  describe('reorderTask', () => {
    it('should reorder task within same column', () => {
      const { result } = renderHook(() => useTasks());

      // Add multiple tasks to ensure we can reorder
      act(() => {
        result.current.addTask({ title: 'Task 1', description: 'Desc 1' });
        result.current.addTask({ title: 'Task 2', description: 'Desc 2' });
        result.current.addTask({ title: 'Task 3', description: 'Desc 3' });
      });

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length < 3) return;

      const firstTask = todoTasks[0];
      const targetOrder = todoTasks[2].order;

      act(() => {
        result.current.reorderTask(firstTask.id, STATUS_TODO, targetOrder);
      });

      const updatedTodoTasks = result.current.tasks[STATUS_TODO] || [];
      const reorderedTask = updatedTodoTasks.find((t) => t.id === firstTask.id);

      expect(reorderedTask?.order).toBe(targetOrder);
    });

    it('should move task to different column with specified order', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;
      const targetOrder = 0;

      act(() => {
        result.current.reorderTask(taskId, STATUS_IN_PROGRESS, targetOrder);
      });

      const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
      const movedTask = inProgressTasks.find((t) => t.id === taskId);

      expect(movedTask).toBeDefined();
      expect(movedTask?.status).toBe(STATUS_IN_PROGRESS);
      expect(movedTask?.order).toBe(targetOrder);
    });

    it('should adjust orders of other tasks when moving between columns', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const taskId = todoTasks[0].id;
      const targetOrder = 0;

      const initialInProgressTasks =
        result.current.tasks[STATUS_IN_PROGRESS] || [];
      const taskAtTargetPosition = initialInProgressTasks.find(
        (t) => t.order === targetOrder
      );

      act(() => {
        result.current.reorderTask(taskId, STATUS_IN_PROGRESS, targetOrder);
      });

      if (taskAtTargetPosition) {
        const inProgressTasks = result.current.tasks[STATUS_IN_PROGRESS] || [];
        const adjustedTask = inProgressTasks.find(
          (t) => t.id === taskAtTargetPosition.id
        );
        // Task at target position should have been pushed down
        expect(adjustedTask?.order).toBeGreaterThan(targetOrder);
      }
    });

    it('should do nothing when reordering to same position in same column', () => {
      const { result } = renderHook(() => useTasks());

      const todoTasks = result.current.tasks[STATUS_TODO] || [];
      if (todoTasks.length === 0) return;

      const task = todoTasks[0];
      const originalOrder = task.order;

      act(() => {
        result.current.reorderTask(task.id, STATUS_TODO, originalOrder);
      });

      const updatedTodoTasks = result.current.tasks[STATUS_TODO] || [];
      const unchangedTask = updatedTodoTasks.find((t) => t.id === task.id);

      expect(unchangedTask?.order).toBe(originalOrder);
    });
  });
});
