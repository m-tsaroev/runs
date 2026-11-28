import { useQuery } from '@tanstack/react-query'

import type { Run } from '@shared/types'

import { runQueries } from '../api/runQueries'

import { useRunFiltersStore } from './runFiltersStore'

export const useRun = (id: Run['id'] | undefined) => {
	const filters = useRunFiltersStore(state => state.filters)
	return useQuery({
		...runQueries.detail(id ?? '', filters),
		enabled: Boolean(id)
	})
}
