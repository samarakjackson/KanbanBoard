import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

import type { DragStartEvent, DragEndEvent } from '@dnd-kit/core';
import {
  STATUS_DONE,
  STATUS_IN_PROGRESS,
  STATUS_TODO,
} from '../../consts/tasks.ts';
import type { Task } from '../../types/tasks.ts';
import { useDragAndDrop } from '../useDragAndDrop.tsx';

// Mock @dnd-kit/core
vi.mock('@dnd-kit/core', async () => {
  const actual = await vi.importActual('@dnd-kit/core');
  return {
    ...actual,
    useSensor: vi.fn(() => ({})),
    useSensors: vi.fn(() => ({})),
    PointerSensor: vi.fn(),
  };
});

describe('useDragAndDrop', () => {
  const mockTasks: { [key: string]: Task[] } = {
    [STATUS_TODO]: [
      {
        id: 1,
        title: 'Task 1',
        description: 'Description 1',
        status: STATUS_TODO,
        order: 0,
      },
      {
        id: 2,
        title: 'Task 2',
        description: 'Description 2',
        status: STATUS_TODO,
        order: 1,
      },
    ],
    [STATUS_IN_PROGRESS]: [
      {
        id: 3,
        title: 'Task 3',
        description: 'Description 3',
        status: STATUS_IN_PROGRESS,
        order: 0,
      },
    ],
    [STATUS_DONE]: [
      {
        id: 4,
        title: 'Task 4',
        description: 'Description 4',
        status: STATUS_DONE,
        order: 0,
      },
    ],
  };

  let mockUpdateStatus: ReturnType<typeof vi.fn>;
  let mockReorderTask: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockUpdateStatus = vi.fn();
    mockReorderTask = vi.fn();
    vi.clearAllMocks();
  });

  describe('initialization', () => {
    it('should initialize with null activeTask', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      expect(result.current.activeTask).toBeNull();
    });

    it('should return sensors', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      expect(result.current.sensors).toBeDefined();
    });

    it('should return handleDragStart function', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      expect(result.current.handleDragStart).toBeInstanceOf(Function);
    });

    it('should return handleDragEnd function', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      expect(result.current.handleDragEnd).toBeInstanceOf(Function);
    });
  });

  describe('handleDragStart', () => {
    it('should set activeTask when drag starts', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragStartEvent: DragStartEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
      };

      act(() => {
        result.current.handleDragStart(dragStartEvent);
      });

      expect(result.current.activeTask).toEqual(mockTasks[STATUS_TODO][0]);
    });

    it('should handle string ID by converting to number', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragStartEvent: DragStartEvent = {
        active: {
          id: '2',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
      };

      act(() => {
        result.current.handleDragStart(dragStartEvent);
      });

      expect(result.current.activeTask).toEqual(mockTasks[STATUS_TODO][1]);
    });

    it('should set activeTask to null if task not found', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragStartEvent: DragStartEvent = {
        active: {
          id: '999',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
      };

      act(() => {
        result.current.handleDragStart(dragStartEvent);
      });

      expect(result.current.activeTask).toBeNull();
    });
  });

  describe('handleDragEnd', () => {
    it('should clear activeTask when drag ends', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      // Start drag
      const dragStartEvent: DragStartEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
      };

      act(() => {
        result.current.handleDragStart(dragStartEvent);
      });

      expect(result.current.activeTask).not.toBeNull();

      // End drag
      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: null,
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(result.current.activeTask).toBeNull();
    });

    it('should do nothing if no drop target', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: null,
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).not.toHaveBeenCalled();
      expect(mockReorderTask).not.toHaveBeenCalled();
    });

    it('should call reorderTask when dropping on another task', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: '2',
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockReorderTask).toHaveBeenCalledWith(
        1,
        STATUS_TODO,
        mockTasks[STATUS_TODO][1].order
      );
    });

    it('should call reorderTask when dropping on task in different column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: '3',
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockReorderTask).toHaveBeenCalledWith(
        1,
        STATUS_IN_PROGRESS,
        mockTasks[STATUS_IN_PROGRESS][0].order
      );
    });

    it('should call updateStatus with forward when dropping TODO on IN_PROGRESS column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_IN_PROGRESS,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).toHaveBeenCalledWith(1, 'forward');
    });

    it('should call updateStatus with back when dropping IN_PROGRESS on TODO column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '3',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_TODO,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).toHaveBeenCalledWith(3, 'back');
    });

    it('should call updateStatus with forward when dropping IN_PROGRESS on DONE column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '3',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_DONE,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).toHaveBeenCalledWith(3, 'forward');
    });

    it('should call updateStatus with back when dropping DONE on IN_PROGRESS column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '4',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_IN_PROGRESS,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).toHaveBeenCalledWith(4, 'back');
    });

    it('should not call updateStatus when dropping on same column', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '1',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_TODO,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).not.toHaveBeenCalled();
    });

    it('should do nothing if active task not found', () => {
      const { result } = renderHook(() =>
        useDragAndDrop({
          tasks: mockTasks,
          updateStatus: mockUpdateStatus,
          reorderTask: mockReorderTask,
        })
      );

      const dragEndEvent: DragEndEvent = {
        active: {
          id: '999',
          data: { current: {} },
          rect: { current: { initial: null, translated: null } },
        },
        over: {
          id: STATUS_IN_PROGRESS,
          data: { current: {} },
          rect: { width: 0, height: 0, top: 0, left: 0, bottom: 0, right: 0 },
          disabled: false,
        },
        delta: { x: 0, y: 0 },
        collisions: null,
      };

      act(() => {
        result.current.handleDragEnd(dragEndEvent);
      });

      expect(mockUpdateStatus).not.toHaveBeenCalled();
      expect(mockReorderTask).not.toHaveBeenCalled();
    });
  });
});
