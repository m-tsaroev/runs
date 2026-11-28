import type { Run } from '@runforge/types'

import { apiUrl, requestTimeoutMs } from './config.ts'

export type RunUpdate = Pick<
	Run,
	'status' | 'logs' | 'result' | 'durationSeconds'
>

async function request(path: string, options?: RequestInit): Promise<Response> {
	const response = await fetch(`${apiUrl}${path}`, {
		...options,
		signal: AbortSignal.timeout(requestTimeoutMs),
	})

	if (!response.ok) {
		await response.body?.cancel()
		throw new Error(
			`${options?.method ?? 'GET'} ${path} returned HTTP ${response.status}`,
		)
	}

	return response
}

export async function getRuns(): Promise<Run[]> {
	const response = await request('/runs')
	const runs: unknown = await response.json()

	if (!Array.isArray(runs)) {
		throw new Error('Expected an array from GET /runs')
	}

	return runs as Run[]
}

export async function patchRun(
	id: Run['id'],
	update: RunUpdate,
): Promise<void> {
	const response = await request(`/runs/${encodeURIComponent(id)}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(update),
	})
	await response.body?.cancel()
}
