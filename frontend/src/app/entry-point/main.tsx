import { MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'

import { router } from '@app/router'

import '@shared/styles/variables.scss'
import '../styles/global.scss'

const root = document.getElementById('root')

if (!root) {
	throw new Error('Missing root element')
}

createRoot(root).render(
	<StrictMode>
		<MotionConfig reducedMotion="user">
			<RouterProvider router={router} />
		</MotionConfig>
	</StrictMode>,
)
