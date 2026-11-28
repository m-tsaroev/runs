import { useEffect, useState } from 'react'

import { type RunFilters, useRunFiltersStore } from '@entities/run'

import { useDebounce } from '@shared/lib/use-debounce'

const debounceDelay = 300

export const useRunFilter = <Key extends keyof RunFilters>(key: Key) => {
	const [value, setValue] = useState(
		() => useRunFiltersStore.getState().filters[key]
	)
	const appliedValue = useDebounce(value, debounceDelay)

	useEffect(() => {
		const { filters, setFilters } = useRunFiltersStore.getState()
		if (filters[key] === appliedValue) return

		const update: Partial<RunFilters> = {}
		update[key] = appliedValue
		setFilters(update)
	}, [key, appliedValue])

	return [value, setValue] as const
}
