import type { Profile } from './about-screen.types'

/** Everything the About page says. Edit here to change the page. */
export const PROFILE: Profile = {
	name: 'Vidit Pandey',
	firstName: 'Vidit',
	lastName: 'Pandey',
	initials: 'VP',
	tagline: 'Class 12 student by day, builder by obsession.',
	intro: 'I like taking ideas and turning them into things that actually work. I’m learning full-stack development by building projects, experimenting, breaking things, fixing them and shipping whatever I can.',
	links: [
		{
			network: 'linkedin',
			label: 'LinkedIn',
			handle: 'in/vidit-pandey-095194309',
			href: 'https://www.linkedin.com/in/vidit-pandey-095194309/'
		},
		{
			network: 'github',
			label: 'GitHub',
			handle: '@alllovevidit-jpg',
			href: 'https://github.com/alllovevidit-jpg'
		}
	],
	building: [
		{
			name: 'StudyOS',
			summary: 'A student productivity app for planning, tracking and revising.'
		},
		{
			name: 'PulseCheck',
			summary: 'An API uptime and latency monitoring project.'
		}
	],
	learning: [
		'JavaScript',
		'TypeScript',
		'React',
		'Node.js',
		'Git and GitHub',
		'APIs',
		'Databases'
	],
	beyond: [
		{ icon: 'performance', text: 'Running and hybrid training' },
		{ icon: 'image', text: 'Photography and volunteering with Sadqa Foundation' },
		{ icon: 'ai', text: 'Exploring tech, product ideas and entrepreneurship' }
	]
}
