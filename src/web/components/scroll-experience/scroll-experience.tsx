'use client'

import { memo, useEffect } from 'react'

const REVEAL_SELECTOR = '[data-scroll-reveal]'

const ScrollExperience = () => {
	useEffect(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		let frame: number | null = null

		const updateScrollState = () => {
			if (frame !== null) cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() => {
				const scrollableHeight =
					document.documentElement.scrollHeight - window.innerHeight
				const progress =
					scrollableHeight > 0
						? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
						: 0
				document.documentElement.style.setProperty('--page-progress', String(progress))

				if (reducedMotion) return
				document
					.querySelectorAll<HTMLElement>(`${REVEAL_SELECTOR}.scroll-reveal-ready`)
					.forEach((target) => {
						if (target.getBoundingClientRect().top >= window.innerHeight * 0.9) return
						target.classList.remove('scroll-reveal-ready')
						target.classList.add('scroll-reveal-visible')
					})
			})
		}

		const observeReveal = (target: HTMLElement) => {
			if (
				target.classList.contains('scroll-reveal-ready') ||
				target.classList.contains('scroll-reveal-visible')
			) {
				return
			}

			if (
				reducedMotion ||
				target.getBoundingClientRect().top < window.innerHeight * 0.9
			) {
				target.classList.add('scroll-reveal-visible')
				return
			}

			target.classList.add('scroll-reveal-ready')
		}

		const observeTree = (node: Node) => {
			if (!(node instanceof HTMLElement)) return
			if (node.matches(REVEAL_SELECTOR)) observeReveal(node)
			node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(observeReveal)
		}

		observeTree(document.body)

		const mutationObserver = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) observeTree(node)
			}
			updateScrollState()
		})
		mutationObserver.observe(document.body, { childList: true, subtree: true })

		updateScrollState()
		window.addEventListener('scroll', updateScrollState, { passive: true })
		window.addEventListener('resize', updateScrollState)

		return () => {
			if (frame !== null) cancelAnimationFrame(frame)
			window.removeEventListener('scroll', updateScrollState)
			window.removeEventListener('resize', updateScrollState)
			mutationObserver.disconnect()
			document.documentElement.style.removeProperty('--page-progress')
		}
	}, [])

	return (
		<div className="scroll-progress" aria-hidden="true">
			<span className="scroll-progress-fill" />
		</div>
	)
}

export default memo(ScrollExperience)
