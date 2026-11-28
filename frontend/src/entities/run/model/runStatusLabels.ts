import type { RunStatus } from '@shared/types'

export const runStatusLabels: Record<RunStatus, string> = {
	queued: 'Queued',
	running: 'Running',
	succeeded: 'Succeeded',
	failed: 'Failed'
}
