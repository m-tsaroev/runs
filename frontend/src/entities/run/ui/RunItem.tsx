import { Link } from 'react-router'

import type { Run } from '@shared/types'

import { formatRunDate, formatRunDuration } from '../lib/runFormat'

import styles from './RunItem.module.scss'
import { RunStatusBadge } from './RunStatusBadge'

interface Props {
	run: Run
}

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
					<RunStatusBadge status={status} />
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
							<time dateTime={createdAt}>{formatRunDate(createdAt)}</time>
						</dd>
					</div>
					{durationSeconds !== null && (
						<div>
							<dt>Duration</dt>
							<dd>{formatRunDuration(durationSeconds)}</dd>
						</div>
					)}
				</dl>
			</Link>
		</article>
	)
}
