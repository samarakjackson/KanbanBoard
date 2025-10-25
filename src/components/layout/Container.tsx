import React from 'react';
import { cls, buildLayoutClasses } from './utils';
import type { BaseLayoutProps } from './types';

interface ContainerProps extends BaseLayoutProps {
  // choose a max width token like 'container', 'max-w-screen-lg', or a Tailwind width class
  maxWidth?: string;
  center?: boolean;
}

export const Container: React.FC<ContainerProps> = (props) => {
  const {
    children,
    maxWidth = 'max-w-7xl',
    center = true,
    style,
    ...rest
  } = props;

  const centerClass = center ? 'mx-auto' : '';

  // Build layout classes using the object-based API
  const layoutClasses = buildLayoutClasses({
    ...rest,
  });

  const classes = cls(maxWidth, centerClass, layoutClasses);

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};
