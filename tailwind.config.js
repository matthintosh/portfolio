/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                canvas: {
                    DEFAULT: '#FFFFFF',
                    muted: '#FAFAFA',
                    subtle: '#F4F4F5',
                    dark: '#09090B',
                    'dark-muted': '#111113',
                    'dark-subtle': '#18181B',
                },
                ink: {
                    DEFAULT: '#09090B',
                    secondary: '#52525B',
                    dark: '#FAFAFA',
                    'dark-secondary': '#A1A1AA',
                },
                line: {
                    DEFAULT: '#E4E4E7',
                    dark: '#27272A',
                },
                accent: {
                    DEFAULT: '#09090B',
                    hover: '#27272A',
                    dark: '#FAFAFA',
                    'dark-hover': '#E4E4E7',
                },
                live: '#10B981',
            },
            fontFamily: {
                sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            maxWidth: {
                content: '70rem',
            },
        },
    },
    plugins: [],
}
