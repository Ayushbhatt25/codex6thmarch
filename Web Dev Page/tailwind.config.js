/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ink: '#0a0a0a',
                inkLight: '#111111',
                inkMid: '#1a1a1a',
                cream: '#f5f0e8',
                creamDark: '#e8e0d0',
                electricBlue: '#2563eb',
                neonPurple: '#7c3aed',
                accent: '#c8ff00',
            },
            backgroundImage: {
                'primary-gradient': 'linear-gradient(135deg, #2563eb, #7c3aed)',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
