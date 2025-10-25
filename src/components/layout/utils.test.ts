import { describe, it, expect } from 'vitest';
import {
  cls,
  buildPadding,
  buildMargin,
  buildGap,
  buildFlexDirection,
  buildStackDirection,
  buildAlign,
  buildJustify,
  buildBackground,
  buildWidth,
  buildHeight,
  buildMinWidth,
  buildMinHeight,
  buildMaxWidth,
  buildMaxHeight,
  buildDisplay,
  buildOverflow,
  buildOverflowX,
  buildOverflowY,
  buildLayoutClasses,
} from './utils';

describe('utils', () => {
  describe('cls', () => {
    it('joins truthy parts and skips falsy', () => {
      expect(cls('a', null, undefined, 'b', false, 'c')).toBe('a b c');
      expect(cls()).toBe('');
    });
  });

  describe('buildPadding', () => {
    it('builds p/x/y and side precedence', () => {
      expect(buildPadding({ p: 4 })).toBe('p-4');
      expect(buildPadding({ px: 2, py: 3 })).toBe('px-2 py-3');
      // side overrides axis/shorthand
      expect(
        buildPadding({ p: 1, px: 2, py: 3, pt: 4, pr: 5, pb: 6, pl: 7 })
      ).toBe('pt-4 pr-5 pb-6 pl-7');
      // axis used when sides not present
      expect(buildPadding({ px: '2', py: '3' })).toBe('px-2 py-3');
    });

    it('handles responsive spacing', () => {
      expect(buildPadding({ px: { base: 4, sm: 6, lg: 8 } })).toBe(
        'px-4 sm:px-6 lg:px-8'
      );
      expect(buildPadding({ p: { base: 2, md: 4 } })).toBe('p-2 md:p-4');
    });

    it('handles empty props', () => {
      expect(buildPadding({})).toBe('');
    });
  });

  describe('buildMargin', () => {
    it('builds m/x/y and side precedence', () => {
      expect(buildMargin({ m: 4 })).toBe('m-4');
      expect(buildMargin({ mx: 2, my: 3 })).toBe('mx-2 my-3');
      expect(
        buildMargin({ m: 1, mx: 2, my: 3, mt: 4, mr: 5, mb: 6, ml: 7 })
      ).toBe('mt-4 mr-5 mb-6 ml-7');
    });

    it('handles responsive spacing', () => {
      expect(buildMargin({ mb: { base: 4, sm: 6, md: 8 } })).toBe(
        'mb-4 sm:mb-6 md:mb-8'
      );
    });
  });

  describe('buildGap', () => {
    it('handles gap values', () => {
      expect(buildGap(0)).toBe('gap-0');
      expect(buildGap(undefined)).toBe('');
      expect(buildGap('4')).toBe('gap-4');
      expect(buildGap(8)).toBe('gap-8');
    });
  });

  describe('buildFlexDirection', () => {
    it('maps to flex classes', () => {
      expect(buildFlexDirection('row')).toBe('flex-row');
      expect(buildFlexDirection('col')).toBe('flex-col');
      expect(buildFlexDirection('row-reverse')).toBe('flex-row-reverse');
      expect(buildFlexDirection('col-reverse')).toBe('flex-col-reverse');
      expect(buildFlexDirection(undefined)).toBe('flex-row');
    });
  });

  describe('buildStackDirection', () => {
    it('maps to flex classes with col as default', () => {
      expect(buildStackDirection('col')).toBe('flex-col');
      expect(buildStackDirection('row')).toBe('flex-row');
      expect(buildStackDirection('col-reverse')).toBe('flex-col-reverse');
      expect(buildStackDirection('row-reverse')).toBe('flex-row-reverse');
      expect(buildStackDirection(undefined)).toBe('flex-col');
    });
  });

  describe('buildAlign', () => {
    it('maps alignment tokens', () => {
      expect(buildAlign('start')).toBe('items-start');
      expect(buildAlign('center')).toBe('items-center');
      expect(buildAlign('end')).toBe('items-end');
      expect(buildAlign('stretch')).toBe('items-stretch');
      expect(buildAlign('baseline')).toBe('items-baseline');
      expect(buildAlign(undefined)).toBe('');
    });
  });

  describe('buildJustify', () => {
    it('maps justify tokens', () => {
      expect(buildJustify('start')).toBe('justify-start');
      expect(buildJustify('center')).toBe('justify-center');
      expect(buildJustify('end')).toBe('justify-end');
      expect(buildJustify('between')).toBe('justify-between');
      expect(buildJustify('around')).toBe('justify-around');
      expect(buildJustify('evenly')).toBe('justify-evenly');
      expect(buildJustify(undefined)).toBe('');
    });
  });

  describe('buildBackground', () => {
    it('handles background colors', () => {
      expect(buildBackground('gray-50')).toBe('bg-gray-50');
      expect(buildBackground('bg-blue-500')).toBe('bg-blue-500');
      expect(buildBackground(undefined)).toBe('');
    });
  });

  describe('buildWidth', () => {
    it('handles width values', () => {
      expect(buildWidth('full')).toBe('w-full');
      expect(buildWidth('screen')).toBe('w-screen');
      expect(buildWidth('w-1/2')).toBe('w-1/2');
      expect(buildWidth(undefined)).toBe('');
    });
  });

  describe('buildHeight', () => {
    it('handles height values', () => {
      expect(buildHeight('full')).toBe('h-full');
      expect(buildHeight('screen')).toBe('h-screen');
      expect(buildHeight('h-64')).toBe('h-64');
      expect(buildHeight(undefined)).toBe('');
    });
  });

  describe('buildMinWidth', () => {
    it('handles min-width values', () => {
      expect(buildMinWidth('0')).toBe('min-w-0');
      expect(buildMinWidth('min-w-full')).toBe('min-w-full');
      expect(buildMinWidth(undefined)).toBe('');
    });
  });

  describe('buildMinHeight', () => {
    it('handles min-height values', () => {
      expect(buildMinHeight('screen')).toBe('min-h-screen');
      expect(buildMinHeight('min-h-0')).toBe('min-h-0');
      expect(buildMinHeight(undefined)).toBe('');
    });
  });

  describe('buildMaxWidth', () => {
    it('handles max-width values', () => {
      expect(buildMaxWidth('7xl')).toBe('max-w-7xl');
      expect(buildMaxWidth('max-w-screen-lg')).toBe('max-w-screen-lg');
      expect(buildMaxWidth(undefined)).toBe('');
    });
  });

  describe('buildMaxHeight', () => {
    it('handles max-height values', () => {
      expect(buildMaxHeight('full')).toBe('max-h-full');
      expect(buildMaxHeight('max-h-screen')).toBe('max-h-screen');
      expect(buildMaxHeight(undefined)).toBe('');
    });
  });

  describe('buildDisplay', () => {
    it('handles display values', () => {
      expect(buildDisplay('flex')).toBe('flex');
      expect(buildDisplay('block')).toBe('block');
      expect(buildDisplay('inline-flex')).toBe('inline-flex');
      expect(buildDisplay(undefined)).toBe('');
    });
  });

  describe('buildOverflow', () => {
    it('handles overflow values', () => {
      expect(buildOverflow('hidden')).toBe('overflow-hidden');
      expect(buildOverflow('auto')).toBe('overflow-auto');
      expect(buildOverflow('visible')).toBe('overflow-visible');
      expect(buildOverflow(undefined)).toBe('');
    });
  });

  describe('buildOverflowX', () => {
    it('handles overflow-x values', () => {
      expect(buildOverflowX('hidden')).toBe('overflow-x-hidden');
      expect(buildOverflowX('auto')).toBe('overflow-x-auto');
      expect(buildOverflowX(undefined)).toBe('');
    });
  });

  describe('buildOverflowY', () => {
    it('handles overflow-y values', () => {
      expect(buildOverflowY('auto')).toBe('overflow-y-auto');
      expect(buildOverflowY('scroll')).toBe('overflow-y-scroll');
      expect(buildOverflowY(undefined)).toBe('');
    });
  });

  describe('buildLayoutClasses', () => {
    it('combines all layout utilities', () => {
      const result = buildLayoutClasses({
        p: 4,
        m: 2,
        bg: 'gray-50',
        w: 'full',
        h: 'screen',
        className: 'custom-class',
      });
      expect(result).toContain('p-4');
      expect(result).toContain('m-2');
      expect(result).toContain('bg-gray-50');
      expect(result).toContain('w-full');
      expect(result).toContain('h-screen');
      expect(result).toContain('custom-class');
    });

    it('handles responsive spacing', () => {
      const result = buildLayoutClasses({
        px: { base: 4, sm: 6, lg: 8 },
        py: { base: 4, sm: 6, lg: 8 },
      });
      expect(result).toBe('px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8');
    });

    it('handles flex/stack utilities', () => {
      const result = buildLayoutClasses({
        gap: 4,
        align: 'center',
        justify: 'between',
      });
      expect(result).toContain('gap-4');
      expect(result).toContain('items-center');
      expect(result).toContain('justify-between');
    });

    it('handles overflow utilities', () => {
      const result = buildLayoutClasses({
        overflow: 'hidden',
        overflowX: 'auto',
        overflowY: 'scroll',
      });
      expect(result).toContain('overflow-hidden');
      expect(result).toContain('overflow-x-auto');
      expect(result).toContain('overflow-y-scroll');
    });

    it('handles min/max dimensions', () => {
      const result = buildLayoutClasses({
        minW: '0',
        minH: 'screen',
        maxW: '7xl',
        maxH: 'full',
      });
      expect(result).toContain('min-w-0');
      expect(result).toContain('min-h-screen');
      expect(result).toContain('max-w-7xl');
      expect(result).toContain('max-h-full');
    });

    it('returns empty string for empty props', () => {
      expect(buildLayoutClasses({})).toBe('');
    });

    it('filters out falsy values', () => {
      const result = buildLayoutClasses({
        p: 4,
        bg: undefined,
        className: '',
      });
      expect(result).toBe('p-4');
    });
  });
});
// Vitest test setup: extend expect with jest-dom matchers
import '@testing-library/jest-dom';
