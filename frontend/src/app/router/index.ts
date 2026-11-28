import { createBrowserRouter, redirect } from 'react-router'

import { RunPage } from '@pages/run'
import { RunsPage } from '@pages/runs'

export const router = createBrowserRouter([
	{
		path: '/',
		loader: () => redirect('/runs'),
	},
	{
		path: '/runs',
		Component: RunsPage,
	},
	{
		path: '/runs/:runId',
		Component: RunPage,
	},
])
