import { memo } from 'react'
import type { BrandMarkProps } from './brand-mark.types'

const BrandMark = (props: BrandMarkProps) => {
	const { name, logo, compact = false } = props

	return (
		<span className="brand-mark">
			{logo ? (
				<img className="brand-mark-logo" src={logo} alt={compact ? name : ''} />
			) : (
				<span className="brand-mark-tile" aria-hidden="true">
					<svg
						className="brand-mark-glyph"
						viewBox="0 0 24 24"
						width="23"
						height="23"
						stroke="currentColor"
						strokeWidth="1.45"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path
							d="M5.2 19.3C5.4 11.7 10 5.9 19.4 4.2c-.3 9.3-4.6 14.6-14.2 15.1Z"
							fill="currentColor"
							fillOpacity=".14"
						/>
						<path d="M5.2 19.3C5.4 11.7 10 5.9 19.4 4.2c-.3 9.3-4.6 14.6-14.2 15.1Z" />
						<path d="M5.5 19c3.2-4.6 7.4-8.8 13.3-13.2" />
						<path d="M8.2 14.8c1.4-.7 2.8-1.1 4.4-1.3M10.8 17.1c1.8-.6 3.2-1.4 4.5-2.5M9.3 10.8c1.7-.7 3.3-1.2 5.2-1.5" />
						<circle cx="5.2" cy="19.3" r="1.1" fill="currentColor" stroke="none" />
					</svg>
				</span>
			)}
			{!compact && <span className="brand-mark-name">{name}</span>}
		</span>
	)
}

export default memo(BrandMark)
