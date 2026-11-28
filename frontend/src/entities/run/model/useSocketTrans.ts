import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

import { runQueries } from '../api/runQueries'

const socketUrl = import.meta.env.VITE_WS_URL ?? 'ws://127.0.0.1:3002'
const reconnectDelay = 2000

const isRunsUpdated = (data: unknown): boolean => {
	if (typeof data !== 'string') return false

	try {
		const event: unknown = JSON.parse(data)
		return (
			typeof event === 'object' &&
			event !== null &&
			'type' in event &&
			event.type === 'runs.updated'
		)
	} catch {
		return false
	}
}

export const useSocketTrans = () => {
	const queryClient = useQueryClient()

	useEffect(() => {
		let socket: WebSocket | undefined

		function onMessage(event: MessageEvent<unknown>) {
			if (isRunsUpdated(event.data)) {
				void queryClient.invalidateQueries({ queryKey: runQueries.all() })
			}
		}

		function onClose() {
			socket?.removeEventListener('message', onMessage)
			connectionTimer = window.setTimeout(connect, reconnectDelay)
		}

		function connect() {
			socket = new WebSocket(socketUrl)
			socket.addEventListener('message', onMessage)
			socket.addEventListener('close', onClose, { once: true })
		}

		// Let Strict Mode clean up the first effect before opening a connection.
		let connectionTimer = window.setTimeout(connect, 0)

		return () => {
			window.clearTimeout(connectionTimer)
			socket?.removeEventListener('message', onMessage)
			socket?.removeEventListener('close', onClose)
			socket?.close()
		}
	}, [queryClient])
}
