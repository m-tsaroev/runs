import { RunFilters } from '@features/run-filters'

import { RunItem, useRuns } from '@entities/run'

import styles from './RunsList.module.scss'

export const RunsList = () => {
	const { data: runs, isPending, isError, refetch } = useRuns()

	return (
		<div className={styles.widget}>
			<RunFilters />
			{isPending && <p role='status'>Loading runs…</p>}
			{isError && (
				<div className={styles.error}>
					<p role='alert'>Could not load runs.</p>
					<button
						className={styles.retry}
						type='button'
						onClick={() => void refetch()}
					>
						Try again
					</button>
				</div>
			)}
			{runs?.length === 0 && !isError && <p role='status'>No runs found.</p>}
			{runs && runs.length > 0 && (
				<ul className={styles.list} role='list'>
					{runs.map(run => (
						<li key={run.id}>
							<RunItem run={run} />
						</li>
					))}
				</ul>
			)}
		</div>
	)
}
