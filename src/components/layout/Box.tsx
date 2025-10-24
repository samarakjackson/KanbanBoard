import React from 'react'
import { cls, buildPadding, buildMargin } from './utils'

type Spacing = string | number | undefined

type BoxProps = {
	children?: React.ReactNode
	as?: React.ElementType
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

export const Box: React.FC<BoxProps> = ({
	children,
	as,
	p, px, py, pt, pr, pb, pl,
	m, mx, my, mt, mr, mb, ml,
	className,
	style,
}) => {
	const Tag: React.ElementType = as || 'div'
	const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl)
	const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml)
	const classes = cls(paddingClass, marginClass, className)
	return React.createElement(Tag, { className: classes, style }, children)
}
