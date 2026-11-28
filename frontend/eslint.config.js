import babelParser from '@babel/eslint-parser'
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig(
	globalIgnores(['dist/']),
	js.configs.recommended,
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: babelParser,
			parserOptions: {
				requireConfigFile: false,
				babelOptions: {
					babelrc: false,
					configFile: false,
					parserOpts: { plugins: ['typescript'] },
				},
			},
		},
		rules: {
			// TypeScript already checks names and unused bindings.
			'no-undef': 'off',
			'no-unused-vars': 'off',
		},
	},
	{
		files: ['**/*.tsx'],
		languageOptions: {
			parserOptions: {
				babelOptions: { parserOpts: { plugins: ['typescript', 'jsx'] } },
			},
		},
	},
	{
		files: ['src/**/*.{ts,tsx}'],
		extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
		rules: { 'react-refresh/only-export-components': 'warn' },
	},
)
