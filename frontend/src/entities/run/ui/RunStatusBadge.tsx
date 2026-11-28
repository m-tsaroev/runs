import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'

import type { RunStatus } from '@shared/types'

import { runStatusLabels } from '../model/runStatusLabels'

import styles from './RunStatusBadge.module.scss'

interface Props {
	status: RunStatus
	live?: boolean
}

const RunningPulse = () => {
	const reduceMotion = useReducedMotion()

	if (reduceMotion) return null

	return (
		<LazyMotion features={domAnimation}>
			<m.span
				className={styles.pulse}
				initial={false}
				animate={{ opacity: [0.55, 0], scale: [1, 2.5] }}
				transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
			/>
		</LazyMotion>
	)
}

export const RunStatusBadge = (props: Props) => {
	const { status, live } = props

	return (
		<span className={styles.badge} data-status={status}>
			<span className={styles.dot} aria-hidden='true'>
				{live && status === 'running' && <RunningPulse />}
			</span>
			{runStatusLabels[status]}
		</span>
	)
}
