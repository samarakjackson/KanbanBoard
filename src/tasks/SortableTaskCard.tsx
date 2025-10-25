import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import TaskCard from './TaskCard';
import type { Task } from '../types/tasks';

interface SortableTaskCardProps {
  task: Task;
  onUpdate?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
}

/**
 * SortableTaskCard (now using useDraggable and useDroppable)
 *
 * Wraps TaskCard with @dnd-kit draggable and droppable functionality.
 * Handles drag-and-drop interactions and passes transform/dragging state to TaskCard.
 * Cards can now be dragged freely between columns and reordered by dropping on other tasks.
 */
export const SortableTaskCard: React.FC<SortableTaskCardProps> = ({
  task,
  onUpdate,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    transform,
    isDragging,
  } = useDraggable({ id: String(task.id) });

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: String(task.id),
    data: {
      type: 'task',
      task,
    },
  });

  // Combine both refs
  const setNodeRef = (node: HTMLElement | null) => {
    setDraggableRef(node);
    setDroppableRef(node);
  };

  const style = {
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    // Add visual feedback when hovering over a task
    ...(isOver && !isDragging ? { borderTop: '3px solid #8b5cf6' } : {}),
  };

  return (
    <TaskCard
      task={task}
      setNodeRef={setNodeRef}
      attributes={attributes}
      listeners={listeners}
      dragging={isDragging}
      style={style}
      onUpdate={onUpdate}
    />
  );
};

export default SortableTaskCard;
