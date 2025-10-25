import { type FC, useEffect, useState } from 'react';
import { BaseModal } from '../components/BaseModal';
import { Box, Flex, Stack } from '../components/layout';
import { Button } from '../components/Button';
import { CustomSelect } from '../components/CustomSelect';
import { STATUS_CONFIG } from '../consts/tasks';
import type { Task } from '../types/tasks';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  onUpdate?: (taskId: number, updates: Partial<Omit<Task, 'id'>>) => void;
  onCreate?: (task: { title: string; description: string }) => void;
  editOpen?: boolean;
}

/**
 * TaskModal Component
 *
 * A modal specifically for viewing and editing tasks.
 * Handles task-specific logic including edit mode and form state.
 */
export const TaskModal: FC<TaskModalProps> = ({
  isOpen,
  onClose,
  task,
  onUpdate,
  onCreate,
  editOpen = false,
}) => {
  const isCreateMode = !task && onCreate;
  const [isEditing, setIsEditing] = useState(editOpen);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState('todo');

  useEffect(() => {
    if (isCreateMode) {
      setIsEditing(true);
      setEditTitle('');
      setEditDescription('');
      setEditStatus('todo');
    } else if (task) {
      setIsEditing(editOpen);
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditStatus(task.status);
    }
  }, [task, isOpen, editOpen, isCreateMode]);

  const handleClose = () => {
    setIsEditing(false);
    onClose();
  };

  const handleSave = () => {
    if (isCreateMode && onCreate) {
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
    if (isCreateMode) {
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
        <Stack direction="col" gap={4} p={4}>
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
              className="w-full rounded border border-gray-300 px-3 py-2 text-base focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none"
              style={{ fontSize: '16px' }}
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
              className="w-full rounded border border-gray-300 px-3 py-2 text-base focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none"
              style={{ fontSize: '16px' }}
            />
          </Box>

          {!isCreateMode && (
            <Box>
              <label
                htmlFor="edit-status"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Status
              </label>
              <CustomSelect
                id="edit-status"
                value={editStatus}
                onChange={setEditStatus}
                options={Object.values(STATUS_CONFIG).map((config) => ({
                  value: config.id,
                  label: config.title,
                }))}
              />
            </Box>
          )}
        </Stack>
      );
    }

    if (!task) return null;

    return (
      <Stack direction="col" gap={4} p={4}>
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
              <Button onClick={handleGoBack} color="white">
                Cancel
              </Button>
              <Button onClick={handleSave} color="violet">
                Save
              </Button>
            </>
          ) : (
            onUpdate && (
              <Button onClick={() => setIsEditing(true)} color="violet">
                Edit Task
              </Button>
            )
          )}
        </Flex>
        {!isEditing && (
          <Button onClick={handleClose} color="violet">
            Close
          </Button>
        )}
      </Flex>
    );
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isCreateMode
          ? 'Create Task'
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
