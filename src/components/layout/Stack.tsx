import React from 'react';
import {
  cls,
  buildPadding,
  buildMargin,
  buildGap,
  buildAlign,
  buildJustify,
} from './utils';
import type { BaseLayoutProps, Spacing } from './types';

interface StackProps extends BaseLayoutProps {
  direction?: 'col' | 'row' | 'col-reverse' | 'row-reverse';
  gap?: Spacing;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  (
    {
      children,
      direction = 'col',
      gap = 4,
      align,
      justify,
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
    },
    ref
  ) => {
    const dirClass =
      direction === 'col'
        ? 'flex-col'
        : direction === 'col-reverse'
          ? 'flex-col-reverse'
          : direction === 'row'
            ? 'flex-row'
            : 'flex-row-reverse';
    const gapClass = buildGap(gap);
    const alignClass = buildAlign(align);
    const justifyClass = buildJustify(justify);
    const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl);
    const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml);
    const classes = cls(
      'flex',
      dirClass,
      gapClass,
      alignClass,
      justifyClass,
      paddingClass,
      marginClass,
      className
    );
    return (
      <div ref={ref} className={classes} style={style}>
        {children}
      </div>
    );
  }
);

Stack.displayName = 'Stack';
