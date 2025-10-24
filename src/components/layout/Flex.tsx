import React from 'react'
import { cls, buildPadding, buildMargin, buildGap, buildFlexDirection, buildAlign, buildJustify } from './utils'

type Spacing = string | number | undefined

type FlexProps = {
	children?: React.ReactNode
	direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse'
	gap?: Spacing
	align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
	justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
	wrap?: boolean
	// padding
	p?: Spacing
	h?: Spacing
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

export const Flex: React.FC<FlexProps> = ({
	children,
	direction = 'row',
	gap,
	align,
	justify,
	wrap = false,
	p, px, py, pt, pr, pb, pl,
	m, mx, my, mt, mr, mb, ml,
	className,
	style,
}) => {
	const dirClass = buildFlexDirection(direction)
	const gapClass = buildGap(gap)
	const alignClass = buildAlign(align)
	const justifyClass = buildJustify(justify)
	const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap'
	const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl)
	const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml)
	const classes = cls('flex', dirClass, wrapClass, gapClass, alignClass, justifyClass, paddingClass, marginClass, className)
	return (
		<div className={classes} style={style}>
			{children}
		</div>
	)
}