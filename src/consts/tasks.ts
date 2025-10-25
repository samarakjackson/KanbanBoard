/**
 * Using all statuses and directions as constants to reduce the chance of typos
 */
import type { Status, StatusConfig, Task } from '../types/tasks.ts';

export const STATUS_TODO = 'todo';
export const STATUS_IN_PROGRESS = 'inProgress';
export const STATUS_DONE = 'done';

export const MOVE_BACK = 'back';
export const MOVE_FORWARD = 'forward';

export const defaultCards: Task[] = [
  {
    id: 1,
    title: 'Mow the lawn',
    description: 'I need to mow and edge the lawn',
    status: STATUS_TODO,
    order: 0,
  },
  {
    id: 2,
    title: 'Pull weeds',
    description: 'Remove invasive plants from the garden bed',
    status: STATUS_IN_PROGRESS,
    order: 0,
  },
  {
    id: 3,
    title: 'Dig holes for new plants',
    description:
      'Set up areas for new plants, there are several pots in the front yard to put in the ground.',
    status: STATUS_DONE,
    order: 0,
  },
];

/**
 * Ideal to use a state machine here for a more robust implementation
 * This will allow us to add more statuses easily.
 * This is a simple implementation of this since there are only 3 statuses, but
 * it was designed to be flexible for more statuses.
 */
export const STATUS_CONFIG: Record<Status, StatusConfig> = {
  [STATUS_TODO]: {
    id: STATUS_TODO,
    title: 'To Do',
    [MOVE_BACK]: null,
    [MOVE_FORWARD]: STATUS_IN_PROGRESS,
  },
  [STATUS_IN_PROGRESS]: {
    id: STATUS_IN_PROGRESS,
    title: 'In Progress',
    [MOVE_BACK]: STATUS_TODO,
    [MOVE_FORWARD]: STATUS_DONE,
  },
  [STATUS_DONE]: {
    id: STATUS_DONE,
    title: 'Done',
    [MOVE_BACK]: STATUS_IN_PROGRESS,
    [MOVE_FORWARD]: null,
  },
};
