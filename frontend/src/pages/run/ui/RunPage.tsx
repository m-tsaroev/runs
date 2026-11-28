import { Link, useParams } from 'react-router'

export const RunPage = () => {
	const titleId = 'run-title'
	const { runId } = useParams<'runId'>()

	return (
		<main>
			<section aria-labelledby={titleId}>
				<h1 id={titleId}>Run {runId}</h1>
				<Link to="/runs">Back to runs</Link>
			</section>
		</main>
	)
}
