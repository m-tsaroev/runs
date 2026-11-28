import { queryOptions } from '@tanstack/react-query'

import type { Run } from '@shared/types'

import { getRun, getRuns } from './runApi'

export const runQueries = {
	all: () => ['runs'] as const,
	lists: () => [...runQueries.all(), 'list'] as const,
	list: () =>
		queryOptions({
			queryKey: runQueries.lists(),
			queryFn: ({ signal }) => getRuns(signal),
			retry: false
		}),
	detail: (id: Run['id']) =>
		queryOptions({
			queryKey: [...runQueries.all(), 'detail', id] as const,
			queryFn: ({ signal }) => getRun(id, signal),
			retry: false
		})
}
