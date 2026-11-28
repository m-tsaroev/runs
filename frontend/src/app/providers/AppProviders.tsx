import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import type { PropsWithChildren } from 'react'

import { useSocketTrans } from '@entities/run'

const queryClient = new QueryClient()

const RunUpdates = () => {
	useSocketTrans()
	return null
}

export const AppProviders = (props: PropsWithChildren) => {
	const { children } = props

	return (
		<QueryClientProvider client={queryClient}>
			<RunUpdates />
			<MotionConfig reducedMotion='user'>{children}</MotionConfig>
		</QueryClientProvider>
	)
}
