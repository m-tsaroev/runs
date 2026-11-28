import { useRunFilter } from '../../model/useRunFilter'

import styles from './RunSearch.module.scss'

export const RunSearch = () => {
	const [searchTerm, setSearchTerm] = useRunFilter('searchTerm')

	return (
		<input
			className={styles.input}
			type='text'
			inputMode='search'
			autoComplete='off'
			aria-label='Search by name or repository'
			placeholder='Search by name or repository'
			value={searchTerm}
			onChange={event => setSearchTerm(event.currentTarget.value)}
		/>
	)
}
