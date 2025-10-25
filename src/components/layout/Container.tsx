import React from 'react';
import { cls, buildPadding, buildMargin } from './utils';
import type { BaseLayoutProps } from './types';

interface ContainerProps extends BaseLayoutProps {
  // choose a max width token like 'container', 'max-w-screen-lg', or a Tailwind width class
  maxWidth?: string;
  center?: boolean;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'max-w-7xl',
  center = true,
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
  const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl);
  const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml);
  const centerClass = center ? 'mx-auto' : '';
  const classes = cls(
    maxWidth,
    centerClass,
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
