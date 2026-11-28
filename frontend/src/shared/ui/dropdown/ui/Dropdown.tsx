import * as Select from '@radix-ui/react-select'

import styles from './Dropdown.module.scss'

interface Props<Value extends string> {
	label: string
	value: Value
	options: readonly { value: Value; label: string }[]
	onValueChange: (value: Value) => void
}

export function Dropdown<Value extends string>(props: Props<Value>) {
	const { label, value, options, onValueChange } = props

	return (
		<Select.Root
			value={value}
			onValueChange={nextValue => {
				const option = options.find(item => item.value === nextValue)
				if (option) onValueChange(option.value)
			}}
		>
			<Select.Trigger className={styles.trigger} aria-label={label}>
				<Select.Value />
				<Select.Icon className={styles.icon} aria-hidden='true'>
					<span className={styles.chevron} />
				</Select.Icon>
			</Select.Trigger>
			<Select.Portal>
				<Select.Content
					className={styles.content}
					position='popper'
					align='start'
					sideOffset={6}
				>
					<Select.Viewport className={styles.viewport}>
						{options.map(option => (
							<Select.Item
								key={option.value}
								value={option.value}
								className={styles.item}
							>
								<Select.ItemText>{option.label}</Select.ItemText>
								<Select.ItemIndicator
									className={styles.indicator}
									aria-hidden='true'
								>
									✓
								</Select.ItemIndicator>
							</Select.Item>
						))}
					</Select.Viewport>
				</Select.Content>
			</Select.Portal>
		</Select.Root>
	)
}
