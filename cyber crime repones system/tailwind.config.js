/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cyber-dark': '#0f172a',
                'cyber-light': '#1e293b',
                'cyber-accent': '#3b82f6',
            }
        },
    },
    plugins: [],
}
