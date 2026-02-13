/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable dark mode manually if needed, but we'll default to dark
    theme: {
        container: {
            center: true,
            padding: '1rem',
            screens: {
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
            },
        },
        extend: {
            colors: {
                cyber: {
                    black: '#05050A', // Deep Space Black (Keep for depth)
                    dark: '#3A3A3A',  // User requested #3A3A3A
                    gray: '#1A1A2E',
                },
                neon: {
                    blue: '#FF6600', // OVERRIDE: Neon Blue is now Orange #FF6600 per request
                    cyan: '#06b6d4',
                    purple: '#8b5cf6',
                },
                brand: {
                    orange: '#FF6600',
                    dark: '#3A3A3A',
                    light: '#E0E0E0',
                    navy: '#102E4B',
                    gray: '#9A9A9A',
                },
                steel: {
                    900: '#121212', // Strong Dark Gray
                    800: '#1A1A1A',
                    700: '#2A2A2A',
                    600: '#4A4A4A',
                    500: '#c0c0c0',
                },
                precise: {
                    silver: '#D9D6D2',
                    lemon: '#93D929',
                    purple: '#9373D9',
                    red: '#F22613',
                },
                alert: {
                    red: '#EF4444',
                },
                navy: {
                    900: '#102E4B', // User requested #102E4B
                    800: '#0B0B15',
                    700: '#151525',
                    950: '#020205',
                },
                action: {
                    red: '#EF4444',
                    green: '#10B981',
                }
            },
            fontFamily: {
                sans: ['Heebo', 'sans-serif'],
                serif: ['Heebo', 'sans-serif'],
                heading: ['Space Grotesk', 'Heebo', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                'glow-mesh': 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
            },
            animation: {
                'scan': 'scan 2s linear infinite',
                'cursor': 'cursor .75s step-end infinite',
                'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'ticker': 'ticker 30s linear infinite',
                'gradient': 'gradient 8s linear infinite',
            },
            keyframes: {
                scan: {
                    '0%': { top: '0%' },
                    '100%': { top: '100%' },
                },
                cursor: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' },
                    '50%': { opacity: '0.8', boxShadow: '0 0 10px rgba(59, 130, 246, 0.2)' },
                },
                ticker: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-100%)' },
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                }
            },
            boxShadow: {
                'lorica': '0 20px 50px rgba(0, 0, 0, 0.5)',
                'lorica-elevated': '0 30px 60px rgba(0, 0, 0, 0.6)',
                'lorica-primary': '0 0 30px rgba(255, 102, 0, 0.5)',
            },
        },
    },
    plugins: [],
}
