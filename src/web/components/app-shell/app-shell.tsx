'use client'

import { memo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandMark } from '@web/components/brand-mark'
import ScrollExperience from '@web/components/scroll-experience/scroll-experience'
import { NavItem } from './components/nav-item'
import { NAV } from './app-shell.constants'
import type { AppShellProps } from './app-shell.types'
import { isActive } from './app-shell.utils'

/** The app window: a sidebar of sections on the left, the current page in a panel on the right. */
const AppShell = (props: AppShellProps) => {
	const { children, brandName, brandLogo } = props

	const pathname = usePathname()

	return (
		<div className="app-shell">
			<ScrollExperience />
			<header className="site-header">
				<Link href="/" className="sidebar-brand">
					<BrandMark name={brandName} logo={brandLogo} />
				</Link>
				<nav className="sidebar-nav" aria-label="Main navigation">
					{NAV.map((group) => (
						<div key={group.title} className="sidebar-group">
							<span className="sidebar-group-title">{group.title}</span>
							{group.items.map((item) => (
								<NavItem
									key={item.href}
									href={item.href}
									label={item.label}
									icon={item.icon}
									active={isActive(item.href, pathname)}
								/>
							))}
						</div>
					))}
				</nav>
				<div className="site-header-note">
					<span className="site-header-note-mark" aria-hidden="true" />
					<span>Make the next fix count.</span>
				</div>
			</header>
			<main className="app-panel">{children}</main>
		</div>
	)
}

export default memo(AppShell)
