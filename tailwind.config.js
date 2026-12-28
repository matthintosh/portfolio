/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                canvas: {
                    DEFAULT: '#FFFFFF',
                    muted: '#F5F5F7',
                    dark: '#000000',
                    'dark-muted': '#1D1D1F',
                },
                ink: {
                    DEFAULT: '#1D1D1F',
                    secondary: '#6E6E73',
                    dark: '#F5F5F7',
                    'dark-secondary': '#A1A1A6',
                },
                accent: {
                    DEFAULT: '#0071E3',
                    dark: '#2997FF',
                },
            },
            fontFamily: {
                sans: [
                    '-apple-system',
                    'BlinkMacSystemFont',
                    '"SF Pro Display"',
                    '"SF Pro Text"',
                    '"Helvetica Neue"',
                    'Helvetica',
                    'Arial',
                    'sans-serif',
                ],
            },
            letterSpacing: {
                tightest: '-0.035em',
            },
            maxWidth: {
                content: '68rem',
            },
        },
    },
    plugins: [],
}
