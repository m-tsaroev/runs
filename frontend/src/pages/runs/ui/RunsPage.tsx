import { RunsList } from '@widgets/runs-list'

import styles from './RunsPage.module.scss'

export const RunsPage = () => {
	const titleId = 'runs-title'

	return (
		<main>
			<section
				className={`container ${styles.section}`}
				aria-labelledby={titleId}
			>
				<h1 id={titleId} className={styles.title}>
					Runs
				</h1>
				<RunsList />
			</section>
		</main>
	)
}
