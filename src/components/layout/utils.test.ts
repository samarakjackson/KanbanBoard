import { describe, it, expect } from 'vitest';
import {
  cls,
  buildPadding,
  buildMargin,
  buildGap,
  buildFlexDirection,
  buildAlign,
  buildJustify,
} from './utils';

describe('utils', () => {
  it('cls joins truthy parts and skips falsy', () => {
    expect(cls('a', null, undefined, 'b', false, 'c')).toBe('a b c');
    expect(cls()).toBe('');
  });

  it('buildPadding builds p/x/y and side precedence', () => {
    expect(buildPadding(4)).toBe('p-4');
    expect(buildPadding(undefined, 2, 3)).toBe('px-2 py-3');
    // side overrides axis/shorthand
    expect(buildPadding(1, 2, 3, 4, 5, 6, 7)).toBe('pt-4 pr-5 pb-6 pl-7');
    // axis used when sides not present
    expect(buildPadding(undefined, '2', '3')).toBe('px-2 py-3');
  });

  it('buildMargin builds m/x/y and side precedence', () => {
    expect(buildMargin(4)).toBe('m-4');
    expect(buildMargin(undefined, 2, 3)).toBe('mx-2 my-3');
    expect(buildMargin(1, 2, 3, 4, 5, 6, 7)).toBe('mt-4 mr-5 mb-6 ml-7');
  });

  it('buildGap handles gap values', () => {
    expect(buildGap(0)).toBe('gap-0');
    expect(buildGap(undefined)).toBe('');
    expect(buildGap('4')).toBe('gap-4');
  });

  it('buildFlexDirection maps to flex classes', () => {
    expect(buildFlexDirection('row')).toBe('flex-row');
    expect(buildFlexDirection('col')).toBe('flex-col');
    expect(buildFlexDirection('row-reverse')).toBe('flex-row-reverse');
    expect(buildFlexDirection('col-reverse')).toBe('flex-col-reverse');
  });

  it('buildAlign maps alignment tokens', () => {
    expect(buildAlign('start')).toBe('items-start');
    expect(buildAlign('center')).toBe('items-center');
    expect(buildAlign('end')).toBe('items-end');
    expect(buildAlign('stretch')).toBe('items-stretch');
    expect(buildAlign('baseline')).toBe('items-baseline');
    expect(buildAlign(undefined)).toBe('');
  });

  it('buildJustify maps justify tokens', () => {
    expect(buildJustify('start')).toBe('justify-start');
    expect(buildJustify('center')).toBe('justify-center');
    expect(buildJustify('end')).toBe('justify-end');
    expect(buildJustify('between')).toBe('justify-between');
    expect(buildJustify('around')).toBe('justify-around');
    expect(buildJustify('evenly')).toBe('justify-evenly');
    expect(buildJustify(undefined)).toBe('');
  });
});
// Vitest test setup: extend expect with jest-dom matchers
import '@testing-library/jest-dom';
