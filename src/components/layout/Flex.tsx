import React from 'react';
import {
  cls,
  buildPadding,
  buildMargin,
  buildGap,
  buildFlexDirection,
  buildAlign,
  buildJustify,
} from './utils';
import type { BaseLayoutProps, Spacing } from './types';

interface FlexProps extends BaseLayoutProps {
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse';
  gap?: Spacing;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
}

export const Flex: React.FC<FlexProps> = ({
  children,
  direction = 'row',
  gap,
  align,
  justify,
  wrap = false,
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
}) => {
  const dirClass = buildFlexDirection(direction);
  const gapClass = buildGap(gap);
  const alignClass = buildAlign(align);
  const justifyClass = buildJustify(justify);
  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap';
  const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl);
  const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml);
  const classes = cls(
    'flex',
    dirClass,
    wrapClass,
    gapClass,
    alignClass,
    justifyClass,
    paddingClass,
    marginClass,
    className
  );
  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};
