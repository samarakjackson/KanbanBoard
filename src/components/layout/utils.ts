import type {
  Spacing,
  ResponsiveSpacing,
  BackgroundColor,
  Width,
  Height,
  Display,
  Overflow,
} from './types';

function asToken(v?: Spacing) {
  if (v === undefined || v === null || v === '') return '';
  return typeof v === 'number' ? String(v) : v;
}

function hasValue(v?: Spacing) {
  return v !== undefined && v !== null && v !== '';
}

function isResponsive(v: unknown): v is ResponsiveSpacing {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function buildResponsiveClass(
  prefix: string,
  value: Spacing | ResponsiveSpacing
): string {
  if (!value) return '';

  if (isResponsive(value)) {
    const classes: string[] = [];
    if (hasValue(value.base)) classes.push(`${prefix}-${asToken(value.base)}`);
    if (hasValue(value.sm)) classes.push(`sm:${prefix}-${asToken(value.sm)}`);
    if (hasValue(value.md)) classes.push(`md:${prefix}-${asToken(value.md)}`);
    if (hasValue(value.lg)) classes.push(`lg:${prefix}-${asToken(value.lg)}`);
    if (hasValue(value.xl)) classes.push(`xl:${prefix}-${asToken(value.xl)}`);
    return classes.join(' ');
  }

  if (hasValue(value)) {
    return `${prefix}-${asToken(value)}`;
  }

  return '';
}

export function cls(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

// Types for the new object-based API
export interface SpacingProps {
  p?: Spacing | ResponsiveSpacing;
  px?: Spacing | ResponsiveSpacing;
  py?: Spacing | ResponsiveSpacing;
  pt?: Spacing | ResponsiveSpacing;
  pr?: Spacing | ResponsiveSpacing;
  pb?: Spacing | ResponsiveSpacing;
  pl?: Spacing | ResponsiveSpacing;
  m?: Spacing | ResponsiveSpacing;
  mx?: Spacing | ResponsiveSpacing;
  my?: Spacing | ResponsiveSpacing;
  mt?: Spacing | ResponsiveSpacing;
  mr?: Spacing | ResponsiveSpacing;
  mb?: Spacing | ResponsiveSpacing;
  ml?: Spacing | ResponsiveSpacing;
}

export interface LayoutProps {
  bg?: BackgroundColor;
  w?: Width;
  h?: Height;
  minW?: Width;
  minH?: Height;
  maxW?: Width;
  maxH?: Height;
  display?: Display;
  overflow?: Overflow;
  overflowX?: Overflow;
  overflowY?: Overflow;
}

export function buildPadding(props: SpacingProps) {
  const { p, px, py, pt, pr, pb, pl } = props;
  const classes: string[] = [];

  // Explicit sides take precedence
  if (pt) classes.push(buildResponsiveClass('pt', pt));
  if (pr) classes.push(buildResponsiveClass('pr', pr));
  if (pb) classes.push(buildResponsiveClass('pb', pb));
  if (pl) classes.push(buildResponsiveClass('pl', pl));

  // Axis shortcuts
  if (px && !pl && !pr) classes.push(buildResponsiveClass('px', px));
  if (py && !pt && !pb) classes.push(buildResponsiveClass('py', py));

  // Shorthand padding
  if (p && !pt && !pr && !pb && !pl && !px && !py) {
    classes.push(buildResponsiveClass('p', p));
  }

  return classes.filter(Boolean).join(' ');
}

export function buildMargin(props: SpacingProps) {
  const { m, mx, my, mt, mr, mb, ml } = props;
  const classes: string[] = [];

  // Explicit sides take precedence
  if (mt) classes.push(buildResponsiveClass('mt', mt));
  if (mr) classes.push(buildResponsiveClass('mr', mr));
  if (mb) classes.push(buildResponsiveClass('mb', mb));
  if (ml) classes.push(buildResponsiveClass('ml', ml));

  // Axis shortcuts
  if (mx && !ml && !mr) classes.push(buildResponsiveClass('mx', mx));
  if (my && !mt && !mb) classes.push(buildResponsiveClass('my', my));

  // Shorthand margin
  if (m && !mt && !mr && !mb && !ml && !mx && !my) {
    classes.push(buildResponsiveClass('m', m));
  }

  return classes.filter(Boolean).join(' ');
}

// New function to build all classes from props object
export function buildLayoutClasses(
  props: SpacingProps &
    LayoutProps & {
      className?: string;
      gap?: Spacing;
      align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
      justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
    }
) {
  const classes: string[] = [];

  // Spacing
  const paddingClass = buildPadding(props);
  const marginClass = buildMargin(props);
  if (paddingClass) classes.push(paddingClass);
  if (marginClass) classes.push(marginClass);

  // Layout utilities
  if (props.bg) classes.push(buildBackground(props.bg));
  if (props.w) classes.push(buildWidth(props.w));
  if (props.h) classes.push(buildHeight(props.h));
  if (props.minW) classes.push(buildMinWidth(props.minW));
  if (props.minH) classes.push(buildMinHeight(props.minH));
  if (props.maxW) classes.push(buildMaxWidth(props.maxW));
  if (props.maxH) classes.push(buildMaxHeight(props.maxH));
  if (props.display) classes.push(buildDisplay(props.display));
  if (props.overflow) classes.push(buildOverflow(props.overflow));
  if (props.overflowX) classes.push(buildOverflowX(props.overflowX));
  if (props.overflowY) classes.push(buildOverflowY(props.overflowY));

  // Flex/Stack specific utilities
  if (props.gap !== undefined) classes.push(buildGap(props.gap));
  if (props.align) classes.push(buildAlign(props.align));
  if (props.justify) classes.push(buildJustify(props.justify));

  if (props.className) classes.push(props.className);

  return classes.filter(Boolean).join(' ');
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

export function buildStackDirection(
  dir?: 'col' | 'row' | 'col-reverse' | 'row-reverse'
) {
  switch (dir) {
    case 'col':
      return 'flex-col';
    case 'col-reverse':
      return 'flex-col-reverse';
    case 'row':
      return 'flex-row';
    case 'row-reverse':
      return 'flex-row-reverse';
    default:
      return 'flex-col'; // Stack defaults to column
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

export function buildBackground(bg?: BackgroundColor) {
  if (!bg) return '';
  // Support both full classes like 'bg-gray-50' or shorthand like 'gray-50'
  return bg.startsWith('bg-') ? bg : `bg-${bg}`;
}

export function buildWidth(w?: Width) {
  if (!w) return '';
  // Support full classes like 'w-screen' or numeric like 'full', '1/2', etc.
  return w.startsWith('w-') ? w : `w-${w}`;
}

export function buildHeight(h?: Height) {
  if (!h) return '';
  return h.startsWith('h-') ? h : `h-${h}`;
}

export function buildMinWidth(minW?: Width) {
  if (!minW) return '';
  return minW.startsWith('min-w-') ? minW : `min-w-${minW}`;
}

export function buildMinHeight(minH?: Height) {
  if (!minH) return '';
  return minH.startsWith('min-h-') ? minH : `min-h-${minH}`;
}

export function buildMaxWidth(maxW?: Width) {
  if (!maxW) return '';
  return maxW.startsWith('max-w-') ? maxW : `max-w-${maxW}`;
}

export function buildMaxHeight(maxH?: Height) {
  if (!maxH) return '';
  return maxH.startsWith('max-h-') ? maxH : `max-h-${maxH}`;
}

export function buildDisplay(display?: Display) {
  if (!display) return '';
  return display;
}

export function buildOverflow(overflow?: Overflow) {
  if (!overflow) return '';
  return `overflow-${overflow}`;
}

export function buildOverflowX(overflowX?: Overflow) {
  if (!overflowX) return '';
  return `overflow-x-${overflowX}`;
}

export function buildOverflowY(overflowY?: Overflow) {
  if (!overflowY) return '';
  return `overflow-y-${overflowY}`;
}
