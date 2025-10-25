import type { Spacing } from './types';

function asToken(v?: Spacing) {
  if (v === undefined || v === null || v === '') return '';
  return typeof v === 'number' ? String(v) : v;
}

function hasValue(v?: Spacing) {
  return v !== undefined && v !== null && v !== '';
}

export function cls(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export function buildPadding(
  p?: Spacing,
  px?: Spacing,
  py?: Spacing,
  pt?: Spacing,
  pr?: Spacing,
  pb?: Spacing,
  pl?: Spacing
) {
  // Order: explicit sides > axis > shorthand
  const classes: string[] = [];
  if (hasValue(pt)) classes.push(`pt-${asToken(pt)}`);
  if (hasValue(pr)) classes.push(`pr-${asToken(pr)}`);
  if (hasValue(pb)) classes.push(`pb-${asToken(pb)}`);
  if (hasValue(pl)) classes.push(`pl-${asToken(pl)}`);
  // prefer px before py so tests/assertions and common ordering match
  if (hasValue(px) && !hasValue(pl) && !hasValue(pr))
    classes.push(`px-${asToken(px)}`);
  if (hasValue(py) && !hasValue(pt) && !hasValue(pb))
    classes.push(`py-${asToken(py)}`);
  if (
    hasValue(p) &&
    !hasValue(pt) &&
    !hasValue(pr) &&
    !hasValue(pb) &&
    !hasValue(pl) &&
    !hasValue(px) &&
    !hasValue(py)
  )
    classes.push(`p-${asToken(p)}`);
  return classes.join(' ');
}

export function buildMargin(
  m?: Spacing,
  mx?: Spacing,
  my?: Spacing,
  mt?: Spacing,
  mr?: Spacing,
  mb?: Spacing,
  ml?: Spacing
) {
  const classes: string[] = [];
  if (hasValue(mt)) classes.push(`mt-${asToken(mt)}`);
  if (hasValue(mr)) classes.push(`mr-${asToken(mr)}`);
  if (hasValue(mb)) classes.push(`mb-${asToken(mb)}`);
  if (hasValue(ml)) classes.push(`ml-${asToken(ml)}`);
  // prefer mx before my for consistent ordering
  if (hasValue(mx) && !hasValue(ml) && !hasValue(mr))
    classes.push(`mx-${asToken(mx)}`);
  if (hasValue(my) && !hasValue(mt) && !hasValue(mb))
    classes.push(`my-${asToken(my)}`);
  if (
    hasValue(m) &&
    !hasValue(mt) &&
    !hasValue(mr) &&
    !hasValue(mb) &&
    !hasValue(ml) &&
    !hasValue(mx) &&
    !hasValue(my)
  )
    classes.push(`m-${asToken(m)}`);
  return classes.join(' ');
}

export function buildGap(gap?: Spacing) {
  if (!gap && gap !== 0) return '';
  return `gap-${asToken(gap)}`;
}

export function buildFlexDirection(
  dir?: 'row' | 'col' | 'row-reverse' | 'col-reverse'
) {
  switch (dir) {
    case 'col':
      return 'flex-col';
    case 'row-reverse':
      return 'flex-row-reverse';
    case 'col-reverse':
      return 'flex-col-reverse';
    default:
      return 'flex-row';
  }
}

export function buildAlign(
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
) {
  switch (align) {
    case 'start':
      return 'items-start';
    case 'center':
      return 'items-center';
    case 'end':
      return 'items-end';
    case 'stretch':
      return 'items-stretch';
    case 'baseline':
      return 'items-baseline';
    default:
      return '';
  }
}

export function buildJustify(
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
) {
  switch (justify) {
    case 'start':
      return 'justify-start';
    case 'center':
      return 'justify-center';
    case 'end':
      return 'justify-end';
    case 'between':
      return 'justify-between';
    case 'around':
      return 'justify-around';
    case 'evenly':
      return 'justify-evenly';
    default:
      return '';
  }
}
