import { WebSocket, WebSocketServer } from 'ws'

import { host, websocketPort } from './config.ts'

const runsUpdatedEvent = JSON.stringify({ type: 'runs.updated' })

export function createWebSocketServer(): WebSocketServer {
	const server = new WebSocketServer({ host, port: websocketPort })

	server.on('connection', (client) => {
		client.on('error', (error) =>
			console.error('WebSocket client error', error),
		)
	})

	return server
}

export function broadcastRunsUpdated(server: WebSocketServer): void {
	for (const client of server.clients) {
		if (client.readyState === WebSocket.OPEN) {
			client.send(runsUpdatedEvent, (error) => {
				if (error) console.error('Could not send runs.updated', error)
			})
		}
	}
}
