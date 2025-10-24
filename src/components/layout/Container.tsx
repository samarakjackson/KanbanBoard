import React from 'react'
import { cls, buildPadding, buildMargin } from './utils'

type Spacing = string | number | undefined

type ContainerProps = {
	children?: React.ReactNode
	// choose a max width token like 'container', 'max-w-screen-lg', or a Tailwind width class
	maxWidth?: string
	center?: boolean
	// padding
	p?: Spacing
	px?: Spacing
	py?: Spacing
	pt?: Spacing
	pr?: Spacing
	pb?: Spacing
	pl?: Spacing
	// margin
	m?: Spacing
	mx?: Spacing
	my?: Spacing
	mt?: Spacing
	mr?: Spacing
	mb?: Spacing
	ml?: Spacing
	className?: string
	style?: React.CSSProperties
}

export const Container: React.FC<ContainerProps> = ({
	children,
	maxWidth = 'max-w-7xl',
	center = true,
	p, px, py, pt, pr, pb, pl,
	m, mx, my, mt, mr, mb, ml,
	className,
	style,
}) => {
	const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl)
	const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml)
	const centerClass = center ? 'mx-auto' : ''
	const classes = cls(maxWidth, centerClass, paddingClass, marginClass, className)
	return (
		<div className={classes} style={style}>
			{children}
		</div>
	)
}

