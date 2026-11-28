import { Link } from 'react-router'

import type { Run } from '@shared/types'

import { runStatusLabels } from '../model/runStatusLabels'

import styles from './RunItem.module.scss'

interface Props {
	run: Run
}

const runDate = new Intl.DateTimeFormat('en', {
	dateStyle: 'medium',
	timeStyle: 'short'
})
const runDuration = new Intl.NumberFormat('en', {
	style: 'unit',
	unit: 'second',
	unitDisplay: 'short',
	maximumFractionDigits: 2
})

export const RunItem = (props: Props) => {
	const { run } = props
	const {
		id,
		name,
		status,
		agent,
		repository,
		branch,
		createdAt,
		durationSeconds
	} = run

	return (
		<article className={styles.card}>
			<Link
				className={styles.link}
				to={`/runs/${encodeURIComponent(id)}`}
				aria-label={name}
			>
				<header className={styles.header}>
					<div className={styles.identity}>
						<h2 className={styles.title}>{name}</h2>
						<p className={styles.agent}>
							Agent <strong>{agent}</strong>
						</p>
					</div>
					<span className={styles.status} data-status={status}>
						{runStatusLabels[status]}
					</span>
				</header>

				<dl className={styles.metadata}>
					<div>
						<dt>Repository</dt>
						<dd>{repository}</dd>
					</div>
					<div>
						<dt>Branch</dt>
						<dd>{branch}</dd>
					</div>
					<div>
						<dt>Created</dt>
						<dd>
							<time dateTime={createdAt}>
								{runDate.format(new Date(createdAt))}
							</time>
						</dd>
					</div>
					{durationSeconds !== null && (
						<div>
							<dt>Duration</dt>
							<dd>{runDuration.format(durationSeconds)}</dd>
						</div>
					)}
				</dl>
			</Link>
		</article>
	)
}
