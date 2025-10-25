import React from 'react';

export type Spacing = string | number | undefined;
export type ResponsiveSpacing = {
  base?: Spacing;
  sm?: Spacing;
  md?: Spacing;
  lg?: Spacing;
  xl?: Spacing;
};

export type BackgroundColor = string;
export type Width = string;
export type Height = string;
export type Display =
  | 'block'
  | 'inline-block'
  | 'flex'
  | 'inline-flex'
  | 'hidden';
export type Overflow = 'auto' | 'hidden' | 'visible' | 'scroll';

/**
 * Base props shared across all layout components
 * Includes padding, margin, className, and style
 */
export type BaseLayoutProps = {
  children?: React.ReactNode;

  // padding - can be simple or responsive
  p?: Spacing | ResponsiveSpacing;
  px?: Spacing | ResponsiveSpacing;
  py?: Spacing | ResponsiveSpacing;
  pt?: Spacing | ResponsiveSpacing;
  pr?: Spacing | ResponsiveSpacing;
  pb?: Spacing | ResponsiveSpacing;
  pl?: Spacing | ResponsiveSpacing;

  // margin - can be simple or responsive
  m?: Spacing | ResponsiveSpacing;
  mx?: Spacing | ResponsiveSpacing;
  my?: Spacing | ResponsiveSpacing;
  mt?: Spacing | ResponsiveSpacing;
  mr?: Spacing | ResponsiveSpacing;
  mb?: Spacing | ResponsiveSpacing;
  ml?: Spacing | ResponsiveSpacing;

  // background
  bg?: BackgroundColor;

  // dimensions
  w?: Width;
  h?: Height;
  minW?: Width;
  minH?: Height;
  maxW?: Width;
  maxH?: Height;

  // display & overflow
  display?: Display;
  overflow?: Overflow;
  overflowX?: Overflow;
  overflowY?: Overflow;

  className?: string;
  style?: React.CSSProperties;
};

/**
 * Extract only the spacing-related props from BaseLayoutProps
 */
export type SpacingProps = Pick<
  BaseLayoutProps,
  | 'p'
  | 'px'
  | 'py'
  | 'pt'
  | 'pr'
  | 'pb'
  | 'pl'
  | 'm'
  | 'mx'
  | 'my'
  | 'mt'
  | 'mr'
  | 'mb'
  | 'ml'
>;
