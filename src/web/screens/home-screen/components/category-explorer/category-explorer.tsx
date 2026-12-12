'use client'

import { memo, useState } from 'react'
import type { CategoryInfo } from '@shared/grades'
import { CategoryTile } from '@web/components/category-tile'
import { Icon, type IconName } from '@web/components/icon'
import type { CategoryFilter, CategoryExplorerProps } from './category-explorer.types'

const FILTERS: { id: CategoryFilter; label: string; icon: IconName }[] = [
	{ id: 'all', label: 'Everything', icon: 'audit' },
	{ id: 'discovery', label: 'Search discovery', icon: 'search' },
	{ id: 'experience', label: 'Page experience', icon: 'performance' },
	{ id: 'trust', label: 'Trust & safety', icon: 'security' }
]

const FILTER_GROUPS: Record<Exclude<CategoryFilter, 'all'>, string[]> = {
	discovery: ['onpage', 'links', 'ai'],
	experience: ['performance', 'usability', 'social'],
	trust: ['security']
}

function filterCategories(categories: CategoryInfo[], filter: CategoryFilter): CategoryInfo[] {
	if (filter === 'all') return categories
	const included = FILTER_GROUPS[filter]

	return categories.filter((category) => included.includes(category.id))
}

const CategoryExplorer = (props: CategoryExplorerProps) => {
	const { categories } = props
	const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all')
	const visibleCategories = filterCategories(categories, activeFilter)

	return (
		<div className="category-explorer">
			<div className="category-filters" role="group" aria-label="Filter audit areas">
				{FILTERS.map((filter) => {
					const count = filterCategories(categories, filter.id).length

					return (
						<button
							key={filter.id}
							type="button"
							className="category-filter"
							aria-pressed={activeFilter === filter.id}
							onClick={() => setActiveFilter(filter.id)}
						>
							<span className="category-filter-icon">
								<Icon name={filter.icon} size={16} />
							</span>
							<span className="category-filter-label">{filter.label}</span>
							<span className="category-filter-count">{count}</span>
						</button>
					)
				})}
			</div>
			<p className="category-filter-status" role="status" aria-live="polite">
				Showing {visibleCategories.length} of {categories.length} audit areas
			</p>
			<ul className="category-grid">
				{visibleCategories.map((category) => (
					<li key={category.id} className="category-card" data-scroll-reveal>
						<CategoryTile category={category.id} size={36} />
						<div className="category-card-content">
							<h3>{category.name}</h3>
							<p>{category.description}</p>
						</div>
						<span className="category-card-weight mono">{category.weight}%</span>
					</li>
				))}
			</ul>
		</div>
	)
}

export default memo(CategoryExplorer)
