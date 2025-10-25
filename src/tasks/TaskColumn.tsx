import React from 'react';
import type { Status, Task } from '../types/tasks';
import { STATUS_CONFIG } from '../consts/tasks';
import { Box, Stack } from '../components/layout';
import { useDroppable } from '@dnd-kit/core';
import { SortableTaskCard } from './SortableTaskCard';

/**
 * Check if a task can be moved from one status to another
 * based on the STATUS_CONFIG state machine
 */
const canTransitionToStatus = (
  fromStatus: Status,
  toStatus: Status
): boolean => {
  if (fromStatus === toStatus) return true;

  const config = STATUS_CONFIG[fromStatus];
  // Check if we can reach toStatus through forward or back transitions
  return config.forward === toStatus || config.back === toStatus;
};

interface TaskColumnProps {
  status: Status;
  tasks: Task[];
  className?: string;
  onUpdateTask?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  activeTaskStatus?: Status | null;
}

/**
 * TaskColumn
 *
 * Renders a column of tasks for a specific status.
 * Uses STATUS_CONFIG to get the column title and configuration.
 *
 * Example usage:
 *
 * const { tasks } = useTasks();
 * <TaskColumn status={STATUS_TODO} tasks={tasks[STATUS_TODO] ?? []} />
 */
export const TaskColumn: React.FC<TaskColumnProps> = ({
  status,
  tasks,
  className,
  onUpdateTask,
  activeTaskStatus,
}) => {
  const config = STATUS_CONFIG[status];
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  // Check if the dragged task can transition to this column's status
  const canAcceptDrop = activeTaskStatus
    ? canTransitionToStatus(activeTaskStatus, status)
    : true;

  // Only show highlight if the transition is valid
  const shouldHighlight = isOver && canAcceptDrop;

  return (
    <Box
      className={`flex flex-1 flex-col ${className ?? ''}`}
      data-testid={`task-column-${status}`}
    >
      {/* Column Header */}
      <Box p={4} className="border-b border-gray-200 bg-gray-100">
        <h2 className="text-xl font-bold" data-testid="column-title">
          {config.title}
        </h2>
        <p className="mt-1 text-sm text-gray-600" data-testid="column-count">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </p>
      </Box>

      {/* Tasks Container - Droppable Zone */}
      <Stack
        ref={setNodeRef}
        direction="col"
        gap={4}
        p={4}
        className={`min-h-[200px] flex-1 bg-gray-50 transition-all duration-200 ${
          shouldHighlight
            ? 'bg-violet-100 ring-2 ring-violet-400 ring-inset'
            : ''
        }`}
      >
        {tasks.length === 0 ? (
          <Box
            p={4}
            className="text-center text-gray-500 italic"
            data-testid="empty-message"
          >
            No tasks yet
          </Box>
        ) : (
          tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              onUpdate={onUpdateTask}
            />
          ))
        )}
      </Stack>
    </Box>
  );
};

export default TaskColumn;
