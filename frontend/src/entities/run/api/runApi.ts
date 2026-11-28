import axios from 'axios'

import type { Run } from '@shared/types'

import type { RunFilters } from '../model/runFiltersStore'

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:3001'
})

const getRunParams = (filters: RunFilters) => {
	const { searchTerm, status, sortOrder } = filters
	const search = searchTerm.trim()
	const where = {
		...(search && {
			or: [{ name: { contains: search } }, { repository: { contains: search } }]
		}),
		...(status !== 'all' && { status: { eq: status } })
	}

	return {
		_where: search || status !== 'all' ? JSON.stringify(where) : undefined,
		_sort: sortOrder === 'asc' ? 'createdAt' : '-createdAt'
	}
}

export const getRuns = async (
	filters: RunFilters,
	signal?: AbortSignal
): Promise<Run[]> => {
	const { data } = await api.get<Run[]>('/runs', {
		params: getRunParams(filters),
		signal
	})
	return data
}

export const getRun = async (
	id: Run['id'],
	filters: RunFilters,
	signal?: AbortSignal
): Promise<Run> => {
	const { data } = await api.get<Run>(`/runs/${encodeURIComponent(id)}`, {
		params: getRunParams(filters),
		signal
	})
	return data
}
