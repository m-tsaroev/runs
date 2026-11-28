import { Dropdown } from '@shared/ui/dropdown'

import { useRunFilter } from '../../model/useRunFilter'

const options = [
	{ value: 'desc', label: 'Newest first' },
	{ value: 'asc', label: 'Oldest first' }
] as const

export const RunCreatedAtSort = () => {
	const [sortOrder, setSortOrder] = useRunFilter('sortOrder')

	return (
		<Dropdown
			label='Sort by creation date'
			value={sortOrder}
			options={options}
			onValueChange={setSortOrder}
		/>
	)
}
