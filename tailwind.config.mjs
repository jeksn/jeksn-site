/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				ink: {
					DEFAULT: '#1B1B18',
					950: '#161613',
					900: '#1B1B18',
					800: '#212120',
				},
				cream: {
					DEFAULT: '#FFFFE3',
					dim: '#CFCEBE',
					muted: '#A5A497',
					faint: '#86857A',
				},
				line: 'rgba(255, 255, 227, 0.11)',
				orange: {
					100: '#FFFFE3',
				},
				zinc: {
					800: '#1C1B17',
					900: '#10100E',
				},
			},
			fontFamily: {
				inter: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
				mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular'],
				space: ['var(--font-space-grotesk)', 'ui-sans-serif', 'Georgia'],
				departure: ['var(--font-departure-mono)', 'ui-monospace', 'SFMono-Regular'],
			},
			letterSpacing: {
				label: '0.14em',
			},
		},
	},
	plugins: [],
}
