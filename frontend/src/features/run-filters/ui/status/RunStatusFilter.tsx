import { runStatusLabels } from '@entities/run'

import { Dropdown } from '@shared/ui/dropdown'

import { useRunFilter } from '../../model/useRunFilter'

const statuses = ['queued', 'running', 'succeeded', 'failed'] as const
const options = [
	{ value: 'all', label: 'All statuses' } as const,
	...statuses.map(value => ({ value, label: runStatusLabels[value] }))
]

export const RunStatusFilter = () => {
	const [status, setStatus] = useRunFilter('status')

	return (
		<Dropdown
			label='Filter by status'
			value={status}
			options={options}
			onValueChange={setStatus}
		/>
	)
}
