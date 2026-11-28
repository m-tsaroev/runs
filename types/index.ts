export type RunStatus = 'queued' | 'running' | 'succeeded' | 'failed'
export type RunAgent = 'Codex' | 'Claude' | 'Grok' | 'Gemini'

export type Run = {
	id: string
	name: string
	repository: string
	branch: string
	agent: RunAgent
	status: RunStatus
	createdAt: string
	durationSeconds: number | null
	logs: string[]
	result: string | null
}
