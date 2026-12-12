import type { AuditReport } from '@shared/types'

export interface ReportTopBarProps {
	report: AuditReport
	brandName: string
	brandLogo?: string
	/** Show the Compare button. */
	linkToWorkspace: boolean
}
