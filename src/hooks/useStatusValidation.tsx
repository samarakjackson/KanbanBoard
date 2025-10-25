import type { Status } from '../types/tasks';
import { STATUS_CONFIG } from '../consts/tasks';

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

interface UseStatusValidationProps {
  status: Status;
  activeTaskStatus?: Status | null;
  isOver: boolean;
}

interface UseStatusValidationReturn {
  canAcceptDrop: boolean;
  shouldHighlight: boolean;
  canTransitionToStatus: (fromStatus: Status, toStatus: Status) => boolean;
}

/**
 * useStatusValidation Hook
 *
 * Handles status transition validation and drop zone highlighting logic.
 * Determines if a task can be moved to a specific status based on the
 * STATUS_CONFIG state machine.
 *
 * @param status - The target status being validated
 * @param activeTaskStatus - The status of the currently dragged task
 * @param isOver - Whether the drag is currently over this drop zone
 * @returns Object containing validation state and helper functions
 */
export const useStatusValidation = ({
  status,
  activeTaskStatus,
  isOver,
}: UseStatusValidationProps): UseStatusValidationReturn => {
  // Check if the dragged task can transition to this section's status
  const canAcceptDrop = activeTaskStatus
    ? canTransitionToStatus(activeTaskStatus, status)
    : true;

  // Only show highlight if the transition is valid
  const shouldHighlight = isOver && canAcceptDrop;

  return {
    canAcceptDrop,
    shouldHighlight,
    canTransitionToStatus,
  };
};
