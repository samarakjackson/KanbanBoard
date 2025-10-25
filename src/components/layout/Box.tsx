import React from 'react';
import { cls, buildPadding, buildMargin } from './utils';
import type { BaseLayoutProps } from './types';

// Extend native HTML attributes so callers can pass refs, event handlers,
// and attributes (useful for drag-and-drop libraries).
interface BoxProps extends React.HTMLAttributes<HTMLElement>, BaseLayoutProps {
  as?: React.ElementType;
}

export const Box = React.forwardRef<HTMLElement, BoxProps>(
  (
    {
      children,
      as,
      p,
      px,
      py,
      pt,
      pr,
      pb,
      pl,
      m,
      mx,
      my,
      mt,
      mr,
      mb,
      ml,
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const Tag: React.ElementType = as || 'div';
    const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl);
    const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml);
    const classes = cls(paddingClass, marginClass, className);
    return React.createElement(
      Tag,
      { className: classes, style, ref, ...rest },
      children
    );
  }
);

Box.displayName = 'Box';
