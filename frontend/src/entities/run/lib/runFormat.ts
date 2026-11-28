const runDate = new Intl.DateTimeFormat('en', {
	dateStyle: 'medium',
	timeStyle: 'short'
})

const runDuration = new Intl.NumberFormat('en', {
	style: 'unit',
	unit: 'second',
	unitDisplay: 'short',
	maximumFractionDigits: 2
})

export const formatRunDate = (createdAt: string) =>
	runDate.format(new Date(createdAt))

export const formatRunDuration = (seconds: number) =>
	runDuration.format(seconds)
