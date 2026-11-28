import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { RunStatus } from '@shared/types'

export type RunFilters = {
	searchTerm: string
	status: RunStatus | 'all'
	sortOrder: 'asc' | 'desc'
}

type RunFiltersStore = {
	filters: RunFilters
	setFilters: (filters: Partial<RunFilters>) => void
	resetFilters: () => void
}

const defaultFilters: RunFilters = {
	searchTerm: '',
	status: 'all',
	sortOrder: 'desc'
}

export const useRunFiltersStore = create<RunFiltersStore>()(
	persist(
		set => ({
			filters: defaultFilters,
			setFilters: filters =>
				set(state => ({ filters: { ...state.filters, ...filters } })),
			resetFilters: () => set({ filters: defaultFilters })
		}),
		{
			name: 'runforge-run-filters',
			storage: createJSONStorage(() => sessionStorage),
			partialize: state => ({ filters: state.filters })
		}
	)
)
