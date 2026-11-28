import { useQuery } from '@tanstack/react-query'

import { RunItem, runQueries } from '@entities/run'

import styles from './RunsList.module.scss'

export const RunsList = () => {
	const {
		data: runs,
		isPending,
		isError,
		refetch
	} = useQuery(runQueries.list())

	if (isPending) return <p role='status'>Loading runs…</p>

	return (
		<div className={styles.widget}>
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
			{runs?.length === 0 && !isError && <p role='status'>No runs yet.</p>}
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
