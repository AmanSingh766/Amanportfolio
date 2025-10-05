/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ["Inter", "sans-serif"],
            },
            colors: {
                dark: "#020617",
                accent: {
                    purple: "#6366f1",
                    pink: "#ec4899",
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(circle at top, rgba(99,102,241,0.2), transparent 60%), radial-gradient(circle at bottom, rgba(236,72,153,0.15), transparent 60%), #020617",
            },
        },
    },
    plugins: [],
};
