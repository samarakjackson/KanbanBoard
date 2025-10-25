import React from 'react';
import type { Status, Task } from '../types/tasks';
import { STATUS_CONFIG } from '../consts/tasks';
import { Box, Flex, Stack } from '../components/layout';
import { useDroppable } from '@dnd-kit/core';
import { useScrollbar } from '../hooks/useScrollbar';
import { useStatusValidation } from '../hooks/useStatusValidation';
import TaskCard from './TaskCard.tsx';

interface StatusSectionProps {
  status: Status;
  tasks: Task[];
  className?: string;
  onUpdateTask?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  activeTaskStatus?: Status | null;
  isMobile?: boolean;
  onStatusChange?: (taskId: number, direction: 'forward' | 'back') => void;
}

/**
 * StatusSection
 *
 * Renders a section of tasks for a specific status.
 * Uses STATUS_CONFIG to get the section title and configuration.
 *
 * Example usage:
 *
 * const { tasks } = useTasks();
 * <StatusSection status={STATUS_TODO} tasks={tasks[STATUS_TODO] ?? []} />
 */
export const StatusSection: React.FC<StatusSectionProps> = ({
  status,
  tasks,
  className,
  isMobile = false,
  onStatusChange,
  onUpdateTask,
  activeTaskStatus,
}) => {
  const config = STATUS_CONFIG[status];
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const { scrollContainerRef, canScrollLeft, canScrollRight, scrollToItem } =
    useScrollbar({
      itemCount: tasks.length,
    });

  const { shouldHighlight } = useStatusValidation({
    status,
    activeTaskStatus,
    isOver,
  });

  return (
    <Box
      className={`flex flex-shrink-0 flex-col overflow-hidden md:flex-1 ${className ?? ''} border-x border-gray-100`}
      data-testid={`status-section-${status}`}
    >
      <Flex
        justify="between"
        align="center"
        p={3}
        className="flex-shrink-0 overflow-hidden border-b border-gray-200 bg-gray-100 sm:block sm:p-4"
      >
        <h2
          className="text-lg font-bold sm:text-xl"
          data-testid="section-title"
        >
          {config.title}
        </h2>
        <p
          className="text-xs text-gray-600 sm:mt-1 sm:text-sm"
          data-testid="section-count"
        >
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </p>
      </Flex>

      {/* Tasks Container with Navigation - Droppable Zone */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Left Navigation Button is visible on Mobile Only */}
        {canScrollLeft && tasks.length > 0 && (
          <button
            onClick={() => scrollToItem('left')}
            className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 md:hidden"
            aria-label="Previous task"
          >
            <svg
              className="h-6 w-6 text-violet-600 transition-transform duration-300 hover:-translate-x-0.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <Stack
          ref={(node) => {
            setNodeRef(node);
            scrollContainerRef.current = node;
          }}
          direction="row"
          gap={3}
          p={3}
          className={`flex-1 overflow-hidden scroll-smooth bg-gray-50 transition-all duration-200 sm:gap-4 sm:p-4 md:flex-col [&::-webkit-scrollbar]:h-0 md:[&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent ${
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
              <TaskCard
                key={task.id}
                task={task}
                onUpdate={onUpdateTask}
                isMobile={isMobile}
                onStatusChange={onStatusChange}
              />
            ))
          )}
        </Stack>

        {/* Right Navigation Button, is visible on Mobile Only */}
        {canScrollRight && tasks.length > 0 && (
          <button
            onClick={() => scrollToItem('right')}
            className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 md:hidden"
            aria-label="Next task"
          >
            <svg
              className="h-6 w-6 text-violet-600 transition-transform duration-300 hover:translate-x-0.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </Box>
  );
};

export default StatusSection;
