import type { Task } from '../types/tasks';
import React, { useState } from 'react';
import { Box, Flex, Stack } from '../components/layout';
import type {
  SetNodeRef,
  DndAttributes,
  DndListeners,
  DndTransform,
  DndDragging,
} from '../types/dndkit';
import { STATUS_CONFIG } from '../consts/tasks.ts';
import { TaskModal } from './TaskModal';

// Strongly-typed dnd props (using local types that mirror dnd-kit shapes)
type DndProps = {
  setNodeRef?: SetNodeRef;
  attributes?: DndAttributes;
  listeners?: DndListeners;
  transform?: DndTransform;
  dragging?: DndDragging;
};

interface TaskCardProps extends Partial<DndProps> {
  task: Task;
  className?: string;
  style?: React.CSSProperties;
  onUpdate?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
}

/**
 * TaskCard
 *
 * Supports optional dnd-kit props. Example with @dnd-kit/sortable (pseudo):
 *
 * const {attributes, listeners, setNodeRef, transform, isDragging} = useSortable({id: task.id});
 * <TaskCard
 *   task={task}
 *   setNodeRef={setNodeRef}
 *   attributes={attributes}
 *   listeners={listeners}
 *   transform={transform}
 *   dragging={isDragging}
 * />
 */
export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  className,
  setNodeRef,
  attributes,
  listeners,
  transform,
  dragging,
  style,
  onUpdate,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // build transform style if dnd provides it
  const transformStyle: React.CSSProperties | undefined = transform
    ? {
        transform: `translate3d(${transform.x ?? 0}px, ${transform.y ?? 0}px, 0) scale(${transform.scaleX ?? 1}, ${transform.scaleY ?? 1})`,
      }
    : undefined;

  const draggingStyle: React.CSSProperties = dragging
    ? { opacity: 0, visibility: 'hidden' }
    : { opacity: 1 };

  const mergedStyle: React.CSSProperties = {
    ...(style ?? {}),
    ...(transformStyle ?? {}),
    ...draggingStyle,
  };

  return (
    <>
      <Box
        // pass setNodeRef as the ref so dnd-kit can register the DOM node
        ref={setNodeRef}
        as="article"
        p={4}
        className={`flex h-40 flex-col rounded bg-white shadow-sm transition-shadow duration-200 focus-within:shadow-[0_0_0_4px_rgba(167,139,250,0.3)] hover:shadow-md hover:shadow-violet-300 ${className ?? ''}`}
        aria-labelledby={`task-${task.id}-title`}
        style={mergedStyle}
        {...(attributes ?? {})}
        {...(listeners ?? {})}
      >
        <Stack direction="col" gap={3} className="min-h-0 flex-1">
          <Flex align="center" justify="between" className="flex-shrink-0">
            <h3
              id={`task-${task.id}-title`}
              className="text-lg font-semibold"
              data-testid="task-title"
            >
              {task.title}
            </h3>

            <span
              className="ml-2 inline-block flex-shrink-0 rounded bg-gray-100 px-2 py-1 text-xs"
              data-testid="task-status"
              aria-label={`status: ${task.status}`}
            >
              {STATUS_CONFIG[task.status].title}
            </span>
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
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="text-sm font-medium text-violet-600 transition-colors hover:text-violet-800"
            >
              View more →
            </button>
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

export default TaskCard;
