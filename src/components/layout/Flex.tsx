import React from 'react';
import {
  cls,
  buildLayoutClasses,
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

export const Flex: React.FC<FlexProps> = (props) => {
  const {
    children,
    direction = 'row',
    gap,
    align,
    justify,
    wrap = false,
    style,
    ...rest
  } = props;

  const dirClass = buildFlexDirection(direction);
  const gapClass = buildGap(gap);
  const alignClass = buildAlign(align);
  const justifyClass = buildJustify(justify);
  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap';

  // Build layout classes using the object-based API
  const layoutClasses = buildLayoutClasses({
    ...rest,
  });

  const classes = cls(
    'flex',
    dirClass,
    wrapClass,
    gapClass,
    alignClass,
    justifyClass,
    layoutClasses
  );

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};
