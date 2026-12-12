import { memo } from 'react'
import { Icon } from '@web/components/icon'
import { GLYPHS } from './social-link.constants'
import type { SocialLinkProps } from './social-link.types'

/** A link out to one of the profiles. Opens in a new tab, without handing the page to the new one. */
const SocialLink = (props: SocialLinkProps) => {
	const { link, variant } = props
	const { network, label, handle, href } = link

	const glyph = (
		<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
			<path d={GLYPHS[network]} />
		</svg>
	)

	if (variant === 'card') {
		return (
			<a
				className={`about-link about-link--${network}`}
				href={href}
				target="_blank"
				rel="noopener noreferrer"
			>
				<span className="about-link-glyph">{glyph}</span>
				<span className="about-link-text">
					<span className="about-link-label">{label}</span>
					<span className="about-link-handle mono">{handle}</span>
				</span>
				<span className="about-link-arrow">
					<Icon name="external" size={16} />
				</span>
			</a>
		)
	}

	return (
		<a
			className={`button ${variant === 'primary' ? 'button--primary' : ''}`.trim()}
			href={href}
			target="_blank"
			rel="noopener noreferrer"
		>
			{glyph}
			{label}
			<Icon name="external" size={14} />
		</a>
	)
}

export default memo(SocialLink)
