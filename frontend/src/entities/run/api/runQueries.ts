import { queryOptions } from '@tanstack/react-query'

import type { Run } from '@shared/types'

import type { RunFilters } from '../model/runFiltersStore'

import { getRun, getRuns } from './runApi'

export const runQueries = {
	all: () => ['runs'] as const,
	lists: () => [...runQueries.all(), 'list'] as const,
	list: (filters: RunFilters) =>
		queryOptions({
			queryKey: [...runQueries.lists(), filters] as const,
			queryFn: ({ signal }) => getRuns(filters, signal),
			retry: false
		}),
	detail: (id: Run['id'], filters: RunFilters) =>
		queryOptions({
			queryKey: [...runQueries.all(), 'detail', id, filters] as const,
			queryFn: ({ signal }) => getRun(id, filters, signal),
			retry: false
		})
}
