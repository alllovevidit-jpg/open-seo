import type { ProfileLink } from '@web/screens/about-screen/about-screen.types'

export interface SocialLinkProps {
	link: ProfileLink
	/** `primary` and `default` are buttons; `card` is a large link with the handle shown. */
	variant: 'primary' | 'default' | 'card'
}
