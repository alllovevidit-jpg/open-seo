import type { ReportComparison } from '@shared/compare'
import type { PublicSettings } from '@shared/settings'

export interface ComparisonScreenProps {
	comparison: ReportComparison
	settings: PublicSettings
	/** Link to the Compare picker. */
	linkToWorkspace: boolean
}
