import { Fragment, useState } from 'react'

import { useRunFiltersStore } from '@entities/run'

import styles from './RunFilters.module.scss'
import { RunSearch } from './search/RunSearch'
import { RunCreatedAtSort } from './sort/RunCreatedAtSort'
import { RunStatusFilter } from './status/RunStatusFilter'

export const RunFilters = () => {
	const resetFilters = useRunFiltersStore(state => state.resetFilters)
	const filters = useRunFiltersStore(state => state.filters)
	const [resetCount, setResetCount] = useState(0)
	const hasActiveFilters =
		filters.searchTerm.trim() !== '' ||
		filters.status !== 'all' ||
		filters.sortOrder !== 'desc'

	const clearFilters = () => {
		resetFilters()
		// Remount the controls to clear their local values and debounce timers.
		setResetCount(count => count + 1)
	}

	return (
		<div className={styles.filters} role='group' aria-label='Run filters'>
			<Fragment key={resetCount}>
				<RunSearch />
				<RunStatusFilter />
				<RunCreatedAtSort />
			</Fragment>
			{hasActiveFilters && (
				<button
					className={styles.reset}
					type='button'
					aria-label='Clear all filters'
					title='Clear all filters'
					onClick={clearFilters}
				>
					<span aria-hidden='true'>×</span>
				</button>
			)}
		</div>
	)
}
