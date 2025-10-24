import React from 'react'
import { cls, buildPadding, buildMargin, buildGap, buildAlign, buildJustify } from './utils'

type Spacing = string | number | undefined

type StackProps = {
	children?: React.ReactNode
	direction?: 'col' | 'row' | 'col-reverse' | 'row-reverse'
	gap?: Spacing
	align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
	justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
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

export const Stack: React.FC<StackProps> = ({
	children,
	direction = 'col',
	gap = 4,
	align,
	justify,
	p, px, py, pt, pr, pb, pl,
	m, mx, my, mt, mr, mb, ml,
	className,
	style,
}) => {
	const dirClass = direction === 'col' ? 'flex-col' : direction === 'col-reverse' ? 'flex-col-reverse' : direction === 'row' ? 'flex-row' : 'flex-row-reverse'
	const gapClass = buildGap(gap)
	const alignClass = buildAlign(align)
	const justifyClass = buildJustify(justify)
	const paddingClass = buildPadding(p, px, py, pt, pr, pb, pl)
	const marginClass = buildMargin(m, mx, my, mt, mr, mb, ml)
	const classes = cls('flex', dirClass, gapClass, alignClass, justifyClass, paddingClass, marginClass, className)
	return (
		<div className={classes} style={style}>
			{children}
		</div>
	)
}

