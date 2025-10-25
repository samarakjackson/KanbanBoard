import React, { useEffect } from 'react';
import { Box, Flex } from './layout';
import { IconButton } from './IconButton';

interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * BaseModal Component
 *
 * A generic, reusable modal dialog with backdrop.
 * Handles ESC key to close and click outside to close.
 */
export const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <Box
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <Box
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
        p={0}
      >
        <Flex
          justify="between"
          align="center"
          px={4}
          py={3}
          className="flex-shrink-0 border-b border-gray-200 sm:px-6 sm:py-4"
        >
          <h2
            id="modal-title"
            className="text-xl font-bold text-gray-900 sm:text-2xl"
          >
            {title}
          </h2>
          <IconButton
            variant="ghost"
            onClick={onClose}
            icon={
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            }
            aria-label="Close modal"
            className="ml-2 flex-shrink-0"
          />
        </Flex>
        {children}
        {footer && <Box className="border-t border-gray-200">{footer}</Box>}
      </Box>
    </Box>
  );
};
