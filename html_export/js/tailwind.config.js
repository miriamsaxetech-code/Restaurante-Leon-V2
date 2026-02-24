// tailwind.config.js
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#d41132", // Burgundy
                "secondary": "#1b0d10", // Dark text
                "gold": "#bfa05a", // Gold accent
                "gold-dim": "#A08226",
                "background-light": "#fcf8f9", // Off-white
                "background-dark": "#221013", // Dark Burgundy/Brown
                "cream": "#f8f1e7",
                "surface-light": "#F3EFE9",
                "surface-dark": "#2E1A1E",
            },
            fontFamily: {
                "display": ["Newsreader", "serif"],
                "sans": ["Noto Sans", "sans-serif"],
                "hemeroteca-display": ["Manrope", "sans-serif"],
                "hemeroteca-serif": ["Playfair Display", "serif"],
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
};
