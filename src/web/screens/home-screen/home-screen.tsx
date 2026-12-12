import { memo } from 'react'
import Link from 'next/link'
import { CATEGORIES } from '@shared/grades'
import { AuditForm } from './components/audit-form'
import { CategoryExplorer } from './components/category-explorer'
import { RecentAudits } from './components/recent-audits'
import type { HomeScreenProps } from './home-screen.types'

const HomeScreen = (props: HomeScreenProps) => {
	const { recent, now, pagespeedEnabled } = props

	return (
		<div className="home">
			<section className="home-hero">
				<div className="home-hero-copy" data-scroll-reveal>
					<span className="home-kicker">
						<span className="home-kicker-mark" />A calmer way to understand your site
					</span>
					<h1>
						A field guide to <em>your website.</em>
					</h1>
					<p className="home-lede">
						Tracegarden looks at the details behind search visibility, page speed,
						trust, and sharing—then shows you where to begin.
					</p>
				</div>
				<div className="home-hero-art" data-scroll-reveal aria-hidden="true">
					<svg viewBox="0 0 360 260" role="presentation">
						<path
							className="hero-art-contour"
							d="M37 196c51-77 94-97 151-58s93 38 135-29"
						/>
						<path
							className="hero-art-contour hero-art-contour--second"
							d="M21 221c58-69 111-81 167-44s91 33 130-16"
						/>
						<circle className="hero-art-orbit" cx="190" cy="118" r="77" />
						<circle
							className="hero-art-orbit hero-art-orbit--inner"
							cx="190"
							cy="118"
							r="49"
						/>
						<path
							className="hero-art-leaf"
							d="M167 145c4-37 23-62 62-77-1 39-17 64-50 79"
						/>
						<path className="hero-art-vein" d="M172 145c17-22 34-40 56-59" />
						<circle className="hero-art-sun" cx="190" cy="118" r="6" />
						<circle className="hero-art-node" cx="267" cy="118" r="4" />
						<circle
							className="hero-art-node hero-art-node--small"
							cx="133"
							cy="170"
							r="3"
						/>
					</svg>
					<span className="hero-art-caption">OBSERVE · UNDERSTAND · IMPROVE</span>
				</div>
			</section>

			<AuditForm pagespeedEnabled={pagespeedEnabled} />

			<section
				className="home-section"
				aria-labelledby="checks-title"
				data-scroll-reveal
			>
				<div className="home-section-head">
					<div>
						<span className="section-label">The whole picture · 02</span>
						<h2 id="checks-title">Seven parts of a healthy site.</h2>
					</div>
					<p className="muted">
						One report brings the important signals together, so small details don’t get
						lost.
					</p>
				</div>
				<CategoryExplorer categories={CATEGORIES} />
			</section>

			{recent.length > 0 && (
				<section
					className="home-section"
					aria-labelledby="recent-title"
					data-scroll-reveal
				>
					<div className="home-section-head home-section-head--row">
						<div>
							<span className="section-label">Your notebook · 03</span>
							<h2 id="recent-title">Recently read</h2>
							<p className="muted">Pick up where you left off.</p>
						</div>
						<Link className="button button--quiet button--small" href="/history">
							View history archive →
						</Link>
					</div>
					<RecentAudits reports={recent} now={now} />
				</section>
			)}
		</div>
	)
}

export default memo(HomeScreen)
