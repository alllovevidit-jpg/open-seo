import type { ReportComparison } from '@shared/compare'

export interface ComparisonTopBarProps {
	comparison: ReportComparison
	brandName: string
	brandLogo?: string
	/** Show the Change button. */
	linkToWorkspace: boolean
}
