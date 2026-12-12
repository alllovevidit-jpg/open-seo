'use client'

import { memo, useRef, useState, type SubmitEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { AuditProgress } from '@shared/types'
import { AuditProgressView } from '@web/components/audit-progress-view'
import { Button } from '@web/components/button'
import { Icon } from '@web/components/icon'
import { postForEvents } from '@web/lib/stream'
import type { AuditFormProps } from './audit-form.types'

const SAMPLE_SITES = [
	{ label: 'Simple page', url: 'https://example.com' },
	{ label: 'Developer docs', url: 'https://developer.mozilla.org' }
]

/** Starts a site audit, streams its progress, and opens the finished report. */
const AuditForm = (props: AuditFormProps) => {
	const { pagespeedEnabled } = props

	const router = useRouter()
	const urlInputRef = useRef<HTMLInputElement>(null)
	const [url, setUrl] = useState('')
	const [selectedSample, setSelectedSample] = useState<string | null>(null)
	const [progress, setProgress] = useState<AuditProgress | null>(null)
	const [error, setError] = useState<string | null>(null)
	const running = progress !== null

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (!url.trim() || running) return
		setError(null)
		setProgress({ step: 'start', label: 'Getting the site ready', pct: 1 })
		await postForEvents('/api/audit', { url, source: 'web' }, (event) => {
			if (event.type === 'progress') setProgress(event)
			else if (event.type === 'done') router.push(`/report/${event.id}`)
			else {
				setError(event.message)
				setProgress(null)
			}
		})
	}

	return (
		<section
			className="audit-station"
			aria-labelledby="audit-station-title"
			data-scroll-reveal
		>
			<div className="audit-station-heading">
				<div>
					<span className="section-label">Start here · 01</span>
					<h2 id="audit-station-title">Read a website</h2>
					<p>Enter a page address to get a practical report of what to improve.</p>
				</div>
				<span className="audit-station-index mono" aria-hidden="true">
					01
				</span>
			</div>

			<form className={`composer${running ? ' is-running' : ''}`} onSubmit={handleSubmit}>
				<div className="composer-row">
					<label className="composer-field">
						<Icon name="globe" size={20} />
						<span className="sr-only">Website address to analyze</span>
						<input
							type="text"
							inputMode="url"
							autoComplete="url"
							spellCheck={false}
							placeholder="https://your-site.com"
							ref={urlInputRef}
							value={url}
							disabled={running}
							onChange={(e) => {
								setUrl(e.currentTarget.value)
								setSelectedSample(null)
							}}
							required
						/>
					</label>
					{!running && (
						<Button type="submit" variant="primary" disabled={!url.trim()}>
							Make a field report
							<Icon name="arrowRight" size={16} />
						</Button>
					)}
				</div>

				{!running && (
					<div className="sample-sites">
						<span className="sample-sites-label">Try a sample</span>
						{SAMPLE_SITES.map((site) => (
							<button
								key={site.url}
								type="button"
								className="sample-site-button"
								aria-pressed={selectedSample === site.label}
								onClick={() => {
									setUrl(site.url)
									setSelectedSample(site.label)
									urlInputRef.current?.focus()
								}}
							>
								<Icon name="globe" size={14} />
								{site.label}
								<Icon className="sample-site-arrow" name="arrowRight" size={13} />
							</button>
						))}
						{selectedSample && (
							<span className="sample-sites-status" role="status">
								Address added. Start the report when you’re ready.
							</span>
						)}
					</div>
				)}

				{progress ? (
					<AuditProgressView progress={progress} />
				) : (
					<div className="composer-footer">
						<div className="composer-pills">
							<span className={`chip${pagespeedEnabled ? ' chip--pass' : ''}`}>
								<span className="chip-dot" />
								{pagespeedEnabled ? 'PageSpeed is on' : 'Standard speed checks'}
							</span>
							{!pagespeedEnabled && (
								<Link className="composer-hint" href="/settings">
									Add real-user speed data in settings
								</Link>
							)}
						</div>
						<span className="composer-hint">No account needed</span>
					</div>
				)}
				{error && (
					<p className="callout callout--error" role="alert">
						<Icon name="alert" size={16} />
						{error}
					</p>
				)}
			</form>
		</section>
	)
}

export default memo(AuditForm)
