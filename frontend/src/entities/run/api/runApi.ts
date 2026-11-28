import axios from 'axios'

import type { Run } from '@shared/types'

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:3001'
})

export const getRuns = async (signal?: AbortSignal): Promise<Run[]> => {
	const { data } = await api.get<Run[]>('/runs', { signal })
	return data
}

export const getRun = async (
	id: Run['id'],
	signal?: AbortSignal
): Promise<Run> => {
	const { data } = await api.get<Run>(`/runs/${encodeURIComponent(id)}`, {
		signal
	})
	return data
}
