import { useState, useRef, useEffect } from 'react';

interface UseScrollbarOptions {
  cardWidth?: number;
  gap?: number;
  itemCount: number;
}

interface UseScrollbarReturn {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  canScrollLeft: boolean;
  canScrollRight: boolean;
  scrollToItem: (direction: 'left' | 'right') => void;
}

/**
 * useScrollbar
 *
 * Custom hook for managing horizontal scrolling with navigation buttons.
 * Tracks scroll position and provides methods to scroll to next/previous items.
 *
 * @param options - Configuration options
 * @param options.cardWidth - Width of each scrollable item (default: 250)
 * @param options.gap - Gap between items in pixels (default: 12)
 * @param options.itemCount - Number of items in the scrollable container
 *
 * @returns Object containing scroll state and methods
 *
 * Example usage:
 * ```
 * const { scrollContainerRef, canScrollLeft, canScrollRight, scrollToItem } = useScrollbar({
 *   itemCount: tasks.length,
 * });
 * ```
 */
export const useScrollbar = ({
  cardWidth = 250,
  gap = 12,
  itemCount,
}: UseScrollbarOptions): UseScrollbarReturn => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Update scroll button visibility
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || itemCount === 0) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const checkScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    };

    checkScroll();
    container.addEventListener('scroll', checkScroll);
    return () => container.removeEventListener('scroll', checkScroll);
  }, [itemCount]);

  const scrollToItem = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container || itemCount === 0) return;

    const scrollAmount = cardWidth + gap;

    const newIndex =
      direction === 'left'
        ? Math.max(0, currentIndex - 1)
        : Math.min(itemCount - 1, currentIndex + 1);

    setCurrentIndex(newIndex);

    container.scrollTo({
      left: newIndex * scrollAmount,
      behavior: 'smooth',
    });
  };

  return {
    scrollContainerRef,
    canScrollLeft,
    canScrollRight,
    scrollToItem,
  };
};
