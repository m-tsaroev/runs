import type { Run } from '@shared/types'

import styles from './RunPage.module.scss'

interface Props {
	run: Run
}

const missingResult: Record<Run['status'], string> = {
	queued: 'Waiting for the run to start.',
	running: 'The agent is still working on this run.',
	succeeded: 'This run finished without a result.',
	failed: 'This run failed. See the logs for details.'
}

export const RunActivity = (props: Props) => {
	const { agent, logs, result, status } = props.run
	const resultText = result?.trim()

	return (
		<div className={styles.activity}>
			<section className={styles.panel} aria-labelledby='run-logs-title'>
				<h2 id='run-logs-title' className={styles.panelTitle}>
					Logs
				</h2>
				{logs.length > 0 ? (
					<div className={styles.thread}>
						<span className={styles.avatar} aria-hidden='true'>
							{agent[0]}
						</span>
						<div className={styles.messages}>
							<p className={styles.sender}>{agent}</p>
							<ol className={styles.log} role='list'>
								{logs.map((line, index) => (
									<li key={`${index}:${line}`}>{line}</li>
								))}
							</ol>
						</div>
					</div>
				) : (
					<p className={styles.muted}>No log messages yet.</p>
				)}
			</section>
			<section className={styles.panel} aria-labelledby='run-result-title'>
				<h2 id='run-result-title' className={styles.panelTitle}>
					Result
				</h2>
				{resultText ? (
					<p className={styles.result} data-status={status}>
						{resultText}
					</p>
				) : (
					<p className={styles.muted}>{missingResult[status]}</p>
				)}
			</section>
		</div>
	)
}
