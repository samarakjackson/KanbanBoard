import {
  MOVE_BACK,
  MOVE_FORWARD,
  STATUS_DONE,
  STATUS_IN_PROGRESS,
  STATUS_TODO,
} from '../consts/tasks.ts';
export type Status =
  | typeof STATUS_TODO
  | typeof STATUS_IN_PROGRESS
  | typeof STATUS_DONE;

export type MoveDirection = typeof MOVE_BACK | typeof MOVE_FORWARD;
export interface Task {
  id: number;
  title: string;
  description: string;
  status: Status;
  order: number;
}

export interface StatusConfig {
  id: Status;
  title: string;
  back: Status | null;
  forward: Status | null;
}
