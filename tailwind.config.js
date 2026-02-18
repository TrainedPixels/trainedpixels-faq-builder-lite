/** @type {import('tailwindcss').Config} */
module.exports = {
	// Prefix all classes with efp- to avoid conflicts with WP admin
	prefix: 'efp-',
	
	// Scope !important declarations to .efp-app-root for better CSS isolation
	// This ensures Tailwind utilities only override styles within the plugin's scope
	important: '.efp-app-root',
	
	// Scan all React source files
	content: [
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	
	// Disable Tailwind's base styles (preflight) to avoid conflicts with WP
	corePlugins: {
		preflight: false,
	},
	
	theme: {
		extend: {
			colors: {
				border: 'hsl(var(--efp-border))',
				input: 'hsl(var(--efp-input))',
				ring: 'hsl(var(--efp-ring))',
				background: 'hsl(var(--efp-background))',
				foreground: 'hsl(var(--efp-foreground))',
				primary: {
					DEFAULT: 'hsl(var(--efp-primary))',
					foreground: 'hsl(var(--efp-primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--efp-secondary))',
					foreground: 'hsl(var(--efp-secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--efp-destructive))',
					foreground: 'hsl(var(--efp-destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--efp-muted))',
					foreground: 'hsl(var(--efp-muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--efp-accent))',
					foreground: 'hsl(var(--efp-accent-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--efp-popover))',
					foreground: 'hsl(var(--efp-popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--efp-card))',
					foreground: 'hsl(var(--efp-card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--efp-radius)',
				md: 'calc(var(--efp-radius) - 2px)',
				sm: 'calc(var(--efp-radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [
		require('tailwindcss-animate'),
	],
};
