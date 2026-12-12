import { memo } from 'react'
import { Icon } from '@web/components/icon'
import { SocialLink } from './components/social-link'
import { PROFILE } from './about-screen.constants'

/** Who is behind this copy of Tracegarden: a short intro, what they're working on, and where to find them. */
const AboutScreen = () => {
	const {
		name,
		firstName,
		lastName,
		initials,
		tagline,
		intro,
		links,
		building,
		learning,
		beyond
	} = PROFILE

	return (
		<div className="screen about">
			<section className="about-hero" data-scroll-reveal>
				<div className="about-hero-copy">
					<span className="about-status">
						<span className="about-status-dot" aria-hidden="true" />
						Building in public
					</span>
					<span className="section-label">About</span>
					<h1 className="about-name">
						{firstName} <span className="highlight">{lastName}</span>
					</h1>
					<p className="about-tagline">{tagline}</p>
					<p className="about-intro">{intro}</p>
					<div className="about-actions">
						{links.map((link, index) => (
							<SocialLink
								key={link.network}
								link={link}
								variant={index === 0 ? 'primary' : 'default'}
							/>
						))}
					</div>
				</div>
				<div className="about-hero-art" aria-hidden="true">
					<svg viewBox="0 0 320 320" role="presentation">
						<circle
							className="about-ring about-ring--outer"
							cx="160"
							cy="160"
							r="146"
						/>
						<circle className="about-ring about-ring--mid" cx="160" cy="160" r="112" />
						<circle className="about-ring about-ring--inner" cx="160" cy="160" r="78" />
						<circle className="about-node about-node--accent" cx="286" cy="160" r="6" />
						<circle className="about-node" cx="82" cy="52" r="4" />
						<circle className="about-node" cx="62" cy="248" r="4" />
					</svg>
					<span className="about-monogram">{initials}</span>
				</div>
			</section>

			<div className="about-grid">
				<section className="about-card" data-scroll-reveal>
					<header className="about-card-head">
						<span className="about-card-icon">
							<Icon name="sparkline" size={18} />
						</span>
						<h2>Currently building</h2>
					</header>
					<ul className="about-projects">
						{building.map((project) => (
							<li key={project.name}>
								<span className="about-project-name">{project.name}</span>
								<span className="about-project-summary">{project.summary}</span>
							</li>
						))}
					</ul>
				</section>

				<section className="about-card" data-scroll-reveal>
					<header className="about-card-head">
						<span className="about-card-icon">
							<Icon name="code" size={18} />
						</span>
						<h2>Currently learning</h2>
					</header>
					<ul className="about-chips">
						{learning.map((topic) => (
							<li key={topic}>{topic}</li>
						))}
					</ul>
				</section>

				<section className="about-card" data-scroll-reveal>
					<header className="about-card-head">
						<span className="about-card-icon">
							<Icon name="globe" size={18} />
						</span>
						<h2>Beyond the screen</h2>
					</header>
					<ul className="about-interests">
						{beyond.map((interest) => (
							<li key={interest.text}>
								<Icon name={interest.icon} size={16} />
								<span>{interest.text}</span>
							</li>
						))}
					</ul>
				</section>
			</div>

			<section className="about-connect" data-scroll-reveal>
				<div className="about-connect-copy">
					<span className="section-label">Find me</span>
					<h2>Say hello to {name}</h2>
					<p>
						Building something, or just want to talk shop? The best places to reach me
						are below.
					</p>
				</div>
				<div className="about-connect-links">
					{links.map((link) => (
						<SocialLink key={link.network} link={link} variant="card" />
					))}
				</div>
			</section>
		</div>
	)
}

export default memo(AboutScreen)
