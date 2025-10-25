import React from 'react';
import { buildLayoutClasses } from './utils';
import type { BaseLayoutProps } from './types';

interface BoxProps extends React.HTMLAttributes<HTMLElement>, BaseLayoutProps {
  as?: React.ElementType;
}

export const Box = React.forwardRef<HTMLElement, BoxProps>(
  (props: BoxProps, ref) => {
    const { children, as, style, ...rest } = props;
    const Tag: React.ElementType = as || 'div';
    const classes = buildLayoutClasses({
      ...rest,
    });

    return React.createElement(
      Tag,
      { className: classes, style, ref, ...rest },
      children
    );
  }
);

Box.displayName = 'Box';
