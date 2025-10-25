import React, { useEffect } from 'react';
import { BaseModal } from '../components/BaseModal';
import { Box, Flex, Stack } from '../components/layout';
import { STATUS_CONFIG } from '../consts/tasks';
import type { Task } from '../types/tasks';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  onUpdate?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  onCreate?: (task: { title: string; description: string }) => void;
  mode?: 'create' | 'edit';
}

/**
 * TaskModal Component
 *
 * A modal specifically for viewing and editing tasks.
 * Handles task-specific logic including edit mode and form state.
 */
export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  task,
  onUpdate,
  onCreate,
  mode = 'edit',
}) => {
  const [isEditing, setIsEditing] = React.useState(mode === 'create');
  const [editTitle, setEditTitle] = React.useState('');
  const [editDescription, setEditDescription] = React.useState('');
  const [editStatus, setEditStatus] = React.useState('TODO');

  useEffect(() => {
    if (mode === 'create') {
      setIsEditing(true);
      setEditTitle('');
      setEditDescription('');
      setEditStatus('TODO');
    } else if (isEditing && task) {
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditStatus(task.status);
    }
  }, [isEditing, task, isOpen, mode]);

  const handleClose = () => {
    setIsEditing(false);
    onClose();
  };

  const handleSave = () => {
    if (mode === 'create' && onCreate) {
      onCreate({
        title: editTitle,
        description: editDescription,
      });
      handleClose();
    } else if (task && onUpdate) {
      onUpdate(task.id, {
        title: editTitle,
        description: editDescription,
        status: editStatus as Task['status'],
      });
      setIsEditing(false);
    }
  };

  const handleGoBack = () => {
    if (mode === 'create') {
      handleClose();
    } else if (task) {
      // Reset form fields to original values
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditStatus(task.status);
      setIsEditing(false);
    }
  };

  const renderContent = () => {
    if (isEditing) {
      return (
        <Stack direction="col" gap={4}>
          <Box>
            <label
              htmlFor="edit-title"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none"
            />
          </Box>

          <Box>
            <label
              htmlFor="edit-description"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Description
            </label>
            <textarea
              id="edit-description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={6}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none"
            />
          </Box>

          {mode === 'edit' && (
            <Box>
              <label
                htmlFor="edit-status"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Status
              </label>
              <select
                id="edit-status"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </Box>
          )}
        </Stack>
      );
    }

    if (!task) return null;

    return (
      <Stack direction="col" gap={4}>
        <Flex align="center" gap={2}>
          <span className="text-sm font-semibold text-gray-700">Status:</span>
          <span className="inline-block rounded bg-gray-100 px-3 py-1 text-sm">
            {STATUS_CONFIG[task.status].title}
          </span>
        </Flex>

        <Box>
          <h3 className="mb-2 text-sm font-semibold text-gray-700">
            Description
          </h3>
          <p className="leading-relaxed whitespace-pre-wrap text-gray-600">
            {task.description}
          </p>
        </Box>

        <Box>
          <h3 className="mb-2 text-sm font-semibold text-gray-700">Task ID</h3>
          <p className="text-gray-600">{task.id}</p>
        </Box>
      </Stack>
    );
  };

  const renderFooter = () => {
    return (
      <Flex justify="between" align="center" gap={2} px={6} py={4}>
        <Flex gap={2}>
          {isEditing ? (
            <>
              <button
                onClick={handleGoBack}
                className="rounded border border-gray-300 bg-white px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50"
              >
                {mode === 'create' ? 'Cancel' : '← Go Back'}
              </button>
              <button
                onClick={handleSave}
                className="rounded bg-violet-600 px-4 py-2 text-white transition-colors hover:bg-violet-700"
              >
                {mode === 'create' ? 'Create Task' : 'Save Changes'}
              </button>
            </>
          ) : (
            onUpdate && (
              <button
                onClick={() => setIsEditing(true)}
                className="rounded bg-violet-600 px-4 py-2 text-white transition-colors hover:bg-violet-700"
              >
                Edit Task
              </button>
            )
          )}
        </Flex>
        {!isEditing && (
          <button
            onClick={handleClose}
            className="rounded bg-violet-600 px-4 py-2 text-white transition-colors hover:bg-violet-700"
          >
            Close
          </button>
        )}
      </Flex>
    );
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        mode === 'create'
          ? 'Create New Task'
          : isEditing
            ? 'Edit Task'
            : task?.title || ''
      }
      footer={renderFooter()}
    >
      {renderContent()}
    </BaseModal>
  );
};
