import type { IconName } from '@web/components/icon'

export type Network = 'linkedin' | 'github'

export interface ProfileLink {
	network: Network
	label: string
	handle: string
	href: string
}

export interface Project {
	name: string
	summary: string
}

export interface Interest {
	icon: IconName
	text: string
}

export interface Profile {
	name: string
	firstName: string
	lastName: string
	initials: string
	tagline: string
	intro: string
	links: ProfileLink[]
	building: Project[]
	learning: string[]
	beyond: Interest[]
}
