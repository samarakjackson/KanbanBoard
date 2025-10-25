import { useState, useRef, useEffect, type FC } from 'react';
import { createPortal } from 'react-dom';
import { Box, Flex } from './layout';

interface Option {
  value: string;
  label: string;
}

type SelectSize = 'sm' | 'md';
type SelectDirection = 'up' | 'down';

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  className?: string;
  size?: SelectSize;
  direction?: SelectDirection;
}

/**
 * CustomSelect Component
 *
 * A custom dropdown select component that works properly on mobile devices.
 * Replaces native select to avoid mobile browser rendering issues.
 */
export const CustomSelect: FC<CustomSelectProps> = ({
  id,
  value,
  onChange,
  options,
  className = '',
  size = 'md',
  direction = 'down',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  const selectedOption = options.find((opt) => opt.value === value);

  // Update menu position when opened
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.top,
        left: rect.left,
        width: rect.width,
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      // Don't close if clicking inside the button container or the portal menu
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        menuRef.current &&
        !menuRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  // Size-based styles
  const sizeStyles = {
    sm: {
      button: 'px-2 py-1 text-xs',
      icon: 'h-3 w-3',
      option: 'px-2 py-1.5 text-xs',
      fontSize: '14px',
    },
    md: {
      button: 'px-3 py-2 text-base',
      icon: 'h-5 w-5',
      option: 'px-3 py-2 text-base',
      fontSize: '16px',
    },
  };

  const currentSize = sizeStyles[size];

  // Calculate dropdown position based on direction
  const dropdownStyle: React.CSSProperties = {
    position: 'fixed',
    left: `${menuPosition.left}px`,
    width: `${menuPosition.width}px`,
    zIndex: 9999,
  };

  if (direction === 'up') {
    dropdownStyle.bottom = `${window.innerHeight - menuPosition.top}px`;
    dropdownStyle.marginBottom = '4px';
  } else {
    const buttonHeight = buttonRef.current?.offsetHeight ?? 0;
    dropdownStyle.top = `${menuPosition.top + buttonHeight}px`;
    dropdownStyle.marginTop = '4px';
  }

  return (
    <Box ref={containerRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        id={id}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={`w-full rounded border border-gray-300 bg-white text-left focus:border-violet-500 focus:ring-2 focus:ring-violet-200 focus:outline-none ${currentSize.button}`}
        style={{ fontSize: currentSize.fontSize }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <Flex align="center" justify="between">
          <span>{selectedOption?.label || 'Select...'}</span>
          <span className="text-gray-400 transition-colors" aria-hidden="true">
            <svg
              className={`${currentSize.icon} transition-transform ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </Flex>
      </button>

      {isOpen &&
        createPortal(
          <Box
            ref={menuRef}
            className="rounded border border-gray-300 bg-white shadow-lg"
            style={dropdownStyle}
            role="listbox"
            onClick={(e) => e.stopPropagation()}
          >
            {options.map((option) => (
              <Box
                as="button"
                key={option.value}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(option.value);
                }}
                className={`w-full text-left transition-colors hover:bg-violet-50 focus:bg-violet-50 focus:outline-none active:bg-violet-100 ${currentSize.option} ${
                  option.value === value
                    ? 'bg-violet-100 font-semibold text-violet-700 hover:bg-violet-200 focus:bg-violet-200'
                    : ''
                }`}
                style={{ fontSize: currentSize.fontSize }}
                role="option"
                aria-selected={option.value === value}
              >
                {option.label}
              </Box>
            ))}
          </Box>,
          document.body
        )}
    </Box>
  );
};
