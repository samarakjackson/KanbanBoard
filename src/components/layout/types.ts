import React from 'react';

export type Spacing = string | number | undefined;

/**
 * Base props shared across all layout components
 * Includes padding, margin, className, and style
 */
export type BaseLayoutProps = {
  children?: React.ReactNode;
  // padding
  p?: Spacing;
  px?: Spacing;
  py?: Spacing;
  pt?: Spacing;
  pr?: Spacing;
  pb?: Spacing;
  pl?: Spacing;
  // margin
  m?: Spacing;
  mx?: Spacing;
  my?: Spacing;
  mt?: Spacing;
  mr?: Spacing;
  mb?: Spacing;
  ml?: Spacing;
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
