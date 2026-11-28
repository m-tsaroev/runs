import { formatRunDate, formatRunDuration } from '@entities/run'

import type { Run } from '@shared/types'

import styles from './RunPage.module.scss'

interface Props {
	run: Run
}

export const RunMetadata = (props: Props) => {
	const { repository, branch, agent, createdAt, durationSeconds } = props.run

	return (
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
				<dt>Agent</dt>
				<dd>{agent}</dd>
			</div>
			<div>
				<dt>Created</dt>
				<dd>
					<time dateTime={createdAt}>{formatRunDate(createdAt)}</time>
				</dd>
			</div>
			{durationSeconds != null && (
				<div>
					<dt>Duration</dt>
					<dd>{formatRunDuration(durationSeconds)}</dd>
				</div>
			)}
		</dl>
	)
}
