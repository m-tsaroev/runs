import type { Run, RunStatus } from '@runforge/types'

import { type RunUpdate, getRuns, patchRun } from './api.ts'
import { tickIntervalMs } from './config.ts'
import { getOutcome, getProgressLogs } from './messages.ts'

function getNextRunStatus(status: RunStatus): RunStatus {
	switch (status) {
		case 'queued':
			return 'running'
		case 'running':
			return Math.random() < 0.8 ? 'succeeded' : 'failed'
		case 'succeeded':
		case 'failed':
			return 'queued'
	}
}

function getRunUpdate(run: Run): RunUpdate {
	const status = getNextRunStatus(run.status)

	if (status === 'queued' || status === 'running') {
		return {
			status,
			logs: getProgressLogs(run, status),
			result: null,
			durationSeconds: null,
		}
	}

	const { log, result } = getOutcome(run, status)
	const durationSeconds = Number((1 + Math.random() * 4).toFixed(2))

	return { status, logs: [...run.logs, log], result, durationSeconds }
}

export function startSimulator(onRunsUpdated: () => void): () => void {
	let stopped = false
	let timer: ReturnType<typeof setTimeout>

	async function tick(): Promise<void> {
		try {
			const runs = await getRuns()
			if (stopped) return

			const updates = await Promise.allSettled(
				runs.map(async (run) => {
					try {
						await patchRun(run.id, getRunUpdate(run))
					} catch (error) {
						throw new Error(`Could not update run ${run.id}`, { cause: error })
					}
				}),
			)

			let hasUpdates = false

			for (const update of updates) {
				if (update.status === 'fulfilled') hasUpdates = true
				else console.error(update.reason)
			}

			if (hasUpdates && !stopped) onRunsUpdated()
		} catch (error) {
			console.error('Could not simulate runs', error)
		} finally {
			if (!stopped) timer = setTimeout(tick, tickIntervalMs)
		}
	}

	timer = setTimeout(tick, tickIntervalMs)

	return () => {
		stopped = true
		clearTimeout(timer)
	}
}
