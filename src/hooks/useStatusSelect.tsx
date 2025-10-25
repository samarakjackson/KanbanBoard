import { useMemo } from 'react';
import { STATUS_CONFIG } from '../consts/tasks';
import type { Status } from '../types/tasks';

interface UseStatusSelectProps {
  currentStatus: Status;
  onStatusChange?: (taskId: number, direction: 'forward' | 'back') => void;
  taskId: number;
}

interface UseStatusSelectReturn {
  statusOptions: Array<{ value: string; label: string }>;
  handleStatusSelectChange: (newStatus: string) => void;
}

/**
 * Custom hook to manage status selection logic for task cards
 * Calculates available status options and handles status changes
 */
export const useStatusSelect = ({
  currentStatus,
  onStatusChange,
  taskId,
}: UseStatusSelectProps): UseStatusSelectReturn => {
  // Get available status options for CustomSelect
  const statusOptions = useMemo(() => {
    const config = STATUS_CONFIG[currentStatus];
    const options: Array<{ value: string; label: string }> = [
      { value: currentStatus, label: STATUS_CONFIG[currentStatus].title },
    ];

    if (config.forward) {
      options.push({
        value: config.forward,
        label: STATUS_CONFIG[config.forward as Status].title,
      });
    }

    if (config.back) {
      options.push({
        value: config.back,
        label: STATUS_CONFIG[config.back as Status].title,
      });
    }

    return options;
  }, [currentStatus]);

  const handleStatusSelectChange = (newStatus: string) => {
    if (newStatus === currentStatus || !onStatusChange) return;

    const config = STATUS_CONFIG[currentStatus];
    let direction: 'forward' | 'back' = 'forward';

    if (config.back === newStatus) {
      direction = 'back';
    }

    onStatusChange(taskId, direction);
  };

  return {
    statusOptions,
    handleStatusSelectChange,
  };
};
