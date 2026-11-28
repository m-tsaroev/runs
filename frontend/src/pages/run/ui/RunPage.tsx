import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'

import { runQueries, runStatusLabels } from '@entities/run'

export const RunPage = () => {
	const titleId = 'run-title'
	const runId = useParams<'runId'>().runId ?? ''
	const {
		data: run,
		isPending,
		isError
	} = useQuery({
		...runQueries.detail(runId),
		enabled: runId !== ''
	})

	return (
		<main>
			<section aria-labelledby={titleId}>
				<h1 id={titleId}>{run?.name ?? `Run ${runId}`}</h1>
				{runId && isPending && <p role='status'>Loading run…</p>}
				{isError && !run && <p role='alert'>Could not load run.</p>}
				{run && <p>Status: {runStatusLabels[run.status]}</p>}
				<Link to='/runs'>Back to runs</Link>
			</section>
		</main>
	)
}
