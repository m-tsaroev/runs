import { isAxiosError } from 'axios'
import { Link, useParams } from 'react-router'

import { RunStatusBadge, useRun } from '@entities/run'

import { RunActivity } from './RunActivity'
import { RunMetadata } from './RunMetadata'
import styles from './RunPage.module.scss'

export const RunPage = () => {
	const titleId = 'run-title'
	const { runId } = useParams<'runId'>()
	const { data, error, isPending, isError, isFetching, refetch } = useRun(runId)
	const isMissing =
		!runId || (isAxiosError(error) && error.response?.status === 404)
	const run = isMissing ? undefined : data

	return (
		<main>
			<section
				className={`container ${styles.section}`}
				aria-labelledby={titleId}
			>
				<Link className={styles.back} to='/runs'>
					<span aria-hidden='true'>←</span> Back to runs
				</Link>

				<header className={styles.header}>
					<h1 id={titleId} className={styles.title}>
						{run?.name ?? 'Run details'}
					</h1>
					{run && (
						<div role='status'>
							<span className='visually-hidden'>Run status: </span>
							<RunStatusBadge status={run.status} live />
						</div>
					)}
				</header>

				{isMissing && <p role='status'>Run not found.</p>}
				{!isMissing && isPending && <p role='status'>Loading run…</p>}
				{!isMissing && isError && (
					<div className={styles.error}>
						<p role='alert'>
							{run ? 'Could not refresh run.' : 'Could not load run.'}
						</p>
						<button
							className={styles.retry}
							type='button'
							disabled={isFetching}
							onClick={() => void refetch()}
						>
							{isFetching ? 'Retrying…' : 'Try again'}
						</button>
					</div>
				)}
				{run && (
					<>
						<RunMetadata run={run} />
						<RunActivity run={run} />
					</>
				)}
			</section>
		</main>
	)
}
