import type { Task } from '../types/tasks';
import { useState, useMemo, type CSSProperties, type FC, memo } from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Box, Flex, Stack } from '../components/layout';
import { Button } from '../components/Button';
import { STATUS_CONFIG } from '../consts/tasks.ts';
import { TaskModal } from './TaskModal';
import { CustomSelect } from '../components/CustomSelect';
import { useStatusSelect } from '../hooks/useStatusSelect';

interface TaskCardProps {
  task: Task;
  className?: string;
  style?: CSSProperties;
  onUpdate?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  isMobile?: boolean;
  onStatusChange?: (taskId: number, direction: 'forward' | 'back') => void;
}

/**
 * TaskCard
 *
 * A draggable and droppable task card component that integrates @dnd-kit functionality.
 * Handles both dragging the card and receiving drops from other cards for reordering.
 * On mobile, drag is disabled and status changes via CustomSelect dropdown.
 */
const TaskCardComponent: FC<TaskCardProps> = ({
  task,
  className,
  style,
  onUpdate,
  isMobile = false,
  onStatusChange,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Memoize the task ID to prevent unnecessary re-renders
  const taskId = useMemo(() => String(task.id), [task.id]);

  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    transform,
    isDragging,
  } = useDraggable({
    id: taskId,
  });

  // Set up droppable functionality with memoized data
  // Only use task.id in the data to prevent re-renders when task position changes
  const droppableData = useMemo(
    () => ({
      type: 'task',
      taskId: task.id,
      status: task.status,
    }),
    [task.id, task.status]
  );

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: taskId,
    data: droppableData,
  });

  // Combine both refs into a single callback
  const setNodeRef = (node: HTMLElement | null) => {
    setDraggableRef(node);
    setDroppableRef(node);
  };
  const { statusOptions, handleStatusSelectChange } = useStatusSelect({
    currentStatus: task.status,
    onStatusChange,
    taskId: task.id,
  });

  const mergedStyle: CSSProperties = {
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    opacity: isDragging ? 0 : 1,
    visibility: isDragging ? 'hidden' : 'visible',
    ...style,
    ...(isOver && !isDragging ? { borderTop: '3px solid #8b5cf6' } : {}),
  };

  return (
    <>
      <Box
        ref={setNodeRef}
        as="article"
        p={3}
        className={`flex h-44 w-[250px] min-w-[250px] flex-shrink-0 flex-col rounded bg-white shadow-sm transition-shadow duration-200 focus-within:shadow-[0_0_0_4px_rgba(167,139,250,0.3)] hover:shadow-md hover:shadow-violet-300 md:w-auto md:min-w-0 md:flex-shrink ${className ?? ''}`}
        aria-labelledby={`task-${task.id}-title`}
        style={mergedStyle}
        {...(isMobile ? {} : attributes)}
        {...(isMobile ? {} : listeners)}
      >
        <Stack direction="col" gap={2} className="flex-1 p-3">
          <Flex align="center" justify="between" className="flex-shrink-0">
            <h3
              id={`task-${task.id}-title`}
              className="text-base font-semibold text-gray-900 sm:text-lg"
              data-testid="task-title"
            >
              {task.title}
            </h3>

            {isMobile && statusOptions.length > 1 ? (
              <Box onClick={(e) => e.stopPropagation()}>
                <CustomSelect
                  value={task.status}
                  onChange={handleStatusSelectChange}
                  options={statusOptions}
                  size="sm"
                  direction="down"
                  className="w-auto min-w-[100px]"
                />
              </Box>
            ) : (
              <span
                className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700"
                data-testid="task-status"
                aria-label={`status: ${task.status}`}
              >
                {STATUS_CONFIG[task.status].title}
              </span>
            )}
          </Flex>

          <Box className="min-h-0 flex-1">
            <p
              className="line-clamp-3 text-sm text-gray-600"
              data-testid="task-desc"
            >
              {task.description}
            </p>
          </Box>

          <Box className="flex-shrink-0">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              color="ghost"
              className="text-sm"
            >
              View more →
            </Button>
          </Box>
        </Stack>
      </Box>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={task}
        onUpdate={onUpdate}
      />
    </>
  );
};

// Memoize the component to prevent re-renders during drag operations
// Only re-render if task.id, task.title, task.description, task.status, or isMobile changes
export const TaskCard = memo(TaskCardComponent, (prevProps, nextProps) => {
  return (
    prevProps.task.id === nextProps.task.id &&
    prevProps.task.title === nextProps.task.title &&
    prevProps.task.description === nextProps.task.description &&
    prevProps.task.status === nextProps.task.status &&
    prevProps.className === nextProps.className &&
    prevProps.isMobile === nextProps.isMobile
  );
});

export default TaskCard;
