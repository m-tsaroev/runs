import { useQuery } from '@tanstack/react-query'

import { runQueries } from '../api/runQueries'

import { useRunFiltersStore } from './runFiltersStore'

export const useRuns = () => {
	const filters = useRunFiltersStore(state => state.filters)
	return useQuery(runQueries.list(filters))
}
