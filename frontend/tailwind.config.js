/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#E53E3E',
                    light: '#FF6B47',
                    dark: '#C53030',
                },
            },
            fontFamily: {
                fredoka: ['Fredoka', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
