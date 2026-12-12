import type { CategoryInfo } from '@shared/grades'

export type CategoryFilter = 'all' | 'discovery' | 'experience' | 'trust'

export interface CategoryExplorerProps {
	categories: CategoryInfo[]
}
