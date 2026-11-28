import { host, websocketPort } from './config.ts'
import { startSimulator } from './simulator.ts'
import { broadcastRunsUpdated, createWebSocketServer } from './websocket.ts'

const server = createWebSocketServer()
let stopSimulator: (() => void) | undefined

function shutdown(): void {
	stopSimulator?.()
	for (const client of server.clients) client.terminate()
	server.close()
}

server.once('listening', () => {
	console.log(`WebSocket server listening on ws://${host}:${websocketPort}`)
	stopSimulator = startSimulator(() => broadcastRunsUpdated(server))
})

server.on('error', (error) => {
	console.error('WebSocket server error', error)
	process.exitCode = 1
	shutdown()
})

process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
