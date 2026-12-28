/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                canvas: {
                    DEFAULT: '#FAF9F6',
                    muted: '#F3EFE6',
                    dark: '#111110',
                    'dark-muted': '#1A1917',
                },
                ink: {
                    DEFAULT: '#161614',
                    secondary: '#5E5D57',
                    dark: '#F2EFE9',
                    'dark-secondary': '#A39F96',
                },
                line: {
                    DEFAULT: '#E5E0D5',
                    dark: '#2A2825',
                },
                accent: {
                    DEFAULT: '#1B4D3E',
                    hover: '#143B2F',
                    dark: '#5DB093',
                    'dark-hover': '#7BC4AA',
                },
                copper: {
                    DEFAULT: '#B4532A',
                    dark: '#D9895B',
                },
            },
            fontFamily: {
                sans: [
                    '"Source Sans 3"',
                    'ui-sans-serif',
                    'system-ui',
                    'sans-serif',
                ],
                serif: ['"Instrument Serif"', 'Georgia', 'serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            maxWidth: {
                content: '70rem',
            },
        },
    },
    plugins: [],
}
