import type { Config } from 'tailwindcss';

const config = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	future: {
		hoverOnlyWhenSupported: true
	},
	theme: {
		extend: {
			colors: {
				ground: 'var(--color-ground)',
				ink: {
					DEFAULT: 'var(--color-ink)',
					2: 'var(--color-ink-2)',
					3: 'var(--color-ink-3)'
				},
				rule: {
					DEFAULT: 'var(--color-rule)',
					2: 'var(--color-rule-2)'
				}
			},
			fontFamily: {
				mono: [
					'"Geist Mono"',
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'monospace'
				]
			}
		}
	},
	plugins: []
} satisfies Config;

export default config;
