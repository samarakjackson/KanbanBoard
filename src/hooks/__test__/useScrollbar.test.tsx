import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useScrollbar } from './../useScrollbar';

describe('useScrollbar', () => {
  let mockScrollContainer: HTMLDivElement;

  beforeEach(() => {
    // Create a mock DOM element for the scroll container
    mockScrollContainer = document.createElement('div');
    Object.defineProperties(mockScrollContainer, {
      scrollLeft: {
        value: 0,
        writable: true,
      },
      scrollWidth: {
        value: 1000,
        writable: true,
      },
      clientWidth: {
        value: 400,
        writable: true,
      },
      scrollTo: {
        value: vi.fn(),
        writable: true,
      },
    });
  });

  describe('initialization', () => {
    it('should return required properties', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 5,
        })
      );

      expect(result.current.scrollContainerRef).toBeDefined();
      expect(result.current.canScrollLeft).toBe(false);
      expect(result.current.canScrollRight).toBe(false);
      expect(result.current.scrollToItem).toBeInstanceOf(Function);
    });

    it('should initialize with default card width and gap', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 5,
        })
      );

      expect(result.current).toBeDefined();
    });

    it('should accept custom card width and gap', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 300,
          gap: 16,
          itemCount: 5,
        })
      );

      expect(result.current).toBeDefined();
    });
  });

  describe('scroll button visibility', () => {
    it('should set canScrollLeft to false initially', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 5,
        })
      );

      expect(result.current.canScrollLeft).toBe(false);
    });

    it('should set canScrollRight to false when no items', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 0,
        })
      );

      expect(result.current.canScrollRight).toBe(false);
    });

    it('should initialize with false scroll states', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 5,
        })
      );

      expect(result.current.canScrollLeft).toBe(false);
      expect(result.current.canScrollRight).toBe(false);
    });
  });

  describe('scrollToItem', () => {
    it('should call scrollTo when scrolling right', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 250,
          gap: 12,
          itemCount: 5,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenCalledWith({
        left: 262, // (250 + 12) * 1
        behavior: 'smooth',
      });
    });

    it('should call scrollTo when scrolling left', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 250,
          gap: 12,
          itemCount: 5,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      // First scroll right
      act(() => {
        result.current.scrollToItem('right');
      });

      // Then scroll left
      act(() => {
        result.current.scrollToItem('left');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenLastCalledWith({
        left: 0,
        behavior: 'smooth',
      });
    });

    it('should not scroll past the last item', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 250,
          gap: 12,
          itemCount: 3,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      // Scroll right to index 1
      act(() => {
        result.current.scrollToItem('right');
      });

      // Scroll right to index 2 (last item)
      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenLastCalledWith({
        left: 524, // (250 + 12) * 2
        behavior: 'smooth',
      });

      // Try to scroll past - should stay at index 2
      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenLastCalledWith({
        left: 524,
        behavior: 'smooth',
      });
    });

    it('should not scroll before the first item', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 250,
          gap: 12,
          itemCount: 5,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      // Try to scroll left when already at the start
      act(() => {
        result.current.scrollToItem('left');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenLastCalledWith({
        left: 0,
        behavior: 'smooth',
      });
    });

    it('should do nothing when itemCount is 0', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 0,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).not.toHaveBeenCalled();
    });

    it('should do nothing when container ref is null', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          itemCount: 5,
        })
      );

      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).not.toHaveBeenCalled();
    });

    it('should use custom cardWidth and gap for scrolling', () => {
      const { result } = renderHook(() =>
        useScrollbar({
          cardWidth: 300,
          gap: 20,
          itemCount: 5,
        })
      );

      act(() => {
        if (result.current.scrollContainerRef) {
          result.current.scrollContainerRef.current = mockScrollContainer;
        }
      });

      act(() => {
        result.current.scrollToItem('right');
      });

      expect(mockScrollContainer.scrollTo).toHaveBeenCalledWith({
        left: 320, // (300 + 20) * 1
        behavior: 'smooth',
      });
    });
  });
});
