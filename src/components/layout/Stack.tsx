import React from 'react';
import { cls, buildLayoutClasses, buildStackDirection } from './utils';
import type { BaseLayoutProps, Spacing } from './types';

interface StackProps extends BaseLayoutProps {
  direction?: 'col' | 'row' | 'col-reverse' | 'row-reverse';
  gap?: Spacing;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  (props: StackProps, ref) => {
    const { direction, children, style, ...rest } = props;
    const dirClass = buildStackDirection(direction);

    // Build layout classes using the object-based API
    const layoutClasses = buildLayoutClasses({
      ...rest,
    });

    const classes = cls('flex', dirClass, layoutClasses);

    return (
      <div ref={ref} className={classes} style={style}>
        {children}
      </div>
    );
  }
);

Stack.displayName = 'Stack';
